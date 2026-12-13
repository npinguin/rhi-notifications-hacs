"""Single confirmation; discovery is not a commissioning wizard."""
import probatio as vol
import yaml
from homeassistant import config_entries
from homeassistant.config_entries import ConfigEntryState
from homeassistant.helpers.selector import TextSelector, TextSelectorConfig, SelectSelector, SelectSelectorConfig
from .model import default_endpoint_policy, rule_event_policies, rule_covers, RECIPIENT_CHANNELS
from homeassistant.core import callback
from .frontend import OPTION
from . import DOMAIN


class RHIConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    VERSION = 1

    @staticmethod
    @callback
    def async_get_options_flow(config_entry):
        return RHIOptionsFlow()

    async def async_step_user(self, user_input=None):
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()
        if user_input is not None:
            return self.async_create_entry(title="RHI Notifications", data={})
        return self.async_show_form(step_id="user", data_schema=vol.Schema({}))


# Same bounded safe-loader pattern as Finance: one explicit object, no aliases or duplicate keys.
class _StrictYamlLoader(yaml.SafeLoader):
    def construct_mapping(self,node,deep=False):
        result={}
        for key_node,value_node in node.value:
            key=self.construct_object(key_node,deep=deep)
            if not isinstance(key,str) or key in result:
                raise ValueError("Duplicate or non-string YAML key")
            result[key]=self.construct_object(value_node,deep=deep)
        return result


def _yaml_document(document):
    if not isinstance(document,str) or not 0<len(document.encode("utf-8"))<=32768:
        raise ValueError("Select one YAML object of at most 32 kB")
    try:
        if any(isinstance(token,(yaml.tokens.AliasToken,yaml.tokens.AnchorToken)) for token in yaml.scan(document)):
            raise ValueError("YAML aliases and anchors are not supported")
        data=yaml.load(document,Loader=_StrictYamlLoader)
    except (yaml.YAMLError,RecursionError) as exc:
        raise ValueError("Invalid YAML document") from exc
    if not isinstance(data,dict) or len(data)!=1:
        raise ValueError("Select one configuration object")
    return data


# Only existing, explicitly authorized configuration transactions are selectable.
_RULE_FIELDS={"name","enabled","severity","endpoints","asset_ids","exclude","delay_seconds","cooldown_seconds",
              "inherit_endpoints","activation","group_selection","message_context","inbox"}
_FIELDS={
    "rule":_RULE_FIELDS|{"rule_id"},
    "named_rule":{"rule_id","name","enabled","events","policy"},
    "create_rule":{"name","owner","event_id","severity","asset_ids","all_assets","event_kind","exclude",
                   "group_filters","inherit_endpoints","activation","message_context","endpoints"},
    "profile":{"enabled","profile"},
    "channel":{"endpoint_id","enabled","confirm_device_id"},
    "preferences":{"endpoint_id","preferences"},
    "defaults":{"endpoint_ids"},
    "register_source":{"registry_id","active_state"},
}
_METHODS={"rule":"set_rule","named_rule":"save_named_rule","create_rule":"create_rule","profile":"set_delivery_policy",
          "channel":"set_endpoint_enabled","preferences":"set_delivery_policy","defaults":"set_default_endpoints",
          "delete_rule":"delete_rule","register_source":"register_native_origin"}


class RHIOptionsFlow(config_entries.OptionsFlow):
    def _runtime(self):
        if self.config_entry.state is not ConfigEntryState.LOADED:
            raise ValueError("Notifications must be loaded")
        return self.config_entry.runtime_data

    async def async_step_init(self,user_input=None):
        return self.async_show_menu(step_id="init",menu_options=[
            "rule_pick","expert_pick","technical","dashboard"])

    async def async_step_technical(self,user_input=None):
        return self.async_show_menu(step_id="technical",menu_options=[
            "profile","channel_pick","preferences_pick","defaults","register_source",
            "test_inbox","test_channel_pick","diagnostics"])

    async def async_step_dashboard(self,user_input=None):
        if user_input is not None:
            return self.async_create_entry(title="",data={**self.config_entry.options,OPTION:user_input[OPTION]})
        return self.async_show_form(step_id="dashboard",data_schema=vol.Schema({
            vol.Required(OPTION,default=self.config_entry.options.get(OPTION,True)):bool}))

    def _capture(self):
        self._review_runtime=self._runtime()
        self._catalog=self._review_runtime.get_rules()
        self._revision=self._catalog["revision"]

    def _ensure_current(self):
        if self._runtime() is not self._review_runtime or self._runtime().data["revision"]!=self._revision:
            raise ValueError("Configuration changed; reopen settings")

    @staticmethod
    def _rule_title(row):
        return row["name"]

    def _destinations(self,eligible,selected=()):
        ids=set(eligible)|set(selected)
        return SelectSelector(SelectSelectorConfig(multiple=True,options=[
            {"value":row["endpoint_id"],"label":row["title"] or row["endpoint_id"]}
            for row in self._catalog["endpoints"] if row["endpoint_id"] in ids]))

    async def async_step_rule_pick(self,user_input=None):
        try:
            if user_input is None:
                self._capture()
            choices={row["rule_id"]:self._rule_title(row) for row in self._catalog["named_rules"]}
            if user_input is not None:
                self._ensure_current()
                self._rule_id=user_input["object"]
                if self._rule_id!="new" and self._rule_id not in choices:
                    raise ValueError("Unknown rule")
                return await self.async_step_rule_edit()
            return self.async_show_form(step_id="rule_pick",data_schema=vol.Schema({
                vol.Required("object",default="new"):vol.In({"new":"Add rule",**choices})}))
        except (ValueError,TypeError,KeyError,AttributeError):
            return self.async_abort(reason="configuration_changed")

    @staticmethod
    def _multiple(choices):
        return SelectSelector(SelectSelectorConfig(multiple=True,options=[
            {"value":key,"label":label} for key,label in choices.items()]))

    def _event_panels(self,prior):
        origins=self._catalog.get("named_origins",self._catalog["origins"])
        def compatible(event,source):
            return (event["owner"]==source["owner"] and event["event_id"]==source["event_id"]
                    and (not event.get("event_kind") or event["event_kind"]==source["kind"])
                    and (event.get("protection","any")=="any"
                         or (event["protection"]=="protected")==source["protected"]))
        panels=[]
        for event,parsed in zip(prior["events"],rule_event_policies(prior) if prior["events"] else []):
            rows=[row for row in origins if compatible(event,row)]
            for aid in sorted(parsed["assets"]|parsed["exclude"]):
                if not any(row["asset_id"]==aid for row in rows):
                    rows.append(dict(asset_id=aid,title=aid,retained=True))
            selected=[row["asset_id"] for row in rows if (
                row["asset_id"] in parsed["assets"] and row["asset_id"] not in parsed["exclude"]
                if row.get("retained") else rule_covers(parsed,row))]
            panels.append(dict(event=event,prior=True,rows=rows,selected=selected))
        groups={}
        for row in origins:
            if any(compatible(event,row) for event in prior["events"]):
                continue
            key=(row["owner"],row["event_id"],row["kind"],row["protected"])
            if key not in groups:
                groups[key]=dict(event=dict(owner=key[0],event_id=key[1],event_kind=key[2],
                    protection="protected" if key[3] else "ordinary"),prior=False,rows=[],selected=[])
            groups[key]["rows"].append(row)
        panels.extend(groups.values())
        choices,defaults={},[]
        for index,panel in enumerate(panels):
            event,rows=panel["event"],panel["rows"]
            prefix=f"e{index}:"
            title=event["owner"].replace("_"," ").title()+" · "+event["event_id"].replace("_"," ")
            filters=[]
            for row in rows:
                pairs=sorted((k,v) for k,v in row.get("facets",{}).items() if k in ("group","location","capability"))
                for candidate in [dict([pair]) for pair in pairs]+([dict(pairs)] if pairs else []):
                    if candidate not in filters:
                        filters.append(candidate)
            for candidate in event.get("group_filters",[]):
                if candidate not in filters:
                    filters.append(candidate)
            panel["filters"]=filters
            current=[]
            for j,row in enumerate(rows):
                token=prefix+"source:"+str(j)
                choices[token]=title+" · "+row["title"]+" · "+row["asset_id"]
                if row["asset_id"] in panel["selected"]:
                    current.append(token)
            if event.get("all_assets") or event.get("event_kind") and event["owner"]!="ha_native":
                token=prefix+"future"
                choices[token]=title+" · All current/future sources"
                if event.get("all_assets"):
                    current.append(token)
                for j,group in enumerate(filters):
                    token=prefix+"filter:"+str(j)
                    choices[token]=title+" · "+", ".join(k+": "+v for k,v in group.items())
                    if group in event.get("group_filters",[]):
                        current.append(token)
            panel["tokens"]=current
            defaults.extend(current)
        return panels,choices,defaults

    @staticmethod
    def _selected_events(panels,selected):
        result=[]
        for index,panel in enumerate(panels):
            prefix=f"e{index}:"
            tokens={token for token in selected if token.startswith(prefix)}
            if panel["prior"] and tokens==set(panel["tokens"]):
                result.append(panel["event"])
                continue
            if not tokens:
                continue
            event={k:v for k,v in panel["event"].items() if k not in ("assets","all_assets","exclude","group_filters")}
            rows=panel["rows"]
            assets=[row["asset_id"] for j,row in enumerate(rows) if prefix+"source:"+str(j) in tokens]
            future=prefix+"future" in tokens
            filters=[group for j,group in enumerate(panel["filters"]) if prefix+"filter:"+str(j) in tokens]
            if filters and not future:
                raise ValueError("Group filters require current/future membership")
            if future:
                def matches(row):
                    return not filters or any(all(row.get("facets",{}).get(k)==v for k,v in group.items()) for group in filters)
                original=panel["event"]
                prior_selected=set(panel["selected"])
                submitted=set(assets)
                explicit_excluded=prior_selected-submitted
                if panel["prior"] and original.get("all_assets") and filters!=original.get("group_filters",[]):
                    # Only ordinary dynamic membership follows the new filters.
                    # Explicit saved exceptions and deliberately changed choices
                    # stay independent of the current group predicate.
                    saved_exceptions=set(original.get("exclude",[]))
                    if original.get("group_filters"):
                        saved_exceptions.update(original.get("assets",[]))
                    changed=prior_selected ^ submitted
                    assets=[row["asset_id"] for row in rows if (
                        row["asset_id"] in submitted if row.get("retained") or
                        row["asset_id"] in saved_exceptions or row["asset_id"] in changed
                        else matches(row))]
                elif not assets and not panel["prior"]:
                    # Selecting a new future group alone includes its current matching members.
                    assets=[row["asset_id"] for row in rows if matches(row)]
                event["all_assets"]=True
                event["exclude"]=sorted(row["asset_id"] for row in rows if row["asset_id"] not in assets
                    and (matches(row) or row["asset_id"] in original.get("exclude",[]) or
                         row["asset_id"] in explicit_excluded))
                if filters:
                    event["group_filters"]=filters
                    additions=sorted(row["asset_id"] for row in rows if row["asset_id"] in assets and not matches(row))
                    if additions:
                        event["assets"]=additions
            elif assets:
                event["assets"]=sorted(assets)
            else:
                continue
            result.append(event)
        return result

    async def async_step_rule_edit(self,user_input=None):
        errors={}
        try:
            self._ensure_current()
            creating=self._rule_id=="new"
            prior=dict(rule_id="new",name="",enabled=True,events=[],policy={"severity":"L2"}) if creating else next(
                row for row in self._catalog["named_rules"] if row["rule_id"]==self._rule_id)
            panels,event_choices,event_defaults=self._event_panels(prior)
            if not event_choices and creating:
                return self.async_abort(reason="no_sources")
            policy=prior["policy"]
            selection=policy.get("recipient_selection",{})
            people={row["registry_id"]:row["title"] for row in self._catalog["activation_sources"]
                    if row["registry_id"] in self._catalog["recipient_person_ids"]}
            for pid in selection.get("person_ids",[])+selection.get("exclude_person_ids",[]):
                people.setdefault(pid,pid)
            channel_choices={name:name for name in sorted(RECIPIENT_CHANNELS)}
            devices={row["logical_device_id"]:row.get("logical_device_title") or row["title"] or row["logical_device_id"]
                     for row in self._catalog["endpoints"] if row.get("logical_device_id") and row["enabled"] and row["available"]}
            for did in selection.get("device_ids",[])+selection.get("exclude_device_ids",[]):
                devices.setdefault(did,did)
            endpoints={row["endpoint_id"]:row["title"] or row["endpoint_id"] for row in self._catalog["endpoints"]
                if row["enabled"] and row["available"] or row["endpoint_id"] in policy.get("endpoints",[])
                or row["endpoint_id"] in selection.get("exclude_endpoint_ids",[])}
            # Retained policy identity is not dependent on discovery of the
            # current physical route. Keep missing choices removable and never
            # infer a new eligible route from an old saved ID.
            for eid in policy.get("endpoints",[])+selection.get("exclude_endpoint_ids",[]):
                endpoints.setdefault(eid,eid)
            defaults=dict(name=prior["name"],enabled=prior["enabled"],events=event_defaults,severity=policy["severity"],
                inbox=policy.get("inbox",True),recipient_mode="grouped" if selection or creating else "explicit",
                all_persons=selection.get("all_persons",False),person_ids=selection.get("person_ids",[]),
                exclude_person_ids=selection.get("exclude_person_ids",[]),include_unassigned=selection.get("include_unassigned",False),
                all_channels=selection.get("all_channels",False),channels=selection.get("channels",[]),
                exclude_channels=selection.get("exclude_channels",[]),endpoints=policy.get("endpoints",[]),
                exclude_endpoint_ids=selection.get("exclude_endpoint_ids",[]),
                device_ids=selection.get("device_ids",[]),exclude_device_ids=selection.get("exclude_device_ids",[]),
                inherit_endpoints=policy.get("inherit_endpoints",False))
            values={**defaults,**(user_input or {})}
            if user_input is not None:
                if user_input.get("delete") and not creating:
                    return await self._prepare("delete_rule",{"rule_id":self._rule_id})
                if not set(values["events"]).issubset(event_choices):
                    raise ValueError("Select known event sources")
                events=self._selected_events(panels,values["events"])
                next_policy=dict(policy)
                for key in ("severity","inbox"):
                    if creating or values[key]!=defaults[key]:
                        next_policy[key]=values[key]
                selector_keys=("all_persons","person_ids","exclude_person_ids","include_unassigned",
                    "all_channels","channels","exclude_channels","exclude_endpoint_ids","device_ids","exclude_device_ids")
                if creating or any(values[k]!=defaults[k] for k in (*selector_keys,"recipient_mode","endpoints","inherit_endpoints")):
                    next_policy["endpoints"]=values["endpoints"]
                    if values["recipient_mode"]=="grouped":
                        next_policy["inherit_endpoints"]=False
                        next_policy["recipient_selection"]={k:values[k] for k in selector_keys}
                    else:
                        next_policy.pop("recipient_selection",None)
                        next_policy["inherit_endpoints"]=values["inherit_endpoints"]
                request=dict(name=values["name"],enabled=values["enabled"],events=events,policy=next_policy)
                if not creating:
                    request["rule_id"]=self._rule_id
                if user_input.get("advanced"):
                    self._expert_original={"named_rule":request}
                    self._yaml_text=yaml.safe_dump(self._expert_original,allow_unicode=True,sort_keys=False)
                    return await self.async_step_yaml()
                return await self._prepare("named_rule",request)
        except (ValueError,TypeError,KeyError,AttributeError,StopIteration):
            if "defaults" not in locals():
                return self.async_abort(reason="configuration_changed")
            errors["base"]="invalid_configuration"
        schema={
            vol.Required("name",default=values["name"]):str,
            vol.Required("enabled",default=values["enabled"]):bool,
            vol.Required("events",default=values["events"]):self._multiple(event_choices),
            vol.Required("recipient_mode",default=values["recipient_mode"]):vol.In({"grouped":"People and channels","explicit":"Explicit channels"}),
            vol.Optional("all_persons",default=values["all_persons"]):bool,
            vol.Optional("person_ids",default=values["person_ids"]):self._multiple(people),
            vol.Optional("exclude_person_ids",default=values["exclude_person_ids"]):self._multiple(people),
            vol.Optional("include_unassigned",default=values["include_unassigned"]):bool,
            vol.Optional("all_channels",default=values["all_channels"]):bool,
            vol.Optional("channels",default=values["channels"]):self._multiple(channel_choices),
            vol.Optional("exclude_channels",default=values["exclude_channels"]):self._multiple(channel_choices),
            vol.Optional("endpoints",default=values["endpoints"]):self._multiple(endpoints),
            vol.Optional("exclude_endpoint_ids",default=values["exclude_endpoint_ids"]):self._multiple(endpoints),
            vol.Optional("device_ids",default=values["device_ids"]):self._multiple(devices),
            vol.Optional("exclude_device_ids",default=values["exclude_device_ids"]):self._multiple(devices),
            vol.Optional("inherit_endpoints",default=values["inherit_endpoints"]):bool,
            vol.Required("severity",default=values["severity"]):vol.In(["L1","L2","L3","L4"]),
            vol.Optional("inbox",default=values["inbox"]):bool,
            vol.Optional("advanced",default=False):bool,
        }
        if not creating:
            schema[vol.Optional("delete",default=False)]=bool
        return self.async_show_form(step_id="rule_edit",errors=errors,data_schema=vol.Schema(schema))

    async def async_step_profile(self,user_input=None):
        if user_input is None:
            self._capture()
        current=self._catalog["delivery_policy"]
        errors={}
        if user_input is not None:
            try:
                return await self._prepare("profile",user_input)
            except (ValueError,TypeError,KeyError,AttributeError):
                errors["base"]="invalid_configuration"
        values={**current,**(user_input or {})}
        return self.async_show_form(step_id="profile",errors=errors,data_schema=vol.Schema({
            vol.Required("enabled",default=values["enabled"]):bool,
            vol.Required("profile",default=values["profile"]):vol.In(["normal","quiet","away"])}))

    async def async_step_channel_pick(self,user_input=None):
        if user_input is None:
            self._capture()
        rows=self._catalog["endpoints"]
        if not rows:
            return self.async_abort(reason="no_channels")
        try:
            self._ensure_current()
            if user_input is not None:
                self._endpoint=next(row for row in rows if row["endpoint_id"]==user_input["object"])
                return await self.async_step_channel()
            return self.async_show_form(step_id="channel_pick",data_schema=vol.Schema({
                vol.Required("object"):vol.In({row["endpoint_id"]:row["title"] or row["endpoint_id"] for row in rows})}))
        except (ValueError,TypeError,KeyError,AttributeError,StopIteration):
            return self.async_abort(reason="configuration_changed")

    async def async_step_channel(self,user_input=None):
        errors={}
        endpoint=self._endpoint
        device=endpoint.get("logical_device_id") if endpoint["channel"]=="notify_service" else None
        review_required=endpoint.get("authorization_review_required",False)
        if user_input is not None:
            try:
                request=dict(endpoint_id=endpoint["endpoint_id"],enabled=user_input["enabled"])
                if device and (not review_required or user_input.get("confirm_rebind")) and request["enabled"]:
                    request["confirm_device_id"]=device
                return await self._prepare("channel",request)
            except (ValueError,TypeError,KeyError,AttributeError):
                errors["base"]="invalid_configuration"
        fields={vol.Required("enabled",default=(user_input or {}).get("enabled",endpoint["enabled"])):bool}
        if review_required and device:
            fields[vol.Required("confirm_rebind",default=False)]=bool
        return self.async_show_form(step_id="channel",errors=errors,data_schema=vol.Schema(fields),
            description_placeholders={"destination":endpoint.get("logical_device_title") or endpoint["title"] or endpoint["endpoint_id"]})

    async def async_step_defaults(self,user_input=None):
        if user_input is None:
            self._capture()
        selected=self._catalog["default_endpoints"]
        errors={}
        if user_input is not None:
            try:
                return await self._prepare("defaults",user_input)
            except (ValueError,TypeError,KeyError,AttributeError):
                errors["base"]="invalid_configuration"
        return self.async_show_form(step_id="defaults",errors=errors,data_schema=vol.Schema({
            vol.Required("endpoint_ids",default=(user_input or {}).get("endpoint_ids",selected)):
                self._destinations([row["endpoint_id"] for row in self._catalog["endpoints"] if row["enabled"]],selected)}))

    async def async_step_preferences_pick(self,user_input=None):
        try:
            if user_input is None:
                self._capture()
            self._ensure_current()
            rows=self._catalog["endpoints"]
            if not rows:
                return self.async_abort(reason="no_channels")
            if user_input is not None:
                self._endpoint=next(row for row in rows if row["endpoint_id"]==user_input["object"])
                return await self.async_step_preferences()
            return self.async_show_form(step_id="preferences_pick",data_schema=vol.Schema({
                vol.Required("object"):vol.In({row["endpoint_id"]:row["title"] or row["endpoint_id"] for row in rows})}))
        except (ValueError,TypeError,KeyError,AttributeError,StopIteration):
            return self.async_abort(reason="configuration_changed")

    async def async_step_preferences(self,user_input=None):
        errors={}
        try:
            self._ensure_current()
            eid=self._endpoint["endpoint_id"]
            prior=self._catalog["delivery_policy"]["endpoints"].get(eid,default_endpoint_policy())
            people={"":"—"}
            people.update({row["registry_id"]:row["title"] for row in self._catalog["activation_sources"]
                           if row["registry_id"] in self._catalog["recipient_person_ids"]})
            if prior["person_id"]:
                people.setdefault(prior["person_id"],prior["person_id"])
            defaults=dict(person_id=prior["person_id"] or "",default_minimum=prior["default_minimum"],
                          quiet_minimum=prior["quiet_minimum"] or "",away_allowed=prior["away_allowed"],
                          actions_enabled=prior.get("actions_enabled",False),
                          financial_context_allowed=prior.get("financial_context_allowed",False))
            values={**defaults,**(user_input or {})}
            if user_input is not None:
                changes={key:value for key,value in user_input.items() if key in defaults and defaults[key]!=value}
                for key in ("person_id","quiet_minimum"):
                    if key in changes:
                        changes[key]=changes[key] or None
                if not changes:
                    return self.async_abort(reason="no_changes")
                return await self._prepare("preferences",dict(endpoint_id=eid,preferences=changes))
        except (ValueError,TypeError,KeyError,AttributeError):
            if "defaults" not in locals():
                return self.async_abort(reason="configuration_changed")
            errors["base"]="invalid_configuration"
        priorities=["L1","L2","L3","L4"]
        fields={
            vol.Required("person_id",default=values["person_id"]):vol.In(people),
            vol.Required("default_minimum",default=values["default_minimum"]):vol.In(priorities),
            vol.Required("quiet_minimum",default=values["quiet_minimum"]):vol.In({"":"—",**{p:p for p in priorities}}),
            vol.Required("away_allowed",default=values["away_allowed"]):bool,
            vol.Required("financial_context_allowed",default=values["financial_context_allowed"]):bool}
        if self._endpoint.get("actionable_candidate") or defaults["actions_enabled"]:
            fields[vol.Required("actions_enabled",default=values["actions_enabled"])]=bool
        return self.async_show_form(step_id="preferences",errors=errors,data_schema=vol.Schema(fields))

    async def async_step_register_source(self,user_input=None):
        errors={}
        try:
            if user_input is None:
                self._capture()
            self._ensure_current()
            sources={row["registry_id"]:row["title"] for row in self._catalog["native_sources"]}
            if not sources:
                return self.async_abort(reason="no_sources")
            if user_input is not None:
                return await self._prepare("register_source",user_input)
        except (ValueError,TypeError,KeyError,AttributeError):
            if "sources" not in locals():
                return self.async_abort(reason="configuration_changed")
            errors["base"]="invalid_configuration"
        return self.async_show_form(step_id="register_source",errors=errors,data_schema=vol.Schema({
            vol.Required("registry_id"):vol.In(sources),
            vol.Required("active_state",default=(user_input or {}).get("active_state","on")):vol.In(["on","off"])}))

    async def async_step_test_inbox(self,user_input=None):
        try:
            if user_input is None:
                self._capture()
            self._ensure_current()
            if user_input is not None:
                if not user_input["confirm"]:
                    return self.async_abort(reason="review_cancelled")
                result=await self._runtime().test_inbox(self._revision)
                if result!=self._runtime().data.get("inbox_test"):
                    return self.async_abort(reason="verification_pending")
                return self.async_abort(reason="inbox_test_created")
            return self.async_show_form(step_id="test_inbox",data_schema=vol.Schema({vol.Required("confirm",default=False):bool}))
        except (ValueError,TypeError,KeyError,AttributeError):
            return self.async_abort(reason="configuration_changed")

    async def async_step_test_channel_pick(self,user_input=None):
        try:
            if user_input is None:
                self._capture()
            self._ensure_current()
            rows=[row for row in self._catalog["endpoints"] if row.get("test_priorities") and row["available"]]
            if not rows:
                return self.async_abort(reason="no_channels")
            if user_input is not None:
                self._endpoint=next(row for row in rows if row["endpoint_id"]==user_input["object"])
                return await self.async_step_test_channel()
            return self.async_show_form(step_id="test_channel_pick",data_schema=vol.Schema({
                vol.Required("object"):vol.In({row["endpoint_id"]:row["title"] or row["endpoint_id"] for row in rows})}))
        except (ValueError,TypeError,KeyError,AttributeError,StopIteration):
            return self.async_abort(reason="configuration_changed")

    async def async_step_test_channel(self,user_input=None):
        try:
            self._ensure_current()
            if user_input is not None:
                if not user_input["confirm"]:
                    return self.async_abort(reason="review_cancelled")
                eid=self._endpoint["endpoint_id"]
                result=await self._runtime().test_delivery(self._revision,eid,user_input["severity"])
                if result!=self._runtime().data.get("test_deliveries",{}).get(eid):
                    return self.async_abort(reason="verification_pending")
                return self.async_abort(reason="channel_test_result",description_placeholders={"status":result["status"]})
            return self.async_show_form(step_id="test_channel",data_schema=vol.Schema({
                vol.Required("severity"):vol.In(self._endpoint["test_priorities"]),
                vol.Required("confirm",default=False):bool}))
        except (ValueError,TypeError,KeyError,AttributeError):
            return self.async_abort(reason="configuration_changed")

    async def async_step_diagnostics(self,user_input=None):
        if user_input is not None:
            return self.async_abort(reason="no_changes")
        try:
            self._capture()
            evidence={key:self._catalog.get(key) for key in ("publisher_diagnostics","test_deliveries","inbox_test")}
            return self.async_show_form(step_id="diagnostics",data_schema=vol.Schema({}),
                description_placeholders={"evidence":yaml.safe_dump(evidence,allow_unicode=True,sort_keys=False)})
        except (ValueError,TypeError,KeyError,AttributeError):
            return self.async_abort(reason="configuration_changed")

    def _expert_objects(self):
        # Editable object export is scoped and omits the incident book, secrets and action tokens.
        policy=self._catalog["delivery_policy"]
        objects={
            "profile":("Delivery profile",{"profile":{k:policy[k] for k in ("enabled","profile")}}),
            "defaults":("Default destinations",{"defaults":{"endpoint_ids":self._catalog["default_endpoints"]}}),
            "new":("Add rule",{"named_rule":{"name":"","enabled":True,"events":[],"policy":{"severity":"L2"}}}),
        }
        for row in self._catalog["named_rules"]:
            objects["rule:"+row["rule_id"]]=(self._rule_title(row),{"named_rule":row})
        for row in self._catalog["endpoints"]:
            eid=row["endpoint_id"]
            label=row["title"] or eid
            objects["channel:"+eid]=(label+" · Authorization",{"channel":{"endpoint_id":eid,"enabled":row["enabled"]}})
            objects["preferences:"+eid]=(label+" · Preferences",{"preferences":{"endpoint_id":eid,
                "preferences":policy["endpoints"].get(eid,default_endpoint_policy())}})
        return objects

    async def async_step_expert_pick(self,user_input=None):
        try:
            if user_input is None:
                self._capture()
            self._ensure_current()
            choices=self._expert_objects()
            if user_input is not None:
                self._expert_key=user_input["object"]
                self._expert_original=choices[self._expert_key][1]
                self._yaml_text=yaml.safe_dump(self._expert_original,allow_unicode=True,sort_keys=False)
                return await self.async_step_yaml()
            return self.async_show_form(step_id="expert_pick",data_schema=vol.Schema({
                vol.Required("object",default="new"):vol.In({k:v[0] for k,v in choices.items()})}))
        except (ValueError,TypeError,KeyError,AttributeError):
            return self.async_abort(reason="configuration_changed")

    async def async_step_yaml(self,user_input=None):
        errors={}
        attempted=(user_input or {}).get("yaml_text",self._yaml_text)
        if user_input is not None:
            try:
                payload=_yaml_document(attempted)
                kind,values=next(iter(payload.items()))
                original_kind,original=next(iter(self._expert_original.items()))
                # Accept the previous scoped flat YAML only while the stored Rule
                # is still flat; canonical export and all new editing are named.
                legacy=(original_kind=="named_rule" and kind=="rule" and any(
                    row["rule_id"]==original.get("rule_id") for row in self._catalog["rules"]))
                legacy_create=(original_kind=="named_rule" and kind=="create_rule" and "rule_id" not in original)
                if (kind!=original_kind and not legacy and not legacy_create) or not isinstance(values,dict):
                    raise ValueError("YAML object scope changed")
                for key in ("rule_id","endpoint_id"):
                    if key in original and values.get(key)!=original[key]:
                        raise ValueError("Object identity cannot change")
                # An unchanged exported field is not a request to rebind an old
                # or currently unavailable source. Lists explicitly changed replace.
                if kind=="named_rule":
                    if "rule_id" not in original and "rule_id" in values:
                        raise ValueError("A new Rule cannot overwrite an existing identity")
                    if "rule_id" in original:
                        values={**original,**values}
                        if not isinstance(values["policy"],dict):
                            raise ValueError("Invalid Rule policy")
                        supplied=values["policy"]
                        policy={**original["policy"],**supplied}
                        # A partial policy changes only supplied keys. Leaving
                        # grouped delivery is explicit, never an omitted field.
                        if "recipient_selection" in supplied and supplied["recipient_selection"] is None:
                            if not isinstance(supplied.get("endpoints"),list) or supplied.get("inherit_endpoints") is not False:
                                raise ValueError("Explicit destinations required to leave grouped mode")
                            policy.pop("recipient_selection",None)
                        values["policy"]=policy
                    return await self._prepare(kind,values)
                if kind!="create_rule":
                    values={k:v for k,v in values.items()
                            if k in ("rule_id","endpoint_id") or k not in original or original[k]!=v}
                    if kind=="preferences" and "preferences" not in values:
                        return self.async_abort(reason="no_changes")
                    if kind=="defaults" and "endpoint_ids" not in values:
                        return self.async_abort(reason="no_changes")
                    if kind=="channel" and "enabled" not in values:
                        if "confirm_device_id" not in values:
                            return self.async_abort(reason="no_changes")
                        values["enabled"]=True
                return await self._prepare(kind,values)
            except (ValueError,TypeError,KeyError,AttributeError,RecursionError):
                errors["base"]="invalid_configuration"
        return self.async_show_form(step_id="yaml",errors=errors,data_schema=vol.Schema({
            vol.Required("yaml_text",default=attempted):TextSelector(TextSelectorConfig(multiline=True))}))

    async def _prepare(self,kind,values):
        self._ensure_current()
        allowed={"rule_id"} if kind=="delete_rule" else _FIELDS.get(kind)
        if not isinstance(values,dict) or allowed is None or set(values)-allowed:
            raise ValueError("Unknown configuration field")
        request=dict(values)
        if kind=="named_rule":
            prior=next((row for row in self._catalog["named_rules"] if row["rule_id"]==request.get("rule_id")),None)
            if "rule_id" in request and prior is None:
                raise ValueError("Unknown rule")
            if prior==request:
                return self.async_abort(reason="no_changes")
        elif kind=="rule":
            prior=next((row for row in self._catalog["rules"] if row["rule_id"]==request.get("rule_id")),None)
            if prior is None:
                raise ValueError("Unknown rule")
            for key in ("enabled","severity"):
                request.setdefault(key,prior[key])
        elif kind=="profile":
            for key in ("enabled","profile"):
                request.setdefault(key,self._catalog["delivery_policy"][key])
        elif kind=="preferences":
            current=self._catalog["delivery_policy"]["endpoints"].get(request.get("endpoint_id"),default_endpoint_policy())
            if not isinstance(request.get("preferences"),dict):
                raise ValueError("Select endpoint preferences")
            request["preferences"]={**current,**request["preferences"]}
        self._kind=kind
        self._request=dict(request,expected_revision=self._revision)
        self._review=await getattr(self._runtime(),_METHODS[kind])(**self._request,preview=True)
        if self._review["before"]==self._review["after"]:
            return self.async_abort(reason="no_changes")
        return await self.async_step_review()

    def _readback(self,result):
        runtime=self._runtime()
        req=self._request
        data=runtime.data
        if self._kind in ("rule","delete_rule","create_rule","named_rule"):
            creating=self._kind=="create_rule" or self._kind=="named_rule" and "rule_id" not in req
            rid=result.get("rule_id") if creating else req["rule_id"]
            row=next((r for r in data["rules"] if r["rule_id"]==rid),None)
            return {k:v for k,v in row.items() if k!="rule_id"} if creating and row else row
        if self._kind=="register_source":
            return next((row for row in data["origins"] if row["owner"]=="ha_native" and
                         row["asset_id"]==req["registry_id"] and row["event_id"]=="state_"+req["active_state"]),None)
        if self._kind=="profile":
            return {k:data["delivery_policy"][k] for k in ("enabled","profile")}
        if self._kind=="channel":
            eid=req["endpoint_id"]
            return runtime.channel_authorization_state(eid,runtime.current_endpoint(eid))
        if self._kind=="preferences":
            return data["delivery_policy"]["endpoints"].get(req["endpoint_id"],default_endpoint_policy())
        return data["default_endpoints"]

    async def async_step_review(self,user_input=None):
        if user_input is not None:
            if not user_input["confirm"]:
                return self.async_abort(reason="review_cancelled")
            try:
                self._ensure_current()
            except (ValueError,TypeError,AttributeError):
                return self.async_abort(reason="configuration_changed")
            try:
                result=await getattr(self._runtime(),_METHODS[self._kind])(**self._request,review=self._review)
                if self._readback(result)!=self._review["after"]:
                    return self.async_abort(reason="verification_pending")
            except (ValueError,TypeError,KeyError,AttributeError,StopIteration):
                # If revision changed, the operation may already have committed; never auto-retry.
                try:
                    changed=self._runtime() is not self._review_runtime or self._runtime().data["revision"]!=self._revision
                except (ValueError,AttributeError):
                    changed=True
                return self.async_abort(reason="verification_pending" if changed else "configuration_changed")
            return self.async_abort(reason="configuration_saved")
        before=self._review["before"]
        after=self._review["after"]
        def display(value):
            if value is None:
                return "—"
            return yaml.safe_dump(value,allow_unicode=True,sort_keys=False).strip()
        return self.async_show_form(step_id="review",data_schema=vol.Schema({vol.Required("confirm",default=False):bool}),
            description_placeholders={"before":display(before),"after":display(after)})
