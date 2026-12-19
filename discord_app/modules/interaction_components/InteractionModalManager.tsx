// discord_app/modules/interaction_components/InteractionModalManager.tsx
import AnalyticsUtilsDefault from "../../utils/AnalyticsUtils.tsx";
import isPostMessageDisconnectDefault from "../rpc/helpers/isPostMessageDisconnect.tsx";
import openInteractionIframeModalDefault from "openInteractionIframeModal.native.tsx";
import closeIFrameModalDefault from "closeIFrameModal.native.tsx";
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import InteractionStore from "../interactions/InteractionStore.tsx";
import AutomaticLifecycleManager from "../../lib/AutomaticLifecycleManager.tsx";

let require = fn;
let closure_7 = async function _handleInteractionModalCreate(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: "+95" };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp5;
          closure_1 = tmp2;
          closure_129_0 = closure_0;
          c3 = 1;
          c4 = 1;
          const obj4 = { value: require("asyncRequireImpl")(paths[3], paths.paths), done: false };
          return obj4;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj5 = { value, done: true };
        return obj5;
      } else {
        value.openInteractionModal(closure_129_0);
        const obj6 = { type: "interaction_modal", application_id: closure_129_0.application.id };
        closure_130_1(closure_130_2[5]).track(closure_130_5.OPEN_MODAL, obj6);
        c4 = 3;
        return { value: "JSON", done: "+95" };
      }
    } catch (tmp20) {
      c4 = tmp;
      throw tmp20;
    }
  }
};
const AnalyticEvents = fn(1071).AnalyticEvents;
const interaction_iframe_modal = "interaction_iframe_modal";
const prototype = function InteractionModalManager() {
  let applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
  require = applyArgumentsResult;
  applyArgumentsResult.iframeModalOpenTimeMs = undefined;
  applyArgumentsResult.actions = {
    INTERACTION_MODAL_CREATE(arg0) {
      !(function handleInteractionModalCreate() {
        const self = this;
        const apply = closure_1_7.apply;
        if (typeof apply === "unknown") {
          applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })(arg0);
    },
    INTERACTION_IFRAME_MODAL_CREATE(application) {
      applyArgumentsResult.iframeModalOpenTimeMs = Date.now();
      openInteractionIframeModalDefault(application);
      AnalyticsUtilsDefault.track(AnalyticEvents.OPEN_MODAL, {
        type: interaction_iframe_modal,
        application_id: application.application.id,
      });
    },
    INTERACTION_IFRAME_MODAL_CLOSE(applicationId) {
      const iframeModalOpenTimeMs = applyArgumentsResult.iframeModalOpenTimeMs;
      let diff;
      if (null != iframeModalOpenTimeMs) {
        const _Date = Date;
        diff = Date.now() - iframeModalOpenTimeMs;
      }
      AnalyticsUtilsDefault.track(AnalyticEvents.MODAL_DISMISSED, {
        type: interaction_iframe_modal,
        application_id: applicationId.applicationId,
        duration_open_ms: diff,
      });
      applyArgumentsResult.iframeModalOpenTimeMs = undefined;
      const obj2 = {
        type: interaction_iframe_modal,
        application_id: applicationId.applicationId,
        duration_open_ms: diff,
      };
    },
    RPC_APP_DISCONNECTED(reason) {
      iFrameModal = iFrameModal.getIFrameModal();
      if (null != reason.reason) {
        if (null != iFrameModal) {
          if (isPostMessageDisconnectDefault(reason)) {
            const context = reason.context;
            let tmp3 =
              context.surface.type === applyArgumentsResult(dependencyMap[8]).EmbeddedSurfaceType.INTERACTION_MODAL;
            if (tmp3) {
              const launch = context.launch;
              let interactionId;
              if (launch != null) {
                interactionId = launch.interactionId;
              }
              tmp3 = interactionId === iFrameModal.interactionId;
            }
            if (tmp3) {
              closeIFrameModalDefault(iFrameModal.applicationId, iFrameModal.modalKey);
            }
          }
        }
      }
    },
  };
  return applyArgumentsResult;
}.prototype;
class prototype extends tmp2 {}
const prototype1 = new prototype();
const size = fn(2);
const result = size.fileFinishedImporting("modules/interaction_components/InteractionModalManager.tsx");

export default prototype1;
export const INTERACTION_IFRAME_MODAL_ANALYTICS_TYPE = "interaction_iframe_modal";
