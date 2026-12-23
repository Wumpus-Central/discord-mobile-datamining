// discord_app/modules/conjure/publish/conjurePublishAction.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import conjureBotPermissions from "conjureBotPermissions.tsx";
import ConjurePublishTypes from "ConjurePublishTypes.tsx";
import conjurePreviewModes from "../preview/conjurePreviewModes.tsx";
import size from "../../../../_runtime/metro/00002__.js";

function resolveConjurePublishAction(input) {
  ({ installScope, integrationStatus, status } = input);
  if (status == null) {
    const obj = { publishState: "not_live", surface: null, previewAppChannels: [] };
    status = obj;
  }
  let tmp = status;
  if ("live_current" === status.publishState) {
    tmp = status;
    if (input.liveNameOutdated) {
      const obj2 = {};
      const merged = Object.assign(status);
      obj2.publishState = "live_outdated";
      tmp = obj2;
    }
  }
  const obj3 = {};
  const merged1 = Object.assign(input);
  obj3.status = tmp;
  const status2 = obj3.status;
  let tmp6 = "guild" !== obj3.installScope;
  ({ appChannelName, appChannelPending, usesAppChannels, botInGuild } = obj3);
  if (!tmp6) {
    tmp6 = null == status2;
  }
  if (!tmp6) {
    tmp6 = !ConjurePublishTypes.isConjureLive(status2.publishState);
  }
  let tmp9 = !tmp6;
  if (!tmp6) {
    let tmp10 = false === botInGuild;
    if (!tmp10) {
      let tmp11 = "activity" === status2.surface && usesAppChannels && null == appChannelName;
      if (tmp11) {
        tmp11 = true !== appChannelPending;
      }
      tmp10 = tmp11;
    }
    tmp9 = tmp10;
  }
  let str3 = input.guildName;
  let formatResult = null;
  if ("guild" === input.installScope) {
    formatResult = null;
    if (false === tmp12) {
      const intl = util.intl;
      if (str3 == null) {
        str3 = "";
      }
      const obj5 = { server: str3 };
      formatResult = intl.format(_modDef4499.N4NkyR, obj5);
    }
  }
  const result = conjureBotPermissions.approvesConjureProjectPermissions(integrationStatus);
  let result1 = !result;
  if (!result) {
    const obj7 = { installScope, previewReady: null, integrationInstalled: null, botPermissionsChanged: null };
    let preview_ready;
    if (integrationStatus != null) {
      preview_ready = integrationStatus.preview_ready;
    }
    obj7.previewReady = true === preview_ready;
    let prop;
    if (integrationStatus != null) {
      prop = integrationStatus.integration_installed;
    }
    if (prop == null) {
      prop = null;
    }
    obj7.integrationInstalled = prop;
    let prop1;
    if (integrationStatus != null) {
      prop1 = integrationStatus.bot_permissions_changed;
    }
    obj7.botPermissionsChanged = true === prop1;
    result1 = conjurePreviewModes.requiresPermissionReview(obj7);
    const tmp17Result = conjurePreviewModes;
  }
  let tmp24 = tmp9;
  if (!tmp9) {
    tmp24 = "user" === installScope && input.ownerInstallMissing;
    const tmp25 = "user" === installScope && input.ownerInstallMissing;
  }
  const tmp26 = ConjurePublishTypes.isConjureLive(tmp.publishState) && !tmp24;
  const intl2 = util.intl;
  const string = intl2.string;
  if (tmp26) {
    let stringResult = string(_modDef4499["120EFN"]);
    let tmp27 = importDefault;
  } else {
    if ("guild" === installScope) {
      let HC4Z7C = _modDef4499.eayJhs;
      tmp27 = importDefault;
    } else {
      tmp27 = importDefault;
      HC4Z7C = _modDef4499.HC4Z7C;
    }
    stringResult = string(HC4Z7C);
  }
  const obj8 = {
    label: stringResult,
    intent: null,
    permissionsChanged: null,
    isUpdate: null,
    adds: null,
    upToDate: null,
    disabledReason: null,
    confirmReason: null,
    missingSurface: null,
    pendingBotPermissions: null,
  };
  let str5 = "publish";
  if (result1) {
    str5 = "consent_then_publish";
  }
  obj8.intent = str5;
  if (result1) {
    let prop2;
    if (integrationStatus != null) {
      prop2 = integrationStatus.bot_permissions_changed;
    }
    result1 = true === prop2;
  }
  obj8.permissionsChanged = result1;
  obj8.isUpdate = "live_outdated" === tmp.publishState && !tmp24;
  obj8.adds = !tmp26;
  let tmp32 = "live_current" === tmp.publishState;
  if (!tmp32) {
    tmp32 = "live_auto_synced" === tmp.publishState;
  }
  if (tmp32) {
    tmp32 = !tmp24;
  }
  obj8.upToDate = tmp32;
  obj8.disabledReason = formatResult;
  let tmp33 = null;
  if (null == formatResult) {
    let str7 = input.guildName;
    let formatResult1 = null;
    if ("guild" === input.installScope) {
      formatResult1 = null;
      if (tmp35) {
        formatResult1 = null;
        if (false === tmp34) {
          const intl3 = util.intl;
          if (str7 == null) {
            str7 = "";
          }
          const obj9 = { server: str7 };
          formatResult1 = intl3.format(tmp27(4499).eHYXFg, obj9);
        }
      }
    }
    tmp33 = formatResult1;
  }
  obj8.confirmReason = tmp33;
  let tmp37 = null;
  if (tmp9) {
    let str10 = "bot";
    if ("activity" === tmp.surface) {
      str10 = "bot";
      if (false !== input.botInGuild) {
        str10 = "channel";
      }
    }
    tmp37 = str10;
  }
  obj8.missingSurface = tmp37;
  let prop3 = null;
  if ("guild" === installScope) {
    prop3 = input.allowableBotPermissions;
  }
  obj8.pendingBotPermissions = prop3;
  return obj8;
}
let result = size.fileFinishedImporting("modules/conjure/publish/conjurePublishAction.tsx");

export function conjurePublishActionLabel(arg0, arg1) {
  const intl = util.intl;
  const string = intl.string;
  if (arg1) {
    let stringResult = string(_modDef4499["120EFN"]);
  } else {
    if ("guild" === arg0) {
      let HC4Z7C = _modDef4499.eayJhs;
    } else {
      HC4Z7C = _modDef4499.HC4Z7C;
    }
    stringResult = string(HC4Z7C);
  }
  return stringResult;
}
export { resolveConjurePublishAction };
export function conjurePublishButtonState(memo, canPublish) {
  const status = memo.status;
  if (status != null) {
    const publishState = status.publishState;
  }
  if (canPublish.canPublish) {
    if (null != memo.installScope) {
      if (null != publishState) {
        if ("nothing_built" === publishState) {
          let str6 = "hidden";
          if (canPublish.awaitingApproval) {
            str6 = "action_needed";
          }
          return str6;
        } else if (canPublish.publishing) {
          return "publishing";
        } else {
          let str2 = "action_needed";
          if (tmp2.upToDate) {
            str2 = "action_needed";
            if (!tmp3) {
              str2 = "action_needed";
              if (null == tmp4) {
                str2 = "action_needed";
                if (!canPublish.awaitingApproval) {
                  let str3 = "up_to_date";
                  if ("live_auto_synced" === publishState) {
                    str3 = "auto_synced";
                  }
                  str2 = str3;
                }
              }
            }
          }
          return str2;
        }
      }
    }
  }
  return "hidden";
}
