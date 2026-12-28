// discord_app/modules/conjure/home/native/openConjureHomeScreen.tsx
import KeyboardManagerUtils from "../../../../utils/native/KeyboardManagerUtils.tsx";
import ChannelConstants from "../../../channel/ChannelConstants.tsx";
import RootNavigationRef from "../../../main_tabs_v2/RootNavigationRef.native.tsx";
import ConjureGuildExperiment from "../../experiments/ConjureGuildExperiment.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import PostConnectionCallbackStore from "../../../gateway/PostConnectionCallbackStore.tsx";
import ConjureMobileExperiment from "../../experiments/ConjureMobileExperiment.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

function openConjureHomeScreen(projectId, arg1) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = {};
  }
  let flag = obj.focusComposer;
  if (flag === undefined) {
    flag = false;
  }
  const entryPoint = obj.entryPoint;
  const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
  let result = null != rootNavigationRef && rootNavigationRef.isReady();
  if (result) {
    result = ConjureMobileExperiment.isConjureMobileEnabled(openConjureHomeScreen);
    const tmpResult = ConjureMobileExperiment;
  }
  if (result) {
    const result1 = KeyboardManagerUtils.dismissGlobalKeyboard();
    const tmpResult3 = KeyboardManagerUtils;
    ActionSheetActionCreatorsDefault.hideAllActionSheets();
    if (null != projectId) {
      const rootNavigationRef1 = RootNavigationRef.getRootNavigationRef();
      let rootState;
      if (rootNavigationRef1 != null) {
        const getRootState = rootNavigationRef1.getRootState;
        if (getRootState != null) {
          rootState = getRootState();
        }
      }
      let found;
      if (rootState != null) {
        const routes1 = rootState.routes;
        found = routes1.find((name) => "main" === name.name);
      }
      state = undefined;
      if (found != null) {
        state = found.state;
      }
      let tmp12;
      if (state != null) {
        ({ index, routes } = state);
        if (index == null) {
          index = 0;
        }
        tmp12 = routes[index];
      }
      let flag2 = false;
      if (null != tmp12) {
        flag2 = false;
        if ("channel" === tmp12.name) {
          const params = tmp12.params;
          let channelId;
          if (params != null) {
            channelId = params.channelId;
          }
          let tmp15 = channelId === StaticChannelRoute.CONJURE_PROJECT;
          if (tmp15) {
            let subRouteId;
            if (params != null) {
              subRouteId = params.subRouteId;
            }
            tmp15 = subRouteId === projectId;
          }
          flag2 = tmp15;
        }
      }
      if (flag2) {
        rootNavigationRef.navigate("main", undefined, { pop: true });
      }
      const tmpResult4 = RootNavigationRef;
    }
    const obj3 = { projectId, requestId: null };
    const sum = c6 + 1;
    c6 = sum;
    obj3.requestId = sum;
    if (null == projectId) {
      if (flag) {
        const obj4 = { focusComposer: flag };
        let obj8 = obj4;
      }
      const merged = Object.assign(obj8);
      if (null != projectId) {
        if (null != entryPoint) {
          const obj5 = { entryPoint };
          let obj7 = obj5;
        }
        const merged1 = Object.assign(obj7);
        tmp17("conjure", obj3, { pop: true });
      }
      obj7 = {};
    }
    obj8 = {};
  }
}
PostConnectionCallbackStore.addPostConnectionCallback;
const StaticChannelRoute = ChannelConstants.StaticChannelRoute;
openConjureHomeScreen = "openConjureHomeScreen";
let c6 = 0;
let result = size.fileFinishedImporting("modules/conjure/home/native/openConjureHomeScreen.tsx");

export default openConjureHomeScreen;
export const CONJURE_HOME_LINK_WAIT_MS = 10000;
export function openConjureHomeScreenWhenReady(projectId) {
  closure_0 = projectId;
  c1 = false;
  const timeout = setTimeout(() => {
    if (!c1) {
      c1 = true;
      const _clearTimeout = clearTimeout;
      clearTimeout(closure_2);
      const result = RootNavigationRef.runWhenRootNavigationReady(() => {
        openConjureHomeScreen(projectId, { entryPoint: "deep_link" });
      });
    }
  }, 10000);
  addPostConnectionCallback(() => {
    if (!c1) {
      c1 = true;
      const _clearTimeout = clearTimeout;
      clearTimeout(closure_2);
      const result = ConjureGuildExperiment.hasConjureGuildWithoutExposure(openConjureHomeScreen);
      if (result) {
        const result1 = RootNavigationRef.runWhenRootNavigationReady(() => {
          openConjureHomeScreen(projectId, { entryPoint: "deep_link" });
        });
      }
    }
  });
}
