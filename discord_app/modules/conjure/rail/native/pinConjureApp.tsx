// discord_app/modules/conjure/rail/native/pinConjureApp.tsx
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import conjureLegacyPinnedApps from "../conjureLegacyPinnedApps.tsx";
import ConjureRailActionCreators from "../ConjureRailActionCreators.tsx";
import PinUprightIcon from "../../../../design/components/Icon/native/redesign/generated/PinUprightIcon.tsx";
import conjurePinnedAppUnread from "../conjurePinnedAppUnread.tsx";
import ConjurePreviewActionCreators from "../../preview/ConjurePreviewActionCreators.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import ConjurePreviewSurfaceOrderStore from "../../preview/ConjurePreviewSurfaceOrderStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";

require = fn;
function openConjureEditorScreen() {
  const self = this;
  const apply = closure_7.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_7 = async function _openConjureEditorScreen(arg0) {
  if (c3 === 2) {
    c3 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "Icon", done: null };
    }
  } else {
    try {
      c3 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_1 = tmp2;
          closure_129_0 = closure_0;
          c2 = 1;
          c3 = 1;
          const obj4 = { value: require("asyncRequireImpl")(paths[9], paths.paths), done: false };
          return obj4;
        }
      } else if (arg0 === 1) {
        c3 = 3;
        throw value;
      } else if (arg0 === 2) {
        c3 = 3;
        const obj = { value, done: true };
        return obj;
      } else {
        value.default(closure_129_0, { entryPoint: "app_channel" });
        c3 = 3;
        return { value: "Icon", done: null };
      }
    } catch (tmp12) {
      c3 = tmp;
      throw tmp12;
    }
  }
};
let closure_8 = async function _openConjurePinnedAppNative(arg0, arg1) {
  closure_0 = arg0;
  let edit = arg1;
  c5 = 0;
  c6 = 0;
  c4 = 0;
  return (async (arg0, value) => {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "Icon", done: null };
      }
    } else {
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_3 = tmp3;
            closure_2 = tmp7;
            closure_130_0 = closure_0;
            closure_130_1 = edit;
            closure_130_2 = undefined;
            let conjurePersonalBotDmChannelId;
            let order;
            edit = undefined;
            if (edit != null) {
              edit = edit.edit;
            }
            if (true !== edit) {
              project = project.getProject(closure_0);
              closure_130_2 = project;
              conjurePersonalBotDmChannelId = conjurePinnedAppUnread.getConjurePersonalBotDmChannelId(project);
              if (null == conjurePersonalBotDmChannelId) {
                c4 = 1;
                c5 = 4;
                c6 = 1;
                const obj4 = { value: ConjurePreviewActionCreators.loadConjurePreviewDm(closure_0), done: false };
                return obj4;
              }
            } else {
              c5 = 1;
              c6 = 1;
              const obj5 = { value: openConjureEditorScreen(closure_0), done: false };
              return obj5;
            }
          }
        } else if (1 === tmp7) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 !== 2) {
            c6 = 3;
            return { value: "Icon", done: null };
          } else {
            c6 = 3;
            const obj6 = { value, done: true };
            return obj6;
          }
        } else if (2 === tmp7) {
          c4 = 0;
          c5 = 3;
          c6 = 1;
          const obj14 = { value: closure_131_6(closure_130_0), done: false };
          return obj14;
        } else if (3 === tmp7) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj15 = { value, done: true };
            return obj15;
          } else {
            c6 = 3;
            const obj16 = { value: undefined, done: true };
            return obj16;
          }
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          c6 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          conjurePersonalBotDmChannelId = value;
          c4 = 0;
        }
        order = closure_131_4.getOrder(closure_130_0);
        let openApp;
        if (closure_130_1 != null) {
          openApp = closure_130_1.openApp;
        }
        let str = "frame";
        if (true !== openApp) {
          let openBotChat;
          if (closure_130_1 != null) {
            openBotChat = closure_130_1.openBotChat;
          }
          let str2 = "bot";
          if (true !== openBotChat) {
            str2 = closure_131_0(closure_131_2[13]).resolvePinnedProjectLandingMode(closure_130_2, order);
            const obj8 = closure_131_0(closure_131_2[13]);
          }
          str = str2;
        }
        if ("frame" !== str) {
          closure_131_0(closure_131_2[14]).closeDMAppChannel(conjurePersonalBotDmChannelId);
          const obj10 = closure_131_0(closure_131_2[14]);
          closure_131_0(closure_131_2[15]).transitionToChannel(conjurePersonalBotDmChannelId);
          const obj12 = closure_131_0(closure_131_2[15]);
        } else {
          closure_131_0(closure_131_2[13]);
        }
        closure_131_0(closure_131_2[14]).openDMAppChannel(conjurePersonalBotDmChannelId, { fromPinned: true });
        const obj11 = closure_131_0(closure_131_2[14]);
      } catch (tmp58) {
        if (tmp4 === c4) {
          c6 = tmp2;
          throw tmp58;
        } else {
          c5 = tmp;
        }
      }
    }
  })();
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/rail/native/pinConjureApp.tsx");

export function pinConjureApp(id, name) {
  const pinConjureAppToRailResult = ConjureRailActionCreators.pinConjureAppToRail(id);
  if ("unavailable" !== pinConjureAppToRailResult) {
    if ("limit_reached" !== pinConjureAppToRailResult) {
      if (null == name) {
        const intl = util.intl;
        let tmp6 = importDefault;
        let stringResult = intl.string(_modDef4499.hVSN9B);
        const obj2 = { text: stringResult, icon: PinUprightIcon.PinUprightIcon };
        tmp6(6117).open("CONJURE_RAIL_APP_PINNED", obj2);
        const tmp6Result = tmp6(6117);
      }
      const intl2 = util.intl;
      const obj3 = { name };
      stringResult = intl2.formatToPlainString(_modDef4499.hGbAQf, obj3);
      tmp6 = importDefault;
    } else {
      const obj4 = { text: null, variant: "critical" };
      const intl3 = util.intl;
      const obj6 = { limit: conjureLegacyPinnedApps.MAX_PINNED_CONJURE_APPS };
      obj4.text = intl3.formatToPlainString(_modDef4499["+Z5gW5"], obj6);
      ToastActionCreatorsDefault.open("CONJURE_RAIL_APP_PIN_LIMIT", obj4);
    }
  }
}
export function openConjurePinnedAppNative() {
  const self = this;
  const apply = closure_8.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export const unpinConjureApp = fn(8001).unpinConjureAppFromRail;
