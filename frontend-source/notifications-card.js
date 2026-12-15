// Domain presentation only. One current backend, no routing or incident logic.
const NOTIFY_COPY={
  "en": {
    "notifications": "Notifications",
    "inbox": "Inbox",
    "history": "History",
    "settings": "Settings",
    "refresh": "Refresh",
    "loading": "Loading…",
    "unavailable": "Unavailable",
    "denied": "Administrator access required",
    "disabled": "Enable the optional Notifications card",
    "empty": "No incidents",
    "acknowledge": "Acknowledge",
    "acknowledged": "Acknowledged",
    "active": "Active",
    "resolved": "Resolved",
    "pulse": "Event",
    "protected": "Protected",
    "severity": "Priority",
    "L1": "Information",
    "L2": "Notice",
    "L3": "Warning",
    "L4": "Critical",
    "rules": "Rules",
    "enabled": "Enabled",
    "save": "Save",
    "saved": "Saved and verified",
    "failed": "Change not verified; refresh before retrying",
    "more": "More incidents exist",
    "noRules": "No rules configured",
    "unknown": "Unknown event",
    "actions": "Actions",
    "createRule": "Add rule",
    "deleteRule": "Delete rule",
    "selectOrigin": "Select event",
    "selectAssets": "Choose one or more sources",
    "chooseAll": "Select all compatible sources",
    "confirmDelete": "Delete this rule? Existing incidents will be retained.",
    "nativeSource": "HA device or helper",
    "nativeRule": "Add state rule",
    "nativeEvent": "Register event only",
    "activeState": "Alert when",
    "on": "On",
    "off": "Off",
    "noNativeSources": "No available native state sources",
    "channels": "Delivery channels",
    "allowChannel": "Allow delivery",
    "delivery": "Delivery",
    "pending": "Pending",
    "submitting": "Submitting",
    "sent_unconfirmed": "Submitted (receipt unconfirmed)",
    "failedDelivery": "Not submitted",
    "unknownDelivery": "Submission uncertain",
    "cancelled": "Cancelled",
    "receipt_confirmed": "Receipt confirmed",
    "retryDelivery": "Retry delivery",
    "noChannels": "No native notify channels",
    "notify_service": "Legacy notify action",
    "notify": "Native notify entity",
    "channelNote": "Choose the intended channels. A native entity and legacy action may reach the same recipient; select only one unless both are intended.",
    "dynamicGroup": "All current and future compatible sources",
    "exclusions": "Excluded sources",
    "dynamicNote": "Unchecked sources in this selection are excluded. Future compatible sources are included.",
    "delaySeconds": "Sustained delay (seconds)",
    "cooldownSeconds": "Cooldown (seconds)",
    "timingNote": "Protected events are never delayed or suppressed.",
    "tv": "TV",
    "audio": "Audio",
    "visual": "Visual signal",
    "owner_endpoint": "Domain endpoint",
    "events": "Events",
    "noEvents": "No observed events in this window",
    "eventCoverage": "Observed source evidence only; history may be incomplete.",
    "liveOnly": "Recorder unavailable; current observations only.",
    "noEventSources": "No qualified event sources",
    "moreEvents": "More observed events exist",
    "destination": "Delivery destination",
    "destinationNote": "Choose which existing rules deliver here, or add an explicit new rule. Other channels and source settings stay unchanged.",
    "addDestination": "Deliver here",
    "removeDestination": "Stop delivery here",
    "destinationDisabled": "Destination unavailable or not authorized",
    "createDestination": "Add rule and select this destination",
    "defaults": "Default destinations",
    "inherit": "Use default channels and priorities (no selection = all defaults)",
    "defaultNote": "Authorization and default selection are separate. Inheriting rules follow this list; explicit rules do not.",
    "inherited": "Inherited from defaults",
    "groupFilter": "Future group filter (optional)",
    "groupAll": "All compatible assets",
    "group": "Group",
    "capability": "Capability",
    "location": "Location",
    "activation": "Activation conditions",
    "presence": "Presence",
    "anyPresence": "Any presence",
    "someoneHome": "Someone home",
    "nobodyHome": "Nobody home",
    "persons": "People",
    "window": "Local time window",
    "start": "Start",
    "end": "End",
    "days": "Days",
    "stateCondition": "State condition",
    "anyState": "Any state",
    "equals": "Equals",
    "activationNote": "Unknown inputs do not activate ordinary alerts. Protected inbox alerts are independent.",
    "observedFacts": "Observed facts",
    "eventWindow": "History window",
    "hour1": "1 hour",
    "hour6": "6 hours",
    "hour24": "24 hours",
    "unacknowledged": "Unacknowledged",
    "groupFilterNote": "Any selected filter may match. No filters means all compatible assets.",
    "groupAdditions": "Explicit additions",
    "deliveryPolicy": "Delivery profile",
    "deliveryMaster": "Enable external delivery",
    "normal": "Normal",
    "quiet": "Quiet hours",
    "away": "Away",
    "recipient": "Recipient",
    "unassignedRecipient": "Shared or unassigned",
    "defaultMinimum": "Default minimum priority",
    "quietMinimum": "Quiet hours minimum priority",
    "quietBlocked": "Do not deliver",
    "awayAllowed": "Allow delivery when away",
    "deliveryPolicyNote": "Inbox remains independent. Explicit destinations bypass the default minimum only; profile and consent still apply.",
    "allowActions": "Allow interactive notifications for a linked administrator",
    "allowFinancialContext": "Allow financial message details on this destination (review who can see it)",
    "actionOutcome": "Action outcome",
    "actionConfirmed": "Owner confirmed",
    "actionRejected": "Owner rejected",
    "actionUnknown": "Action unverified",
    "actionSubmitting": "Submitting action",
    "messageContext": "Notification content",
    "ruleName": "Rule name",
    "customMessage": "Custom message",
    "contextNote": "Optional text placeholders: {asset}, {location}, {time}, {state}, {duration}, {presence}. Only selected qualified context is included.",
    "time": "Time",
    "state": "State",
    "duration": "Duration",
    "related_assets": "Related assets",
    "relatedSelection": "Select related assets (none selected = all owner-declared related context)",
    "winnerRouting": "Overlapping rules: protected, explicit asset, then highest priority and stable rule ID.",
    "migrationHold": "Imported preferences are retained. External delivery stays off until the legacy cutover is accepted.",
    "unknownAcknowledgement": "Acknowledgement unknown",
    "importedHistory": "Imported history — delivery cannot be replayed",
    "showInbox": "Show in inbox",
    "eventSourceLimit": "Source limit reached; select a smaller scope for more complete evidence.",
    "snapshot": "Snapshot",
    "clip": "Clip",
    "openMedia": "Open media",
    "mediaUnavailable": "Media unavailable or access denied",
    "mediaResolving": "Resolving media…",
    "nativeContext": "Selected native states (shared with chosen destinations)",
    "limitedAccess": "Only source facts you are authorized to see. Private details and administration are excluded.",
    "sourceUnavailable": "No currently available notification sources",
    "partialSources": "Some notification sources are unavailable",
    "deliveryAttention": "Delivery needs attention",
    "latestEvent": "Just happened",
    "pages": "Pages",
    "previousPage": "Previous page",
    "nextPage": "Next page",
    "emptyPage": "No results on this page",
    "available": "Available",
    "approved": "Approved",
    "testDelivery": "Send test",
    "testNote": "Test one channel with the current delivery policy. Check receipt on the destination; no incident is created.",
    "lastTest": "Last test",
    "confirmTest": "Send a test notification to this destination?",
    "testInbox": "Test inbox",
    "inboxTest": "Inbox test message",
    "inboxTestNote": "This is a test, not an incident. No external delivery.",
    "testRecorded": "Test result recorded",
    "testBlocked": "The current delivery profile does not permit this test.",
    "overview": "Overview",
    "whatNotify": "What should notify me?",
    "recipientSettings": "Recipients & channels",
    "discoverChannels": "Available channels to configure",
    "defaultDestination": "Default destination",
    "advanced": "Advanced settings",
    "attention": "Needs attention",
    "notificationCount": "Notifications",
    "versionMismatch": "Loaded version differs from backend",
    "backendUnknown": "Backend version unavailable",
    "noConfiguredChannels": "No channels configured",
    "assetGroup": "Asset group",
    "ruleRecipients": "Who receives this?",
    "ruleDetails": "Advanced rule settings",
    "addDomainRule": "Add notification",
    "groupRule": "Shared rule",
    "selectEvent": "Choose what should notify you",
    "householdSettings": "Household settings",
    "domainSettings": "Domain settings",
    "allNotifications": "All notifications",
    "editRule": "Edit rule",
    "cancelEdit": "Cancel edit",
    "notificationTests": "Notification tests",
    "profileSummary": "Normal · Quiet hours · Away",
    "recipientSummary": "Recipients and configured destinations",
    "defaultSummary": "Default destinations and priority preferences",
    "testSummary": "Inbox and configured destinations",
    "activeCount": "active",
    "notificationProfile": "Notification profile",
    "deliveryIssues": "Delivery issues",
    "inboxOnly": "Inbox only",
    "noDestinations": "No configured destination",
    "newRuleSummary": "Choose an event and qualified sources",
    "nativeRuleSummary": "Choose a native device or helper",
    "rulesOne": "Rule",
    "notificationCountOne": "Notification",
    "eventsOne": "Event",
    "channelCount": "channels",
    "channelCountOne": "channel",
    "personCount": "assigned people",
    "personCountOne": "assigned person",
    "defaultCount": "default destinations",
    "defaultCountOne": "default destination",
    "testChannelCount": "test channels",
    "testChannelCountOne": "test channel",
    "heroTitle": "Smart Home Notifications",
    "heroDescription": "What needs attention at home, and which messages can reach you.",
    "setupNoRules": "Notification rules are not configured",
    "setupNoRulesDetail": "An empty inbox does not mean that event sources are being monitored. Choose qualified events to create your first rule.",
    "setupRulesDisabled": "All notification rules are disabled",
    "setupRulesDisabledDetail": "Existing rules are retained but cannot create ordinary incidents while disabled.",
    "setupDeliveryOff": "External delivery is not enabled",
    "setupDeliveryOffDetail": "The protected inbox remains available. Configure and explicitly approve recipients before sending messages.",
    "setupConfigure": "Configure notifications",
    "reloadDashboard": "Reload dashboard",
    "versionGuidanceTitle": "Older dashboard module is still loaded",
    "versionGuidanceDetail": "The installed backend version differs from this open browser tab. Save current edits and reload the dashboard before continuing.",
    "eventsHeroTitle": "Home Activity & Events",
    "eventsHeroDescription": "What actually happened, including events without notification rules.",
    "historyHeroTitle": "Notification History",
    "historyHeroDescription": "Follow incidents, acknowledgements, recovery and actual delivery status.",
    "settingsHeroTitle": "Notification Configuration",
    "settingsHeroDescription": "Choose sources, rules, recipients and channels. Test delivery before relying on it.",
    "heroAlt": "Resident checking a notification on a phone in the living room",
    "eventsHeroAlt": "Resident arriving home through the front doorway",
    "historyHeroAlt": "Resident reviewing past notifications on a tablet",
    "settingsHeroAlt": "Family choosing home notification preferences together",
    "lastNotifications": "Last notifications",
    "allDomains": "All domains",
    "allChannels": "All channels",
    "allTime": "All retained",
    "hour168": "7 days",
    "hour720": "30 days",
    "smartphones": "Smartphones",
    "tablets": "Tablets",
    "tvs": "TVs",
    "otherChannels": "Other channels",
    "eventTime": "Event time",
    "selectSourceRequired": "Select a source",
    "writeRejected": "Change rejected",
    "writeUncertain": "Save outcome unverified",
    "details": "Details",
    "publisherDiagnostics": "Publisher issues",
    "unsupported_entity_domain": "Unsupported entity type",
    "ambiguous_catalog": "Ambiguous catalog",
    "invalid_catalog": "Invalid catalog",
    "missing_origin": "Missing origin",
    "invalid_origin": "Invalid origin schema",
    "publisher_owner_mismatch": "Publisher ownership mismatch",
    "publisher_not_eligible": "Publisher not eligible",
    "publisher_unavailable": "Publisher unavailable",
    "duplicate_origin": "Duplicate event identity",
    "origin_not_qualified": "Origin not qualified",
    "publisher_binding_changed": "Publisher identity changed",
    "invalid_observation": "Invalid observation",
    "noRecentNotifications": "No notifications yet",
    "noEligibleChannels": "No approved compatible channels",
    "allEligible": "Select all eligible",
    "noHistory": "No notification history",
    "publisher_not_registered": "Publisher is not registered",
    "deliveryHistory": "Earlier delivery attempts",
    "selectNone": "Clear all",
    "allPersonsFuture": "All current and future people",
    "allChannelsFuture": "All current and future channels",
    "deliverySelection": "Delivery selection",
    "explicitChannels": "Explicit channels (existing policy)",
    "groupedRecipients": "People and channels",
    "excludeChannel": "Exclude channel",
    "customizeEvent": "Event-specific policy",
    "cancel": "Cancel",
    "recipientModeNote": "New destinations still need independent approval.",
    "eventPolicy": "Event policy",
    "ordinary": "Ordinary",
    "futureMembers": "Include future members",
    "technicalSettings": "Technical settings",
    "overrideModeConflict": "Choose a compatible event policy or change the common recipient mode.",
    "destinationManaged": "Managed in the Rule",
    "destinationPartial": "Some events",
    "mobile_push": "Mobile push",
    "excludeDevice": "Exclude device",
    "deliveryRoutes": "Delivery routes",
    "allCurrentMembers": "All current members",
    "allCurrentRoutes": "All current routes",
    "allFutureCapabilities": "All supported future capabilities",
    "allListedDevices": "All listed devices (including future routes)",
    "currentFuture": "Current and future",
    "currentRoutesOnly": "Select current routes only",
    "clearChannelSelection": "Clear channel selection",
    "routeApproval": "Approval required",
    "routeReview": "Review authorization",
    "routeReady": "Approved",
    "routeRecovery": "Review destinations in Home Assistant: Settings → Devices & services → Robotix Notifications → Configure → Technical settings → Delivery channels. Save or cancel the rule before leaving, then return and refresh. Future membership never authorizes delivery.",
    "noRoutesDiscovered": "No delivery destinations discovered",
    "routeCount": "ready / listed",
    "eventSelectionCount": "selected / available",
    "routeDevices": "Notification destinations",
    "routeServices": "Notification services",
    "routeOwner": "Domain delivery",
    "eventPolicyCount": "selected event groups",
    "routeNotCompatible": "Not eligible for the selected events",
    "savedRouteMembership": "Saved rule · current route membership",
    "savedMembershipNote": "Based on the saved configuration, not unsaved changes. Availability and compatibility do not guarantee delivery.",
    "eligibleRoutes": "Compatible approved routes",
    "explicitRoutes": "Explicitly selected routes",
    "noMemberRoutes": "No routes match the saved selection",
    "readTimeout": "The request took too long. Refresh to try again.",
    "routeNotReady": "Unavailable or not eligible",
    "inboxOff": "Inbox off (ordinary alerts)",
    "noConditions": "No conditions",
    "discardRuleDraft": "Save or cancel the rule before leaving."
  },
  "nl": {
    "notifications": "Meldingen",
    "inbox": "Inbox",
    "history": "Historiek",
    "settings": "Instellingen",
    "refresh": "Vernieuwen",
    "loading": "Laden…",
    "unavailable": "Niet beschikbaar",
    "denied": "Beheerderstoegang vereist",
    "disabled": "Schakel de optionele Notifications-card in",
    "empty": "Geen incidenten",
    "acknowledge": "Bevestigen",
    "acknowledged": "Bevestigd",
    "active": "Actief",
    "resolved": "Opgelost",
    "pulse": "Gebeurtenis",
    "protected": "Beschermd",
    "severity": "Prioriteit",
    "L1": "Informatie",
    "L2": "Melding",
    "L3": "Waarschuwing",
    "L4": "Kritiek",
    "rules": "Regels",
    "enabled": "Actief",
    "save": "Opslaan",
    "saved": "Opgeslagen en geverifieerd",
    "failed": "Wijziging niet bevestigd; vernieuw vóór een nieuwe poging",
    "more": "Meer incidenten beschikbaar",
    "noRules": "Geen regels ingesteld",
    "unknown": "Onbekende gebeurtenis",
    "actions": "Acties",
    "createRule": "Regel toevoegen",
    "deleteRule": "Regel verwijderen",
    "selectOrigin": "Kies gebeurtenis",
    "selectAssets": "Kies één of meer bronnen",
    "chooseAll": "Selecteer alle compatibele bronnen",
    "confirmDelete": "Deze regel verwijderen? Bestaande incidenten blijven behouden.",
    "nativeSource": "HA-toestel of helper",
    "nativeRule": "Statusregel toevoegen",
    "nativeEvent": "Alleen gebeurtenis registreren",
    "activeState": "Melden wanneer",
    "on": "Aan",
    "off": "Uit",
    "noNativeSources": "Geen beschikbare native statusbronnen",
    "channels": "Afleverkanalen",
    "allowChannel": "Aflevering toestaan",
    "delivery": "Aflevering",
    "pending": "In wachtrij",
    "submitting": "Wordt verzonden",
    "sent_unconfirmed": "Verzonden (ontvangst onbevestigd)",
    "failedDelivery": "Niet verzonden",
    "unknownDelivery": "Verzending onzeker",
    "cancelled": "Geannuleerd",
    "receipt_confirmed": "Ontvangst bevestigd",
    "retryDelivery": "Aflevering opnieuw proberen",
    "noChannels": "Geen native meldkanalen",
    "notify_service": "Legacy meldactie",
    "notify": "Native meldentiteit",
    "channelNote": "Kies de gewenste kanalen. Een native entiteit en legacy actie kunnen dezelfde ontvanger bereiken; selecteer er slechts één tenzij beide gewenst zijn.",
    "dynamicGroup": "Alle huidige en toekomstige compatibele bronnen",
    "exclusions": "Uitgesloten bronnen",
    "dynamicNote": "Niet-aangevinkte bronnen in deze selectie worden uitgesloten. Toekomstige compatibele bronnen worden opgenomen.",
    "delaySeconds": "Aanhoudende toestand (seconden)",
    "cooldownSeconds": "Wachttijd tussen meldingen (seconden)",
    "timingNote": "Beschermde gebeurtenissen worden nooit vertraagd of onderdrukt.",
    "tv": "TV",
    "audio": "Audio",
    "visual": "Visueel signaal",
    "owner_endpoint": "Domeinkanaal",
    "events": "Gebeurtenissen",
    "noEvents": "Geen waargenomen gebeurtenissen in dit tijdvenster",
    "eventCoverage": "Alleen waargenomen bronfeiten; historiek kan onvolledig zijn.",
    "liveOnly": "Recorder niet beschikbaar; alleen actuele waarnemingen.",
    "noEventSources": "Geen gekwalificeerde gebeurtenisbronnen",
    "moreEvents": "Meer gebeurtenissen beschikbaar",
    "destination": "Bestemming",
    "destinationNote": "Kies welke bestaande regels hier afleveren, of voeg een expliciete regel toe. Andere kanalen en broninstellingen blijven ongewijzigd.",
    "addDestination": "Hier afleveren",
    "removeDestination": "Hier niet meer afleveren",
    "destinationDisabled": "Bestemming niet beschikbaar of niet toegestaan",
    "createDestination": "Regel toevoegen en deze bestemming selecteren",
    "defaults": "Standaardbestemmingen",
    "inherit": "Gebruik standaardkanalen en prioriteiten (geen selectie = alle standaardkanalen)",
    "defaultNote": "Toestemming en standaardselectie zijn apart. Regels met overerving volgen deze lijst; expliciete regels niet.",
    "inherited": "Overgenomen van standaardinstellingen",
    "groupFilter": "Filter voor toekomstige groepsleden (optioneel)",
    "groupAll": "Alle compatibele assets",
    "group": "Groep",
    "capability": "Functie",
    "location": "Locatie",
    "activation": "Activatievoorwaarden",
    "presence": "Aanwezigheid",
    "anyPresence": "Elke aanwezigheid",
    "someoneHome": "Iemand thuis",
    "nobodyHome": "Niemand thuis",
    "persons": "Personen",
    "window": "Lokaal tijdvenster",
    "start": "Start",
    "end": "Einde",
    "days": "Dagen",
    "stateCondition": "Statusvoorwaarde",
    "anyState": "Elke status",
    "equals": "Is gelijk aan",
    "activationNote": "Onbekende waarden activeren geen gewone melding. Beschermde meldingen blijven onafhankelijk.",
    "observedFacts": "Waargenomen feiten",
    "eventWindow": "Historiekperiode",
    "hour1": "1 uur",
    "hour6": "6 uur",
    "hour24": "24 uur",
    "unacknowledged": "Niet bevestigd",
    "groupFilterNote": "Een van de gekozen filters moet overeenkomen. Geen filters betekent alle compatibele assets.",
    "groupAdditions": "Expliciete toevoegingen",
    "deliveryPolicy": "Afleverprofiel",
    "deliveryMaster": "Externe aflevering inschakelen",
    "normal": "Normaal",
    "quiet": "Stille uren",
    "away": "Afwezig",
    "recipient": "Ontvanger",
    "unassignedRecipient": "Gedeeld of niet toegewezen",
    "defaultMinimum": "Standaard minimumprioriteit",
    "quietMinimum": "Minimumprioriteit tijdens stille uren",
    "quietBlocked": "Niet afleveren",
    "awayAllowed": "Afleveren bij afwezigheid",
    "deliveryPolicyNote": "Inbox blijft onafhankelijk. Expliciete bestemmingen omzeilen alleen de standaardminimumprioriteit; profiel en toestemming blijven gelden.",
    "allowActions": "Interactieve notificaties voor een gekoppelde beheerder toestaan",
    "allowFinancialContext": "Financiële berichtdetails op deze bestemming toestaan (controleer wie ze kan zien)",
    "actionOutcome": "Actieresultaat",
    "actionConfirmed": "Bevestigd door eigenaar",
    "actionRejected": "Geweigerd door eigenaar",
    "actionUnknown": "Actie niet geverifieerd",
    "actionSubmitting": "Actie wordt uitgevoerd",
    "messageContext": "Notificatie-inhoud",
    "ruleName": "Naam van de rule",
    "customMessage": "Eigen bericht",
    "contextNote": "Optionele tekstvelden: {asset}, {location}, {time}, {state}, {duration}, {presence}. Alleen gekozen gekwalificeerde context wordt opgenomen.",
    "time": "Tijd",
    "state": "Status",
    "duration": "Duur",
    "related_assets": "Gerelateerde assets",
    "relatedSelection": "Selecteer gerelateerde assets (geen selectie = alle door de eigenaar aangeboden context)",
    "winnerRouting": "Overlappende regels: beschermd, expliciete asset, dan hoogste prioriteit en stabiele regel-ID.",
    "migrationHold": "Geïmporteerde voorkeuren blijven behouden. Externe aflevering blijft uit tot de migratie is geaccepteerd.",
    "unknownAcknowledgement": "Bevestiging onbekend",
    "importedHistory": "Geïmporteerde historiek — aflevering kan niet worden herhaald",
    "showInbox": "Toon in inbox",
    "eventSourceLimit": "Bronlimiet bereikt; selecteer een kleinere context voor meer volledige bronfeiten.",
    "snapshot": "Momentopname",
    "clip": "Videofragment",
    "openMedia": "Media openen",
    "mediaUnavailable": "Media niet beschikbaar of toegang geweigerd",
    "mediaResolving": "Media ophalen…",
    "nativeContext": "Geselecteerde native statussen (gedeeld met gekozen bestemmingen)",
    "limitedAccess": "Alleen brongegevens die je mag zien. Privédetails en beheer zijn uitgesloten.",
    "sourceUnavailable": "Geen momenteel beschikbare notificatiebronnen",
    "partialSources": "Sommige notificatiebronnen zijn niet beschikbaar",
    "deliveryAttention": "Aflevering vraagt aandacht",
    "latestEvent": "Net gebeurd",
    "pages": "Pagina's",
    "previousPage": "Vorige pagina",
    "nextPage": "Volgende pagina",
    "emptyPage": "Geen resultaten op deze pagina",
    "available": "Beschikbaar",
    "approved": "Goedgekeurd",
    "testDelivery": "Test verzenden",
    "testNote": "Test één kanaal met het huidige afleverbeleid. Controleer de ontvangst op het toestel; er wordt geen incident aangemaakt.",
    "lastTest": "Laatste test",
    "confirmTest": "Een testmelding naar deze bestemming verzenden?",
    "testInbox": "Inbox testen",
    "inboxTest": "Inbox-testmelding",
    "inboxTestNote": "Dit is een test, geen incident. Geen externe aflevering.",
    "testRecorded": "Testresultaat opgeslagen",
    "testBlocked": "Het huidige afleverprofiel laat deze test niet toe.",
    "overview": "Overzicht",
    "whatNotify": "Waarover wil ik meldingen?",
    "recipientSettings": "Ontvangers & kanalen",
    "discoverChannels": "Beschikbare kanalen instellen",
    "defaultDestination": "Standaardbestemming",
    "advanced": "Geavanceerde instellingen",
    "attention": "Vraagt aandacht",
    "notificationCount": "Meldingen",
    "versionMismatch": "Geladen versie verschilt van backend",
    "backendUnknown": "Backendversie niet beschikbaar",
    "noConfiguredChannels": "Geen kanalen ingesteld",
    "assetGroup": "Assetgroep",
    "ruleRecipients": "Wie ontvangt dit?",
    "ruleDetails": "Geavanceerde regelinstellingen",
    "addDomainRule": "Melding toevoegen",
    "groupRule": "Gedeelde regel",
    "selectEvent": "Kies waarover je een melding wilt",
    "householdSettings": "Woninginstellingen",
    "domainSettings": "Domeininstellingen",
    "allNotifications": "Alle meldingen",
    "editRule": "Regel bewerken",
    "cancelEdit": "Bewerken annuleren",
    "notificationTests": "Meldingstests",
    "profileSummary": "Normaal · Stille uren · Afwezig",
    "recipientSummary": "Ontvangers en ingestelde bestemmingen",
    "defaultSummary": "Standaardbestemmingen en prioriteitsvoorkeuren",
    "testSummary": "Inbox en ingestelde bestemmingen",
    "activeCount": "actief",
    "notificationProfile": "Meldingsprofiel",
    "deliveryIssues": "Afleverproblemen",
    "inboxOnly": "Alleen inbox",
    "noDestinations": "Geen ingestelde bestemming",
    "newRuleSummary": "Kies een gebeurtenis en gekwalificeerde bronnen",
    "nativeRuleSummary": "Kies een natief apparaat of helper",
    "rulesOne": "Regel",
    "notificationCountOne": "Melding",
    "eventsOne": "Gebeurtenis",
    "channelCount": "kanalen",
    "channelCountOne": "kanaal",
    "personCount": "toegewezen personen",
    "personCountOne": "toegewezen persoon",
    "defaultCount": "standaardbestemmingen",
    "defaultCountOne": "standaardbestemming",
    "testChannelCount": "testkanalen",
    "testChannelCountOne": "testkanaal",
    "heroTitle": "Slimme woningmeldingen",
    "heroDescription": "Wat thuis aandacht vraagt en welke berichten je kunnen bereiken.",
    "setupNoRules": "Er zijn nog geen meldingsregels ingesteld",
    "setupNoRulesDetail": "Een lege inbox betekent niet dat gebeurtenisbronnen bewaakt worden. Kies gekwalificeerde gebeurtenissen voor je eerste regel.",
    "setupRulesDisabled": "Alle meldingsregels zijn uitgeschakeld",
    "setupRulesDisabledDetail": "Bestaande regels blijven behouden, maar maken geen gewone incidenten aan zolang ze uitgeschakeld zijn.",
    "setupDeliveryOff": "Externe aflevering is niet ingeschakeld",
    "setupDeliveryOffDetail": "De beschermde inbox blijft beschikbaar. Configureer en keur ontvangers expliciet goed voordat berichten worden verstuurd.",
    "setupConfigure": "Meldingen instellen",
    "reloadDashboard": "Dashboard opnieuw laden",
    "versionGuidanceTitle": "Een oudere dashboardmodule is nog geladen",
    "versionGuidanceDetail": "De geïnstalleerde backendversie verschilt van deze browsertab. Bewaar eventuele wijzigingen en laad het dashboard opnieuw.",
    "eventsHeroTitle": "Woningactiviteit en gebeurtenissen",
    "eventsHeroDescription": "Wat werkelijk gebeurde, ook zonder ingestelde notificatieregel.",
    "historyHeroTitle": "Meldingenhistoriek",
    "historyHeroDescription": "Volg incidenten, bevestigingen, herstel en de werkelijke afleverstatus.",
    "settingsHeroTitle": "Meldingen instellen",
    "settingsHeroDescription": "Kies bronnen, regels, ontvangers en kanalen. Test de aflevering voordat je erop vertrouwt.",
    "heroAlt": "Bewoner bekijkt een melding op de telefoon in de woonkamer",
    "eventsHeroAlt": "Bewoner komt thuis via de voordeur",
    "historyHeroAlt": "Bewoner bekijkt eerdere meldingen op een tablet",
    "settingsHeroAlt": "Gezin kiest samen welke meldingen in huis belangrijk zijn",
    "lastNotifications": "Laatste meldingen",
    "allDomains": "Alle domeinen",
    "allChannels": "Alle kanalen",
    "allTime": "Volledige historiek",
    "hour168": "7 dagen",
    "hour720": "30 dagen",
    "smartphones": "Smartphones",
    "tablets": "Tablets",
    "tvs": "Tv's",
    "otherChannels": "Andere kanalen",
    "eventTime": "Gebeurtenistijd",
    "selectSourceRequired": "Selecteer een bron",
    "writeRejected": "Wijziging geweigerd",
    "writeUncertain": "Opslag niet geverifieerd",
    "details": "Details",
    "publisherDiagnostics": "Publisherproblemen",
    "unsupported_entity_domain": "Niet-ondersteund entiteitstype",
    "ambiguous_catalog": "Dubbelzinnige catalogus",
    "invalid_catalog": "Ongeldige catalogus",
    "missing_origin": "Ontbrekende eventbron",
    "invalid_origin": "Ongeldig eventschema",
    "publisher_owner_mismatch": "Publisher komt niet overeen met eigenaar",
    "publisher_not_eligible": "Publisher niet geschikt",
    "publisher_unavailable": "Publisher niet beschikbaar",
    "duplicate_origin": "Dubbele eventidentiteit",
    "origin_not_qualified": "Eventbron niet gekwalificeerd",
    "publisher_binding_changed": "Publisheridentiteit gewijzigd",
    "invalid_observation": "Ongeldige observatie",
    "noRecentNotifications": "Nog geen meldingen",
    "noEligibleChannels": "Geen goedgekeurde compatibele kanalen",
    "allEligible": "Selecteer alle beschikbare kanalen",
    "noHistory": "Geen meldingshistoriek",
    "publisher_not_registered": "Publisher is niet geregistreerd",
    "deliveryHistory": "Eerdere afleverpogingen",
    "selectNone": "Alles wissen",
    "allPersonsFuture": "Alle huidige en toekomstige personen",
    "allChannelsFuture": "Alle huidige en toekomstige kanalen",
    "deliverySelection": "Afleverselectie",
    "explicitChannels": "Expliciete kanalen (bestaand beleid)",
    "groupedRecipients": "Personen en kanalen",
    "excludeChannel": "Kanaal uitsluiten",
    "customizeEvent": "Eventspecifiek beleid",
    "cancel": "Annuleren",
    "recipientModeNote": "Nieuwe bestemmingen vereisen nog steeds afzonderlijke toestemming.",
    "eventPolicy": "Eventbeleid",
    "ordinary": "Gewoon",
    "futureMembers": "Toekomstige leden opnemen",
    "technicalSettings": "Technische instellingen",
    "overrideModeConflict": "Kies een compatibel eventbeleid of wijzig de gemeenschappelijke ontvangerselectie.",
    "destinationManaged": "Beheerd in de regel",
    "destinationPartial": "Enkele events",
    "mobile_push": "Mobiele push",
    "excludeDevice": "Toestel uitsluiten",
    "deliveryRoutes": "Afleverroutes",
    "allCurrentMembers": "Alle huidige leden",
    "allCurrentRoutes": "Alle huidige routes",
    "allFutureCapabilities": "Alle ondersteunde toekomstige capaciteiten",
    "allListedDevices": "Alle getoonde toestellen (ook toekomstige routes)",
    "currentFuture": "Huidig en toekomstig",
    "currentRoutesOnly": "Alleen huidige routes selecteren",
    "clearChannelSelection": "Kanaalselectie wissen",
    "routeApproval": "Goedkeuring vereist",
    "routeReview": "Autorisatie herzien",
    "routeReady": "Goedgekeurd",
    "routeRecovery": "Beheer bestemmingen in Home Assistant: Instellingen → Apparaten en diensten → Robotix Notifications → Configureren → Technische instellingen → Leveringskanalen. Sla de regel op of annuleer voor je vertrekt; keer daarna terug en vernieuw. Toekomstig lidmaatschap geeft geen toestemming voor levering.",
    "noRoutesDiscovered": "Geen leveringsbestemmingen gevonden",
    "routeCount": "gereed / getoond",
    "eventSelectionCount": "geselecteerd / beschikbaar",
    "routeDevices": "Meldingsbestemmingen",
    "routeServices": "Meldingsdiensten",
    "routeOwner": "Domeinlevering",
    "eventPolicyCount": "geselecteerde gebeurtenisgroepen",
    "routeNotCompatible": "Niet geschikt voor de geselecteerde gebeurtenissen",
    "savedRouteMembership": "Opgeslagen regel · huidig routelidmaatschap",
    "savedMembershipNote": "Op basis van de opgeslagen configuratie, niet van wijzigingen die nog niet zijn opgeslagen. Beschikbaarheid en compatibiliteit garanderen geen levering.",
    "eligibleRoutes": "Compatibele goedgekeurde routes",
    "explicitRoutes": "Expliciet geselecteerde routes",
    "noMemberRoutes": "Geen routes voldoen aan de opgeslagen selectie",
    "readTimeout": "De aanvraag duurt te lang. Vernieuw om opnieuw te proberen.",
    "routeNotReady": "Niet beschikbaar of niet geschikt",
    "inboxOff": "Inbox uit (gewone meldingen)",
    "noConditions": "Geen voorwaarden",
    "discardRuleDraft": "Sla de regel op of annuleer voor je vertrekt."
  },
  "fr": {
    "notifications": "Notifications",
    "inbox": "Boîte de réception",
    "history": "Historique",
    "settings": "Paramètres",
    "refresh": "Actualiser",
    "loading": "Chargement…",
    "unavailable": "Indisponible",
    "denied": "Accès administrateur requis",
    "disabled": "Activez la carte Notifications facultative",
    "empty": "Aucun incident",
    "acknowledge": "Accuser réception",
    "acknowledged": "Accusé",
    "active": "Actif",
    "resolved": "Résolu",
    "pulse": "Événement",
    "protected": "Protégé",
    "severity": "Priorité",
    "L1": "Information",
    "L2": "Avis",
    "L3": "Avertissement",
    "L4": "Critique",
    "rules": "Règles",
    "enabled": "Activé",
    "save": "Enregistrer",
    "saved": "Enregistré et vérifié",
    "failed": "Modification non confirmée ; actualisez avant de réessayer",
    "more": "Autres incidents disponibles",
    "noRules": "Aucune règle configurée",
    "unknown": "Événement inconnu",
    "actions": "Actions",
    "createRule": "Ajouter une règle",
    "deleteRule": "Supprimer la règle",
    "selectOrigin": "Sélectionner un événement",
    "selectAssets": "Choisir une ou plusieurs sources",
    "chooseAll": "Sélectionner toutes les sources compatibles",
    "confirmDelete": "Supprimer cette règle ? Les incidents existants seront conservés.",
    "nativeSource": "Appareil ou assistant HA",
    "nativeRule": "Ajouter une règle d’état",
    "nativeEvent": "Enregistrer uniquement l’événement",
    "activeState": "Alerter lorsque",
    "on": "Activé",
    "off": "Désactivé",
    "noNativeSources": "Aucune source d’état native disponible",
    "channels": "Canaux de diffusion",
    "allowChannel": "Autoriser la diffusion",
    "delivery": "Diffusion",
    "pending": "En attente",
    "submitting": "En cours d’envoi",
    "sent_unconfirmed": "Envoyé (réception non confirmée)",
    "failedDelivery": "Non envoyé",
    "unknownDelivery": "Envoi incertain",
    "cancelled": "Annulé",
    "receipt_confirmed": "Réception confirmée",
    "retryDelivery": "Réessayer la diffusion",
    "noChannels": "Aucun canal natif",
    "notify_service": "Action de notification héritée",
    "notify": "Entité de notification native",
    "channelNote": "Choisissez les canaux souhaités. Une entité native et une action héritée peuvent atteindre le même destinataire ; n’en choisissez qu’un sauf intention contraire.",
    "dynamicGroup": "Toutes les sources compatibles actuelles et futures",
    "exclusions": "Sources exclues",
    "dynamicNote": "Les sources non cochées sont exclues. Les futures sources compatibles sont incluses.",
    "delaySeconds": "Durée continue (secondes)",
    "cooldownSeconds": "Délai entre alertes (secondes)",
    "timingNote": "Les événements protégés ne sont jamais retardés ni supprimés.",
    "tv": "TV",
    "audio": "Audio",
    "visual": "Signal visuel",
    "owner_endpoint": "Canal du domaine",
    "events": "Événements",
    "noEvents": "Aucun événement observé dans cette période",
    "eventCoverage": "Observations sources uniquement ; historique potentiellement incomplet.",
    "liveOnly": "Recorder indisponible ; observations actuelles uniquement.",
    "noEventSources": "Aucune source d’événements qualifiée",
    "moreEvents": "Autres événements observés disponibles",
    "destination": "Destination",
    "destinationNote": "Choisissez les règles existantes qui livrent ici, ou ajoutez une règle explicite. Les autres canaux et paramètres sources restent inchangés.",
    "addDestination": "Diffuser ici",
    "removeDestination": "Ne plus diffuser ici",
    "destinationDisabled": "Destination indisponible ou non autorisée",
    "createDestination": "Ajouter la règle et choisir cette destination",
    "defaults": "Destinations par défaut",
    "inherit": "Utiliser les canaux et priorités par défaut (aucune sélection = tous les canaux par défaut)",
    "defaultNote": "L’autorisation et la sélection par défaut sont distinctes. Seules les règles avec héritage suivent cette liste.",
    "inherited": "Hérité des valeurs par défaut",
    "groupFilter": "Filtre des futurs membres (facultatif)",
    "groupAll": "Tous les actifs compatibles",
    "group": "Groupe",
    "capability": "Fonction",
    "location": "Lieu",
    "activation": "Conditions d’activation",
    "presence": "Présence",
    "anyPresence": "Toute présence",
    "someoneHome": "Quelqu’un à domicile",
    "nobodyHome": "Personne à domicile",
    "persons": "Personnes",
    "window": "Plage horaire locale",
    "start": "Début",
    "end": "Fin",
    "days": "Jours",
    "stateCondition": "Condition d’état",
    "anyState": "Tout état",
    "equals": "Égal à",
    "activationNote": "Les valeurs inconnues n’activent pas les alertes ordinaires. Les alertes protégées restent indépendantes.",
    "observedFacts": "Faits observés",
    "eventWindow": "Période historique",
    "hour1": "1 heure",
    "hour6": "6 heures",
    "hour24": "24 heures",
    "unacknowledged": "Non confirmés",
    "groupFilterNote": "Un filtre sélectionné suffit. Sans filtre, tous les actifs compatibles sont inclus.",
    "groupAdditions": "Ajouts explicites",
    "deliveryPolicy": "Profil de diffusion",
    "deliveryMaster": "Activer la diffusion externe",
    "normal": "Normal",
    "quiet": "Heures calmes",
    "away": "Absent",
    "recipient": "Destinataire",
    "unassignedRecipient": "Partagé ou non attribué",
    "defaultMinimum": "Priorité minimale par défaut",
    "quietMinimum": "Priorité minimale en heures calmes",
    "quietBlocked": "Ne pas diffuser",
    "awayAllowed": "Autoriser la diffusion en absence",
    "deliveryPolicyNote": "La boîte de réception reste indépendante. Les destinations explicites contournent uniquement la priorité minimale par défaut ; profil et consentement restent applicables.",
    "allowActions": "Autoriser les notifications interactives pour un administrateur associé",
    "allowFinancialContext": "Autoriser les détails financiers sur cette destination (vérifiez qui peut les voir)",
    "actionOutcome": "Résultat de l’action",
    "actionConfirmed": "Confirmé par le propriétaire",
    "actionRejected": "Refusé par le propriétaire",
    "actionUnknown": "Action non vérifiée",
    "actionSubmitting": "Action en cours",
    "messageContext": "Contenu de notification",
    "ruleName": "Nom de la règle",
    "customMessage": "Message personnalisé",
    "contextNote": "Champs facultatifs : {asset}, {location}, {time}, {state}, {duration}, {presence}. Seul le contexte qualifié sélectionné est inclus.",
    "time": "Heure",
    "state": "État",
    "duration": "Durée",
    "related_assets": "Actifs associés",
    "relatedSelection": "Sélectionner les actifs associés (aucune sélection = tout le contexte déclaré par le propriétaire)",
    "winnerRouting": "Règles superposées : protection, actif explicite, priorité la plus élevée puis identifiant stable.",
    "migrationHold": "Les préférences importées sont conservées. La diffusion externe reste désactivée jusqu’à l’acceptation de la migration.",
    "unknownAcknowledgement": "Acquittement inconnu",
    "importedHistory": "Historique importé — la diffusion ne peut pas être répétée",
    "showInbox": "Afficher dans la boîte de réception",
    "eventSourceLimit": "Limite de sources atteinte ; sélectionnez un périmètre plus restreint.",
    "snapshot": "Instantané",
    "clip": "Extrait vidéo",
    "openMedia": "Ouvrir le média",
    "mediaUnavailable": "Média indisponible ou accès refusé",
    "mediaResolving": "Résolution du média…",
    "nativeContext": "États natifs sélectionnés (partagés avec les destinations choisies)",
    "limitedAccess": "Uniquement les faits des sources autorisées. Les détails privés et la gestion sont exclus.",
    "sourceUnavailable": "Aucune source de notification disponible",
    "partialSources": "Certaines sources sont indisponibles",
    "deliveryAttention": "Livraison à vérifier",
    "latestEvent": "Dernier événement",
    "pages": "Pages",
    "previousPage": "Page précédente",
    "nextPage": "Page suivante",
    "emptyPage": "Aucun résultat sur cette page",
    "available": "Disponible",
    "approved": "Autorisé",
    "testDelivery": "Envoyer un test",
    "testNote": "Tester un canal selon la politique actuelle. Vérifiez la réception sur la destination ; aucun incident n’est créé.",
    "lastTest": "Dernier test",
    "confirmTest": "Envoyer une notification de test à cette destination ?",
    "testInbox": "Tester la boîte de réception",
    "inboxTest": "Message de test de la boîte de réception",
    "inboxTestNote": "Ceci est un test, pas un incident. Aucune diffusion externe.",
    "testRecorded": "Résultat du test enregistré",
    "testBlocked": "Le profil de diffusion actuel ne permet pas ce test.",
    "overview": "Aperçu",
    "whatNotify": "Quelles notifications recevoir ?",
    "recipientSettings": "Destinataires et canaux",
    "discoverChannels": "Canaux disponibles à configurer",
    "defaultDestination": "Destination par défaut",
    "advanced": "Paramètres avancés",
    "attention": "À surveiller",
    "notificationCount": "Notifications",
    "versionMismatch": "Version chargée différente du backend",
    "backendUnknown": "Version backend indisponible",
    "noConfiguredChannels": "Aucun canal configuré",
    "assetGroup": "Groupe d’équipements",
    "ruleRecipients": "Qui reçoit cette notification ?",
    "ruleDetails": "Paramètres avancés de la règle",
    "addDomainRule": "Ajouter une notification",
    "groupRule": "Règle partagée",
    "selectEvent": "Choisissez les événements à notifier",
    "householdSettings": "Paramètres du foyer",
    "domainSettings": "Paramètres des domaines",
    "allNotifications": "Toutes les notifications",
    "editRule": "Modifier la règle",
    "cancelEdit": "Annuler la modification",
    "notificationTests": "Tests de notification",
    "profileSummary": "Normal · Heures calmes · Absent",
    "recipientSummary": "Destinataires et destinations configurées",
    "defaultSummary": "Destinations par défaut et préférences de priorité",
    "testSummary": "Boîte de réception et destinations configurées",
    "activeCount": "actif",
    "notificationProfile": "Profil de notification",
    "deliveryIssues": "Problèmes de livraison",
    "inboxOnly": "Boîte de réception uniquement",
    "noDestinations": "Aucune destination configurée",
    "newRuleSummary": "Choisir un événement et des sources qualifiées",
    "nativeRuleSummary": "Choisir un appareil ou assistant natif",
    "rulesOne": "Règle",
    "notificationCountOne": "Notification",
    "eventsOne": "Événement",
    "channelCount": "canaux",
    "channelCountOne": "canal",
    "personCount": "personnes attribuées",
    "personCountOne": "personne attribuée",
    "defaultCount": "destinations par défaut",
    "defaultCountOne": "destination par défaut",
    "testChannelCount": "canaux de test",
    "testChannelCountOne": "canal de test",
    "heroTitle": "Notifications de la maison connectée",
    "heroDescription": "Les événements du domicile qui demandent attention et les messages qui peuvent vous parvenir.",
    "setupNoRules": "Aucune règle de notification configurée",
    "setupNoRulesDetail": "Une boîte vide ne prouve pas que les sources d’événements sont surveillées. Choisissez des événements qualifiés pour créer une règle.",
    "setupRulesDisabled": "Toutes les règles sont désactivées",
    "setupRulesDisabledDetail": "Les règles restent enregistrées mais ne génèrent pas d’incidents ordinaires tant qu’elles sont désactivées.",
    "setupDeliveryOff": "La diffusion externe n’est pas activée",
    "setupDeliveryOffDetail": "La boîte de réception protégée reste disponible. Configurez et approuvez explicitement les destinataires avant l’envoi.",
    "setupConfigure": "Configurer les notifications",
    "reloadDashboard": "Recharger le tableau de bord",
    "versionGuidanceTitle": "Un ancien module est encore chargé",
    "versionGuidanceDetail": "La version du backend installé diffère de celle de cet onglet. Enregistrez vos modifications et rechargez le tableau de bord.",
    "eventsHeroTitle": "Activité et événements du domicile",
    "eventsHeroDescription": "Les faits réellement observés, même sans règle de notification.",
    "historyHeroTitle": "Historique des notifications",
    "historyHeroDescription": "Suivez les incidents, accusés de réception, rétablissements et états de diffusion.",
    "settingsHeroTitle": "Configuration des notifications",
    "settingsHeroDescription": "Choisissez les sources, règles, destinataires et canaux. Testez la diffusion avant d’y compter.",
    "heroAlt": "Une personne consulte une notification sur son téléphone au salon",
    "eventsHeroAlt": "Une personne rentre à la maison par la porte d'entrée",
    "historyHeroAlt": "Une personne consulte les anciennes notifications sur une tablette",
    "settingsHeroAlt": "Une famille choisit ensemble les préférences de notification du domicile",
    "lastNotifications": "Dernières notifications",
    "allDomains": "Tous les domaines",
    "allChannels": "Tous les canaux",
    "allTime": "Tout l’historique",
    "hour168": "7 jours",
    "hour720": "30 jours",
    "smartphones": "Smartphones",
    "tablets": "Tablettes",
    "tvs": "Téléviseurs",
    "otherChannels": "Autres canaux",
    "eventTime": "Heure de l’événement",
    "selectSourceRequired": "Sélectionnez une source",
    "writeRejected": "Modification refusée",
    "writeUncertain": "Enregistrement non vérifié",
    "details": "Détails",
    "publisherDiagnostics": "Problèmes de publication",
    "unsupported_entity_domain": "Type d’entité non pris en charge",
    "ambiguous_catalog": "Catalogue ambigu",
    "invalid_catalog": "Catalogue invalide",
    "missing_origin": "Source manquante",
    "invalid_origin": "Schéma de source invalide",
    "publisher_owner_mismatch": "Propriétaire de publication incompatible",
    "publisher_not_eligible": "Publication non admissible",
    "publisher_unavailable": "Publication indisponible",
    "duplicate_origin": "Identité d’événement en double",
    "origin_not_qualified": "Source non qualifiée",
    "publisher_binding_changed": "Identité de publication modifiée",
    "invalid_observation": "Observation invalide",
    "noRecentNotifications": "Aucune notification",
    "noEligibleChannels": "Aucun canal compatible autorisé",
    "allEligible": "Sélectionner tous les canaux admissibles",
    "noHistory": "Aucun historique de notification",
    "publisher_not_registered": "Publication non enregistrée",
    "deliveryHistory": "Tentatives précédentes",
    "selectNone": "Tout désélectionner",
    "allPersonsFuture": "Toutes les personnes actuelles et futures",
    "allChannelsFuture": "Tous les canaux actuels et futurs",
    "deliverySelection": "Sélection des destinations",
    "explicitChannels": "Canaux explicites (politique existante)",
    "groupedRecipients": "Personnes et canaux",
    "excludeChannel": "Exclure le canal",
    "customizeEvent": "Politique spécifique à l’événement",
    "cancel": "Annuler",
    "recipientModeNote": "Les nouvelles destinations nécessitent toujours une autorisation distincte.",
    "eventPolicy": "Politique de l’événement",
    "ordinary": "Ordinaire",
    "futureMembers": "Inclure les futurs membres",
    "technicalSettings": "Paramètres techniques",
    "overrideModeConflict": "Choisissez une politique compatible ou modifiez les destinataires communs.",
    "destinationManaged": "Géré dans la règle",
    "destinationPartial": "Certains événements",
    "mobile_push": "Notification mobile",
    "excludeDevice": "Exclure l’appareil",
    "deliveryRoutes": "Routes de livraison",
    "allCurrentMembers": "Tous les membres actuels",
    "allCurrentRoutes": "Toutes les routes actuelles",
    "allFutureCapabilities": "Toutes les capacités futures prises en charge",
    "allListedDevices": "Tous les appareils affichés (routes futures incluses)",
    "currentFuture": "Actuels et futurs",
    "currentRoutesOnly": "Sélectionner uniquement les routes actuelles",
    "clearChannelSelection": "Effacer la sélection des canaux",
    "routeApproval": "Autorisation requise",
    "routeReview": "Revoir l’autorisation",
    "routeReady": "Autorisé",
    "routeRecovery": "Gérez les destinations dans Home Assistant : Paramètres → Appareils et services → Robotix Notifications → Configurer → Paramètres techniques → Canaux de livraison. Enregistrez ou annulez la règle avant de quitter, puis revenez et actualisez. L’appartenance future n’autorise pas la livraison.",
    "noRoutesDiscovered": "Aucune destination de livraison découverte",
    "routeCount": "prêtes / affichées",
    "eventSelectionCount": "sélectionnés / disponibles",
    "routeDevices": "Destinations de notification",
    "routeServices": "Services de notification",
    "routeOwner": "Livraison du domaine",
    "eventPolicyCount": "groupes d’événements sélectionnés",
    "routeNotCompatible": "Non admissible pour les événements sélectionnés",
    "savedRouteMembership": "Règle enregistrée · routes actuellement associées",
    "savedMembershipNote": "Selon la configuration enregistrée, hors modifications non enregistrées. La disponibilité et la compatibilité ne garantissent pas la livraison.",
    "eligibleRoutes": "Routes compatibles et autorisées",
    "explicitRoutes": "Routes sélectionnées explicitement",
    "noMemberRoutes": "Aucune route ne correspond à la sélection enregistrée",
    "readTimeout": "La demande prend trop de temps. Actualisez pour réessayer.",
    "routeNotReady": "Indisponible ou non admissible",
    "inboxOff": "Boîte désactivée (alertes ordinaires)",
    "noConditions": "Aucune condition",
    "discardRuleDraft": "Enregistrez ou annulez la règle avant de quitter."
  }
};
const NOTIFY_URL=import.meta.url;
const NOTIFY_CSS=".notify-list{display:grid;gap:var(--rhi-space-3)}.notify-settings-section{display:grid;gap:var(--rhi-space-2);padding:var(--rhi-space-3) 0;border-bottom:1px solid var(--rhi-color-line)}.notify-settings-section>h3{margin:0}.notify-default-row{display:flex;gap:var(--rhi-space-2);align-items:center;justify-content:space-between}.notify-default-row span{overflow-wrap:anywhere}.notify-rule{display:flex;flex-wrap:wrap;gap:var(--rhi-space-3);align-items:center}.notify-rule-row{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:var(--rhi-space-2);padding:var(--rhi-space-2) 0;border-bottom:1px solid var(--rhi-color-line)}.notify-rule-row small{display:block;color:var(--rhi-color-text);overflow-wrap:anywhere}.notify-rule-row .notify-rule{grid-column:1/-1}.notify-rule-row strong{overflow-wrap:anywhere}.notify-rule select{font:inherit;min-height:var(--rhi-control-h);color:var(--rhi-color-text);background:var(--rhi-color-surface);border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-sm)}\n/* Standalone composition uses pinned Core primitives; embedded views retain their layout. */\n.notify-standalone .rhiUxPageContent{gap:12px}\n.notify-standalone .notify-list{gap:10px}\n.notify-standalone .rhiUxDomainDisclosureIdentity>strong{font-size:16px}\n.notify-standalone .rhiUxDomainDisclosureValue[data-severity=\"warning\"],.notify-standalone .rhiUxDomainDisclosureValue[data-severity=\"error\"]{border-radius:20px;padding:4px 8px;background:#fff0d5}\n.notify-standalone .rhiUxDomainDisclosureValue[data-severity=\"error\"]{background:#fce4e4}\n.notify-standalone .notify-household{border:1px solid var(--rhi-color-line);border-radius:10px;overflow:hidden}\n.notify-standalone .notify-household .notify-settings-section{display:block;padding:0;border:0}\n.notify-standalone .notify-household .notify-settings-section+.notify-settings-section{border-top:1px solid var(--rhi-color-line)}\n.notify-standalone .notify-household .notify-settings-section>div>details{border:0;border-radius:0}\n.notify-standalone .notify-household .notify-settings-section>div>details>summary{min-height:54px;padding:9px 12px}\n.notify-standalone .notify-settings-title{font-size:18px;margin:0}\n.notify-standalone .notify-rule-row{padding:9px 8px;gap:10px}\n.notify-standalone .notify-rule-row small{color:var(--rhi-color-muted)}\n.notify-standalone .notify-incident-row{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;gap:8px;padding:10px 8px;border:0;border-radius:0;box-shadow:none;background:transparent;border-bottom:1px solid var(--rhi-color-line-soft)}\n.notify-standalone .notify-incident-row .rhiUxAssetIdentity{grid-template-columns:auto minmax(0,1fr);gap:8px}\n.notify-standalone .notify-incident-row .rhiUxAssetIdentityCopy h2{font-size:15px;overflow-wrap:anywhere}\n.notify-standalone .notify-incident-row .rhiUxAssetIdentityCopy p{font-size:12px}\n.notify-standalone .notify-incident-row .notify-incident-meta{display:flex;flex-wrap:wrap;align-items:center;gap:5px;font-size:12px;color:var(--rhi-color-muted)}\n.notify-standalone .notify-severity{border-radius:20px;padding:4px 8px;background:var(--rhi-color-primary-soft);color:var(--rhi-color-primary);font-weight:600}\n.notify-standalone .notify-severity[data-level=\"L3\"]{background:#fff0d5;color:#986100}\n.notify-standalone .notify-severity[data-level=\"L4\"]{background:#fce4e4;color:var(--rhi-color-error)}\n.notify-standalone .notify-incident-row .rhiUxQuickActionBar{border:0;padding:0;background:none;box-shadow:none;min-width:0}\n.notify-standalone .notify-incident-row .rhiUxQuickActionBar>small{display:none}\n.notify-standalone .notify-incident-row .rhiUxQuickActionBar button{background:var(--rhi-color-surface);border:1px solid var(--rhi-color-line);color:var(--rhi-color-text);font-size:12px}\n.notify-standalone .notify-incident-row .notify-incident-detail{grid-column:1/-1;min-width:0}\n.notify-standalone .rhiUxTechnicalFooter{justify-content:flex-start;padding:7px 14px;font-size:11px}\n@media(max-width:650px){.notify-standalone .notify-incident-row{grid-template-columns:minmax(0,1fr) auto}.notify-standalone .notify-incident-row .rhiUxQuickActionBar{grid-column:1/-1}.notify-standalone .notify-perspective .rhiUxContextControl{gap:4px;padding:6px;font-size:12px}}\n\n.notify-standalone .notify-rule-controls{display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:flex-end}\n.notify-standalone .notify-rule-toggle{appearance:none;width:40px;height:24px;border-radius:20px;border:1px solid var(--rhi-color-line);background:#d1d5db;position:relative;cursor:pointer;flex:0 0 auto}\n.notify-standalone .notify-rule-toggle:checked{background:var(--rhi-color-primary);border-color:var(--rhi-color-primary)}\n.notify-standalone .notify-rule-toggle:before{content:\"\";position:absolute;left:3px;top:3px;width:16px;height:16px;background:white;border-radius:50%;box-shadow:0 1px 2px #0003}\n.notify-standalone .notify-rule-toggle:checked:before{left:19px}\n.notify-standalone .notify-rule-toggle:focus-visible{outline:2px solid var(--rhi-color-primary);outline-offset:3px}\n.notify-standalone .notify-rule-toggle:disabled{opacity:.55;cursor:default}\n.notify-standalone .notify-rule-row .rhiUxQuickAction{font-size:12px;min-height:34px}\n.notify-standalone .rhiUxDomainDisclosureValue[data-severity=\"error\"]{color:var(--rhi-color-error)}\n\n.notify-standalone .notify-incident-readonly{grid-template-columns:minmax(0,1fr) auto}\n.notify-standalone .notify-incident-row{padding:7px 6px;gap:8px;min-height:52px}\n.notify-standalone .notify-incident-row .rhiUxAssetVisual{width:28px;height:28px;min-width:0;min-height:0}\n.notify-standalone .notify-incident-row .rhiUxAssetIdentityCopy h2{font-size:15px}\n.notify-standalone .notify-incident-row .rhiUxAssetIdentityCopy p{font-size:12px}\n.notify-standalone .notify-rule-row strong{font-size:14px}\n.notify-standalone .notify-rule-row small{font-size:12px}\n.notify-standalone [data-settings-fold*=\":group:\"]>details.rhiUxDomainDisclosure{border-radius:0;border:0;border-top:1px solid var(--rhi-color-line-soft);background:transparent}\n.notify-standalone [data-settings-fold*=\":group:\"]>details.rhiUxDomainDisclosure>summary{padding:6px 8px;min-height:40px;gap:8px}\n.notify-standalone [data-settings-fold*=\":group:\"]>details.rhiUxDomainDisclosure>summary .rhiUxDomainDisclosureIdentity>strong{font-size:14px}\n.notify-standalone [data-settings-fold*=\":group:\"]>details.rhiUxDomainDisclosure[open]>summary{background:transparent}\n.notify-standalone [data-settings-fold*=\":group:\"]>details.rhiUxDomainDisclosure>div{padding:4px 4px 6px 12px;background:transparent}\n.notify-standalone .rhiUxTechnicalFooter{color:var(--rhi-color-muted)}\n\n.notify-standalone .rhiUxDomainDisclosureValue[data-severity=\"info\"]{background:#e8f2ff;color:#245fa7;border-radius:20px;padding:4px 8px}\n.notify-standalone .notify-domain-settings{display:grid;gap:0;border:1px solid var(--rhi-color-line);border-radius:10px;overflow:hidden;background:var(--rhi-color-surface)}\n.notify-standalone .notify-domain-settings>[data-settings-fold]>details{border:0;border-radius:0}\n.notify-standalone .notify-domain-settings>[data-settings-fold]+[data-settings-fold]{border-top:1px solid var(--rhi-color-line)}\n.notify-standalone [data-settings-fold=\"household:profile\"] .rhiUxDomainDisclosureValue:not([data-severity=\"warning\"]){color:var(--rhi-color-primary);background:var(--rhi-color-primary-soft);border-radius:20px;padding:4px 8px}\n.notify-standalone [data-nav^=\"create-owner:\"]{color:var(--rhi-color-primary);margin-top:5px}\n\n/* Premium-family presentation: standalone only; embedded contextual cards remain compact. */\n.notify-standalone{--rhi-nav-active-bg:var(--rhi-color-primary-soft);--rhi-nav-active-border:#cfdef1;--rhi-nav-active-text:#0f4ca4}\n.notify-standalone .rhiUxPage{padding:12px 14px 0;gap:10px}\n.notify-standalone .notify-guidance{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:12px}\n.notify-standalone .notify-guidance .rhiUxQuickActionBar{margin:0;min-width:max-content}\n.notify-standalone .notify-guidance .rhiUxQuickActionBar>small{display:none}\n.notify-standalone .notify-guidance .rhiUxState{min-height:0}\n@media(max-width:760px){.notify-standalone .rhiUxPage{padding:10px 8px 0}.notify-standalone .notify-guidance{grid-template-columns:1fr}.notify-standalone .notify-guidance .rhiUxQuickActionBar{min-width:0}}\n\n.notify-timeline{display:grid;gap:0}.notify-timeline-row{border-bottom:1px solid var(--rhi-color-line);padding:0}.notify-timeline-row>summary,.notify-timeline-row>.notify-fact-row{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,2fr) minmax(0,1fr);align-items:center;gap:8px;min-height:34px;padding:5px 4px;list-style:none}.notify-timeline-row>summary{cursor:pointer}.notify-timeline-row>summary strong,.notify-fact-row strong{font-size:13px;overflow-wrap:anywhere}.notify-timeline-row span,.notify-timeline-row time{font-size:12px;overflow-wrap:anywhere}.notify-timeline-row time{color:var(--rhi-color-muted)}.notify-timeline-detail{padding:8px 4px}.notify-history-filters{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.notify-history-filters select{font:inherit;max-width:100%}.notify-last-channel{display:grid;gap:0}.notify-channel-row{display:flex;align-items:center;gap:8px;justify-content:space-between;padding:5px 4px;border-bottom:1px solid var(--rhi-color-line)}.notify-channel-row small{display:block;color:var(--rhi-color-muted)}.notify-write-error{padding:6px;color:var(--rhi-color-error);font-size:13px}@media(max-width:600px){.notify-timeline-row>summary,.notify-timeline-row>.notify-fact-row{grid-template-columns:minmax(0,1fr) auto}.notify-timeline-row time{grid-column:1/-1}.notify-channel-row{flex-wrap:wrap}}\n.notify-kpis{display:flex;flex-wrap:wrap;gap:6px 16px;align-items:center;padding:4px 0;border-bottom:1px solid var(--rhi-color-line)}.notify-count{font-size:13px;color:var(--rhi-color-muted)}.notify-count b{font-size:16px;color:var(--rhi-color-text)}.notify-kpis[data-attention=\"true\"] .notify-count:first-child b{color:var(--rhi-color-error)}\n[data-named-editor]{display:grid;align-items:stretch;gap:var(--rhi-space-3)}[data-named-editor] fieldset{min-width:0}[data-named-editor] details{min-width:0}[data-named-members]{display:grid;gap:var(--rhi-space-2)}[data-named-rules] .notify-rule-row>button{text-align:left;overflow-wrap:anywhere;white-space:normal}[data-named-editor] [hidden]{display:none!important}\n[data-named-editor] [role=tablist]{display:flex;flex-wrap:wrap;gap:var(--rhi-space-2)}[data-named-tab][aria-selected=true]{font-weight:600;border-bottom:2px solid currentColor}[data-named-recipient] [aria-disabled=true]{opacity:.6}\n/* Named Rule task composition; existing shared tokens and controls. */\n[data-named-editor] fieldset{border:0;margin:0;padding:0;display:grid;gap:var(--rhi-space-2)}\n[data-named-editor] legend{font-weight:600;color:var(--rhi-color-text);padding:0 0 var(--rhi-space-2)}\n[data-named-editor] label,.notify-history-filters label{display:flex;align-items:center;gap:var(--rhi-space-2);min-width:0;overflow-wrap:anywhere}\n[data-named-editor] label:has(>input:not([type=checkbox])),[data-named-editor] label:has(>select),.notify-history-filters label{display:grid;align-content:start}\n[data-named-editor] input:not([type=checkbox]),[data-named-editor] select,.notify-history-filters select{font:inherit;min-height:var(--rhi-control-h);min-width:0;width:100%;max-width:100%;box-sizing:border-box;padding:6px 9px;border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-sm);background:var(--rhi-color-surface);color:var(--rhi-color-text)}\n[data-named-editor] input[type=checkbox]{accent-color:var(--rhi-color-primary);width:18px;height:18px;flex:0 0 auto;margin:3px 0}\n[data-named-editor] details{border:1px solid var(--rhi-color-line);border-radius:var(--rhi-radius-sm);padding:0 var(--rhi-space-2)}\n[data-named-editor] details>summary{cursor:pointer;min-height:var(--rhi-control-h);padding:7px 0;box-sizing:border-box;overflow-wrap:anywhere}\n[data-named-editor] details[open]{padding-bottom:var(--rhi-space-2)}\n[data-named-editor] details details{margin:4px 0;border-color:var(--rhi-color-line-soft)}\n[data-named-editor] [data-named-members]{gap:5px}\n[data-named-editor] [data-named-bulk]{justify-self:start;min-height:var(--rhi-control-h)}\n[data-named-editor] [data-logical-device]{padding:6px 0;border-bottom:1px solid var(--rhi-color-line-soft)}\n[data-named-editor] .notify-route-detail{display:block;color:var(--rhi-color-muted);font-size:12px}\n[data-named-editor] .notify-member-count{float:inline-end;margin-inline-start:8px;color:var(--rhi-color-muted);font-size:12px}\n.notify-history-filters{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));align-items:end}\n.notify-history-filters label{font-size:12px;color:var(--rhi-color-muted)}\n@media(max-width:600px){[data-named-editor] [role=tablist]>*{flex:1 1 0;min-width:0;white-space:normal}}\n\n[data-named-editor] [data-named-bulk]{min-height:32px;padding:3px 8px;font-size:12px}\n[data-named-editor] [data-named-members]>label:first-child{font-weight:500}\n[data-named-editor] [data-named-members]>button[data-named-bulk]{color:var(--rhi-color-muted)}\n[data-named-editor] [data-named-event]>summary,[data-named-editor] [data-named-owner]>summary{display:flex;align-items:center;justify-content:space-between;gap:8px;list-style:none}\n[data-named-editor] [data-named-event]>summary::before,[data-named-editor] [data-named-owner]>summary::before{content:\"▸\";flex:0 0 auto;color:var(--rhi-color-muted)}\n[data-named-editor] [data-named-event][open]>summary::before,[data-named-editor] [data-named-owner][open]>summary::before{content:\"▾\"}\n[data-named-editor] .notify-event-title{flex:1;min-width:0}\n[data-named-editor] .notify-member-count{flex:0 0 auto}\n[data-named-editor] [data-route-ineligible]{display:block;color:var(--rhi-color-muted);font-size:12px}\n";
const ne=rhiUxEscape;
const notifyCanonical=value=>JSON.stringify(value,(_key,item)=>item&&typeof item==="object"&&!Array.isArray(item)?Object.fromEntries(Object.keys(item).sort().map(key=>[key,item[key]])):item);
class NotificationsCard extends HTMLElement{
 static getStubConfig(){return {type:"custom:rhi-notifications-card"};}
 constructor(){super();this.attachShadow({mode:"open"});this.page="inbox";this.eventHours=24;this.offset=0;this.seq=0;this.started=false;this.data=null;this.busy=false;}
 setConfig(config){
   const next=config||{},key=JSON.stringify(next);
   if(this.configKey===key){
     this.config=next;
     this.start();
     return;
   }
   this.configKey=key;
   this.cancelRefresh();
   this.offset=0;
   this.config=next;
   this.openSettingsFolds=new Set();
   this.createOwner=null;
   this.editingRuleId=null;
   this.namedDraft=null;
   this.historyHours=null;
   this.historyOwner="";
   this.historyEndpoint="";
   if(!this.pages().includes(this.page))this.page=this.pages()[0];
   this.seq++;
   this.started=false;
   this.data=null;
   this.busy=false;
   this.feedback=null;
   this.media=null;
   this.start();
 }
 destination(){return this.config?.destination_endpoint_id!==undefined;}
 contextual(){return this.config?.owner!==undefined||this.config?.asset_ids!==undefined||this.destination();}
 standalone(){return !this.contextual()&&this.config?.embedded!==true&&this.config?.compact!==true&&this.config?.view!=="events";}
 versionGuidance(){
   if(!this.standalone()||!this.backendVersion||this.backendVersion===NOTIFY_MODULE_VERSION)return "";
   const t=k=>this.t(k);
   return '<div class="notify-guidance">'+rhiUxState({state:"attention",title:t("versionGuidanceTitle"),detail:t("versionGuidanceDetail")})+rhiUxQuickActionBar({label:"",actions:[{label:t("reloadDashboard"),target:"reload_dashboard",enabled:!this.busy}]})+"</div>";
 }
 overviewGuidance(){
   if(!this.standalone()||this.page!=="inbox"||!this.h?.user?.is_admin||this.config?.read_only===true)return "";
   const state=this.data?.setup_status;
   if(!state)return "";
   const t=k=>this.t(k);
   const kind=state.rule_count===0?"setupNoRules":state.enabled_rule_count===0?"setupRulesDisabled":state.external_delivery_enabled===false?"setupDeliveryOff":null;
   if(!kind)return "";
   return '<div class="notify-guidance">'+rhiUxState({state:kind==="setupDeliveryOff"?"attention":"attention",title:t(kind)})+rhiUxQuickActionBar({label:"",actions:[{label:t("setupConfigure"),target:"settings",enabled:!this.busy}]})+'</div>';
 }
 tabHero(){
   if(!this.standalone())return "";
   const keys={inbox:["heroTitle","heroDescription","heroAlt","notifications-hero.webp"],events:["eventsHeroTitle","eventsHeroDescription","eventsHeroAlt","notifications-events.webp"],history:["historyHeroTitle","historyHeroDescription","historyHeroAlt","notifications-history.webp"],settings:["settingsHeroTitle","settingsHeroDescription","settingsHeroAlt","notifications-settings.webp"]}[this.page];
   if(!keys)return "";
   return rhiUxPageHero({title:this.t(keys[0]),description:this.t(keys[1]),image:"/rhi_notifications/frontend/"+keys[3]+"?v="+NOTIFY_MODULE_VERSION,imageAlt:this.t(keys[2]),imageFocal:({inbox:{x:72,y:50},events:{x:75,y:18},history:{x:72,y:50},settings:{x:78,y:54}}[this.page]||null)});
 }
 overviewMetrics(){
   if(!this.standalone()||this.page!=="inbox"||!Number.isInteger(this.data?.count))return "";
   const t=k=>this.t(k),d=this.data,rows=[["active",d.count],["unacknowledged",d.unacknowledged_count],["protected",d.protected_count],...(Number.isInteger(d.summary?.delivery_attention_count)?[["deliveryIssues",d.summary.delivery_attention_count]]:[]),...(d.unknown_acknowledgement_count?[["unknownAcknowledgement",d.unknown_acknowledgement_count]]:[])];
   return '<div class="notify-kpis" data-attention="'+(d.count>0)+'">'+rows.map(([key,value])=>'<span class="notify-count"><b>'+ne(value)+'</b> '+ne(t(key))+'</span>').join("")+'</div>';
 }
 standaloneShell(shell){
   if(!this.standalone())return shell;
   return shell.replace('<div class="rhiUxCompactIdentity">','<div class="rhiUxCompactIdentity"><ha-icon icon="mdi:bell-outline"></ha-icon>').replace(/(data-rhi-item="inbox"[^>]*>)(<span>)/,'$1<ha-icon icon="mdi:home-outline"></ha-icon>$2').replace(/(data-rhi-item="settings"[^>]*>)(<span>)/,'$1<ha-icon icon="mdi:cog-outline"></ha-icon>$2');
 }
 perspectiveBar(pages){
   if(this.standalone()||this.contextual()||this.page==="settings"||pages.length<2)return "";
   const t=k=>this.t(k),html=rhiUxContextBar({label:"",controls:pages.filter(id=>["inbox","events","history"].includes(id)).map(id=>({label:t(id==="inbox"?(this.standalone()?"active":"allNotifications"):id),target:id,pressed:this.page===id}))});
   return this.standalone()?'<div class="notify-perspective">'+html.replace(/(data-nav="inbox"[^>]*>)/,'$1<ha-icon icon="mdi:bell-outline"></ha-icon>').replace(/(data-nav="events"[^>]*>)/,'$1<ha-icon icon="mdi:layers-outline"></ha-icon>').replace(/(data-nav="history"[^>]*>)/,'$1<ha-icon icon="mdi:calendar-clock-outline"></ha-icon>')+'</div>':html;
 }
 incidentRow(row,i){
   const t=k=>this.t(k),ack=row.acknowledged?t("acknowledged"):row.acknowledged===null?t("unknownAcknowledgement"):"",extra=[...(row.action_result?[{label:t("actionOutcome"),value:t(({confirmed:"actionConfirmed",rejected:"actionRejected",unknown:"actionUnknown",submitting:"actionSubmitting"})[row.action_result.status]||"actionUnknown")}]:[]),...(row.delivery_details||[]).map(d=>({label:d.title||t("delivery"),value:t(d.status==="failed"?"failedDelivery":d.status==="unknown"?"unknownDelivery":d.status)}))],details=this.mediaDetails(row,i)+(row.imported?'<p>'+ne(t("importedHistory"))+'</p>':"")+(row.message?'<p>'+ne(row.message)+'</p>':"")+(row.delivery_details||[]).map((d,j)=>this.canRetryDelivery(row,d)?'<button class="rhiUxQuickAction" type="button" data-nav="retry:'+i+':'+j+'" '+(this.busy?"disabled":"")+'>'+ne(t("retryDelivery"))+'</button>':"").join(""),actions=!row.acknowledged&&row.scope_write_allowed!==false&&this.config?.read_only!==true?rhiUxQuickActionBar({label:t("actions"),actions:[{label:t("acknowledge"),target:"ack:"+i,icon:"mdi:check",enabled:!this.busy}]}):"",identity=rhiUxAssetIdentity({title:row.title,subtitle:[row.current_source_group,rhiUxFormatDateTime(row.last_observed_at,{locale:this.locale()})].filter(Boolean).join(" · "),visual:this.standalone()?'<ha-icon icon="'+ne(rhiUxDomainIcon(row.identity?.[0]))+'"></ha-icon>':""});
   if(!this.standalone())return rhiUxAssetCardShell({identity,facts:rhiUxAssetFactGrid([{label:t("severity"),value:t(row.severity)},{label:t(row.phase),value:ack||"—"},...extra]),details,actions});
   return '<article class="rhiUxAssetCardShell notify-incident-row'+(actions?"":" notify-incident-readonly")+'">'+identity+'<div class="notify-incident-meta"><span class="notify-severity" data-level="'+ne(row.severity)+'">'+ne(t(row.severity))+'</span>'+ne([this.page==="inbox"&&row.phase==="active"?"":t(row.phase),ack].filter(Boolean).join(" · "))+'</div>'+actions+((extra.length||details)?'<div class="notify-incident-detail">'+(extra.length?rhiUxAssetFactGrid(extra):"")+details+'</div>':"")+'</article>';
 }

 pages(){
   if(this.config?.view==="events")return ["events"];
   if(this.config?.compact===true)return ["inbox"];
   if(this.destination())return ["settings"];
   if(this.h?.user&&!this.h.user.is_admin)return ["inbox","events","history"];
   const scoped=this.config?.owner!==undefined&&Array.isArray(this.config?.asset_ids)&&this.config.asset_ids.length>0;
   return this.config?.read_only===true||(this.contextual()&&!scoped)?["inbox","events","history"]:["inbox","events","history","settings"];
 }
 set hass(hass) {
   // A changed caller or privilege invalidates all retained projections and drafts.
   if (this.h?.user?.id !== hass?.user?.id || this.h?.user?.is_admin !== hass?.user?.is_admin) {
     this.cancelRefresh();
     this.statusEntity = undefined;
     this.statusToken = null;
     this.openSettingsFolds = new Set();
     this.editingRuleId = null;
     this.namedDraft = null;
     this.historyHours = null;
     this.historyOwner = "";
     this.historyEndpoint = "";
     this.offset = 0;
     this.seq++;
     this.started = false;
     this.data = null;
     this.busy = false;
     this.feedback = null;
     this.media = null;
   }
   this.h = hass;
   if (!this.pages().includes(this.page)) this.page = this.pages()[0];
   this.observeStatus();
   this.start();
 }
 connectedCallback(){this.start();}
 // Lovelace masonry moves the same element between responsive columns.
 // Keep only an idle, unsaved admin form and its revision in this instance.
 // User/config changes still clear it; interrupted writes still force readback.
 disconnectedCallback(){
   this.cancelRefresh();
   this.seq++;
   this.started=false;
   this.media=null;
   if(this.page==="settings"&&this.namedDraft&&this.data&&!this.busy&&this.h?.user?.is_admin)return;
   this.data=null;
   this.namedDraft=null;
   this.busy=false;
 }
 getCardSize(){return this.config?.compact===true?1:5;}
 cancelRefresh(){if(this.refreshTimer!==undefined){clearTimeout(this.refreshTimer);this.refreshTimer=undefined;}}
 canAutoRefresh(){return this.isConnected&&this.started&&!this.busy&&!this.media&&this.offset===0&&this.page!=="settings";}
 observeStatus() {
   const states = this.h?.states || {};
   const tokenOf = state => state?.attributes?.rhi_notifications_update_token;
   // Discover the opaque marker when first seen or when its entity disappears.
   if (!tokenOf(states[this.statusEntity])) {
     this.statusEntity = Object.keys(states).find(id => typeof tokenOf(states[id]) === "string");
   }
   const token = tokenOf(states[this.statusEntity]) || null;
   const changed = token !== this.statusToken;
   this.statusToken = token;
   if (!changed || !this.canAutoRefresh() || this.refreshTimer !== undefined) return;
   this.refreshTimer = setTimeout(() => {
     this.refreshTimer = undefined;
     if (this.canAutoRefresh()) void this.refresh(true);
   }, 500);
 }
 start(){
   if(this.isConnected&&this.config&&this.h&&!this.started){
     this.started=true;
     if(this.page==="settings"&&this.namedDraft&&this.data&&!this.busy&&this.h.user?.is_admin)return;
     void this.refresh();
   }
 }
 locale(){return this.h?.locale?.language||"en";}
 t(key){return rhiUxTranslate(NOTIFY_COPY,key,{locale:this.locale(),fallback:NOTIFY_COPY.en[key]||NOTIFY_COPY.en.unknown});}
 countLabel(count,key){return count+" "+this.t(count===1&&Object.hasOwn(NOTIFY_COPY.en,key+"One")?key+"One":key);}
 async api(service,data={},response=true){
   const result=await this.h.callWS({type:"call_service",domain:"rhi_notifications",service,service_data:data,return_response:response});
   return result.response;
 }
 async read(seq, probe = true) {
   let expired = false;
   let timer;
   const run = async () => {
     if (probe) {
       const response = await fetch(NOTIFY_URL, {
         method: "HEAD", cache: "no-store", credentials: "same-origin"
       });
       if (expired || seq !== this.seq) return null;
       this.backendVersion = response.headers?.get?.("X-RHI-Version") || "";
       if (!response.ok) throw Error("disabled");
     }
     if (expired || seq !== this.seq) return null;

     const limit = this.config?.compact === true ? 1 : 100;
     const query = {
       view: this.page === "inbox" ? "active" : "history",
       limit,
       ...(this.offset ? {offset: this.offset} : {})
     };
     if (this.page === "history" && this.standalone()) {
       query.include_active = true;
       if (this.historyHours) query.hours = this.historyHours;
       if (this.historyOwner) query.filter_owner = this.historyOwner;
       if (this.historyEndpoint && this.h?.user?.is_admin) query.endpoint_id = this.historyEndpoint;
     }
     if (this.config?.owner !== undefined) query.owner = this.config.owner;
     if (this.config?.asset_ids !== undefined) query.asset_ids = this.config.asset_ids;
     const scope = Object.fromEntries(Object.entries(query).filter(
       ([key]) => key === "owner" || key === "asset_ids"
     ));
     if (this.destination()) scope.destination_endpoint_id = this.config.destination_endpoint_id;

     let data;
     if (this.config?.view === "events" || this.page === "events") {
       data = await this.api("get_events", {
         ...scope, hours: this.eventHours, limit,
         ...(this.offset ? {offset: this.offset} : {})
       });
     } else if (this.page === "settings") {
       data = await this.api("get_rules", scope);
     } else {
       data = await this.api("get_incidents", query);
     }
     // A previous page, user or timed-out request must never replace current data.
     return !expired && seq === this.seq ? data : null;
   };
   if (typeof globalThis.setTimeout !== "function") return run();
   try {
     const deadline = new Promise((_, reject) => {
       timer = globalThis.setTimeout(() => {
         expired = true;
         reject(Error("read_timeout"));
       }, 30000);
     });
     return await Promise.race([run(), deadline]);
   } finally {
     if (timer !== undefined) globalThis.clearTimeout?.(timer);
   }
 }
 async refresh(quiet = false) {
   // Coalesce automatic invalidations while the current request is running.
   if (quiet && this.readingSeq === this.seq) {
     this.queuedQuiet = true;
     return;
   }
   this.cancelRefresh();
   const seq = ++this.seq;
   this.queuedQuiet = false;
   this.media = null;
   if (!quiet) this.data = null;

   if (!this.h?.user || (!this.h.user.is_admin && this.destination())) {
     this.data = null;
     this.render("denied");
     return;
   }
   this.readingSeq = seq;
   if (!quiet || !this.data) this.render("loading");
   try {
     const data = await this.read(seq, !quiet || !this.backendVersion);
     if (seq === this.seq) {
       this.data = data;
       this.render();
     }
   } catch (error) {
     if (seq === this.seq) {
       this.data = null;
       if (error.message === "read_timeout") this.queuedQuiet = false;
       this.render(error.message === "disabled" ? "disabled" :
         error.message === "read_timeout" ? "readTimeout" : "unavailable");
     }
   } finally {
     if (this.readingSeq === seq) {
       this.readingSeq = null;
       const queued = this.queuedQuiet;
       this.queuedQuiet = false;
       if (seq === this.seq && queued && this.canAutoRefresh()) void this.refresh(true);
     }
   }
 }
 endpointGroups(endpoints,render,{creation=false,summary=true,omitEmpty=false,allowed=[]}={}){
   const t=k=>this.t(k),groups=new Map(),defaults=new Set(this.data?.default_endpoints||[]);
   endpoints.forEach((row,i)=>{
     if(omitEmpty&&!row.enabled&&!allowed.includes(row.endpoint_id))return;
     const channel=this.standalone()?this.channelType(row):row.channel||"unknown",person=row.person_id||null,key=JSON.stringify([channel,person]);
     if(!groups.has(key))groups.set(key,{channel,title:person?(row.person_title||t("unavailable")):t("unassignedRecipient"),items:[]});
     groups.get(key).items.push([row,i]);
   });
   return [...groups.values()].map(group=>{
     const rows=group.items,counts=[rows.filter(([row])=>row.enabled).length+"/"+rows.length+" "+t("approved"),rows.filter(([row])=>row.available===true).length+" "+t("available"),rows.filter(([row])=>defaults.has(row.endpoint_id)).length+" "+t("defaults")].join(" · ");
     return '<fieldset data-endpoint-group '+(creation?"hidden":"")+'><legend>'+ne(t(group.channel)+" · "+group.title)+'</legend>'+(!creation&&summary?'<p>'+ne(counts)+'</p>':"")+rows.map(([row,i])=>render(row,i)).join("")+'</fieldset>';
   }).join("");
 }
 settingsFold(key,title,summary,content,visual={}){
   return '<div data-settings-fold="'+ne(key)+'">'+rhiUxAssetDisclosure({title,summary,content,open:this.openSettingsFolds?.has(key)===true,...visual})+'</div>';
 }
 domainOrder(a,b){return this.domainTitle(a).localeCompare(this.domainTitle(b))||String(a||"").localeCompare(String(b||""));}
 domainTitle(owner){
   return owner==="ha_native"?this.t("nativeSource"):owner?String(owner).split(/[_\s-]+/).filter(Boolean).map(word=>word[0].toUpperCase()+word.slice(1)).join(" "):this.t("unknown");
 }
 ruleDestinationSummary(row){
   const t=k=>this.t(k),inbox=row.protected||row.inbox!==false,ids=row.endpoints||[],titles=ids.map(id=>this.data?.endpoints?.find(e=>e.endpoint_id===id)?.title||t("unavailable")),selected=[...titles.slice(0,2),...(titles.length>2?["+"+(titles.length-2)]:[])].join(", ");
   if(!row.inherit_endpoints&&!ids.length)return inbox?t("inboxOnly"):t("noDestinations");
   return [inbox?t("showInbox"):"",row.inherit_endpoints?t("inherited"):"",selected].filter(Boolean).join(" · ");
 }
 ruleEditor(row,index,form){
   const t=k=>this.t(k),active=this.editingRuleId===row.rule_id,title=row.name||row.message_context?.name||(row.titles||[]).join(" · ")||t("unknown"),details=[t(row.enabled?"on":"off"),t(row.severity),row.protected?t("protected"):"",this.standalone()?this.ruleDestinationSummary(row):[row.inbox!==false?t("showInbox"):"",t("ruleRecipients")+": "+(row.inherit_endpoints?t("inherited"):(row.endpoints||[]).length)].filter(Boolean).join(" · "),...(row.group_filters||[]).map(filter=>Object.entries(filter).map(([k,v])=>t(k)+": "+v).join(" · "))].filter(Boolean).join(" · ");
   const toggle=this.standalone()&&this.h?.user?.is_admin&&!this.config?.read_only&&!row.protected&&!active?'<input class="notify-rule-toggle" type="checkbox" role="switch" aria-label="'+ne(t("enabled")+" · "+title)+'" data-rule-toggle="'+index+'" '+(row.enabled?"checked":"")+' '+(this.busy||this.editingRuleId?"disabled":"")+'>':"";
   return '<div class="notify-rule-row"><div><strong>'+ne(title)+'</strong><small>'+ne(details)+'</small></div><div class="notify-rule-controls"><button type="button" class="rhiUxQuickAction" data-nav="'+(active?"cancel-rule":"edit-rule:"+index)+'" '+(this.busy||(!active&&this.editingRuleId)?"disabled":"")+'>'+ne(t(active?"cancelEdit":"editRule"))+'</button>'+toggle+'</div>'+(active?form:"")+'</div>';
 }
 originOptions(groups){
   const rows=groups.map((group,index)=>({group,index})).filter(({group})=>!this.createOwner||group.owner===this.createOwner),option=({group,index})=>'<option value="'+index+'">'+ne(group.title)+'</option>';
   if(this.contextual()||this.createOwner)return rows.map(option).join("");
   const owners=new Map();
   for(const row of rows){
     const owner=row.group.owner;
     if(!owners.has(owner))owners.set(owner,[]);
     owners.get(owner).push(row);
   }
   return [...owners].sort((a,b)=>this.domainTitle(a[0]).localeCompare(this.domainTitle(b[0]))).map(([owner,items])=>'<optgroup label="'+ne(this.domainTitle(owner))+'">'+items.map(option).join("")+'</optgroup>').join("");
 }
 sameSourceGroup(values){return values.length&&values[0]&&values.every(value=>value===values[0])?values[0]:null;}
 groupContent(entries,prefix,groupFor,render,countFor,label){
   const groups=new Map();
   for(const entry of entries){
     const group=groupFor(entry);
     if(!groups.has(group))groups.set(group,[]);
     groups.get(group).push(entry);
   }
   return [...groups].map(([group,items])=>{
     const content=items.map(render).join(""),summary=this.countLabel(items.reduce((total,item)=>total+countFor(item),0),label);
     return group?this.settingsFold(prefix+encodeURIComponent(group),group,summary,content,this.standalone()?{icon:"mdi:folder-outline",subtitle:summary}:{}):content;
   }).join("");
 }
 ruleGroups(render,create="",originGroups=[]){
   const rows=this.data.rules||[];
   if(this.contextual())return rows.map(render).join("");
   const t=k=>this.t(k),groups=new Map(),sourceGroups=new Map((this.data.origins||[]).map(o=>[JSON.stringify([o.owner,o.asset_id,o.event_id]),o.facets?.group]));
   rows.forEach((row,i)=>{
     const owner=row.owner||"";
     if(!groups.has(owner))groups.set(owner,[]);
     groups.get(owner).push([row,i]);
   });
   const domains=[...groups].sort((a,b)=>this.domainOrder(a[0],b[0])).map(([owner,items])=>{
     const canCreate=originGroups.some(g=>g.owner===owner),action=canCreate?'<button type="button" class="rhiUxQuickAction" data-nav="create-owner:'+ne(encodeURIComponent(owner))+'" '+(this.busy||this.editingRuleId?"disabled":"")+'>'+ne(t("addDomainRule"))+'</button>':"";
     const buckets=new Map();
     for(const [row,index] of items){
       const assets=[...(row.asset_ids||[])].sort(),key=JSON.stringify([!!row.all_assets,assets,row.group_filters||[],[...(row.exclude||[])].sort()]);
       if(!buckets.has(key))buckets.set(key,[]);
       buckets.get(key).push([row,index]);
     }
     const rules=this.groupContent([...buckets],"rule:group:"+owner+":",([,members])=>this.sameSourceGroup(members.flatMap(([row])=>row.all_assets||!row.asset_ids?.length?[null]:row.asset_ids.map(id=>sourceGroups.get(JSON.stringify([row.owner,id,row.event_id]))))),([key,members])=>{
       if(members.length===1)return render(...members[0]);
       const first=members[0][0],title=first.all_assets?t("groupRule"):(first.titles||[]).join(" · ")||t("assetGroup");
       return this.settingsFold("assets:"+owner+":"+key,title,this.countLabel(members.length,"rules"),members.map(([row,index])=>render(row,index)).join(""));
     },([,members])=>members.length,"rules");
     return this.settingsFold("rule:"+owner,this.domainTitle(owner),this.countLabel(items.length,"rules")+" · "+items.filter(([row])=>row.enabled).length+" "+t("enabled"),(rules||rhiUxState({state:"empty",title:t("noRules")}))+action+(this.createOwner===owner?create:""),{icon:rhiUxDomainIcon(owner),subtitle:[...new Set((this.data.origins||[]).filter(o=>o.owner===owner&&items.some(([row])=>row.event_id===o.event_id&&(!row.all_assets&&row.asset_ids?.includes(o.asset_id)))).map(o=>o.facets?.group).filter(Boolean)),this.countLabel(items.length,"rules")].join(" · "),value:items.filter(([row])=>row.enabled).length+" "+t("enabled")});
   }).join("");
   return (this.standalone()&&domains?'<div class="notify-domain-settings">'+domains+'</div>':domains)+(create&&!groups.has(this.createOwner)?this.settingsFold("create",t("createRule"),"",create,this.standalone()?{icon:"mdi:plus-circle-outline",subtitle:t("newRuleSummary")}:{}):"");
 }
 incidentGroups(render){
   const rows=this.data.items||[];
   if(this.contextual())return rows.map(render).join("");
   const t=k=>this.t(k),countKey=this.page==="events"?"events":"notificationCount",summaries=new Map((this.page==="inbox"?this.data.summary?.domains||[]:[]).map(row=>[row.owner,row])),groups=new Map([...summaries.keys()].map(owner=>[owner,[]])),urgent=[];
   rows.forEach((row,i)=>{
     const owner=row.identity?.[0]||"";
     if(!groups.has(owner))groups.set(owner,[]);
     groups.get(owner).push([row,i]);
     if(this.page==="inbox"&&(row.protected||row.severity==="L4")&&!row.acknowledged)urgent.push([row,i]);
   });
   const urgentCount=(owner,items)=>summaries.get(owner)?.critical_count??items.filter(([,i])=>urgent.some(([,j])=>i===j)).length;
   const pending=(owner,items)=>summaries.get(owner)?.unacknowledged_count??items.filter(([row])=>row.acknowledged===false).length;
   return [...groups].filter(([owner,items])=>{
     const s=summaries.get(owner);
     return !this.standalone()||items.length||s?.count||s?.critical_count||s?.unacknowledged_count||s?.delivery_attention_count||s?.latest_event||s?.latest_title||s?.recent_titles?.length||s?.source_count>s?.available_source_count;
   }).sort((a,b)=>urgentCount(...b)-urgentCount(...a)||pending(...b)-pending(...a)||this.domainOrder(a[0],b[0])).map(([owner,items])=>{
     const summary=summaries.get(owner),count=summary?.count??items.length,attention=pending(owner,items),unavailable=!!summary&&summary.source_count>summary.available_source_count,failed=summary?.delivery_attention_count||0,criticalCount=urgentCount(owner,items),criticalItems=urgent.filter(([row])=>row.identity?.[0]===owner),assets=new Map();
     for(const [row,index] of items){
       if(urgent.some(([,i])=>i===index))continue;
       const id=row.identity?.[1]||"";
       if(!assets.has(id))assets.set(id,[]);
       assets.get(id).push([row,index]);
     }
     const content=criticalItems.map(([row,i])=>render(row,i)).join("")+this.groupContent([...assets],this.page+":group:"+owner+":",([,members])=>this.sameSourceGroup(members.map(([row])=>row.current_source_group)),([id,members])=>members.length===1?render(...members[0]):this.settingsFold(this.page+":asset:"+owner+":"+id,members[0][0].title,this.countLabel(members.length,countKey),members.map(([row,index])=>render(row,index)).join("")),([,members])=>members.length,countKey);
     const coverage=summary&&summary.source_count?summary.available_source_count+"/"+summary.source_count+" "+t("available"):"",titles=[...new Set([summary?.critical_title||criticalItems[0]?.[0]?.title||"",...(summary?.recent_titles||[]),summary?.latest_title||items[0]?.[0]?.title||""].filter(Boolean))].slice(0,2),subtitle=[...titles,summary?.latest_event?[summary.latest_event.title,t(summary.latest_event.phase)].join(" · "):"",coverage,failed?failed+" "+t("deliveryAttention"):""].filter(Boolean).join(" · "),value=this.page==="events"?this.countLabel(count,"events"):this.page==="inbox"&&count?count+" "+t("activeCount")+(criticalCount?" · "+criticalCount+" "+t("L4"):""):failed?failed+" "+t("deliveryAttention"):unavailable?t("unavailable"):this.countLabel(count,countKey);
     return this.settingsFold(this.page+":"+owner,this.domainTitle(owner),this.countLabel(count,countKey),content||rhiUxState({state:attention||failed?"attention":unavailable?"unavailable":"empty",title:attention||failed?t("attention"):unavailable?t("sourceUnavailable"):count?t("emptyPage"):t("available")}),{icon:rhiUxDomainIcon(owner),subtitle,value,severity:criticalCount||summary?.highest_severity==="L4"||items.some(([row])=>row.protected||row.severity==="L4")?"error":failed||unavailable||summary?.highest_severity==="L3"||items.some(([row])=>row.severity==="L3")?"warning":this.page==="inbox"&&count?"info":"",...(criticalCount?{open:true}:{})});
   }).join("");
 }
 rememberFold(key,expanded){
   const open=this.openSettingsFolds||(this.openSettingsFolds=new Set()),owner=key.match(/^(?:rule|inbox|history):([^:]+)$/)?.[1],keys=owner?["rule:"+owner,"inbox:"+owner,"history:"+owner]:[key];
   for(const k of keys){
     if(expanded)open.add(k);
     else open.delete(k);
   }
 }
 render(message){
   for(const el of this.shadowRoot.querySelectorAll("[data-settings-fold]")){
     const details=el.querySelector("details");
     if(details)this.rememberFold(el.dataset.settingsFold,details.open);
   }
   const t=k=>this.t(k);
   const pages=this.pages(),topPages=this.standalone()?pages:pages.filter(id=>!["history","events"].includes(id)||pages.length===1);
   const shell=rhiUxDomainShell({compact:!this.standalone(),domain:t("notifications"),modules:[{id:"notifications",label:t("notifications"),items:topPages.map(id=>({id,label:t(id==="inbox"?"overview":id),target:id}))}],activeModule:"notifications",activeItem:!this.standalone()&&["history","events"].includes(this.page)&&pages.length>1?"inbox":this.page});
   const perspective=this.perspectiveBar(pages);
   let content="";
 if(message)content=rhiUxState({state:message==="loading"?"loading":"unavailable",title:t(message)});
 else if(this.data&&this.config?.compact===true){content=this.compactContent();}
 else if(this.data&&(this.config?.view==="events"||this.page==="events")){
   content=(this.data.summary&&this.data.source_count?'<small>'+ne(this.countLabel(this.data.summary.observed_count,"events"))+'</small>':"")+'<p>'+ne(t(this.data.history_available?"eventCoverage":"liveOnly"))+'</p>'+(this.data.source_query?.truncated?rhiUxState({title:t("eventSourceLimit"),state:"attention"}):"")+'<div class="notify-list">'+(this.data.items.length?this.timeline(true):rhiUxState({state:this.data.source_count?"empty":"unavailable",title:t(this.offset?"emptyPage":this.data.source_count?"noEvents":"noEventSources")}))+(this.data.more?'<p>'+ne(t("moreEvents"))+'</p>':"")+'</div>';
 }
 else if(this.data&&this.page==="settings"&&!this.destination()&&Array.isArray(this.data.named_rules)){content=this.namedSettings();}
 else if(this.data&&this.page==="settings"&&this.destination()){content=this.destinationSettings();}
 else if(this.data&&this.page==="settings"){
   const endpoints=this.data.endpoints||[];
   const origins=this.data.origins||[];
   const native=this.data.native_sources||[];
   const nativeForm=native.length?'<form class="notify-rule" data-native><label>'+ne(t("nativeSource"))+' <select name="source" required><option value="" disabled selected>'+ne(t("nativeSource"))+'</option>'+native.map((item,i)=>'<option value="'+i+'">'+ne(item.title+" · "+t(item.state))+'</option>').join("")+'</select></label><label>'+ne(t("activeState"))+' <select name="active_state"><option value="on">'+ne(t("on"))+'</option><option value="off">'+ne(t("off"))+'</option></select></label><label>'+ne(t("severity"))+' <select name="severity">'+["L1","L2","L3","L4"].map(level=>'<option value="'+level+'" '+(level==="L2"?"selected":"")+'>'+ne(t(level))+'</option>').join("")+'</select></label><button class="rhiUxQuickAction primary" type="submit" value="rule" '+(this.busy?"disabled":"")+'>'+ne(t("nativeRule"))+'</button><button class="rhiUxQuickAction" type="submit" value="event" '+(this.busy?"disabled":"")+'>'+ne(t("nativeEvent"))+'</button></form>':rhiUxState({state:"empty",title:t("noNativeSources")});
   const groups=this.originGroups(origins);
   const create=this.legacyCreationForm(groups,endpoints);
   const household=this.contextual()?"":'<h3 class="notify-settings-title">'+ne(t("householdSettings"))+'</h3><div class="notify-household">'+this.deliveryMode()+this.deliverySettings()+'</div>';
   content='<h3 class="notify-settings-title">'+ne(t(this.standalone()?"domainSettings":"whatNotify"))+'</h3><div class="notify-list">'+((this.data.rules.length||(!this.contextual()&&origins.length))?this.ruleGroups((row,i)=>this.ruleEditor(row,i,'<form class="notify-rule" data-rule="'+i+'"><label>'+ne(t("ruleName"))+'<input name="rule_name" maxlength="100" value="'+ne(row.name||"")+'"></label><label><input name="enabled" type="checkbox" '+(row.enabled?"checked":"")+'>'+ne(t("enabled"))+'</label><label>'+ne(t("severity"))+' <select name="severity">'+["L1","L2","L3","L4"].map(level=>'<option value="'+level+'" '+(row.severity===level?"selected":"")+'>'+ne(t(level))+'</option>').join("")+'</select></label>'+'<details><summary>'+ne(t("ruleDetails"))+'</summary>'+(!row.protected?this.activationFields(row.activation||{}):"")+this.messageFields(row.message_context||{},row.context_relations||[])+(row.timing_editable?'<label>'+ne(t("delaySeconds"))+'<input type="number" name="delay_seconds" min="0" max="86400" step="1" value="'+row.delay_seconds+'" '+(!row.delay_allowed?"disabled":"")+'></label><label>'+ne(t("cooldownSeconds"))+'<input type="number" name="cooldown_seconds" min="0" max="86400" step="1" value="'+row.cooldown_seconds+'"></label><p>'+ne(t("timingNote"))+'</p>':"")+(Array.isArray(row.membership_options)?'<fieldset><legend>'+ne(t("selectAssets"))+'</legend>'+row.membership_options.map((o,j)=>'<label><input type="checkbox" name="member" value="'+j+'" '+(row.asset_ids.includes(o.asset_id)?"checked":"")+'>'+ne(o.title)+'</label>').join("")+'</fieldset>':"")+this.groupFields(row)+(Array.isArray(row.exclusion_options)?'<fieldset><legend>'+ne(t("exclusions"))+'</legend>'+row.exclusion_options.map((o,j)=>'<label><input type="checkbox" name="excluded" value="'+j+'" '+(row.exclude.includes(o.asset_id)?"checked":"")+'>'+ne(o.title||t("unavailable"))+'</label>').join("")+'</fieldset>':"")+'</details><label><input type="checkbox" name="inbox" '+(row.inbox!==false||row.protected?"checked":"")+' '+(row.protected?"disabled":"")+'>'+ne(t("showInbox"))+'</label><label><input type="checkbox" name="inherit_endpoints" '+(row.inherit_endpoints?"checked":"")+'>'+ne(t("inherit"))+'</label>'+'<details><summary>'+ne(t("ruleRecipients")+" · "+(row.inherit_endpoints?t("inherited"):(row.endpoints||[]).length))+'</summary>'+this.endpointGroups(endpoints,(endpoint,j)=>endpoint.enabled||(row.endpoints||[]).includes(endpoint.endpoint_id)?'<label><input type="checkbox" name="endpoint" value="'+j+'" '+((row.endpoints||[]).includes(endpoint.endpoint_id)?"checked":"")+ '>'+ne((endpoint.title||t("unavailable"))+(endpoint.person_title?" · "+endpoint.person_title:""))+'</label>':"",{summary:false,omitEmpty:true,allowed:row.endpoints||[]})+'</details>'+'<button class="rhiUxQuickAction primary" type="submit" '+(this.busy?"disabled":"")+'>'+ne(t("save"))+'</button><button class="rhiUxQuickAction" type="button" data-nav="delete:'+i+'" '+(this.busy?"disabled":"")+'>'+ne(t("deleteRule"))+'</button></form>'),create,groups):rhiUxState({state:"empty",title:t("noRules")}))+'</div>'+(create&&this.contextual()?this.settingsFold("create",t("createRule"),"",create):"")+(this.contextual()?"":this.settingsFold("native",t("nativeRule"),"",nativeForm,this.standalone()?{icon:"mdi:connection",subtitle:t("nativeRuleSummary")}:{})+(this.data.routing_mode==="winner"?this.settingsFold("routing",t("advanced"),"",'<p>'+ne(t("winnerRouting"))+'</p>'):""));
   content+=household;
 }
 else if(this.data){
   content=(Number.isInteger(this.data.count)&&!this.standalone()?rhiUxAssetFactGrid([{label:t(this.page==="inbox"?"active":"history"),value:this.data.count},{label:t("unacknowledged"),value:this.data.unacknowledged_count},{label:t("protected"),value:this.data.protected_count},...(Number.isInteger(this.data.summary?.delivery_attention_count)?[{label:t("deliveryAttention"),value:this.data.summary.delivery_attention_count}]:[]),...(this.data.unknown_acknowledgement_count?[{label:t("unknownAcknowledgement"),value:this.data.unknown_acknowledgement_count}]:[])]):"")+'<div class="notify-list">'+(this.data.items.length||this.page==="inbox"&&this.data.summary?.domains?.length?(this.page==="history"?this.timeline(false):this.incidentGroups((row,i)=>this.incidentRow(row,i))):"")+(!this.data.items.length?rhiUxState({state:this.page==="inbox"&&this.data.summary?.available_source_count===0?"unavailable":"empty",title:t(this.offset?"emptyPage":this.page==="inbox"&&this.data.summary?.available_source_count===0?"sourceUnavailable":"empty")}):"")+(this.data.more?'<p>'+ne(t("more"))+'</p>':"")+'</div>';
 }
 if(this.data&&this.page==="history")content=this.historyControls()+'<small>'+ne(this.countLabel(this.data.count||0,"notificationCount"))+'</small>'+content;
 if(this.data&&this.page==="inbox")content+=this.lastNotifications();
 if(this.data&&this.page==="settings"&&(this.destination()||!Array.isArray(this.data.named_rules)))content+=this.publisherIssues();
 if(this.page==="inbox"&&!this.contextual()&&this.config?.compact!==true&&this.data?.inbox_test&&this.h?.user?.is_admin)content+='<div>'+rhiUxAssetIdentity({title:t("inboxTest"),subtitle:rhiUxFormatDateTime(new Date(this.data.inbox_test.at*1000).toISOString(),{locale:this.locale()})})+'<p>'+ne(t("inboxTestNote"))+'</p></div>';
 if(this.data&&this.page!=="settings"&&this.config?.compact!==true&&(this.offset||this.data.more))content+=rhiUxQuickActionBar({label:t("pages"),actions:[{label:t("previousPage"),target:"previous_page",enabled:!this.busy&&this.offset>0},{label:t("nextPage"),target:"next_page",enabled:!this.busy&&this.data.more===true}]});
 if(this.data&&this.page==="inbox"&&this.config?.compact!==true&&this.data.summary?.available_source_count<this.data.summary?.source_count)content='<p>'+ne(t("partialSources"))+'</p>'+content;
 const feedback=this.feedback?rhiUxWriteFeedback({state:["saved","testRecorded","sent_unconfirmed","pending","submitting"].includes(this.feedback)?"success":"error",message:t(this.feedback)}):"";
 this.shadowRoot.innerHTML='<style>'+RHI_BUNDLED_CORE_CSS+NOTIFY_CSS+'</style><div class="rhi-ux-root'+(this.standalone()?' notify-standalone notify-view-'+this.page:'')+'">'+(this.config?.embedded===true||this.config?.compact===true?"":this.standaloneShell(shell))+rhiUxPageTemplate({hero:this.tabHero(),context:this.config?.compact===true?"":(this.config?.view==="events"||this.page==="events")?rhiUxContextBar({label:t("eventWindow"),controls:[1,6,24].map(hours=>({label:t("hour"+hours),target:"hours:"+hours,pressed:this.eventHours===hours}))}):this.config?.embedded===true&&this.pages().length>1?rhiUxContextBar({label:"",controls:this.pages().map(id=>({label:t(id),target:id,pressed:this.page===id}))}):"",actions:!this.data&&this.config?.compact!==true?rhiUxQuickActionBar({label:t("actions"),actions:[{label:t("refresh"),target:"refresh",enabled:!this.busy}]}):"",content:this.versionGuidance()+this.overviewMetrics()+this.overviewGuidance()+perspective+feedback+(this.data&&!this.h?.user?.is_admin?'<p>'+ne(t("limitedAccess"))+'</p>':"")+content})+(this.config?.compact===true?"":rhiUxTechnicalFooter({product:t("notifications"),uxVersion:NOTIFY_MODULE_VERSION,backendVersion:this.backendVersion||"",issue:this.backendVersion&&this.backendVersion!==NOTIFY_MODULE_VERSION?t("versionMismatch"):!this.backendVersion?t("backendUnknown"):"",severity:"warning"}))+'</div>';
 this.shadowRoot.querySelectorAll("[data-settings-fold]").forEach(el=>{
   const detail=el.querySelector("details");
   if(detail)detail.addEventListener("toggle",()=>{
     if(detail.isConnected)this.rememberFold(el.dataset.settingsFold,detail.open);
   });
 });
 this.shadowRoot.querySelectorAll("[data-nav]").forEach(el=>el.addEventListener("click",()=>void this.navigate(el.dataset.nav)));
 this.shadowRoot.querySelectorAll("[data-history-filter]").forEach(el=>el.addEventListener("change",()=>{
   const key=el.dataset.historyFilter;
   if(key==="hours")this.historyHours=el.value?Number(el.value):null;
   if(key==="owner")this.historyOwner=el.value;
   if(key==="endpoint")this.historyEndpoint=el.value;
   this.offset=0;
   void this.refresh();
 }));
 this.shadowRoot.querySelectorAll("form[data-native-event-only]").forEach(form=>{
   const revision=this.data.revision;
   form.addEventListener("submit",e=>{
     e.preventDefault();
     try{
       const [registryId,eventId]=JSON.parse(form.elements.source.value);
       void this.registerEventOnly(registryId,eventId,revision);
     }
     catch{this.inlineWriteFeedback(this.t("selectSourceRequired"));
     }
   });
 });
 this.shadowRoot.querySelectorAll("form[data-native]").forEach(form=>form.addEventListener("submit",e=>{
   e.preventDefault();
   if(form.elements.source.value!=="")void this.createNative(Number(form.elements.source.value),form.elements.active_state.value,form.elements.severity.value,e.submitter?.value==="event");
 }));
 this.shadowRoot.querySelectorAll("form[data-create]").forEach(form=>{
   form.elements.origin.addEventListener("change",()=>{
     form.querySelectorAll("[data-origin-group]").forEach(group=>{
       const selected=group.dataset.originGroup===form.elements.origin.value;
       group.hidden=!selected;
       group.querySelectorAll("input").forEach(input=>{
         input.disabled=!selected;
         input.checked=selected&&input.name==="asset"&&group.querySelectorAll('input[name="asset"]').length===1;
       });
       group.querySelectorAll("select").forEach(select=>{
         select.disabled=!selected;
         select.value="";
       });
     });
     this.syncCreationRelations(form);
     this.syncCreationChannels(form);
   });
   form.querySelectorAll('input[name="asset"]').forEach(el=>el.addEventListener("change",()=>this.syncCreationRelations(form)));
   form.querySelectorAll("[data-filter]").forEach(input=>input.addEventListener("change",()=>{
     const group=input.closest("[data-origin-group]");
     const origin=this.originGroups(this.data.origins)[Number(group.dataset.originGroup)];
     const filters=[...group.querySelectorAll("[data-filter]:checked")].map(el=>origin.filters[Number(el.value)]);
     if(filters.length&&form.elements.dynamic)form.elements.dynamic.checked=true;
     group.querySelectorAll('input[name="asset"]').forEach(el=>el.checked=!filters.length||filters.some(filter=>Object.entries(filter).every(([k,v])=>origin.origins[Number(el.value)].facets?.[k]===v)));
     this.syncCreationRelations(form);
   }));
   form.querySelectorAll("[data-select-channels]").forEach(button=>button.addEventListener("click",()=>{
     form.querySelectorAll('input[name="create_endpoint"]:not(:disabled)').forEach(input=>input.checked=true);
   }));
   form.querySelectorAll("[data-select-group]").forEach(button=>button.addEventListener("click",()=>{
     button.parentElement.querySelectorAll('input[name="asset"]:not(:disabled)').forEach(input=>input.checked=true);
     this.syncCreationRelations(form);
   }));
   form.addEventListener("submit",e=>{
     e.preventDefault();
     if(form.elements.origin.value==="")return;
     const assets=Array.from(form.querySelectorAll('input[name="asset"]:checked:not(:disabled)')).map(input=>Number(input.value));
     if(!assets.length){
       this.inlineWriteFeedback(this.t("selectSourceRequired"));
       return;
     }void this.create(Number(form.elements.origin.value),assets,form.elements.severity.value,form.elements.dynamic?.checked===true,form.elements.inherit_endpoints?.checked===true,[...form.querySelectorAll("[data-filter]:checked:not(:disabled)")].map(el=>Number(el.value)),this.activationValue(form),this.messageValue(form),[...form.querySelectorAll('input[name="create_endpoint"]:checked:not(:disabled)')].map(el=>this.data.endpoints[Number(el.value)].endpoint_id),form.elements.rule_name?.value||undefined);
   });
 });
 this.shadowRoot.querySelectorAll("[data-endpoint]").forEach(el=>el.addEventListener("change",()=>void this.authorizeEndpoint(Number(el.dataset.endpoint),el.checked)));
 this.shadowRoot.querySelectorAll("form[data-test-delivery]").forEach(form=>form.addEventListener("submit",e=>{
   e.preventDefault();
   if(globalThis.confirm(this.t("confirmTest")))void this.testDelivery(Number(form.dataset.testDelivery),form.elements.severity.value);
 }));
 this.shadowRoot.querySelectorAll("form[data-delivery-mode]").forEach(form=>form.addEventListener("submit",e=>{
   e.preventDefault();
   void this.setDeliveryPolicy({enabled:form.elements.enabled.checked,profile:form.elements.profile.value});
 }));
 this.shadowRoot.querySelectorAll("form[data-delivery-endpoint]").forEach(form=>form.addEventListener("submit",e=>{
   e.preventDefault();
   const endpoint=this.data.endpoints[Number(form.dataset.deliveryEndpoint)];
   if(endpoint)void this.setDeliveryPolicy({endpoint_id:endpoint.endpoint_id,preferences:{person_id:form.elements.person.value||null,default_minimum:form.elements.minimum.value,quiet_minimum:form.elements.quiet.value||null,away_allowed:form.elements.away.checked,financial_context_allowed:form.elements.financial_context_allowed.checked,...(form.elements.actions_enabled?{actions_enabled:form.elements.actions_enabled.checked}:{})}});
 }));
 this.shadowRoot.querySelectorAll("[data-default-endpoint]").forEach(el=>el.addEventListener("change",()=>{
   const row=this.data.endpoints[Number(el.dataset.defaultEndpoint)];
   if(!row)return;
   const selected=new Set(this.data.default_endpoints||[]);
   if(el.checked)selected.add(row.endpoint_id);
   else selected.delete(row.endpoint_id);
   void this.setDefaults([...selected]);
 }));
 this.shadowRoot.querySelectorAll("[data-rule-toggle]").forEach(el=>el.addEventListener("change",()=>void this.handleRuleToggle(el)));
 this.bindNamedEditor();
 this.shadowRoot.querySelectorAll("form[data-rule]").forEach(form=>{
   form.addEventListener("submit",e=>{
     e.preventDefault();
     const index=Number(form.dataset.rule),row=this.data.rules[index];
     const assets=Array.isArray(row.membership_options)?[...form.querySelectorAll('input[name="member"]:checked')].map(el=>row.membership_options[Number(el.value)].asset_id):undefined;
     const exclusions=Array.isArray(row.exclusion_options)?[...form.querySelectorAll('input[name="excluded"]:checked')].map(el=>row.exclusion_options[Number(el.value)].asset_id):undefined;
     void this.edit(index,form.elements.enabled.checked,form.elements.severity.value,[...form.querySelectorAll('input[name="endpoint"]:checked')].map(el=>this.data.endpoints[Number(el.value)].endpoint_id),assets,exclusions,form.elements.delay_seconds&&!form.elements.delay_seconds.disabled?Number(form.elements.delay_seconds.value):undefined,form.elements.cooldown_seconds?Number(form.elements.cooldown_seconds.value):undefined,form.elements.inherit_endpoints.checked,this.activationValue(form),this.groupValue(form,row),this.messageValue(form),form.elements.inbox.checked,form.elements.rule_name?.value||undefined);
   });
 });
 }
 legacyCreationForm(groups,endpoints){
   const t=k=>this.t(k);
   return groups.length?'<form class="notify-rule" data-create><label>'+ne(t("ruleName"))+'<input name="rule_name" maxlength="100"></label><label>'+ne(t("selectOrigin"))+' <select name="origin" required><option value="" disabled selected>'+ne(t("selectOrigin"))+'</option>'+this.originOptions(groups)+'</select></label><div data-assets><p>'+ne(t("selectAssets"))+'</p>'+groups.map((g,i)=>this.createOwner&&g.owner!==this.createOwner?"":'<div data-origin-group="'+i+'" hidden><button type="button" data-select-group="'+i+'">'+ne(t("chooseAll"))+'</button>'+(!this.contextual()&&g.filters.length?'<fieldset><legend>'+ne(t("groupFilter"))+'</legend><p>'+ne(t("groupFilterNote"))+'</p>'+g.filters.map((filter,j)=>'<label><input type="checkbox" name="group_filter" data-filter value="'+j+'" disabled>'+ne(Object.entries(filter).map(([k,v])=>t(k)+": "+v).join(" · "))+'</label>').join("")+'</fieldset>':"")+g.origins.map((o,j)=>'<label><input type="checkbox" name="asset" value="'+j+'" disabled>'+ne(o.title)+'</label>').join("")+(!this.destination()?this.relatedFields(this.groupRelations(g.origins),{},true):"")+'</div>').join("")+'</div>'+(!this.contextual()?'<label><input type="checkbox" name="dynamic">'+ne(t("dynamicGroup"))+'</label><p>'+ne(t("dynamicNote"))+'</p>':"")+'<label>'+ne(t("severity"))+' <select name="severity">'+["L1","L2","L3","L4"].map(level=>'<option value="'+level+'" '+(level==="L2"?"selected":"")+'>'+ne(t(level))+'</option>').join("")+'</select></label>'+(!this.destination()?'<label><input type="checkbox" name="inherit_endpoints">'+ne(t("inherit"))+'</label>'+this.creationChannels(endpoints)+this.activationFields()+this.messageFields():"")+'<button class="rhiUxQuickAction primary" type="submit" '+(this.busy?"disabled":"")+'>'+ne(t(this.destination()?"createDestination":"createRule"))+'</button></form>':"";
 }
 destinationSettings(){
   const t=k=>this.t(k),target=this.data.destination,create=this.legacyCreationForm(this.originGroups(this.data.origins||[]),this.data.endpoints||[]);
   return '<p>'+ne(t("destinationNote"))+'</p>'+rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:target?.title||t("destination"),subtitle:t(target?.channel||"owner_endpoint")}),facts:(!target?.available||!target?.enabled)?rhiUxState({state:"attention",title:t("destinationDisabled")}):""})+(this.config?.read_only===true?"":create)+'<div class="notify-list">'+(this.data.rules.length?this.data.rules.map((row,i)=>rhiUxAssetCardShell({identity:rhiUxAssetIdentity({title:row.named_rule?row.name:row.titles.join(" · ")||t("unknown"),subtitle:row.named_rule?[row.destination_partial?t("destinationPartial"):"",Number.isInteger(row.destination_event_count)?row.destination_selected_event_count+"/"+row.destination_event_count+" "+t("events"):""].filter(Boolean).join(" · "):this.domainTitle(row.owner)}),facts:rhiUxAssetFactGrid([...(row.named_rule?[]:[{label:t("severity"),value:t(row.severity)}]),{label:t("enabled"),value:t(row.enabled?"on":"off")}]),actions:row.destination_managed?ne(t("destinationManaged")):row.inherit_endpoints?ne(t("inherited")):this.config?.read_only===true?"":rhiUxQuickActionBar({label:t("destination"),actions:[{label:t(row.destination_selected?"removeDestination":"addDestination"),target:"destination:"+i,enabled:!this.busy&&(row.destination_selected||row.destination_can_select)},...(row.destination_partial&&row.destination_can_select?[{label:t("addDestination")+" · "+t("events")+" ("+row.destination_event_count+")",target:"destination-all:"+i,enabled:!this.busy}]:[])]})})).join(""):rhiUxState({state:"empty",title:t("noRules")}))+'</div>';
 }
 compactContent(){
   const t=k=>this.t(k),s=this.data.summary||{},events=(this.config?.view==="events"||this.page==="events");
   if(events){
     const row=s.latest_event;
     return row?rhiUxAssetIdentity({title:row.title,subtitle:rhiUxFormatDateTime(row.observed_at,{locale:this.locale()})}):rhiUxState({state:this.data.source_count?"empty":"unavailable",title:t(this.data.source_count?"noEvents":"noEventSources")});
   }
   const row=s.most_important;
   if(row)return rhiUxAssetIdentity({title:row.title,subtitle:t(row.severity)+" · "+rhiUxFormatDateTime(row.last_observed_at,{locale:this.locale()})})+rhiUxAssetFactGrid([{label:t("active"),value:this.data.count},...(this.data.protected_count?[{label:t("protected"),value:this.data.protected_count}]:[]),...(s.delivery_attention_count?[{label:t("deliveryAttention"),value:s.delivery_attention_count}]:[])]);
   return rhiUxState({state:s.available_source_count===0?"unavailable":"empty",title:t(s.available_source_count===0?"sourceUnavailable":"empty")});
 }
 mediaId(row,kind){
   if(!["snapshot","clip"].includes(kind))return null;
   const ref=row?.native_event_ref,id=ref?.media_source_ids?.[kind];
   return typeof ref?.provider==="string"&&/^[a-z0-9_]+$/.test(ref.provider)&&typeof id==="string"&&id.startsWith("media-source://"+ref.provider+"/")?id:null;
 }
 mediaDetails(row,index){
   const t=k=>this.t(k);
   return ["snapshot","clip"].map(kind=>{
     const id=this.mediaId(row,kind);
     if(!id)return "";
     const state=this.media?.index===index&&this.media?.kind===kind&&this.media?.id===id?this.media:null;
     return '<button class="rhiUxQuickAction" type="button" data-nav="media:'+index+':'+kind+'" '+(this.busy||state?.status==="loading"?"disabled":"")+'>'+ne(t(kind))+'</button>'+(state?.status==="loading"?'<p role="status">'+ne(t("mediaResolving"))+'</p>':state?.status==="error"?'<p role="status">'+ne(t("mediaUnavailable"))+'</p>':state?.status==="ready"?(state.hls?'<ha-hls-player controls playsinline url="'+ne(state.url)+'"></ha-hls-player>':'<a class="rhiUxQuickAction" href="'+ne(state.url)+'" target="_blank" rel="noopener noreferrer">'+ne(t("openMedia"))+'</a>'):"");
   }).join("");
 }
 async resolveMedia(index,kind){
   if(!this.h?.user?.is_admin||this.busy||this.page==="settings"||!Number.isInteger(index))return;
   const row=this.data?.items?.[index],id=this.mediaId(row,kind);
   if(!id)return;
   const seq=this.seq,h=this.h,request={index,kind,id,status:"loading"};
   this.media=request;
   this.render();
   try{
     const result=await h.callWS({type:"media_source/resolve_media",media_content_id:id});
     if(seq!==this.seq||this.media!==request||!this.h?.user?.is_admin)return;
     const mime=typeof result?.mime_type==="string"?result.mime_type.toLowerCase():"",url=result?.url,hls=kind==="clip"&&["application/x-mpegurl","application/vnd.apple.mpegurl"].includes(mime);
     const allowed=kind==="snapshot"?/^image\/(jpeg|jpg|png|webp|gif)$/.test(mime):hls||/^video\/(mp4|webm|ogg|quicktime)$/.test(mime);
     if(typeof url!=="string"||!url.startsWith("/")||url.startsWith("//")||!allowed)throw Error("unavailable");
     const resolved=new URL(url,globalThis.location.origin);
     if(resolved.origin!==globalThis.location.origin||!["http:","https:"].includes(resolved.protocol)||resolved.username||resolved.password)throw Error("unavailable");
     if(hls){
       if(!customElements.get("ha-hls-player")){
         const helpers=await globalThis.loadCardHelpers?.();
         if(!helpers?.importMoreInfoControl)throw Error("unavailable");
         helpers.importMoreInfoControl("camera");
         let timer;
         try{
           await Promise.race([customElements.whenDefined("ha-hls-player"),new Promise((_,reject)=>{
             timer=setTimeout(()=>reject(Error("unavailable")),5000);
           })]);
         }
         finally{
           clearTimeout(timer);
         }
       }
       if(!customElements.get("ha-hls-player"))throw Error("unavailable");
     }
     if(seq!==this.seq||this.media!==request||!this.h?.user?.is_admin)return;
     this.media={...request,status:"ready",url:resolved.href,hls};
   }
   catch(e){
     if(seq!==this.seq||this.media!==request)return;
     this.media={...request,status:"error"};
   }
   this.render();
 }

 channelSections(items,render){
   const groups=new Map();
   for(const [row,index] of items){
     const key=this.channelType(row);
     if(!groups.has(key))groups.set(key,[]);
     groups.get(key).push([row,index]);
   }
   return [...groups].map(([key,rows])=>'<section data-channel-group="'+ne(key)+'"><strong>'+ne(this.t(key))+' · '+rows.length+'</strong>'+rows.map(([row,i])=>render(row,i)).join("")+'</section>').join("");
 }
 channelType(row){
   const channel=row.logical_capability||row.channel||"notify";
   if(channel==="tv")return "tvs";
   if(["mobile_push","audio","visual"].includes(channel))return channel;
   return "otherChannels";
 }
 historyDetails(row,i){
   const t=k=>this.t(k);
   const deliveries=(row.delivery_details||[]).map((d,j)=>'<div class="notify-channel-row"><span>'+ne(d.title||t("unavailable"))+(d.event_at?' · '+ne(rhiUxFormatDateTime(d.event_at,{locale:this.locale()})):"")+'</span><span>'+ne(t(d.status==="failed"?"failedDelivery":d.status==="unknown"?"unknownDelivery":d.status))+'</span>'+(this.canRetryDelivery(row,d)?'<button class="rhiUxQuickAction" type="button" data-nav="retry:'+i+':'+j+'">'+ne(t("retryDelivery"))+'</button>':"")+'</div>').join("");
   const actions=!row.imported&&row.phase==="active"&&row.acknowledged===false&&row.scope_write_allowed!==false&&this.config?.read_only!==true&&this.h?.user?.is_admin?'<button class="rhiUxQuickAction" type="button" data-nav="ack:'+i+'">'+ne(t("acknowledge"))+'</button>':"";
   return (row.imported?'<small>'+ne(t("importedHistory"))+'</small>':"")+(row.message?'<p>'+ne(row.message)+'</p>':"")+(row.action_result&&row.current_delivery_round_matches!==false?'<small>'+ne(t("actionOutcome")+": "+t(({confirmed:"actionConfirmed",rejected:"actionRejected",unknown:"actionUnknown",submitting:"actionSubmitting"})[row.action_result.status]||"actionUnknown"))+'</small>':"")+deliveries+((row.delivery_history||[]).length?'<small>'+ne(t("deliveryHistory"))+'</small>'+row.delivery_history.map(d=>'<div class="notify-channel-row"><span>'+ne(d.title||t("unavailable"))+' · '+ne(rhiUxFormatDateTime(d.event_at,{locale:this.locale()}))+'</span><span>'+ne(t(d.status==="failed"?"failedDelivery":d.status==="unknown"?"unknownDelivery":d.status))+'</span></div>').join(""):"")+(row.action_history||[]).map(result=>'<div class="notify-channel-row"><span>'+ne(t("actionOutcome"))+' · '+ne(rhiUxFormatDateTime(result.event_at,{locale:this.locale()}))+'</span><span>'+ne(t(({confirmed:"actionConfirmed",rejected:"actionRejected",unknown:"actionUnknown",submitting:"actionSubmitting"})[result.status]||"actionUnknown"))+'</span></div>').join("")+this.mediaDetails(row,i)+actions;
 }
 timeline(events){
   const t=k=>this.t(k);
   return '<div class="notify-timeline">'+(this.data.items||[]).map((row,i)=>{
     const when=row.observed_at||row.history_at||row.last_observed_at;
     const state=[events?"":t(row.severity),t(row.phase),...(!events&&row.acknowledged===null?[t("unknownAcknowledgement")]:[])].filter(Boolean).join(" · ");
     const detail=events?this.mediaDetails(row,i):this.historyDetails(row,i);
     const title=ne(row.title||t("unknown")),domain=this.domainTitle(row.identity?.[0]),summary='<time>'+ne(rhiUxFormatDateTime(when,{locale:this.locale()}))+'</time><strong>'+title+' <small>'+ne(domain)+'</small></strong><span>'+ne(state)+'</span>';
     return events&&detail?'<div class="notify-timeline-row"><div class="notify-fact-row">'+summary+'</div><div class="notify-timeline-detail">'+detail+'</div></div>':detail?'<details class="notify-timeline-row" '+(this.media?.index===i?"open":"")+'><summary>'+summary+'</summary><div class="notify-timeline-detail">'+detail+'</div></details>':'<div class="notify-timeline-row"><div class="notify-fact-row">'+summary+'</div></div>';
   }).join("")+'</div>';
 }

 lastNotifications(){
   if(!this.standalone()||this.page!=="inbox"||!this.h?.user?.is_admin||!Array.isArray(this.data?.recent_channels))return "";
   const rows=this.data.recent_channels;
   if(!rows.length)return "";
   const t=k=>this.t(k),groups=new Map();
   for(const row of rows){
     const key=this.channelType(row);
     if(!groups.has(key))groups.set(key,[]);
     groups.get(key).push(row);
   }
   return '<section><h3 class="notify-settings-title">'+ne(t("lastNotifications"))+'</h3>'+(rows.length?[...groups].map(([key,items])=>'<div class="notify-last-channel"><strong>'+ne(t(key))+'</strong>'+items.map(row=>'<div class="notify-channel-row"><div><strong>'+ne(row.title||t("unavailable"))+'</strong><small>'+ne(row.event_title)+' · <span title="'+ne(t("eventTime"))+'">'+ne(rhiUxFormatDateTime(row.event_at,{locale:this.locale()}))+'</span>'+'</small></div><span>'+ne(t(row.status==="failed"?"failedDelivery":row.status==="unknown"?"unknownDelivery":row.status))+'</span></div>').join("")+'</div>').join(""):'<small>'+ne(t("noRecentNotifications"))+'</small>')+'</section>';
 }
 historyControls(){
   if(this.page!=="history"||!this.standalone())return "";
   const t=k=>this.t(k),f=this.data?.history_filters||{},select=(key,label,options,value)=>'<label>'+ne(label)+'<select aria-label="'+ne(label)+'" data-history-filter="'+key+'">'+options.map(([id,name])=>'<option value="'+ne(id)+'" '+(String(value??"")===String(id)?"selected":"")+'>'+ne(name)+'</option>').join("")+'</select></label>';
   return '<div class="notify-history-filters">'+select("hours",t("eventWindow"),[["",t("allTime")],...[1,6,24,168,720].map(h=>[h,t("hour"+h)])],this.historyHours)+select("owner",t("allDomains"),[["",t("allDomains")],...(f.owners||[]).map(id=>[id,this.domainTitle(id)])],this.historyOwner)+(this.h?.user?.is_admin?select("endpoint",t("allChannels"),[["",t("allChannels")],...(f.endpoints||[]).map(row=>[row.endpoint_id,row.title||t("unavailable")])],this.historyEndpoint):"")+'</div>';
 }
 publisherIssues(){
   if(!this.standalone()||!this.h?.user?.is_admin)return "";
   const rows=this.data?.publisher_diagnostics||[],t=k=>this.t(k);
   return rows.length?'<details><summary>'+ne(t("publisherDiagnostics"))+' · '+rows.length+'</summary>'+rows.map(row=>'<div class="notify-channel-row"><span>'+ne(row.entity_id)+(row.row===null?"":" · "+(row.row+1))+'</span><span>'+ne(t(row.reason))+(row.expected_publisher?'<small>'+ne(row.actual_publisher||row.actual_platform)+' → '+ne(row.actual_platform==="template"?row.expected_publisher:row.expected_platform)+'</small>':"")+'</span></div>').join("")+'</details>':"";
 }
 async navigate(target){
   if(this.busy||this.config?.compact===true)return;
   if(this.namedDraft&&["inbox","events","history","settings","refresh","reload_dashboard"].includes(target)){
     this.inlineWriteFeedback(this.t("discardRuleDraft"));
     return;
   }
   if(target==="reload_dashboard"){
     if(this.standalone()&&this.backendVersion&&this.backendVersion!==NOTIFY_MODULE_VERSION)globalThis.location?.reload();
     return;
   }
   if(["previous_page","next_page"].includes(target)){
     if(this.page==="settings"||!this.data)return;
     if(target==="next_page"&&!this.data.more||target==="previous_page"&&!this.offset)return;
     this.offset=Math.max(0,this.offset+(target==="next_page"?100:-100));
     await this.refresh();
     return;
   }
   if(target.startsWith("media:")){
     const [,index,kind]=target.split(":");
     await this.resolveMedia(Number(index),kind);
     return;
   }
   if((this.config?.view==="events"||this.page==="events")&&["hours:1","hours:6","hours:24"].includes(target)){
     this.eventHours=Number(target.slice(6));
     this.offset=0;
     await this.refresh();
     return;
   }
   if(target==="refresh"){
     this.offset=0;
     this.feedback=null;
     this.namedDraft=null;
     await this.refresh();
     return;
   }
   if(["inbox","events","history","settings"].includes(target)){
     if(!this.pages().includes(target))return;
     this.page=target;
     this.createOwner=null;
     this.editingRuleId=null;
     this.namedDraft=null;
     this.offset=0;
     this.feedback=null;
     await this.refresh();
     return;
   }
   if(this.config?.read_only===true||(this.config?.view==="events"||this.page==="events"))return;
   if(this.destination()){
     if(target.startsWith("destination:"))await this.setDestination(Number(target.slice(12)));
     else if(target.startsWith("destination-all:"))await this.setDestination(Number(target.slice(16)),true);
     return;
   }
   if(target.startsWith("named-")&&this.page==="settings"&&Array.isArray(this.data?.named_rules)&&this.h?.user?.is_admin){
     await this.namedNavigate(target);
     return;
   }
   if(target==="test_inbox"){
     await this.testInbox();
     return;
   }
   if(target.startsWith("edit-rule:")&&this.page==="settings"&&this.h?.user?.is_admin){
     const row=this.data?.rules?.[Number(target.slice(10))];
     if(!row||this.editingRuleId)return;
     this.createOwner=null;
     this.editingRuleId=row.rule_id;
     this.render();
     return;
   }
   if(target==="cancel-rule"&&this.page==="settings"){
     this.editingRuleId=null;
     this.render();
     return;
   }
   if(target.startsWith("create-owner:")&&this.page==="settings"&&!this.contextual()&&!this.editingRuleId){
     const owner=decodeURIComponent(target.slice(13));
     if(!(this.data?.origins||[]).some(row=>row.owner===owner))return;
     this.createOwner=owner;
     this.render();
     return;
   }
   if(target.startsWith("delete:")){
     const row=this.data?.rules?.[Number(target.slice(7))];
     if(row&&globalThis.confirm(this.t("confirmDelete")))await this.write("delete_rule",{expected_revision:this.data.revision,rule_id:row.rule_id},fresh=>!fresh.rules.some(item=>item.rule_id===row.rule_id));
     return;
   }
   if(target.startsWith("retry:")){
     const [,i,j]=target.split(":");
     const row=this.data?.items?.[Number(i)],delivery=row?.delivery_details?.[Number(j)];
     if(this.canRetryDelivery(row,delivery))await this.retryDelivery(row,delivery);
     return;
   }
   if(target.startsWith("ack:")){
     const row=this.data?.items?.[Number(target.slice(4))];
     if(row&&row.scope_write_allowed!==false)await this.write("acknowledge",{identity:row.identity},fresh=>fresh.items.some(item=>JSON.stringify(item.identity)===JSON.stringify(row.identity)&&item.acknowledged),false);
   }
 }
 async setDestination(index,complete=false){
   const row=this.data?.rules?.[index];
   if(!this.destination()||!row||row.inherit_endpoints||row.destination_managed||(!row.destination_selected&&!row.destination_can_select)||complete&&(!row.destination_partial||!row.destination_can_select))return;
   const selected=complete||!row.destination_selected,revision=this.data.revision;
   await this.write("set_rule",{expected_revision:revision,rule_id:row.rule_id,enabled:row.enabled,severity:row.severity,destination_endpoint_id:this.config.destination_endpoint_id,destination_selected:selected},fresh=>{
     if(fresh.revision!==revision+1)return false;
     const match=fresh.rules.find(item=>item.rule_id===row.rule_id);
     if(!selected)return !match||(!match.destination_selected&&!match.destination_partial&&(!Number.isInteger(match.destination_selected_event_count)||match.destination_selected_event_count===0));
     if(!match||!match.destination_selected||match.destination_partial||match.enabled!==row.enabled||match.severity!==row.severity)return false;
     return !Number.isInteger(row.destination_event_count)||(match.destination_event_count===row.destination_event_count&&match.destination_selected_event_count===row.destination_event_count);
   });
 }
 async createNative(index,active_state,severity,eventOnly=false){
   if(this.busy||this.contextual())return;
   const source=this.data?.native_sources?.[index];
   if(!source)return;
   const revision=this.data.revision;
   let created;
   if(eventOnly){
     const rules=JSON.stringify(this.data.rules.map(r=>r.rule_id).sort());
     await this.write("register_native_origin",{expected_revision:revision,registry_id:source.registry_id,active_state},fresh=>fresh.revision===created?.revision&&JSON.stringify(fresh.rules.map(r=>r.rule_id).sort())===rules&&fresh.origins.some(o=>o.owner==="ha_native"&&o.asset_id===source.registry_id&&o.event_id==="state_"+active_state),true,result=>{
       created=result;
     });
     return;
   }
   await this.write("create_native_rule",{expected_revision:revision,registry_id:source.registry_id,active_state,severity},fresh=>created?.revision===revision+1&&fresh.revision===created.revision&&fresh.rules.some(item=>item.rule_id===created.rule_id&&item.owner==="ha_native"&&item.event_id==="state_"+active_state&&Array.isArray(item.asset_ids)&&item.asset_ids.length===1&&item.asset_ids[0]===source.registry_id&&item.enabled===true&&item.severity===severity),true,result=>{
     created=result;
   });
 }

 nativeEventRegistration(){
   if(this.contextual()||this.config?.read_only===true||!this.h?.user?.is_admin)return "";
   const t=k=>this.t(k),sources=this.data?.named_origins?.filter(row=>row.native_candidate&&row.owner==="ha_native"&&["state_on","state_off"].includes(row.event_id))||[];
   if(!sources.length)return "";
   return '<details data-native-event-registration><summary>'+ne(t("nativeEvent"))+'</summary><form class="notify-rule" data-native-event-only><label>'+ne(t("nativeSource"))+' <select name="source" required><option value="" disabled selected>'+ne(t("nativeSource"))+'</option>'+sources.map(row=>'<option value="'+ne(JSON.stringify([row.asset_id,row.event_id]))+'">'+ne(row.title+" · "+t(row.event_id==="state_on"?"on":"off"))+'</option>').join("")+'</select></label><button type="submit" class="rhiUxQuickAction" '+(this.busy?"disabled":"")+'>'+ne(t("nativeEvent"))+'</button></form></details>';
 }
 async registerEventOnly(registryId,eventId,expectedRevision){
   if(this.busy||this.contextual()||this.config?.read_only===true||!this.h?.user?.is_admin||this.page!=="settings"||this.namedDraft||this.data?.revision!==expectedRevision)return;
   if(!["state_on","state_off"].includes(eventId)||!(this.data.named_origins||[]).some(row=>row.native_candidate&&row.owner==="ha_native"&&row.asset_id===registryId&&row.event_id===eventId))return;
   const rules=notifyCanonical(this.namedRows());
   let receipt;
   await this.write("register_native_origin",{expected_revision:expectedRevision,registry_id:registryId,active_state:eventId.slice(6)},fresh=>receipt?.registered===true&&receipt.revision===expectedRevision+1&&fresh.revision===receipt.revision&&notifyCanonical(fresh.named_rules)===rules&&(fresh.origins||[]).some(row=>row.owner==="ha_native"&&row.asset_id===registryId&&row.event_id===eventId),true,result=>{
     receipt=result;
   });
 }
 namedRows(){return this.data?.named_rules||[];}
 namedSettings(){
   const t=k=>this.t(k);
   if(this.namedDraft)return this.namedEditor();
   const rows=this.namedRows();
   return '<div class="notify-list" data-named-rules>'+rows.map((row,i)=>'<div class="notify-rule-row"><button type="button" class="rhiUxQuickAction" data-nav="named-edit:'+i+'">'+ne(row.name)+'</button><div class="notify-rule-controls"><input type="checkbox" class="notify-rule-toggle" role="switch" aria-label="'+ne(t("enabled")+" · "+row.name)+'" data-named-toggle="'+i+'" '+(row.enabled?"checked":"")+' '+(this.busy?"disabled":"")+'><button type="button" class="rhiUxQuickAction" data-nav="named-delete:'+i+'" aria-label="'+ne(t("deleteRule")+" · "+row.name)+'" '+(this.busy?"disabled":"")+'>'+ne(t("deleteRule"))+'</button></div></div>').join("")+(!rows.length?rhiUxState({state:"empty",title:t("noRules")}):"")+'<button type="button" class="rhiUxQuickAction primary" data-nav="named-create" '+(this.busy?"disabled":"")+'>'+ne(t("createRule"))+'</button>'+this.nativeEventRegistration()+'</div>';
 }
 async namedNavigate(target){
   if(this.config?.read_only||this.destination()||this.busy)return;
   const [action,index]=target.split(":");
   const row=this.namedRows()[Number(index)];
   if(action==="named-cancel"){
     this.namedDraft=null;
     this.feedback=null;
     this.render();
     return;
   }
   if(action==="named-create"||action==="named-edit"){
     if(this.namedDraft||action==="named-edit"&&!row)return;
     this.namedDraft={revision:this.data.revision,rule:row?JSON.parse(JSON.stringify(row)):{name:"",enabled:true,events:[],policy:{severity:"L2",inbox:true,recipient_selection:this.emptyRecipientSelection()}}};
     this.feedback=null;
     this.render();
     return;
   }
   if(action==="named-delete"&&row&&!this.namedDraft&&globalThis.confirm(this.t("confirmDelete"))){
     const revision=this.data.revision;
     await this.write("delete_rule",{expected_revision:revision,rule_id:row.rule_id},fresh=>fresh.revision===revision+1&&!fresh.named_rules.some(item=>item.rule_id===row.rule_id));
   }
 }
 emptyRecipientSelection(){
   return {person_ids:[],all_persons:false,exclude_person_ids:[],include_unassigned:false,channels:[],all_channels:false,exclude_channels:[],exclude_endpoint_ids:[]};
 }
 namedEventPanels(rule) {
   const cache = this.namedPanelsCache;
   if (this.namedDraft?.rule === rule && cache?.rule === rule &&
       cache.data === this.data && cache.locale === this.locale()) return cache.panels;

   const origins = this.data.named_origins || this.data.origins || [];
   const match = (event, origin) => event.owner === origin.owner &&
     event.event_id === origin.event_id &&
     (!event.event_kind || event.event_kind === origin.kind) &&
     (!event.protection || event.protection === "any" ||
      (event.protection === "protected") === !!origin.protected);
   const byEvent = new Map(), existing = new Map();
   const eventKey = row => JSON.stringify([row.owner, row.event_id]);
   for (const origin of origins) {
     const key = eventKey(origin);
     if (!byEvent.has(key)) byEvent.set(key, []);
     byEvent.get(key).push(origin);
   }
   for (const event of rule.events) {
     const key = eventKey(event);
     if (!existing.has(key)) existing.set(key, []);
     existing.get(key).push(event);
   }
   const panels = rule.events.map(event => ({
     event, prior:true,
     origins:(byEvent.get(eventKey(event)) || []).filter(origin => match(event, origin))
   }));
   const groups = new Map();
   for (const origin of origins) {
     if ((existing.get(eventKey(origin)) || []).some(event => match(event, origin))) continue;
     const key = JSON.stringify([origin.owner, origin.event_id, origin.kind, !!origin.protected]);
     if (!groups.has(key)) groups.set(key, {
       event:{owner:origin.owner,event_id:origin.event_id,event_kind:origin.kind,
              protection:origin.protected ? "protected" : "ordinary",assets:[]},
       prior:false,origins:[]
     });
     groups.get(key).origins.push(origin);
   }
   panels.push(...groups.values());

   // Retain unavailable saved identities and filters so opening an editor
   // cannot discard selections or broaden a rule.
   for (const panel of panels) {
     const event = panel.event;
     const known = new Set(panel.origins.map(origin => origin.asset_id));
     for (const id of new Set([...(event.assets || []), ...(event.exclude || [])])) {
       if (!known.has(id)) panel.origins.push({
         asset_id:id,title:this.t("unavailable")+" · "+id,retained:true
       });
     }
     const filters = this.originGroups(panel.origins.filter(origin => !origin.retained))[0]?.filters || [];
     panel.filters = [...filters];
     for (const filter of event.group_filters || []) {
       if (!panel.filters.some(value => notifyCanonical(value) === notifyCanonical(filter))) {
         panel.filters.push(filter);
       }
     }
     const included = new Set(event.assets || []);
     const excluded = new Set(event.exclude || []);
     panel.selected = panel.origins.filter(origin =>
       !excluded.has(origin.asset_id) &&
       (included.has(origin.asset_id) ||
        event.all_assets && (!(event.group_filters || []).length ||
          event.group_filters.some(filter =>
            Object.entries(filter).every(([key,value]) => origin.facets?.[key] === value)
          )))
     ).map(origin => origin.asset_id);
     panel.future = !!event.all_assets;
     panel.selectedFilters = (event.group_filters || []).map(filter =>
       panel.filters.findIndex(value => notifyCanonical(value) === notifyCanonical(filter))
     );
   }
   if (this.namedDraft?.rule === rule) {
     this.namedPanelsCache = {rule,data:this.data,locale:this.locale(),panels};
   }
   return panels;
 }
 namedCheck(name,value,label,checked,disabled=false){
   return '<label><input type="checkbox" name="'+ne(name)+'" value="'+ne(value)+'" '+(checked?"checked":"")+' '+(disabled?"disabled":"")+'>'+ne(label)+'</label>';
 }
 namedBulk(name){
   const t=k=>this.t(k),label=name==="channel"?t("allFutureCapabilities"):name==="device"?t("allListedDevices"):name==="endpoint"?t("allCurrentRoutes"):t("allCurrentMembers");
   return '<label><input type="checkbox" data-named-group="'+ne(name)+'">'+ne(label)+'</label><button type="button" class="rhiUxQuickAction" data-named-bulk="'+ne(name)+':none">'+ne(t("selectNone"))+'</button>';
 }
 namedEventControls(p){
   const t=k=>this.t(k),e=p.event,canFuture=!this.contextual()&&e.owner!=="ha_native"&&!!e.event_kind;
   return '<div data-named-members>'+this.namedBulk("event_asset")+p.origins.map(o=>this.namedCheck("event_asset",o.asset_id,o.title,p.selected.includes(o.asset_id))).join("")+'</div>'+((canFuture||p.future)?this.namedCheck("event_future","1",t("dynamicGroup"),p.future,!canFuture):"")+(canFuture&&p.filters.length?'<details><summary>'+ne(t("groupFilter"))+'</summary>'+p.filters.map((f,j)=>this.namedCheck("event_filter",String(j),Object.entries(f).map(([k,v])=>t(k)+": "+v).join(" · "),p.selectedFilters.includes(j))).join("")+'</details>':"");
 }
 namedEventFields(p,i,lazy=false){
   const t=k=>this.t(k),e=p.event,title=e.owner==="ha_native"?t("activeState")+" · "+t(e.event_id==="state_on"?"on":"off"):e.event_id.replaceAll("_"," ");
   return '<details data-named-event="'+i+'" data-event-owner="'+ne(e.owner)+'" data-event-id="'+ne(e.event_id)+'"><summary><span class="notify-event-title">'+ne(title)+(e.protection==="protected"?" · "+ne(t("protected")):"")+'</span><span class="notify-member-count" data-named-count>'+ne(p.selected.length+"/"+p.origins.length)+'</span></summary>'+(lazy?'<div data-event-unmounted></div>':this.namedEventControls(p))+'</details>';
 }
 mountNamedEvent(section){
   const target=section.querySelector("[data-event-unmounted]");
   if(!target)return;
   const p=this.namedEventPanels(this.namedDraft.rule)[Number(section.dataset.namedEvent)];
   target.outerHTML=this.namedEventControls(p);
 }
 namedEventSelection(section,p){
   return section.querySelector("[data-event-unmounted]")?{assets:[...p.selected],future:p.future,filters:[...p.selectedFilters],explicitExcluded:[]}:{assets:this.namedValues(section,"event_asset"),future:this.namedFlag(section,"event_future"),filters:this.namedValues(section,"event_filter").map(Number),explicitExcluded:[...section.querySelectorAll('input[name="event_asset"]')].filter(el=>el.dataset.eventExplicit==="exclude"&&!el.checked).map(el=>el.value)};
 }
 applyNamedFutureFilter(section,p,filters){
   const retained=new Set([...(p.event.exclude||[]),...(p.future&&p.event.group_filters?.length?p.event.assets||[]:[])]),origins=new Map(p.origins.map(o=>[o.asset_id,o]));
   for(const input of section.querySelectorAll('input[name="event_asset"]')){
     const origin=origins.get(input.value);
     if(!origin||origin.retained||retained.has(input.value)||input.dataset.eventExplicit)continue;
     input.checked=!filters.length||filters.some(f=>Object.entries(f).every(([k,v])=>origin.facets?.[k]===v));
   }
 }
 namedOwnerCounts(owner){
   const panels=this.namedEventPanels(this.namedDraft.rule);
   return [...owner.querySelectorAll("[data-named-event]")].reduce((counts,section)=>{
     const p=panels[Number(section.dataset.namedEvent)];
     return [counts[0]+this.namedEventSelection(section,p).assets.length,counts[1]+p.origins.length];
   },[0,0]);
 }
 namedSavedMembership(){
   const rule=this.namedDraft?.rule,rows=this.data?.named_route_membership?.[rule?.rule_id];
   if(!Array.isArray(rows)||rows.length!==rule.events.length)return "";
   const t=k=>this.t(k),catalog=new Map((this.data.endpoints||[]).map(row=>[row.endpoint_id,row]));
   return '<details><summary>'+ne(t("savedRouteMembership"))+'</summary><p class="notify-route-detail">'+ne(t("savedMembershipNote"))+'</p>'+rows.map((row,i)=>{
     const event=rule.events[i],available=new Set(row.available_endpoint_ids||[]),members=row.member_endpoint_ids||[];
     return '<div><strong>'+ne(this.domainTitle(event.owner)+" · "+event.event_id.replaceAll("_"," "))+'</strong> <small>'+ne(available.size+"/"+members.length+" "+t("routeCount"))+'</small>'+(members.length?'<ul>'+members.map(id=>{
       const target=catalog.get(id),status=target?.authorization_review_required?"routeReview":target?.enabled===false?"routeApproval":target?.available===false?"unavailable":"routeNotReady";
       return '<li>'+ne(target?.title||t("unavailable")+" · "+id)+(available.has(id)?"":" · "+ne(t(status)))+'</li>';
     }).join("")+'</ul>':'<p>'+ne(t("noMemberRoutes"))+'</p>')+'</div>';
   }).join("")+'</details>';
 }
 namedRecipientFields(policy,stepped=false){
   const t=k=>this.t(k),selection=policy.recipient_selection||this.emptyRecipientSelection(),people=(this.data.activation_sources||[]).filter(p=>(this.data.recipient_person_ids||[]).includes(p.registry_id));
   for(const id of [...selection.person_ids,...selection.exclude_person_ids])if(!people.some(p=>p.registry_id===id))people.push({registry_id:id,title:t("unavailable")+" · "+id});
   const channels=["mobile_push","notify","notify_service","tv","audio","visual"],endpoints=[...(this.data.endpoints||[])];
   const known=new Set(endpoints.map(row=>row.endpoint_id));
   for(const id of new Set([...(policy.endpoints||[]),...(selection.exclude_endpoint_ids||[])]))if(!known.has(id))endpoints.push({endpoint_id:id,title:t("unavailable")+" · "+id,enabled:false,available:false,channel:"owner_endpoint"});
   const mode=policy.recipient_selection?"grouped":"explicit";
   const groups=new Map();
   for(const row of endpoints){
     const key=row.logical_capability||row.channel||"owner_endpoint";
     if(!groups.has(key))groups.set(key,[]);
     groups.get(key).push(row);
   }
   if((selection.device_ids||[]).length||(selection.exclude_device_ids||[]).length){
     if(!groups.has("mobile_push"))groups.set("mobile_push",[]);
   }
   return '<div data-named-recipient><div '+(stepped?'data-named-step="persons" hidden':'')+'><label>'+ne(t("deliverySelection"))+' <select name="recipient_mode"><option value="explicit" '+(mode==="explicit"?"selected":"")+'>'+ne(t("explicitChannels"))+'</option><option value="grouped" '+(mode==="grouped"?"selected":"")+'>'+ne(t("groupedRecipients"))+'</option></select></label><fieldset data-named-people><legend>'+ne(t("persons"))+'</legend><div data-grouped-only '+(mode==="grouped"?"":"hidden")+'>'+this.namedCheck("all_persons","1",t("allPersonsFuture"),selection.all_persons)+'<div data-named-members>'+this.namedBulk("person")+people.map(p=>this.namedCheck("person",p.registry_id,p.title,!selection.exclude_person_ids.includes(p.registry_id)&&(selection.all_persons||selection.person_ids.includes(p.registry_id)))).join("")+'</div>'+this.namedCheck("include_unassigned","1",t("unassignedRecipient"),selection.include_unassigned)+'</div></fieldset></div><fieldset '+(stepped?'data-named-step="channels" hidden':'')+'><legend>'+ne(t("channels"))+'</legend><p class="notify-route-detail" data-named-eligible-summary></p>'+(stepped?this.namedSavedMembership():"")+'<div data-grouped-only '+(mode==="grouped"?"":"hidden")+'>'+this.namedCheck("all_channels","1",t("allChannelsFuture"),selection.all_channels)+'<div data-named-members>'+this.namedBulk("channel")+channels.map(c=>this.namedCheck("channel",c,t(({notify:"routeDevices",notify_service:"routeServices",owner_endpoint:"routeOwner"})[c]||c)+" · "+t("currentFuture"),!selection.exclude_channels.includes(c)&&(selection.all_channels||selection.channels.includes(c)))).join("")+'</div><div><button type="button" class="rhiUxQuickAction" data-named-scope="current">'+ne(t("currentRoutesOnly"))+'</button><button type="button" class="rhiUxQuickAction" data-named-scope="none">'+ne(t("clearChannelSelection"))+'</button></div></div><div data-explicit-only '+(mode==="explicit"?"":"hidden")+'>'+this.namedCheck("inherit_endpoints","1",t("inherit"),!!policy.inherit_endpoints)+'</div>'+(endpoints.length?'<p class="notify-route-detail">'+ne(t("routeRecovery"))+'</p>':rhiUxState({state:"empty",title:t("noRoutesDiscovered")}))+[...groups].map(([channel,rows])=>this.namedEndpointGroup(channel,rows,policy,selection,mode)).join("")+'</fieldset></div>';
 }
 namedEndpointGroup(channel,rows,policy,selection,mode){
   const t=k=>this.t(k),devices=new Map();
   for(const row of rows){
     const key=row.logical_device_id||row.endpoint_id;
     if(!devices.has(key))devices.set(key,{title:row.logical_device_title||row.title||t("unavailable"),logical:!!row.logical_device_id,rows:[]});
     devices.get(key).rows.push(row);
   }
   if(channel==="mobile_push")for(const id of [...(selection.device_ids||[]),...(selection.exclude_device_ids||[])])if(!devices.has(id)){
     const retained=(this.data.endpoints||[]).find(row=>row.logical_device_id===id);
     devices.set(id,{title:retained?.logical_device_title||t("unavailable")+" · "+id,logical:true,rows:[]});
   }
   const aliases=group=>group.rows.map(row=>this.namedCheck("endpoint",row.endpoint_id,[row.title||t("unavailable"),row.person_title,row.authorization_review_required?t("routeReview"):row.enabled?t("routeReady"):t("routeApproval"),!row.available?t("unavailable"):""].filter(Boolean).join(" · "),(policy.endpoints||[]).includes(row.endpoint_id),!(policy.endpoints||[]).includes(row.endpoint_id)&&(!row.enabled||!row.available))+(row.enabled&&row.available?'<small data-route-ineligible hidden>'+ne(t("routeNotCompatible"))+'</small>':"")+'<span data-grouped-only '+(mode==="grouped"?"":"hidden")+'>'+this.namedCheck("excluded_endpoint",row.endpoint_id,t("excludeChannel")+" · "+(row.title||t("unavailable")),selection.exclude_endpoint_ids.includes(row.endpoint_id))+'</span>').join("");
   return '<details><summary>'+ne(t(({notify:"routeDevices",notify_service:"routeServices",owner_endpoint:"routeOwner"})[channel]||channel))+'<span class="notify-member-count">'+ne(rows.filter(r=>r.enabled&&r.available).length+'/'+rows.length+' '+t("routeCount"))+'</span></summary><div data-named-members>'+this.namedBulk("endpoint")+(channel==="mobile_push"?'<div data-grouped-only '+(mode==="grouped"?"":"hidden")+'>'+this.namedBulk("device")+'</div>':"")+[...devices].map(([id,group])=>group.logical?'<div data-logical-device="'+ne(id)+'"><div data-grouped-only '+(mode==="grouped"?"":"hidden")+'>'+this.namedCheck("device",id,group.title+" · "+t("currentFuture"),(selection.device_ids||[]).includes(id))+this.namedCheck("excluded_device",id,t("excludeDevice"),(selection.exclude_device_ids||[]).includes(id))+'</div>'+(group.rows.length?'<details><summary>'+ne(mode==="explicit"?group.title:t("deliveryRoutes"))+'</summary>'+aliases(group)+'</details>':"")+'</div>':aliases(group)).join("")+'</div></details>';
 }
 namedAdvancedFields(policy,origins,lazy=false){
   const t=k=>this.t(k),summary=[t(policy.severity||"L2"),t(policy.inbox===false?"inboxOff":"showInbox"),t(Object.keys(policy.activation||{}).length?"activation":"noConditions"),...(Object.keys(policy.message_context||{}).length?[t("messageContext")]:[]),...(policy.delay_seconds?[t("delaySeconds")+": "+policy.delay_seconds]:[]),...(policy.cooldown_seconds?[t("cooldownSeconds")+": "+policy.cooldown_seconds]:[])].join(" · ");
   return '<details data-named-advanced><summary>'+ne(t("ruleDetails"))+'<small class="notify-route-detail">'+ne(summary)+'</small></summary>'+(lazy?'<div data-advanced-unmounted></div>':this.namedAdvancedControls(policy,origins))+'</details>';
 }
 namedAdvancedControls(policy,origins){
   const t=k=>this.t(k);
   return '<label>'+ne(t("severity"))+' <select name="severity">'+["L1","L2","L3","L4"].map(level=>'<option value="'+level+'" '+(level===(policy.severity||"L2")?"selected":"")+'>'+ne(t(level))+'</option>').join("")+'</select></label>'+this.namedCheck("inbox","1",t("showInbox"),policy.inbox!==false)+this.activationFields(policy.activation||{})+this.messageFields(policy.message_context||{},this.groupRelations(origins))+'<label>'+ne(t("delaySeconds"))+'<input type="number" name="delay_seconds" min="0" max="86400" step="1" value="'+ne(policy.delay_seconds||0)+'"></label><label>'+ne(t("cooldownSeconds"))+'<input type="number" name="cooldown_seconds" min="0" max="86400" step="1" value="'+ne(policy.cooldown_seconds||0)+'"></label>';
 }
 mountNamedAdvanced(section){
   const target=section.querySelector("[data-advanced-unmounted]");
   if(!target)return;
   const rule=this.namedDraft.rule,panels=this.namedEventPanels(rule),owner=section.closest("[data-named-policy]");
   const p=owner.dataset.namedPolicy==="common"?null:panels[Number(owner.dataset.namedPolicy)];
   target.outerHTML=this.namedAdvancedControls(p?{...rule.policy,...p.event.policy}:rule.policy,p?p.origins:panels.flatMap(x=>x.origins));
 }
 namedEditor(){
   const t=k=>this.t(k),rule=this.namedDraft.rule,panels=this.namedEventPanels(rule),lazy=panels.reduce((n,p)=>n+p.origins.length,0)>64,owners=new Map();
   panels.forEach((p,i)=>{
     if(!owners.has(p.event.owner))owners.set(p.event.owner,[]);
     owners.get(p.event.owner).push([p,i]);
   });
   return '<form class="notify-rule" data-named-editor><label>'+ne(t("ruleName"))+'<input name="name" required maxlength="100" value="'+ne(rule.name)+'"></label><div role="tablist" aria-label="'+ne(t("rules"))+'">'+["events","persons","channels"].map((step,i)=>'<button type="button" class="rhiUxQuickAction" role="tab" data-named-tab="'+step+'" aria-selected="'+(i===0)+'">'+ne(t(step))+'</button>').join("")+'</div><fieldset data-named-step="events"><legend>'+ne(t("events"))+'</legend>'+[...owners].map(([owner,items])=>'<details data-named-owner="'+ne(owner)+'"><summary><span class="notify-event-title">'+ne(this.domainTitle(owner))+'</span><span class="notify-member-count" data-named-count>'+ne(items.reduce((n,[p])=>n+p.selected.length,0)+"/"+items.reduce((n,[p])=>n+p.origins.length,0))+'</span></summary><div data-named-members>'+this.namedBulk("event_asset")+items.map(([p,i])=>this.namedEventFields(p,i,lazy)).join("")+'</div></details>').join("")+'</fieldset><section data-named-policy="common">'+this.namedRecipientFields(rule.policy,true)+this.namedAdvancedFields(rule.policy,panels.flatMap(p=>p.origins),lazy)+'</section><details data-named-event-policies '+(panels.some(p=>p.selected.length||p.future)?"":"hidden")+'><summary>'+ne(t("eventPolicy"))+' <span class="notify-member-count" data-named-policy-count>'+ne(panels.filter(p=>p.selected.length||p.future).length+" "+t("eventPolicyCount"))+'</span></summary>'+panels.map((p,i)=>'<details data-named-policy="'+i+'" '+(!p.selected.length&&!p.future?"hidden":"")+'><summary>'+ne(this.domainTitle(p.event.owner)+" · "+(p.event.owner==="ha_native"?t("activeState")+" · "+t(p.event.event_id==="state_on"?"on":"off"):p.event.event_id.replaceAll("_"," ")))+'</summary>'+this.namedCheck("override","1",t("customizeEvent"),!!p.event.policy)+'<div data-override-fields></div></details>').join("")+'</details><button type="submit" class="rhiUxQuickAction primary" '+(this.busy?"disabled":"")+'>'+ne(t("save"))+'</button><button type="button" class="rhiUxQuickAction" data-nav="named-cancel" '+(this.busy?"disabled":"")+'>'+ne(t("cancel"))+'</button></form>';
 }
 namedValues(section,name,checked=true){return [...section.querySelectorAll('input[name="'+name+'"]')].filter(el=>!checked||el.checked).map(el=>el.value);}
 namedFlag(section,name){return section?.querySelector('input[name="'+name+'"]')?.checked===true;}
 namedFieldAdapter(section){
   return {querySelectorAll:s=>section.querySelectorAll(s),elements:Object.fromEntries([...section.querySelectorAll("input[name],select[name]")].map(el=>[el.name,el]))};
 }
 namedDirtyFields(section){return new Set((section?.dataset.dirtyFields||"").split(",").filter(Boolean));}
 namedPolicyValue(section, prior, base = {}) {
   const policy = {...prior};
   const recipient = section.querySelector("[data-named-recipient]");
   const advanced = section.querySelector("[data-named-advanced]");
   const recipientDirty = this.namedDirtyFields(recipient);
   const advancedDirty = this.namedDirtyFields(advanced);

   // Only dirty controls may alter retained settings.
   if (recipientDirty.size) {
     const mode = recipient.querySelector('select[name="recipient_mode"]').value;
     const ids = name => this.namedValues(recipient,name);
     const all = name => this.namedFlag(recipient,name);
     const allIds = name => this.namedValues(recipient,name,false);
     const difference = (left,right) => left.filter(value => !right.includes(value));
     const modeChanged = recipientDirty.has("recipient_mode");
     const changed = (...names) => modeChanged || names.some(name => recipientDirty.has(name));

     if (changed("endpoint")) policy.endpoints = ids("endpoint");
     if (mode === "grouped") {
       const initial = prior.recipient_selection || base.recipient_selection || this.emptyRecipientSelection();
       const selection = {...initial};
       if (changed("person","all_persons")) Object.assign(selection,{
         person_ids:all("all_persons") ? [] : ids("person"),
         all_persons:all("all_persons"),
         exclude_person_ids:all("all_persons") ? difference(allIds("person"),ids("person")) : []
       });
       if (changed("include_unassigned")) selection.include_unassigned = all("include_unassigned");
       if (changed("channel","all_channels")) Object.assign(selection,{
         channels:all("all_channels") ? [] : ids("channel"),
         all_channels:all("all_channels"),
         exclude_channels:all("all_channels") ? difference(allIds("channel"),ids("channel")) :
           recipientDirty.has("channel_scope") ? (initial.exclude_channels || []) : []
       });
       if (changed("excluded_endpoint")) selection.exclude_endpoint_ids = ids("excluded_endpoint");
       if (changed("device")) selection.device_ids = ids("device");
       if (changed("excluded_device")) selection.exclude_device_ids = ids("excluded_device");
       if (modeChanged || changed("person","all_persons","include_unassigned","channel","all_channels",
                                  "excluded_endpoint","device","excluded_device")) {
         policy.inherit_endpoints = false;
         policy.recipient_selection = selection;
       }
     } else if (base.recipient_selection || prior.recipient_selection === null) {
       policy.recipient_selection = null;
       policy.endpoints = ids("endpoint");
       policy.inherit_endpoints = false;
     } else {
       if (modeChanged) delete policy.recipient_selection;
       if (changed("inherit_endpoints")) policy.inherit_endpoints = all("inherit_endpoints");
     }
   }

   if (advancedDirty.size) {
     const fields = this.namedFieldAdapter(advanced);
     if (advancedDirty.has("severity")) policy.severity = fields.elements.severity.value;
     if (advancedDirty.has("inbox")) policy.inbox = fields.elements.inbox.checked;
     if (advancedDirty.has("delay_seconds")) policy.delay_seconds = Number(fields.elements.delay_seconds.value);
     if (advancedDirty.has("cooldown_seconds")) policy.cooldown_seconds = Number(fields.elements.cooldown_seconds.value);
     if ([...advancedDirty].some(name => name.startsWith("activation_"))) {
       policy.activation = this.activationValue(fields);
     }
     if ([...advancedDirty].some(name => name.startsWith("message_"))) {
       policy.message_context = this.messageValue(fields);
     }
   }
   return policy;
 }
 collectNamedRule(form) {
   const draft = this.namedDraft;
   const rule = draft.rule;
   const panels = this.namedEventPanels(rule);
   const events = [];
   const common = form.querySelector('[data-named-policy="common"]');
   const policy = this.namedPolicyValue(common, rule.policy);
   const same = (left,right) => notifyCanonical([...left].sort()) === notifyCanonical([...right].sort());

   for (const section of form.querySelectorAll("[data-named-event]")) {
     const i = Number(section.dataset.namedEvent);
     const panel = panels[i];
     const prior = panel.event;
     const {assets,future,filters,explicitExcluded=[]} = this.namedEventSelection(section,panel);
     if (!assets.length && !future) continue;
     const event = {...prior};

     // Preserve the saved selection representation unless the user changes it.
     if (!panel.prior || future !== panel.future || !same(assets,panel.selected) ||
         !same(filters,panel.selectedFilters) ||
         future && explicitExcluded.some(id => !(prior.exclude || []).includes(id))) {
       delete event.assets;
       delete event.all_assets;
       delete event.exclude;
       delete event.group_filters;
       if (future) {
         event.all_assets = true;
         const selectedFilters = filters.map(index => panel.filters[index]);
         const matches = origin => !selectedFilters.length || selectedFilters.some(filter =>
           Object.entries(filter).every(([key,value]) => origin.facets?.[key] === value)
         );
         event.exclude = panel.origins.filter(origin =>
           !assets.includes(origin.asset_id) &&
           (matches(origin) || (prior.exclude || []).includes(origin.asset_id) ||
             explicitExcluded.includes(origin.asset_id))
         ).map(origin => origin.asset_id).sort();
         if (selectedFilters.length) {
           event.group_filters = selectedFilters;
           const additions = panel.origins.filter(origin =>
             assets.includes(origin.asset_id) && !matches(origin)
           ).map(origin => origin.asset_id).sort();
           if (additions.length) event.assets = additions;
         }
       } else {
         event.assets = assets.sort();
       }
     }
     const override = form.querySelector('[data-named-policy="'+i+'"]');
     if (this.namedFlag(override,"override")) {
       const changed = this.namedPolicyValue(override,prior.policy || {},policy);
       if (Object.keys(changed).length) event.policy = changed;
       else delete event.policy;
     } else {
       delete event.policy;
     }
     events.push(event);
   }
   return {
     expected_revision:draft.revision,name:form.elements.name.value.trim(),
     enabled:rule.enabled,events,policy,...(rule.rule_id ? {rule_id:rule.rule_id} : {})
   };
 }
 namedTab(form,step){
   if(!["events","persons","channels"].includes(step))return;
   for(const tab of form.querySelectorAll("[data-named-tab]"))tab.setAttribute("aria-selected",String(tab.dataset.namedTab===step));
   for(const panel of form.querySelectorAll("[data-named-step]"))panel.hidden=panel.dataset.namedStep!==step;
 }
 namedCompatibleEndpoints(panels,selections){
   const selected=selections.flatMap(({index,assets})=>panels[index].origins.filter(o=>assets.includes(o.asset_id)));
   if(!selected.length||selected.some(o=>o.retained))return new Set();
   const allowed=selected.map(o=>new Set(o.eligible_endpoint_ids||[]));
   allowed.sort((a,b)=>a.size-b.size);
   return new Set([...allowed[0]].filter(id=>allowed.every(set=>set.has(id))));
 }
 syncNamedCompatibility(form){
   const panels=this.namedEventPanels(this.namedDraft.rule),selections=[...form.querySelectorAll("[data-named-event]")].map(section=>({index:Number(section.dataset.namedEvent),assets:this.namedEventSelection(section,panels[Number(section.dataset.namedEvent)]).assets}));
   for(const section of form.querySelectorAll("[data-named-policy]")){
     const common=section.dataset.namedPolicy==="common",effective=common?selections.filter(row=>{
       const override=form.querySelector('[data-named-policy="'+row.index+'"]');
       return !this.namedFlag(override,"override")||(!Object.hasOwn(panels[row.index].event.policy||{},"endpoints")&&!["endpoint","recipient_mode"].some(field=>this.namedDirtyFields(override.querySelector("[data-named-recipient]")).has(field)));
     }):selections.filter(row=>row.index===Number(section.dataset.namedPolicy)),eligible=this.namedCompatibleEndpoints(panels,effective);
     const controls=[...section.querySelectorAll('input[name="endpoint"]')],hasSources=effective.some(row=>row.assets.length);
     for(const el of controls){
       const ready=eligible.has(el.value);
       el.dataset.currentEligible=String(ready);
       el.disabled=!el.checked&&!ready;
       const label=el.closest("label");
       label?.setAttribute("aria-disabled",String(el.disabled));
       const detail=label?.nextElementSibling;
       if(detail?.hasAttribute("data-route-ineligible"))detail.hidden=!hasSources||eligible.has(el.value);
     }
     const summary=section.querySelector("[data-named-eligible-summary]");
     if(summary)summary.textContent=(hasSources?this.t("eligibleRoutes")+": "+eligible.size:this.t("selectSourceRequired"))+" · "+this.t("explicitRoutes")+": "+controls.filter(el=>el.checked).length;
   }
   this.syncNamedGroups(form);
 }
 syncNamedGroups(form){
   for(const group of form.querySelectorAll("[data-named-group]")){
     if(group.dataset.namedGroup==="event_asset"&&!group.closest("[data-named-event]")){
       const [selected,total]=this.namedOwnerCounts(group.closest("[data-named-owner]"));
       group.checked=total>0&&selected===total;
       group.indeterminate=selected>0&&selected<total;
       group.disabled=!total;
       continue;
     }
     const members=[...group.closest("[data-named-members]").querySelectorAll('input[name="'+group.dataset.namedGroup+'"]')].filter(el=>!el.disabled||el.checked),count=members.filter(el=>el.checked).length;
     group.checked=members.length>0&&count===members.length;
     group.indeterminate=count>0&&count<members.length;
     group.disabled=!members.length;
   }
 }
 namedGroupChange(control,name,selected){
   const area=control.closest("[data-named-members]");
   if(name==="event_asset")for(const section of area.querySelectorAll("[data-named-event]"))this.mountNamedEvent(section);
   for(const el of area.querySelectorAll('input[name="'+name+'"]:not(:disabled)')){
     el.checked=selected;
     if(name==="event_asset")el.dataset.eventExplicit=selected?"include":"exclude";
   }
   if(!selected&&name==="event_asset"){
     const section=control.closest("[data-named-event]")||control.closest("[data-named-owner]");
     for(const el of section.querySelectorAll('input[name="event_future"]:not(:disabled),input[name="event_filter"]'))el.checked=false;
   }
   if(!selected&&["person","channel"].includes(name)){
     const future=control.closest("[data-named-recipient]").querySelector('input[name="'+(name==="person"?"all_persons":"all_channels")+'"]');
     if(future)future.checked=false;
   }
 }
 namedChannelScope(recipient,current){
   for(const el of recipient.querySelectorAll('input[name="endpoint"]'))el.checked=current&&el.dataset.currentEligible==="true";
   for(const el of recipient.querySelectorAll('input[name="channel"],input[name="device"],input[name="all_channels"]'))el.checked=false;
 }
 updateNamedPolicyVisibility(form){
   let active=0;
   const panels=this.namedEventPanels(this.namedDraft.rule);
   for(const section of form.querySelectorAll("[data-named-event]")){
     const override=form.querySelector('[data-named-policy="'+section.dataset.namedEvent+'"]'),p=panels[Number(section.dataset.namedEvent)],selection=this.namedEventSelection(section,p),selected=selection.assets.length,future=selection.future,count=section.querySelector(":scope > summary [data-named-count]");
     if(count)count.textContent=selected+"/"+p.origins.length;
     if(override)override.hidden=!selected&&!future;
     if(selected||future)active++;
   }
   for(const owner of form.querySelectorAll("[data-named-owner]")){
     const count=owner.querySelector(":scope > summary [data-named-count]");
     if(count)count.textContent=this.namedOwnerCounts(owner).join("/");
   }
   const policies=form.querySelector("[data-named-event-policies]");
   if(policies){
     policies.hidden=!active;
     const count=policies.querySelector("[data-named-policy-count]");
     if(count)count.textContent=active+" "+this.t("eventPolicyCount");
   }
   this.syncNamedCompatibility(form);
 }
 mountNamedOverride(section){
   const target=section.querySelector("[data-override-fields]");
   if(!target||target.childElementCount||!this.namedFlag(section,"override"))return;
   const rule=this.namedDraft.rule,p=this.namedEventPanels(rule)[Number(section.dataset.namedPolicy)];
   if(!p)return;
   const common=this.namedPolicyValue(section.closest("form").querySelector('[data-named-policy="common"]'),rule.policy),effective={...common,...p.event.policy};
   target.innerHTML=this.namedRecipientFields(effective)+this.namedAdvancedFields(effective,p.origins);
   this.syncNamedCompatibility(section.closest("form"));
 }
 bindNamedEditor(){
   this.shadowRoot.querySelectorAll("[data-named-toggle]").forEach(el=>el.addEventListener("change",async()=>{
     const row=this.namedRows()[Number(el.dataset.namedToggle)],enabled=el.checked;
     if(!row)return;
     el.checked=row.enabled;
     el.disabled=true;
     await this.toggleNamedRule(row,enabled);
     if(el.isConnected){
       el.checked=this.namedRows().find(r=>r.rule_id===row.rule_id)?.enabled??row.enabled;
       el.disabled=false;
     }
   }));
   this.shadowRoot.querySelectorAll("form[data-named-editor]").forEach(form=>{
     const mark=(el,field=el.name)=>{
       const section=el.closest("[data-named-recipient],[data-named-advanced]");
       if(section&&field){
         const dirty=this.namedDirtyFields(section);
         dirty.add(field);
         section.dataset.dirtyFields=[...dirty].join(",");
       }
     };
     form.addEventListener("input",e=>mark(e.target));
     form.addEventListener("change",e=>{
       const el=e.target;
       if(el.dataset.namedGroup){
         this.namedGroupChange(el,el.dataset.namedGroup,el.checked);
         mark(el,el.dataset.namedGroup);
         this.updateNamedPolicyVisibility(form);
         return;
       }mark(el);
       if(el.name==="event_asset")el.dataset.eventExplicit=el.checked?"include":"exclude";
       if(el.name==="recipient_mode"){
         const section=el.closest("[data-named-recipient]");
         if(el.value==="explicit"){
           for(const input of section.querySelectorAll('input[name="endpoint"],input[name="inherit_endpoints"]'))input.checked=false;
         }
         for(const group of section.querySelectorAll("[data-grouped-only]"))group.hidden=el.value!=="grouped";
         for(const group of section.querySelectorAll("[data-explicit-only]"))group.hidden=el.value!=="explicit";
       }
       if(["all_persons","all_channels"].includes(el.name)&&el.checked){
         const section=el.closest("[data-named-recipient]"),name=el.name==="all_persons"?"person":"channel";
         for(const member of section.querySelectorAll('input[name="'+name+'"]'))member.checked=true;
       }
       if(el.name==="override"){
         const section=el.closest("[data-named-policy]"),fields=section.querySelector("[data-override-fields]");
         if(el.checked){
           this.mountNamedOverride(section);
           fields.hidden=false;
         }
         else fields.hidden=true;
       }
       if(["event_filter","event_future"].includes(el.name)){
         const section=el.closest("[data-named-event]"),p=this.namedEventPanels(this.namedDraft.rule)[Number(section.dataset.namedEvent)],filters=this.namedValues(section,"event_filter").map(i=>p.filters[Number(i)]),future=section.querySelector('input[name="event_future"]');
         if(el.name==="event_filter"&&future&&!future.disabled)future.checked=true;
         if(future?.checked)this.applyNamedFutureFilter(section,p,filters);
       }
       this.updateNamedPolicyVisibility(form);
     });
     form.addEventListener("click",e=>{
       const tab=e.target.closest("[data-named-tab]");
       if(tab){
         this.namedTab(form,tab.dataset.namedTab);
         return;
       }
       const scope=e.target.closest("[data-named-scope]");
       if(scope){
         const recipient=scope.closest("[data-named-recipient]");
         this.namedChannelScope(recipient,scope.dataset.namedScope==="current");
         for(const field of ["endpoint","channel","device","all_channels","channel_scope"])mark(scope,field);
         this.updateNamedPolicyVisibility(form);
         return;
       }
       const button=e.target.closest("[data-named-bulk]");
       if(!button)return;
       const [name,mode]=button.dataset.namedBulk.split(":");
       this.namedGroupChange(button,name,mode==="all");
       mark(button,name);
       this.updateNamedPolicyVisibility(form);
     });
     this.syncNamedCompatibility(form);
     form.addEventListener("toggle",e=>{
       if(e.target.matches?.("details[data-named-advanced]")&&e.target.open)this.mountNamedAdvanced(e.target);
     },true);
     form.querySelectorAll("[data-named-event]").forEach(section=>section.addEventListener("toggle",()=>{
       if(section.open){
         this.mountNamedEvent(section);
         this.updateNamedPolicyVisibility(form);
       }
     }));
     form.querySelectorAll("details[data-named-policy]").forEach(section=>section.addEventListener("toggle",()=>{
       if(section.open)this.mountNamedOverride(section);
     }));
     form.addEventListener("submit",e=>{
       e.preventDefault();
       try{
         void this.saveNamedRule(this.collectNamedRule(form));
       }
       catch(error){
         this.inlineWriteFeedback(error.message);
       }
     });
   });
 }
 async toggleNamedRule(row,enabled){
   if(this.busy||this.namedDraft||this.config?.read_only||!this.h?.user?.is_admin||this.page!=="settings"||typeof enabled!=="boolean"||row.enabled===enabled)return;
   const revision=this.data.revision;
   await this.write("set_rule",{expected_revision:revision,rule_id:row.rule_id,enabled,severity:row.policy.severity},fresh=>fresh.revision===revision+1&&fresh.named_rules.some(item=>notifyCanonical(item)===notifyCanonical({...row,enabled})));
 }
 async saveNamedRule(request){
   if(this.busy||!this.namedDraft||this.config?.read_only||!this.h?.user?.is_admin||this.page!=="settings"||request.expected_revision!==this.namedDraft.revision||request.rule_id!==this.namedDraft.rule.rule_id)return;
   if(!request.name||!request.events.length){
     this.inlineWriteFeedback(this.t("selectSourceRequired"));
     return;
   }
   let receipt;
   const {expected_revision,rule_id,...payload}=request;
   await this.write("save_named_rule",request,fresh=>fresh.revision===expected_revision+1&&fresh.named_rules.some(item=>notifyCanonical(item)===notifyCanonical({...payload,rule_id:rule_id||receipt?.rule_id})),true,result=>{
     receipt=result;
   });
 }
 groupRelations(origins){
   const labels=new Map();
   for(const origin of origins)for(const row of origin.context_relations||[]){
     if(!labels.has(row.asset_id))labels.set(row.asset_id,new Set());
     labels.get(row.asset_id).add(row.title);
   }
   return [...labels].filter(([,titles])=>titles.size===1).map(([asset_id,titles])=>({asset_id,title:[...titles][0]}));
 }
 relatedFields(relations,policy={},disabled=false){
   relations=[...relations];
   for(const id of policy.related_ids||[])if(!relations.some(r=>r.asset_id===id))relations.push({asset_id:id,title:this.t("unavailable")});
   return relations.length?'<fieldset><legend>'+ne(this.t("relatedSelection"))+'</legend>'+relations.map(r=>'<label><input type="checkbox" name="message_related" value="'+ne(r.asset_id)+'" '+((policy.related_ids||[]).includes(r.asset_id)?"checked":"")+' '+(disabled?"disabled":"")+'>'+ne(r.title)+'</label>').join("")+'</fieldset>':"";
 }
 creationChannels(endpoints){
   return '<fieldset><legend>'+ne(this.t("channels"))+'</legend><button type="button" data-select-channels hidden>'+ne(this.t("allEligible"))+'</button><small data-no-channels hidden>'+ne(this.t("noEligibleChannels"))+'</small>'+this.endpointGroups(endpoints,(endpoint,i)=>'<label data-create-channel hidden><input type="checkbox" name="create_endpoint" value="'+i+'" disabled>'+ne([endpoint.title||this.t("unavailable"),endpoint.person_title].filter(Boolean).join(" · "))+'</label>',{creation:true})+'</fieldset>';
 }
 syncCreationChannels(form){
   if(this.destination())return;
   const group=this.originGroups(this.data.origins)[Number(form.elements.origin.value)];
   const eligible=new Set(group?.origins[0]?.eligible_endpoint_ids||[]);
   for(const el of form.querySelectorAll('input[name="create_endpoint"]')){
     const endpoint=this.data.endpoints[Number(el.value)];
     const allowed=eligible.has(endpoint?.endpoint_id);
     el.disabled=!allowed;
     el.closest("[data-create-channel]").hidden=!allowed;
     if(!allowed)el.checked=false;
   }
   for(const section of form.querySelectorAll("[data-endpoint-group]"))section.hidden=!section.querySelector('input[name="create_endpoint"]:not(:disabled)');
   const selectAll=form.querySelector("[data-select-channels]"),empty=form.querySelector("[data-no-channels]");
   if(selectAll)selectAll.hidden=!group||!eligible.size;
   if(empty)empty.hidden=!group||!!eligible.size;
 }
 syncCreationRelations(form){
   const g=this.originGroups(this.data.origins)[Number(form.elements.origin.value)];
   if(!g)return;
   const assets=[...form.querySelectorAll('input[name="asset"]:checked:not(:disabled)')].map(el=>g.origins[Number(el.value)]);
   const allowed=new Set(this.groupRelations(assets).map(row=>row.asset_id));
   for(const el of form.querySelectorAll('input[name="message_related"]')){
     el.disabled=el.closest("[data-origin-group]").hidden||!allowed.has(el.value);
     if(el.disabled)el.checked=false;
   }
 }
 messageFields(policy={},relations=[]){
   const t=k=>this.t(k),fields=["location","time","state","duration","related_assets","presence"],people=(this.data?.activation_sources||[]).filter(s=>s.domain==="person");
   for(const id of policy.person_ids||[])if(!people.some(p=>p.registry_id===id))people.push({registry_id:id,title:t("unavailable")});
   const native=[...(this.data?.native_context_sources||[])];
   for(const id of policy.native_context_ids||[])if(!native.some(r=>r.registry_id===id))native.push({registry_id:id,title:t("unavailable")});
   const check=(name,value,label,checked)=>'<label><input type="checkbox" name="'+name+'" value="'+ne(value)+'" '+(checked?"checked":"")+'>'+ne(label)+'</label>';
   return '<details><summary>'+ne(t("messageContext"))+'</summary><p>'+ne(t("contextNote"))+'</p><label>'+ne(t("ruleName"))+' <input name="message_name" maxlength="100" value="'+ne(policy.name||"")+'"></label><label>'+ne(t("customMessage"))+' <input name="message_text" maxlength="200" value="'+ne(policy.message||"")+'"></label><fieldset><legend>'+ne(t("messageContext"))+'</legend>'+fields.map(field=>check("message_field",field,t(field),(policy.fields||[]).includes(field))).join("")+'</fieldset><fieldset><legend>'+ne(t("persons"))+'</legend>'+people.map(p=>check("message_person",p.registry_id,p.title,(policy.person_ids||[]).includes(p.registry_id))).join("")+'</fieldset>'+this.relatedFields(relations,policy)+(native.length?'<fieldset><legend>'+ne(t("nativeContext"))+'</legend>'+native.map(r=>check("message_native_context",r.registry_id,r.title,(policy.native_context_ids||[]).includes(r.registry_id))).join("")+'</fieldset>':"")+'</details>';
 }
 messageValue(form){
   if(!form.elements.message_name)return undefined;
   const name=form.elements.message_name.value,message=form.elements.message_text.value,fields=[...form.querySelectorAll('input[name="message_field"]:checked')].map(el=>el.value),related_ids=[...form.querySelectorAll('input[name="message_related"]:checked:not(:disabled)')].map(el=>el.value).sort(),native_context_ids=[...form.querySelectorAll('input[name="message_native_context"]:checked')].map(el=>el.value).sort();
   if(!name&&!message&&!fields.length&&!related_ids.length&&!native_context_ids.length)return {};
   return {name,message,fields,person_ids:fields.includes("presence")?[...form.querySelectorAll('input[name="message_person"]:checked')].map(el=>el.value).sort():[],related_ids,...(native_context_ids.length?{native_context_ids}:{})};
 }
 activationFields(policy={}){
   const t=k=>this.t(k),sources=this.data?.activation_sources||[],person=policy.presence||{},window=policy.window||{},state=policy.state||{};
   const people=sources.filter(s=>s.domain==="person");
   for(const id of person.person_ids||[])if(!people.some(s=>s.registry_id===id))people.push({registry_id:id,title:t("unavailable")});
   const states=[...sources];
   if(state.registry_id&&!states.some(s=>s.registry_id===state.registry_id))states.push({registry_id:state.registry_id,title:t("unavailable")});
   return '<details><summary>'+ne(t("activation"))+'</summary><p>'+ne(t("activationNote"))+'</p><label>'+ne(t("presence"))+' <select name="activation_presence"><option value="">'+ne(t("anyPresence"))+'</option><option value="home" '+(person.mode==="home"?"selected":"")+'>'+ne(t("someoneHome"))+'</option><option value="away" '+(person.mode==="away"?"selected":"")+'>'+ne(t("nobodyHome"))+'</option></select></label><fieldset><legend>'+ne(t("persons"))+'</legend>'+people.map(row=>'<label><input type="checkbox" name="activation_person" value="'+ne(row.registry_id)+'" '+((person.person_ids||[]).includes(row.registry_id)?"checked":"")+'>'+ne(row.title)+'</label>').join("")+'</fieldset><label><input type="checkbox" name="activation_window" '+(policy.window?"checked":"")+'>'+ne(t("window"))+'</label><label>'+ne(t("start"))+' <input type="time" name="activation_start" value="'+ne(window.start||"22:00")+'"></label><label>'+ne(t("end"))+' <input type="time" name="activation_end" value="'+ne(window.end||"06:00")+'"></label><fieldset><legend>'+ne(t("days"))+'</legend>'+Array.from({length:7},(_,day)=>'<label><input type="checkbox" name="activation_day" value="'+day+'" '+((window.days||[0,1,2,3,4,5,6]).includes(day)?"checked":"")+'>'+ne(new Intl.DateTimeFormat(this.locale(),{weekday:"short",timeZone:"UTC"}).format(new Date(Date.UTC(2026,0,5+day))))+'</label>').join("")+'</fieldset><label>'+ne(t("stateCondition"))+' <select name="activation_state"><option value="">'+ne(t("anyState"))+'</option>'+states.map(row=>'<option value="'+ne(row.registry_id)+'" '+(state.registry_id===row.registry_id?"selected":"")+'>'+ne(row.title)+'</option>').join("")+'</select></label><label>'+ne(t("equals"))+' <input name="activation_equals" value="'+ne(state.equals||"")+'"></label></details>';
 }
 activationValue(form){
   if(!form.elements.activation_presence)return undefined;
   const result={};
   if(form.elements.activation_presence.value)result.presence={mode:form.elements.activation_presence.value,person_ids:[...form.querySelectorAll('input[name="activation_person"]:checked')].map(el=>el.value).sort()};
   if(form.elements.activation_window.checked)result.window={start:form.elements.activation_start.value,end:form.elements.activation_end.value,days:[...form.querySelectorAll('input[name="activation_day"]:checked')].map(el=>Number(el.value)).sort((a,b)=>a-b)};
   if(form.elements.activation_state.value)result.state={registry_id:form.elements.activation_state.value,equals:form.elements.activation_equals.value};
   return result;
 }
 groupChoices(row){
   const options=this.originGroups((row.group_options?.origins||[]).map(o=>({...o,owner:row.owner,event_id:row.event_id,kind:row.event_kind})))[0]?.filters||[];
   for(const filter of row.group_filters||[])if(!options.some(o=>JSON.stringify(o)===JSON.stringify(filter)))options.push(filter);
   return options;
 }
 groupFields(row){
   if(!row.group_options)return "";
   const t=k=>this.t(k),choices=this.groupChoices(row);
   return '<details><summary>'+ne(t("groupFilter"))+'</summary><p>'+ne(t("groupFilterNote"))+'</p>'+choices.map((filter,i)=>'<label><input type="checkbox" name="edit_filter" value="'+i+'" '+((row.group_filters||[]).some(o=>JSON.stringify(o)===JSON.stringify(filter))?"checked":"")+'>'+ne(Object.entries(filter).map(([k,v])=>t(k)+": "+v).join(" · "))+'</label>').join("")+'<fieldset><legend>'+ne(t("groupAdditions"))+'</legend>'+row.group_options.additions.map((o,i)=>'<label><input type="checkbox" name="edit_addition" value="'+i+'" '+((row.group_filters||[]).length&&row.asset_ids.includes(o.asset_id)?"checked":"")+'>'+ne(o.title||t("unavailable"))+'</label>').join("")+'</fieldset></details>';
 }
 groupValue(form,row){
   if(!row.group_options)return undefined;
   const choices=this.groupChoices(row),filters=[...form.querySelectorAll('input[name="edit_filter"]:checked')].map(el=>choices[Number(el.value)]),additions=[...form.querySelectorAll('input[name="edit_addition"]:checked')].map(el=>row.group_options.additions[Number(el.value)].asset_id).sort();
   const key=rows=>JSON.stringify(rows.map(o=>JSON.stringify(o)).sort());
   if(key(filters)===key(row.group_filters||[])&&JSON.stringify(additions)===JSON.stringify((row.group_filters||[]).length?[...row.asset_ids].sort():[]))return undefined;
   return {filters,additions};
 }
 originGroups(origins){
   const groups=new Map();
   for(const o of origins){
     const key=JSON.stringify([o.owner,o.event_id,o.kind]);
     if(!groups.has(key))groups.set(key,{owner:o.owner,event_id:o.event_id,title:o.title,kind:o.kind,origins:[],filters:[]});
     const group=groups.get(key);
     group.origins.push(o);
     const facets=o.facets||{};
     const pairs=Object.entries(facets).filter(([k,v])=>["group","capability","location"].includes(k)&&typeof v==="string"&&v);
     for(const entries of [...pairs.map(pair=>[pair]),pairs]){
       if(!entries.length)continue;
       const filter=Object.fromEntries(entries.sort(([a],[b])=>a.localeCompare(b)));
       if(!group.filters.some(row=>JSON.stringify(row)===JSON.stringify(filter)))group.filters.push(filter);
     }
   }
   return Array.from(groups.values());
 }
 async create(index,indices,severity,dynamic=false,inherit_endpoints=false,filterIndex="",activation=undefined,context=undefined,endpoints=undefined,name=undefined){
   if(this.busy||(dynamic&&this.contextual()))return;
   const group=this.originGroups(this.data?.origins||[])[index];
   if(!group||!indices.length)return;
   const assets=indices.map(i=>group.origins[i]?.asset_id);
   if(assets.some(a=>!a))return;
   const revision=this.data.revision;
   let created;
   const indexes=Array.isArray(filterIndex)?filterIndex:filterIndex===""?[]:[Number(filterIndex)];
   const filters=indexes.map(i=>group.filters[i]);
   if(filters.length&&(!dynamic||filters.some(f=>!f)))return;
   const matches=o=>!filters.length||filters.some(filter=>Object.entries(filter).every(([k,v])=>o.facets?.[k]===v));
   const exclude=group.origins.map(o=>o.asset_id).filter(a=>!assets.includes(a)).sort();
   const additions=group.origins.filter(o=>!matches(o)&&assets.includes(o.asset_id)).map(o=>o.asset_id).sort();
   const selection=dynamic?{all_assets:true,event_kind:group.kind,exclude}:{asset_ids:assets};
   if(filters.length){
     selection.group_filters=filters;
     if(additions.length)selection.asset_ids=additions;
   }
   if(this.destination()){
     if(!this.data?.destination?.available||!this.data.destination.enabled||inherit_endpoints)return;
     selection.destination_endpoint_id=this.config.destination_endpoint_id;
   }
   else{
     selection.inherit_endpoints=inherit_endpoints;
     if(endpoints!==undefined){
       const eligible=new Set(group.origins[0]?.eligible_endpoint_ids||[]);
       if(!Array.isArray(endpoints)||new Set(endpoints).size!==endpoints.length||endpoints.some(e=>!eligible.has(e)))return;
       selection.endpoints=[...endpoints].sort();
     }
     if(activation!==undefined)selection.activation=activation;
     if(context!==undefined)selection.message_context=context;
   }
   await this.write("create_rule",{expected_revision:revision,owner:group.owner,event_id:group.event_id,severity,...selection,...(name===undefined?{}:{name})},fresh=>fresh.revision===revision+1&&fresh.rules.some(item=>item.rule_id===created?.rule_id&&item.enabled&&item.severity===severity&&!!item.inherit_endpoints===inherit_endpoints&&(activation===undefined||notifyCanonical(item.activation||{})===notifyCanonical(activation))&&(context===undefined||notifyCanonical(item.message_context||{})===notifyCanonical(context))&&(!this.destination()||item.destination_selected===true)&&(endpoints===undefined||this.destination()||JSON.stringify(item.endpoints)===JSON.stringify([...endpoints].sort()))&&(dynamic?item.all_assets===true&&item.event_kind===group.kind&&JSON.stringify(item.exclude)===JSON.stringify(exclude)&&(!filters.length||JSON.stringify(item.group_filters)===JSON.stringify(filters)&&JSON.stringify(item.asset_ids)===JSON.stringify(additions)):JSON.stringify(item.asset_ids)===JSON.stringify([...assets].sort()))),true,result=>{
     created=result;
   });
 }
 testFields(row,index){
   if(this.contextual()||!this.h?.user?.is_admin||this.config?.read_only===true)return "";
   const t=k=>this.t(k),last=this.data.test_deliveries?.[row.endpoint_id],status=last?.status;
    return (last?'<p>'+ne(t("lastTest")+" · "+rhiUxFormatDateTime(new Date(last.at*1000).toISOString(),{locale:this.locale()})+" · "+t(status==="failed"?"failedDelivery":status==="unknown"?"unknownDelivery":status))+'</p>':"")+
      (row.test_capable&&row.enabled?(row.test_priorities?.length?'<form class="notify-rule" data-test-delivery="'+index+'"><label>'+ne(t("severity"))+' <select name="severity">'+row.test_priorities.map(level=>'<option value="'+ne(level)+'">'+ne(t(level))+'</option>').join("")+'</select></label><button type="submit" class="rhiUxQuickAction" '+(this.busy?"disabled":"")+'>'+ne(t("testDelivery"))+'</button><span>'+ne(t(row.available?"testNote":"unavailable"))+'</span></form>':'<p>'+ne(t("testBlocked"))+'</p>'):"");
      }
 async testInbox(){
   if(this.contextual()||this.page!=="settings"||!this.h?.user?.is_admin||!this.data)return;
   let result;
   await this.write("test_inbox",{expected_revision:this.data.revision},fresh=>Boolean(result?.attempt_id&&fresh.inbox_test?.attempt_id===result.attempt_id),true,value=>{
     result=value;
   });
   if(this.feedback==="saved")await this.navigate("inbox");
 }
 canRetryDelivery(row,delivery){
   return !!(row&&delivery&&delivery.status==="failed"&&delivery.retry_allowed!==false&&!row.imported&&row.scope_write_allowed!==false&&(row.phase!=="resolved"||row.protected)&&this.config?.read_only!==true&&this.h?.user?.is_admin);
 }
 async retryDelivery(row,delivery){
   if(this.busy||!this.canRetryDelivery(row,delivery))return;
   const identity=[...row.identity],eid=delivery.endpoint_id,round=row.reminder_index;
   let receipt;
   await this.write("retry_delivery",{identity,endpoint_id:eid,...(Number.isInteger(round)?{expected_reminder_index:round}:{})},fresh=>{
     if(!receipt||!["sent_unconfirmed","pending","submitting","failed","cancelled","unknown"].includes(receipt.status))return false;
     if(Number.isInteger(round)&&receipt.reminder_index!==round)return false;
     const record=fresh.items?.find(item=>notifyCanonical(item.identity)===notifyCanonical(identity));
     if(!record)return false;
     const status=record.reminder_index===round?record.delivery?.[eid]:record.reminder_history?.find(item=>item.index===round)?.delivery?.[eid];
     return status===receipt.status;
   },true,result=>{
     receipt=result;
   });
   if(this.feedback==="saved"){
     this.feedback=receipt.status==="failed"?"failedDelivery":receipt.status==="unknown"?"unknownDelivery":receipt.status;
     this.render();
   }
 }
 async testDelivery(index,severity){
   if(this.contextual()||this.page!=="settings")return;
   const row=this.data?.endpoints?.[index];
   if(!row?.test_capable||!row.enabled||!row.test_priorities?.includes(severity))return;
   let result;
   await this.write("test_delivery",{expected_revision:this.data.revision,endpoint_id:row.endpoint_id,severity},fresh=>{
     const last=fresh.test_deliveries?.[row.endpoint_id];
     return Boolean(result?.attempt_id&&last?.attempt_id===result.attempt_id&&last.status===result.status);
   },true,value=>{
     result=value;
   });
   if(this.feedback==="saved"){
     this.feedback="testRecorded";
     this.render();
   }
 }
 async authorizeEndpoint(index,enabled){
   if(this.contextual())return;
   const row=this.data?.endpoints?.[index];
   if(!row)return;
   await this.write("set_endpoint_enabled",{expected_revision:this.data.revision,endpoint_id:row.endpoint_id,enabled},fresh=>{
     const endpoint=fresh.endpoints.find(item=>item.endpoint_id===row.endpoint_id);
     return enabled?endpoint?.enabled===true:!endpoint||endpoint.enabled===false;
   });
 }
 deliveryMode(){
   const policy=this.data?.delivery_policy;
   if(!policy)return "";
   const t=k=>this.t(k),button='<button class="rhiUxQuickAction primary" type="submit" '+(this.busy?"disabled":"")+'>'+ne(t("save"))+'</button>';
   return this.settingsSection("profile",t("deliveryPolicy"),(this.data.migration&&!policy.enabled?rhiUxState({state:"attention",title:t("migrationHold")}):"")+'<form class="notify-rule" data-delivery-mode><label><input type="checkbox" name="enabled" '+(policy.enabled?"checked":"")+'>'+ne(t("deliveryMaster"))+'</label><label>'+ne(t("deliveryPolicy"))+' <select name="profile">'+["normal","quiet","away"].map(v=>'<option value="'+v+'" '+(v===policy.profile?"selected":"")+'>'+ne(t(v))+'</option>').join("")+'</select></label>'+button+'</form>');
 }
 deliverySettings(){
   const policy=this.data?.delivery_policy;
   if(!policy)return "";
   const t=k=>this.t(k),endpoints=this.data.endpoints||[],defaults=new Set(this.data.default_endpoints||[]),people=(this.data.activation_sources||[]).filter(o=>o.domain==="person"),levels=["L1","L2","L3","L4"],button='<button class="rhiUxQuickAction primary" type="submit" '+(this.busy?"disabled":"")+'>'+ne(t("save"))+'</button>';
   const select=(name,values,current)=>'<select name="'+name+'">'+values.map(([value,label])=>'<option value="'+ne(value)+'" '+(value===current?"selected":"")+'>'+ne(label)+'</option>').join("")+'</select>';
   const render=(row,i)=>{
     const pref=policy.endpoints[row.endpoint_id]||{person_id:null,default_minimum:"L1",quiet_minimum:null,away_allowed:false};
     const options=[["",t("unassignedRecipient")],...people.map(p=>[p.registry_id,p.title])];
     if(pref.person_id&&!options.some(([id])=>id===pref.person_id))options.push([pref.person_id,t("unavailable")]);
     return this.settingsFold("endpoint:"+row.endpoint_id,row.title||t("unavailable"),[row.person_title||t("unassignedRecipient"),t(row.channel),t(row.enabled?"on":"off"),...(row.available===false?[t("unavailable")]:[])].join(" · "),'<div class="notify-rule"><label><input type="checkbox" data-endpoint="'+i+'" '+(row.enabled?"checked":"")+' '+(this.busy?"disabled":"")+'>'+ne(t("allowChannel"))+'</label></div>'+'<form class="notify-rule" data-delivery-endpoint="'+i+'"><label>'+ne(t("recipient"))+select("person",options,pref.person_id||"")+'</label><label>'+ne(t("defaultMinimum"))+select("minimum",levels.map(v=>[v,t(v)]),pref.default_minimum)+'</label><label>'+ne(t("quietMinimum"))+select("quiet",[["",t("quietBlocked")],...levels.map(v=>[v,t(v)])],pref.quiet_minimum||"")+'</label><label><input type="checkbox" name="away" '+(pref.away_allowed?"checked":"")+'>'+ne(t("awayAllowed"))+'</label><label><input type="checkbox" name="financial_context_allowed" '+(pref.financial_context_allowed?"checked":"")+'>'+ne(t("allowFinancialContext"))+'</label>'+((row.actionable_candidate||pref.actions_enabled)?'<label><input type="checkbox" name="actions_enabled" '+(pref.actions_enabled?"checked":"")+'>'+ne(t("allowActions"))+'</label>':"")+button+'</form>');
   };
 const configured=new Map(),discovery=[];
 endpoints.forEach((row,i)=>{
   const known=row.enabled||row.person_id||defaults.has(row.endpoint_id)||Object.hasOwn(policy.endpoints,row.endpoint_id)||this.data.test_deliveries?.[row.endpoint_id];
   if(!known){
     discovery.push([row,i]);
     return;
   }
   const key=row.person_id||null;
   if(!configured.has(key))configured.set(key,[]);
   configured.get(key).push([row,i]);
 });
 const recipients=[...configured].map(([key,items])=>this.settingsFold("recipient:"+String(key),key?(items[0][0].person_title||t("unavailable")):t("unassignedRecipient"),items.filter(([row])=>row.enabled).length+"/"+items.length+" "+t("approved")+" · "+items.filter(([row])=>row.enabled&&!row.available).length+" "+t("unavailable"),this.channelSections(items,render))).join("");
 const known=[...configured.values()].flat().map(([row])=>row),assigned=[...configured.keys()].filter(Boolean).length,summary=known.length?[this.countLabel(assigned,"personCount"),this.countLabel(known.length,"channelCount"),known.filter(row=>row.enabled).length+" "+t("approved")].join(" · "):t("noConfiguredChannels");
 return this.settingsSection("recipients",t("recipientSettings"),(recipients||rhiUxState({state:"empty",title:t("noConfiguredChannels")}))+(discovery.length?this.settingsFold("channels",t("discoverChannels"),String(discovery.length),this.channelSections(discovery,render)):""),summary)+this.defaultAndTestSettings(endpoints,defaults);
 }
 settingsSection(key,title,content,summary){
   const t=k=>this.t(k),policy=this.data?.delivery_policy,meta={profile:["mdi:tune-variant",t("profileSummary"),policy?.enabled?t(policy.profile):t("off")],recipients:["mdi:account-group-outline",t("recipientSummary"),""],defaults:["mdi:bell-outline",t("defaultSummary"),""],tests:["mdi:email-check-outline",t("testSummary"),""]}[key];
   if(!this.standalone())return '<section class="notify-settings-section" data-household-section="'+ne(key)+'"><h3>'+ne(title)+'</h3>'+content+'</section>';
   return '<section class="notify-settings-section" data-household-section="'+ne(key)+'">'+this.settingsFold("household:"+key,key==="profile"?t("notificationProfile"):title,"",content,{icon:meta[0],subtitle:key==="profile"&&this.data.migration&&!policy?.enabled?t("migrationHold"):(summary??meta[1]),value:meta[2],severity:key==="profile"&&this.data.migration&&!policy?.enabled?"warning":""})+'</section>';
 }
 defaultAndTestSettings(endpoints,defaults){
   if(this.contextual()||!this.h?.user?.is_admin||this.config?.read_only===true)return "";
   const t=k=>this.t(k),rows=endpoints.map((row,index)=>({row,index})),selected=rows.filter(({row})=>row.enabled||defaults.has(row.endpoint_id)),controls=selected.map(({row,index})=>'<label class="notify-default-row"><span>'+ne((row.title||t("unavailable"))+" · "+t(row.channel))+'</span><input type="checkbox" aria-label="'+ne(t("defaultDestination")+" · "+(row.title||t("unavailable")))+'" data-default-endpoint="'+index+'" '+(defaults.has(row.endpoint_id)?"checked":"")+' '+((!row.enabled&&!defaults.has(row.endpoint_id)||this.busy)?"disabled":"")+'></label>').join(""),testRows=rows.filter(({row})=>(row.enabled&&row.test_capable)||this.data.test_deliveries?.[row.endpoint_id]),tests=testRows.map(({row,index})=>this.settingsFold("test:"+row.endpoint_id,row.title||t("unavailable"),t(row.channel),this.testFields(row,index))).join("");
   return this.settingsSection("defaults",t("defaults"),(controls||rhiUxState({state:"empty",title:t("noConfiguredChannels")}))+'<p>'+ne(t("defaultNote"))+'</p>',this.countLabel(defaults.size,"defaultCount")+" · "+t("defaultMinimum"))+this.settingsSection("tests",t("notificationTests"),'<button class="rhiUxQuickAction" type="button" data-nav="test_inbox" '+(this.busy?"disabled":"")+'>'+ne(t("testInbox"))+'</button>'+tests+'<details><summary>'+ne(t("advanced"))+'</summary><p>'+ne(t("deliveryPolicyNote"))+'</p><p>'+ne(t("testNote"))+'</p></details>',t("inbox")+" · "+this.countLabel(testRows.filter(({row})=>row.enabled&&row.test_capable).length,"testChannelCount"));
 }


 async setDeliveryPolicy(changes){
   if(this.contextual()||!this.data?.delivery_policy)return;
   const revision=this.data.revision;
   await this.write("set_delivery_policy",{expected_revision:revision,...changes},fresh=>fresh.revision===revision+1&&(changes.endpoint_id?JSON.stringify(fresh.delivery_policy?.endpoints?.[changes.endpoint_id])===JSON.stringify(changes.preferences):fresh.delivery_policy?.enabled===changes.enabled&&fresh.delivery_policy?.profile===changes.profile));
 }
 async setDefaults(endpoint_ids){
   if(this.contextual())return;
   const revision=this.data.revision;
   await this.write("set_default_endpoints",{expected_revision:revision,endpoint_ids},fresh=>fresh.revision===revision+1&&JSON.stringify(fresh.default_endpoints)===JSON.stringify([...endpoint_ids].sort()));
 }
 async handleRuleToggle(el){
   const index=Number(el.dataset.ruleToggle),row=this.data?.rules?.[index],requested=el.checked;
   if(!row)return;
   el.checked=row.enabled;
   if(this.busy||this.editingRuleId)return;
   const seq=this.seq;
   el.disabled=true;
   try{
     await this.toggleRule(index,requested);
   }
   finally{
     if(el.isConnected&&this.seq<=seq+1){
       const current=this.data?.rules?.find(item=>item.rule_id===row.rule_id);
       el.checked=current?.enabled??row.enabled;
       el.disabled=this.busy||!!this.editingRuleId;
     }
   }
 }
 async toggleRule(index,enabled){
   if(!this.standalone()||this.page!=="settings"||!this.h?.user?.is_admin||this.config?.read_only||this.busy||this.editingRuleId||typeof enabled!=="boolean")return;
   const row=this.data?.rules?.[index];
   if(!row||row.protected||row.enabled===enabled)return;
   const revision=this.data.revision,keys=["name","owner","event_id","asset_ids","all_assets","exclude","group_filters","severity","protected","protection","inbox","endpoints","inherit_endpoints","activation","message_context","delay_seconds","cooldown_seconds"];
   await this.write("set_rule",{expected_revision:revision,rule_id:row.rule_id,enabled,severity:row.severity},fresh=>fresh.revision===revision+1&&fresh.rules.some(item=>item.rule_id===row.rule_id&&item.enabled===enabled&&keys.every(key=>notifyCanonical(item[key])===notifyCanonical(row[key]))));
 }
 async edit(index,enabled,severity,endpoints,asset_ids,exclude,delay_seconds,cooldown_seconds,inherit_endpoints=false,activation=undefined,group=undefined,context=undefined,inbox=undefined,name=undefined){
   if(this.busy||this.destination())return;
   const row=this.data?.rules?.[index];
   if(!row)return;
   const request={expected_revision:this.data.revision,rule_id:row.rule_id,enabled,severity,endpoints,inherit_endpoints};
   if(name!==undefined&&name!==row.name)request.name=name;
   if(inbox!==undefined)request.inbox=inbox;
   if(activation!==undefined)request.activation=activation;
   if(context!==undefined)request.message_context=context;
   if(asset_ids!==undefined)request.asset_ids=asset_ids;
   if(exclude!==undefined){
     if(this.contextual())return;
     request.exclude=exclude;
   }
   if(group!==undefined){
     if(this.contextual()||!row.group_options||!row.all_assets)return;
     request.group_selection=group;
   }
   if(delay_seconds!==undefined)request.delay_seconds=delay_seconds;
   if(cooldown_seconds!==undefined)request.cooldown_seconds=cooldown_seconds;
   await this.write("set_rule",request,fresh=>fresh.revision===request.expected_revision+1&&fresh.rules.some(item=>item.rule_id===row.rule_id&&(name===undefined||item.name===name.trim())&&item.enabled===enabled&&item.severity===severity&&!!item.inherit_endpoints===inherit_endpoints&&(inbox===undefined||(item.inbox!==false)===inbox)&&(activation===undefined||notifyCanonical(item.activation||{})===notifyCanonical(activation))&&(context===undefined||notifyCanonical(item.message_context||{})===notifyCanonical(context))&&JSON.stringify([...item.endpoints].sort())===JSON.stringify([...endpoints].sort())&&(asset_ids===undefined||JSON.stringify(item.asset_ids)===JSON.stringify([...asset_ids].sort()))&&(exclude===undefined||JSON.stringify(item.exclude)===JSON.stringify([...exclude].sort()))&&(group===undefined||JSON.stringify(item.group_filters)===JSON.stringify(group.filters)&&JSON.stringify(item.asset_ids)===JSON.stringify([...group.additions].sort()))&&(delay_seconds===undefined||item.delay_seconds===delay_seconds)&&(cooldown_seconds===undefined||item.cooldown_seconds===cooldown_seconds)));
 }
 inlineWriteFeedback(message){
   const root=this.shadowRoot;
   let feedback=root.querySelector?.(".notify-write-error");
   if(!feedback&&root.querySelector?.(".rhi-ux-root")){
     feedback=document.createElement("div");
     feedback.className="notify-write-error";
     feedback.setAttribute("role","alert");
     root.querySelector(".rhi-ux-root").prepend(feedback);
   }
   if(feedback)feedback.textContent=message;
 }
 async write(service, data, verify, response = true, onResult = () => {}) {
   if (this.busy || !this.h?.user?.is_admin || this.config?.compact === true ||
       this.config?.read_only === true ||
       (this.config?.view === "events" || this.page === "events")) return;

   this.cancelRefresh();
   const seq = ++this.seq;
   this.busy = true;
   this.feedback = null;
   this.shadowRoot.querySelector?.(".rhiUxWriteFeedback")?.remove();
   this.shadowRoot.querySelector?.(".notify-write-error")?.remove();
   let submitted = false, fresh = null, keepDraft = false, errorText = "";
   try {
     const sourceScoped = !this.destination() &&
       ["set_rule","create_rule","save_named_rule","delete_rule","acknowledge","retry_delivery"].includes(service);
     const scope = {};
     if (sourceScoped && this.config?.owner !== undefined) scope.scope_owner = this.config.owner;
     if (sourceScoped && this.config?.asset_ids !== undefined) scope.scope_asset_ids = this.config.asset_ids;
     const result = await this.api(service,{...data,...scope},response);
     if (seq !== this.seq) return;
     submitted = true;
     onResult(result);
     fresh = await this.read(seq,false);
     if (seq !== this.seq || !fresh) return;
     this.data = fresh;
     if (!verify(fresh)) {
       if (service === "save_named_rule") this.namedDraft = null;
       throw Error("unverified");
     }
     this.feedback = "saved";
     if (["set_rule","delete_rule"].includes(service) && this.editingRuleId === data.rule_id) {
       this.editingRuleId = null;
     }
     if (service === "save_named_rule") this.namedDraft = null;
   } catch (error) {
     if (seq === this.seq) {
       this.feedback = "failed";
       errorText = this.t(submitted ? "writeUncertain" : "writeRejected");
       if (!submitted) {
         // Interrupted submission may nevertheless have changed the revision.
         // Re-read before permitting the user to retry a draft.
         try { fresh = await this.read(seq,false); } catch {}
         if (seq !== this.seq) return;
         if (fresh && Number.isInteger(data.expected_revision) && fresh.revision !== data.expected_revision) {
           this.data = fresh;
           this.namedDraft = null;
           errorText = this.t("writeUncertain");
         } else {
           keepDraft = true;
           if (!fresh) errorText = this.t("writeUncertain");
           const detail = typeof error?.message === "string" ? error.message.slice(0,220) : "";
           if (detail) errorText += ": " + detail;
         }
       }
     }
   } finally {
     if (seq === this.seq) {
       this.busy = false;
       if (!keepDraft || !this.shadowRoot.querySelector?.(".rhi-ux-root")) this.render();
       if (errorText) this.inlineWriteFeedback(errorText);
     }
   }
 }
}
if(!customElements.get("rhi-notifications-card"))customElements.define("rhi-notifications-card",NotificationsCard);

if(typeof window!=="undefined"){
 window.customCards=window.customCards||[];
 if(!window.customCards.some(card=>card.type==="rhi-notifications-card"))window.customCards.push({type:"rhi-notifications-card",name:"Robotix Notifications",description:"RHI Notifications dashboard",preview:false});
}
