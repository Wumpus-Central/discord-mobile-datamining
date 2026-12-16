// discord_app/modules/conjure/preview/useConjurePreviewBot.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4451 from "../intl/ConjureUntranslated.messages.js";
import conjureBotPermissions from "../publish/conjureBotPermissions.tsx";
import useConjurePublishAction from "../publish/useConjurePublishAction.tsx";
import conjurePreviewBotConnection from "conjurePreviewBotConnection.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import ConjureConnectionStore from "../connection/ConjureConnectionStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

require = fn;
let closure_11 = async function _retryConjurePreviewBot(arg0) {
  if (c5 === 2) {
    c5 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c5 = 2;
      if (0 === c4) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_3 = tmp2;
          closure_2 = tmp5;
          closure_130_0 = closure_0;
          if (obj9.approvesConjureProjectPermissions(integrationStatus.getIntegrationStatus(closure_0))) {
            c4 = 2;
            c5 = 1;
            const obj4 = { value: conjurePreviewBotConnection.requestConjurePreviewBot(closure_0), done: false };
            return obj4;
          } else {
            c4 = 1;
            c5 = 1;
            const obj5 = {
              value: useConjurePublishAction.requestConjureInstallConsent(closure_0, closure_1),
              done: false,
            };
            return obj5;
          }
          obj9 = conjureBotPermissions;
        }
      } else {
        if (1 === tmp5) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            c5 = 3;
          }
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 !== 2) {
          integrationStatus = closure_131_9.getIntegrationStatus(closure_130_0);
          let prop;
          if (integrationStatus != null) {
            prop = integrationStatus.integration_installed;
          }
        }
        c5 = 3;
        const obj = { value, done: true };
        return obj;
      }
    } catch (tmp15) {
      c5 = tmp;
      throw tmp15;
    }
  }
};
const Permissions = fn(1071).Permissions;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/preview/useConjurePreviewBot.tsx");

export default function useConjurePreviewBot(id, approvable_bot_permissions, arg2) {
  id = undefined;
  if (id != null) {
    id = id.id;
  }
  if (id == null) {
    id = null;
  }
  let install_scope;
  if (id != null) {
    install_scope = id.install_scope;
  }
  let usesPreviewAppResult = "guild" === install_scope && null != id.guild_id;
  if (usesPreviewAppResult) {
    usesPreviewAppResult = id(5490).usesPreviewApp(id);
    const obj = id(5490);
  }
  if (usesPreviewAppResult) {
    let tmp7 = "bot" === arg2;
    if (!tmp7) {
      let str2;
      if (approvable_bot_permissions != null) {
        str2 = approvable_bot_permissions.approvable_bot_permissions;
      }
      if (str2 == null) {
        str2 = "0";
      }
      tmp7 = "0" !== str2;
    }
    usesPreviewAppResult = tmp7;
  }
  if (usesPreviewAppResult) {
    let preview_ready;
    if (approvable_bot_permissions != null) {
      preview_ready = approvable_bot_permissions.preview_ready;
    }
    usesPreviewAppResult = true === preview_ready;
  }
  if (usesPreviewAppResult) {
    usesPreviewAppResult = id(7887).approvesConjureProjectPermissions(approvable_bot_permissions);
    const obj2 = id(7887);
  }
  items = [ConjureConnectionStore];
  const items1 = [id];
  let stateFromStores = id(504).useStateFromStores(
    items,
    () => {
      let isPreviewBotReadyResult = null != id;
      if (isPreviewBotReadyResult) {
        isPreviewBotReadyResult = ConjureConnectionStore.isPreviewBotReady(tmp);
      }
      return isPreviewBotReadyResult;
    },
    items1,
  );
  const obj3 = id(504);
  [tmp13, tmp14] = noop.useState(null);
  importDefault = tmp14;
  if (stateFromStores) {
    stateFromStores = null != id;
  }
  if (stateFromStores) {
    stateFromStores = tmp13 !== id;
  }
  if (stateFromStores) {
    tmp14(id);
  }
  if (usesPreviewAppResult) {
    usesPreviewAppResult = tmp13 !== id;
  }
  dependencyMap = usesPreviewAppResult;
  const items2 = [usesPreviewAppResult, id];
  const effect = noop.useEffect(() => {
    if (closure_2) {
      if (null != timeout) {
        const _setTimeout = setTimeout;
        timeout = setTimeout(() => closure_1_1(closure_0), id(usesPreviewAppResult[12]).CONJURE_PREVIEW_BOT_WAIT_MS);
        return () => clearTimeout(closure_0);
      }
    }
  }, items2);
  return usesPreviewAppResult;
}
export function conjurePreviewBotInstallFailedMessage(arg0, arg1) {
  let tmp = null;
  if (null != arg0) {
    const project = ConjureProjectStore.getProject(arg0);
    let guild_id;
    if (project != null) {
      guild_id = project.guild_id;
    }
    tmp = guild_id;
  }
  if (tmp == null) {
    tmp = arg1;
  }
  let guild = null;
  if (null != tmp) {
    guild = GuildStore.getGuild(tmp);
  }
  if (null != guild) {
    if (PermissionStore.can(Permissions.MANAGE_GUILD, guild)) {
      const intl2 = util.intl;
      let stringResult = intl2.string(_modDef4451.omAJZf);
    }
    return stringResult;
  }
  const intl = util.intl;
  stringResult = intl.string(_modDef4451.ThLkCA);
}
export function retryConjurePreviewBot() {
  const self = this;
  const apply = closure_11.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
