"""Single confirmation; discovery is not a commissioning wizard."""
import probatio as vol
import yaml
from homeassistant import config_entries
from homeassistant.config_entries import ConfigEntryState
from homeassistant.helpers.selector import TextSelector, TextSelectorConfig, SelectSelector, SelectSelectorConfig
from .model import default_endpoint_policy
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
_RULE_FIELDS={"enabled","severity","endpoints","asset_ids","exclude","delay_seconds","cooldown_seconds",
              "inherit_endpoints","activation","group_selection","message_context","inbox"}
_FIELDS={
    "rule":_RULE_FIELDS|{"rule_id"},
    "create_rule":{"owner","event_id","severity","asset_ids","all_assets","event_kind","exclude",
                   "group_filters","inherit_endpoints","activation","message_context","endpoints"},
    "profile":{"enabled","profile"},
    "channel":{"endpoint_id","enabled"},
    "preferences":{"endpoint_id","preferences"},
    "defaults":{"endpoint_ids"},
}
_METHODS={"rule":"set_rule","create_rule":"create_rule","profile":"set_delivery_policy",
          "channel":"set_endpoint_enabled","preferences":"set_delivery_policy","defaults":"set_default_endpoints",
          "delete_rule":"delete_rule"}


class RHIOptionsFlow(config_entries.OptionsFlow):
    def _runtime(self):
        if self.config_entry.state is not ConfigEntryState.LOADED:
            raise ValueError("Notifications must be loaded")
        return self.config_entry.runtime_data

    async def async_step_init(self,user_input=None):
        return self.async_show_menu(step_id="init",menu_options=[
            "rule_pick","profile","channel_pick","defaults","expert_pick","dashboard"])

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
        return row["owner"].replace("_"," ").title()+" · "+(" / ".join(row["titles"]) or row["event_id"])

    def _destinations(self,eligible,selected=()):
        ids=set(eligible)|set(selected)
        return SelectSelector(SelectSelectorConfig(multiple=True,options=[
            {"value":row["endpoint_id"],"label":row["title"] or row["endpoint_id"]}
            for row in self._catalog["endpoints"] if row["endpoint_id"] in ids]))

    async def async_step_rule_pick(self,user_input=None):
        try:
            if user_input is None:
                self._capture()
            choices={row["rule_id"]:self._rule_title(row) for row in self._catalog["rules"]}
            if user_input is not None:
                self._ensure_current()
                self._rule_id=user_input["object"]
                if self._rule_id=="new":
                    return await self.async_step_source()
                if self._rule_id not in choices:
                    raise ValueError("Unknown rule")
                return await self.async_step_rule_edit()
            return self.async_show_form(step_id="rule_pick",data_schema=vol.Schema({
                vol.Required("object",default="new"):vol.In({"new":"Add rule",**choices})}))
        except (ValueError,TypeError,KeyError,AttributeError):
            return self.async_abort(reason="configuration_changed")

    async def async_step_source(self,user_input=None):
        sources=self._catalog["origins"]
        if not sources:
            return self.async_abort(reason="no_sources")
        try:
            self._ensure_current()
            if user_input is not None:
                self._source=sources[int(user_input["source"])]
                return await self.async_step_rule_edit()
            return self.async_show_form(step_id="source",data_schema=vol.Schema({
                vol.Required("source"):vol.In({str(i):row["owner"].replace("_"," ").title()+" · "+row["title"]+" · "+row["asset_id"]
                                              for i,row in enumerate(sources)})}))
        except (ValueError,TypeError,KeyError,AttributeError,IndexError):
            return self.async_abort(reason="configuration_changed")

    async def async_step_rule_edit(self,user_input=None):
        errors={}
        try:
            self._ensure_current()
            creating=self._rule_id=="new"
            prior={} if creating else next(row for row in self._catalog["rules"] if row["rule_id"]==self._rule_id)
            source=self._source if creating else None
            event=source["event_id"] if creating else prior["event_id"]
            eligible=sorted({eid for row in self._catalog["origins"] if row["event_id"]==event
                             for eid in row.get("eligible_endpoint_ids",[])})
            if user_input is not None:
                values=dict(user_input)
                delete=values.pop("delete",False)
                if delete and not creating:
                    return await self._prepare("delete_rule",{"rule_id":self._rule_id})
                if creating:
                    request=dict(owner=source["owner"],event_id=event,asset_ids=[source["asset_id"]],
                                 severity=values["severity"],endpoints=values.get("endpoints",[]),
                                 inherit_endpoints=values["inherit_endpoints"])
                    return await self._prepare("create_rule",request)
                # Omitted or unchanged fields do not rewrite older rule representations.
                return await self._prepare("rule",dict({k:v for k,v in values.items() if v!=prior.get(k)},rule_id=self._rule_id))
        except (ValueError,TypeError,KeyError,AttributeError,StopIteration):
            if not hasattr(self,"_catalog"):
                return self.async_abort(reason="configuration_changed")
            errors["base"]="invalid_configuration"
            if "prior" not in locals():
                return self.async_abort(reason="configuration_changed")
        values={**prior,**(user_input or {})}
        schema={
            vol.Required("severity",default=values.get("severity","L2")):vol.In(["L1","L2","L3","L4"]),
            vol.Required("inherit_endpoints",default=values.get("inherit_endpoints",False)):bool,
        }
        if eligible or prior.get("endpoints"):
            schema[vol.Required("endpoints",default=values.get("endpoints",[]))]=self._destinations(eligible,prior.get("endpoints",[]))
        if not creating:
            schema.update({vol.Required("enabled",default=values.get("enabled",True)):bool,
                           vol.Optional("delete",default=False):bool})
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
        if user_input is not None:
            try:
                return await self._prepare("channel",dict(endpoint_id=self._endpoint["endpoint_id"],enabled=user_input["enabled"]))
            except (ValueError,TypeError,KeyError,AttributeError):
                errors["base"]="invalid_configuration"
        return self.async_show_form(step_id="channel",errors=errors,data_schema=vol.Schema({
            vol.Required("enabled",default=(user_input or {}).get("enabled",self._endpoint["enabled"])):bool}))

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

    def _expert_objects(self):
        # Editable object export is scoped and omits the incident book, secrets and action tokens.
        policy=self._catalog["delivery_policy"]
        objects={
            "profile":("Delivery profile",{"profile":{k:policy[k] for k in ("enabled","profile")}}),
            "defaults":("Default destinations",{"defaults":{"endpoint_ids":self._catalog["default_endpoints"]}}),
            "new":("Add rule",{"create_rule":{}}),
        }
        for row in self._catalog["rules"]:
            values={k:row[k] for k in _RULE_FIELDS if k in row and k not in ("asset_ids","exclude","group_selection")}
            if row["all_assets"]:
                values["exclude"]=row["exclude"]
                if row["event_kind"] is not None:
                    values["group_selection"]={"filters":row["group_filters"],"additions":row["asset_ids"]}
            elif row["membership_options"] is not None:
                values["asset_ids"]=row["asset_ids"]
            if not row["timing_editable"]:
                values.pop("delay_seconds",None)
                values.pop("cooldown_seconds",None)
            objects["rule:"+row["rule_id"]]=(self._rule_title(row),{"rule":dict(rule_id=row["rule_id"],**values)})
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
                if kind!=original_kind or not isinstance(values,dict):
                    raise ValueError("YAML object scope changed")
                for key in ("rule_id","endpoint_id"):
                    if key in original and values.get(key)!=original[key]:
                        raise ValueError("Object identity cannot change")
                # An unchanged exported field is not a request to rebind an old
                # or currently unavailable source. Lists explicitly changed replace.
                if kind!="create_rule":
                    values={k:v for k,v in values.items()
                            if k in ("rule_id","endpoint_id") or k not in original or original[k]!=v}
                    if kind=="preferences" and "preferences" not in values:
                        return self.async_abort(reason="no_changes")
                    if kind=="defaults" and "endpoint_ids" not in values:
                        return self.async_abort(reason="no_changes")
                    if kind=="channel" and "enabled" not in values:
                        return self.async_abort(reason="no_changes")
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
        if kind=="rule":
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
        if self._kind in ("rule","delete_rule","create_rule"):
            rid=result.get("rule_id") if self._kind=="create_rule" else req["rule_id"]
            row=next((r for r in data["rules"] if r["rule_id"]==rid),None)
            return {k:v for k,v in row.items() if k!="rule_id"} if self._kind=="create_rule" and row else row
        if self._kind=="profile":
            return {k:data["delivery_policy"][k] for k in ("enabled","profile")}
        if self._kind=="channel":
            return req["endpoint_id"] in data["enabled_endpoints"]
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
