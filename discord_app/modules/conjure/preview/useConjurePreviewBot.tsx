// discord_app/modules/conjure/preview/useConjurePreviewBot.tsx
import conjureBotPermissions from "../publish/conjureBotPermissions.tsx";
import useConjurePublishAction from "../publish/useConjurePublishAction.tsx";
import conjurePreviewBotConnection from "conjurePreviewBotConnection.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureConnectionStore from "../connection/ConjureConnectionStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

require = fn;
let closure_7 = async function _retryConjurePreviewBot(arg0) {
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
          integrationStatus = closure_131_6.getIntegrationStatus(closure_130_0);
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
    usesPreviewAppResult = id(5426).usesPreviewApp(id);
    const obj = id(5426);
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
    usesPreviewAppResult = id(7815).approvesConjureProjectPermissions(approvable_bot_permissions);
    const obj2 = id(7815);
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
  dependencyMap = tmp14;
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
  _slicedToArray = usesPreviewAppResult;
  const items2 = [usesPreviewAppResult, id];
  const effect = noop.useEffect(() => {
    if (closure_2) {
      if (null != timeout) {
        const _setTimeout = setTimeout;
        timeout = setTimeout(() => closure_1_1(closure_0), id(tmp14[7]).CONJURE_PREVIEW_BOT_WAIT_MS);
        return () => clearTimeout(closure_0);
      }
    }
  }, items2);
  return usesPreviewAppResult;
}
export function retryConjurePreviewBot() {
  const self = this;
  const apply = closure_7.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
