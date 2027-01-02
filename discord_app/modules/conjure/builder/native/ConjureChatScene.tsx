// discord_app/modules/conjure/builder/native/ConjureChatScene.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import native from "../../../../design/void/native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import NavigationRouteUtils from "../../../main_tabs_v2/helpers/NavigationRouteUtils.native.tsx";
import RootNavigationRef from "../../../main_tabs_v2/RootNavigationRef.native.tsx";
import getURLForApplicationDefault from "../../../activities/getURLForApplication.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import HapticUtils from "../../../haptics/HapticUtils.native.tsx";
import spring_spring from "../../../../design/animation/reanimated/spring/spring.tsx";
import springPresets from "../../../../design/animation/reanimated/spring/springPresets.tsx";
import timing_timing from "../../../../design/animation/reanimated/timing/timing.tsx";
import PortalKeyboardUIStore2 from "../../../keyboard/native/PortalKeyboardUIStore.native.tsx";
import useNavigatorBackPressHandler from "../../../../design/components/Navigator/native/useNavigatorBackPressHandler.native.tsx";
import conjurePendingCreateId from "../../create/conjurePendingCreateId.tsx";
import ConjureActionCreators from "../../projects/ConjureActionCreators.tsx";
import conjurePreviewSurface from "../../preview/conjurePreviewSurface.tsx";
import conjurePreviewTargets from "../../preview/conjurePreviewTargets.tsx";
import releaseConjurePreviewFrame from "../../preview/releaseConjurePreviewFrame.tsx";
import ConjurePlatformUtils from "../../shared/ConjurePlatformUtils.native.tsx";
import ConjureRemixSheet from "../../remix/native/ConjureRemixSheet.tsx";
import ConjureRemix from "../../remix/ConjureRemix.tsx";
import ConjurePreviewActionCreators from "../../preview/ConjurePreviewActionCreators.tsx";
import ConjureHistorySheet from "../../history/native/ConjureHistorySheet.tsx";
import useAnimatedKeyboardHeightDefault from "../../../keyboard/native/useAnimatedKeyboardHeight.tsx";
import conjurePendingNativeCreate from "../../create/native/conjurePendingNativeCreate.tsx";
import useFrameBySurfaceDefault from "../../../frames/utils/useFrameBySurface.tsx";
import restartFrames from "../../../frames/native/restartFrames.tsx";
import useApplicationWidgetRefreshDefault from "../../../application_widget/hooks/useApplicationWidgetRefresh.tsx";
import conjureStandaloneScenes from "conjureStandaloneScenes.tsx";
import conjureServerProjectSidebar from "../../server_workspace/conjureServerProjectSidebar.tsx";
import ConjureProjectMoreSheet from "../../projects/native/ConjureProjectMoreSheet.tsx";
import useIsConjureAccessRefusedDefault from "../../connection/useIsConjureAccessRefused.tsx";
import ConjureGlobalScreenContextDefault from "ConjureGlobalScreenContext.tsx";
import useConjureExternalAppCopyDefault from "../../publish/useConjureExternalAppCopy.tsx";
import useConjurePreviewBotDefault from "../../preview/useConjurePreviewBot.tsx";
import useConjureNativePublishButtonDefault from "../../publish/native/useConjureNativePublishButton.tsx";
import useConjurePreviewPresenceSyncDefault from "../../presence/useConjurePreviewPresenceSync.tsx";
import useConjureProjectLeaveDefault from "useConjureProjectLeave.tsx";
import useConjurePreviewMenuDefault from "../../preview/native/useConjurePreviewMenu.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import FramesStore from "../../../frames/FramesStore.tsx";
import AppStateStore from "../../../../stores/native/AppStateStore.tsx";
import ConjurePreviewPauseStore from "../../preview/ConjurePreviewPauseStore.tsx";
import ConjurePreviewSurfaceOrderStore from "../../preview/ConjurePreviewSurfaceOrderStore.tsx";
import ConjureLastIntegrationStatusStore from "../../projects/ConjureLastIntegrationStatusStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";
import ConjureLastPublishStatusStore from "../../publish/ConjureLastPublishStatusStore.tsx";
import ConjurePublishStatusStore from "../../publish/ConjurePublishStatusStore.tsx";

const require = globalThis.__r;
const ConjureRemixSheetDefault = ConjureRemixSheet;
const ConjureHistorySheetDefault = ConjureHistorySheet;
const ConjureProjectMoreSheetDefault = ConjureProjectMoreSheet;

require = fn;
function isShowingProject(c4, arg1, arg2, c2) {
  const rootNavigationRef = RootNavigationRef.getRootNavigationRef();
  let rootState;
  if (rootNavigationRef != null) {
    rootState = rootNavigationRef.getRootState();
  }
  if (rootState != null) {
    const routes1 = rootState.routes;
    const substr = routes1.slice(0, rootState.index + 1);
    const findLastResult = substr.findLast((name) => "modal" !== name.name);
  }
  if (arg2) {
    let name;
    if (findLastResult != null) {
      name = findLastResult.name;
    }
    return "conjure" === name && dependencyMap.isFocused();
  } else {
    const coerceMainRouteResult = NavigationRouteUtils.coerceMainRoute(findLastResult);
    state = undefined;
    if (coerceMainRouteResult != null) {
      state = coerceMainRouteResult.state;
    }
    const tmpResult = NavigationRouteUtils;
    let tmp7;
    if (state != null) {
      ({ index, routes } = state);
      if (index == null) {
        index = 0;
      }
      tmp7 = routes[index];
    }
    const coerceChannelRouteResult = NavigationRouteUtils.coerceChannelRoute(tmp7);
    let params;
    if (coerceChannelRouteResult != null) {
      params = coerceChannelRouteResult.params;
    }
    let subRouteId;
    if (params != null) {
      subRouteId = params.subRouteId;
    }
    let tmp12 = subRouteId === c4;
    if (!tmp12) {
      let guildId;
      if (params != null) {
        guildId = params.guildId;
      }
      let isFocusedResult = guildId === arg1;
      if (isFocusedResult) {
        let channelId;
        if (params != null) {
          channelId = params.channelId;
        }
        isFocusedResult = channelId === StaticChannelRoute.CONJURE;
      }
      if (isFocusedResult) {
        isFocusedResult = dependencyMap.isFocused();
      }
      tmp12 = isFocusedResult;
    }
    return tmp12;
  }
}
function BackPressHandler(onBackPress) {
  useNavigatorBackPressHandler.useNavigatorBackPressHandler(onBackPress.onBackPress);
  return null;
}
get_ActivityIndicator = fn(17);
({
  ActivityIndicator: closure_6,
  Keyboard: metroImportDefault,
  StyleSheet: closure_8,
  View: closure_9,
} = get_ActivityIndicator);
const ConjureConnectionStore = fn(8053);
({ closeConnection: closure_12, openConjureBuilder: map1 } = ConjureConnectionStore);
const conjureDesignFeedbackStore = fn(19649);
({
  enterConjureDesignFeedback: closure_14,
  exitConjureDesignFeedback: closure_15,
  useConjureDesignFeedback: closure_16,
} = conjureDesignFeedbackStore);
const StaticChannelRoute = fn(5256).StaticChannelRoute;
const isLaunched = fn(5580).isLaunched;
const jsxProd = fn(21);
({ jsx: closure_25, jsxs: closure_26 } = jsxProd);
let PlatformUtils = fn(1383);
PlatformUtils = PlatformUtils.isAndroid();
let result = !PlatformUtils;
if (PlatformUtils) {
  result = fn(12292).isAnimatedAndroidKeyboard();
  let obj2 = fn(12292);
}
const map = new Map();
let obj3 = { duration: 260, easing: null };
const Easing = fn(1662).Easing;
obj3.easing = Easing.bezier(0.38, 0.7, 0.125, 1);
const createStyles = fn(5398);
let closure_30 = createStyles.createStyles((paddingBottom, paddingBottom2) => {
  const obj = {
    content: { flex: 1, paddingBottom },
    editorStage: { flex: 1, paddingBottom: paddingBottom2 },
    contentBare: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST },
    centered: null,
    listError: null,
    externalAppPanel: null,
    editor: null,
    previewClip: null,
    stage: null,
    dockedStage: null,
    pane: null,
    headerAction: null,
    headerActionDisabled: null,
    chatPane: null,
    paneBackstage: null,
  };
  const obj2 = { flex: 1, paddingBottom: paddingBottom2 };
  obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  obj.centered = { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 };
  const obj4 = { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 };
  obj.listError = { alignItems: "center", gap: nativeDefault.space.PX_12 };
  const obj5 = { alignItems: "center", gap: nativeDefault.space.PX_12 };
  obj.externalAppPanel = { alignItems: "center", gap: nativeDefault.space.PX_12 };
  obj.editor = { flex: 1 };
  obj.previewClip = { flex: 1, overflow: "hidden" };
  obj.stage = { flex: 1 };
  obj.dockedStage = { zIndex: -1 };
  obj.pane = { flex: 1 };
  const size = {
    width: nativeDefault.space.PX_40,
    height: nativeDefault.space.PX_40,
    alignItems: "center",
    justifyContent: "center",
  };
  obj.headerAction = size;
  obj.headerActionDisabled = { opacity: 0.4 };
  obj.chatPane = { flex: 1, paddingBottom };
  obj.paneBackstage = { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0 };
  return obj;
});
const PX_16 = nativeDefault.space.PX_16;
let closure_32 = {
  code: "(function ConjureChatSceneTsx1(e){let[chatComposerFocused,chatOwnedKeyboard]=this.__closure;if(e.height>0&&!chatComposerFocused.get())chatOwnedKeyboard.set(false);})",
};
let closure_33 = {
  code: "(function ConjureChatSceneTsx2(e){let[chatShownShared,chatOwnedKeyboard,chatComposerFocused,scheduleOnRN,setChatKeyboardCover,safeAreaBottom]=this.__closure;const isChatKeyboard=chatShownShared.get()||chatOwnedKeyboard.get();if(!chatComposerFocused.get()&&(e.height<=0||chatShownShared.get()))chatOwnedKeyboard.set(false);scheduleOnRN(setChatKeyboardCover,isChatKeyboard?Math.max(0,e.height-safeAreaBottom):0);})",
};
let closure_34 = {
  code: "(function ConjureChatSceneTsx3(){let[chatShown,botLiftsOwnKeyboard,chatOwnedKeyboard,keyboardHeight,sheetRestingHeight]=this.__closure;const lift=chatShown||botLiftsOwnKeyboard||chatOwnedKeyboard.get()?0:Math.max(0,keyboardHeight.get()-sheetRestingHeight);return{transform:[{translateY:-lift}]};})",
};
let size = fn(2);
let result1 = size.fileFinishedImporting("modules/conjure/builder/native/ConjureChatScene.tsx");

export default function ConjureChatScene(guildId) {
  guildId = guildId.guildId;
  _require = guildId;
  let projectId = guildId.projectId;
  importDefault = projectId;
  _slicedToArray = undefined;
  noop = undefined;
  closure_7 = undefined;
  absoluteFill = undefined;
  let sharedValue;
  let sharedValue1;
  let sharedValue2;
  let stateFromStores;
  let isFocused;
  previewAppId = undefined;
  let stateFromStores1;
  let isLoading;
  let previewAppChannels;
  let views1;
  let result1;
  let stateFromStores6;
  let availability;
  let activeMode;
  let setMode;
  let frameSurface;
  let frameSurfaceOptions;
  let setFrameSurface;
  let appChannel;
  let setAppChannel;
  let view;
  let setView;
  c31 = undefined;
  closure_32 = undefined;
  let callback2;
  closure_35 = undefined;
  c37 = undefined;
  closure_38 = undefined;
  closure_39 = undefined;
  closure_40 = undefined;
  first1 = undefined;
  let stateFromStores8;
  let conjureAgentNeedsPreview;
  closure_44 = undefined;
  let hasItem1;
  closure_46 = undefined;
  let result3;
  let memo1;
  let memo2;
  let callback3;
  c51 = undefined;
  let num;
  let sharedValue3;
  let ref;
  let callback8;
  let callback9;
  let callback10;
  let callback11;
  let stateFromStores9;
  let stateFromStores10;
  let memo3;
  let callback12;
  closure_64 = undefined;
  let callback13;
  let callback14;
  let conjureDebugPaneEnabled;
  let callback15;
  let customId;
  let user;
  closure_71 = undefined;
  let callback16;
  let callback18;
  onExit = undefined;
  let callback19;
  let callback20;
  let stateFromStores11;
  let preview;
  let conjurePreviewOpenDestination;
  let memo5;
  let memo6;
  let active;
  let conjureControlActive;
  widgetApplicationId = undefined;
  let pending;
  let refresh;
  let callback21;
  let conjureAppSoundToggle;
  closure_90 = undefined;
  closure_91 = undefined;
  closure_92 = undefined;
  let tmp = _require;
  ({ entryPoint, onExit } = guildId);
  const navigation = require("useNavigation").useNavigation();
  dependencyMap = navigation;
  let obj = require("useNavigation");
  let pendingNativeCreate = require("conjurePendingNativeCreate").usePendingNativeCreate(projectId);
  asyncGeneratorStep = pendingNativeCreate;
  let projectId1;
  if (pendingNativeCreate != null) {
    projectId1 = pendingNativeCreate.projectId;
  }
  if (projectId1 == null) {
    projectId1 = projectId;
  }
  _slicedToArray = projectId1;
  let obj2 = require("conjurePendingNativeCreate");
  result = tmp(7988).isPendingNativeCreateId(projectId1);
  noop = result;
  let status1;
  if (pendingNativeCreate != null) {
    status1 = pendingNativeCreate.status;
  }
  let tmp8 = null;
  if ("failed" === status1) {
    tmp8 = pendingNativeCreate;
  }
  pendingNativeCreate = tmp8;
  let obj4 = noop;
  items = [navigation, ,];
  let projectId2;
  if (pendingNativeCreate != null) {
    projectId2 = pendingNativeCreate.projectId;
  }
  items[1] = projectId2;
  items[2] = projectId;
  const effect = noop.useEffect(() => {
    projectId = undefined;
    if (_undefined3 != null) {
      projectId = _undefined3.projectId;
    }
    let tmp3 = null != projectId;
    if (tmp3) {
      tmp3 = c1 !== _undefined3.projectId;
    }
    if (tmp3) {
      const obj = { projectId: _undefined3.projectId };
      _undefined2.setParams(obj);
    }
  }, items);
  const items1 = [projectId];
  const effect1 = obj4.useEffect(() => {
    if (obj.isPendingNativeCreateId(c1)) {
      return () => closure_0(c2[23]).abandonPendingNativeCreate(_undefined);
    }
    obj = conjurePendingCreateId;
  }, items1);
  const context = obj4.useContext(ConjureGlobalScreenContextDefault);
  closure_7 = tmp14;
  const tmpResult = tmp(7988);
  ({ top, bottom } = useSafeAreaInsetsDefault());
  const tmp17 = _slicedToArray(obj4.useState(0), 2);
  let first = tmp17[0];
  const tmp19 = setView(bottom, first);
  const tmp20 = useAnimatedKeyboardHeightDefault();
  absoluteFill = tmp20;
  const tmp15 = useSafeAreaInsetsDefault();
  sharedValue = tmp(1662).useSharedValue(false);
  const tmpResult40 = tmp(1662);
  sharedValue1 = tmp(1662).useSharedValue(false);
  const tmpResult41 = tmp(1662);
  sharedValue2 = tmp(1662).useSharedValue(false);
  const items2 = [sharedValue1, sharedValue2];
  const callback = obj4.useCallback((arg0) => {
    result = sharedValue1.set(arg0);
    if (arg0) {
      result1 = sharedValue2.set(true);
    }
  }, items2);
  const tmpResult42 = tmp(1662);
  [tmp26, tmp27] = obj4.useState(0);
  let tmp25 = _slicedToArray(obj4.useState(0), 2);
  const items3 = [closure_32, sharedValue1, sharedValue2];
  _require = undefined;
  importDefault = undefined;
  [tmp28, tmp29, tmp30] = items3;
  obj3 = { onStart: null, onEnd: null };
  class ConjureChatSceneTsx1 {
    constructor(arg0) {
      tmp = guildId.height > 0;
      if (tmp) {
        tmp2 = closure_0;
        tmp = !closure_0.get();
      }
      if (tmp) {
        tmp3 = closure_1;
        flag = false;
        result = closure_1.set(false);
      }
      return;
    }
  }
  const items4 = [tmp29, tmp30];
  ConjureChatSceneTsx1.__closure = items4;
  ConjureChatSceneTsx1.__workletHash = 543192859245;
  ConjureChatSceneTsx1.__initData = tmp28;
  obj3.onStart = ConjureChatSceneTsx1;
  const items5 = [callback2, sharedValue, sharedValue2, sharedValue1, tmp(1715).scheduleOnRN, tmp27, bottom];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  asyncGeneratorStep = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  [tmp31, tmp32, tmp33, tmp34, tmp35, tmp36, tmp37] = items5;
  class ConjureChatSceneTsx2 {
    constructor(arg0) {
      obj = closure_0;
      value = closure_0.get();
      if (!value) {
        tmp2 = closure_1;
        value = closure_1.get();
      }
      value1 = closure_2.get();
      tmp4 = !value1;
      if (!value1) {
        num = 0;
        tmp5 = guildId.height <= 0 || obj.get();
        tmp4 = tmp5;
      }
      if (tmp4) {
        tmp6 = closure_1;
        flag = false;
        result = closure_1.set(false);
      }
      num2 = 0;
      tmp8 = closure_3;
      tmp9 = closure_4;
      if (value) {
        tmp10 = globalThis;
        _Math = Math;
        tmp11 = closure_5;
        num2 = Math.max(0, guildId.height - closure_5);
      }
      tmp8Result = tmp8(tmp9, num2);
      return;
    }
  }
  const items6 = [tmp32, tmp33, tmp34, tmp35, tmp36, tmp37];
  ConjureChatSceneTsx2.__closure = items6;
  ConjureChatSceneTsx2.__workletHash = 5563349137145;
  ConjureChatSceneTsx2.__initData = tmp31;
  obj3.onEnd = ConjureChatSceneTsx2;
  const items7 = [sharedValue1, sharedValue2, sharedValue, bottom];
  tmp(1651).useKeyboardHandler(obj3, items7);
  const tmpResult43 = tmp(1651);
  const items8 = [stateFromStores6];
  const items9 = [projectId1];
  stateFromStores = tmp(504).useStateFromStores(
    items8,
    () => {
      let project = ConjureProjectStore.getProject(c4);
      if (project == null) {
        project = null;
      }
      return project;
    },
    items9,
  );
  const tmpResult44 = tmp(504);
  isFocused = tmp(1510).useIsFocused();
  const tmpResult45 = tmp(1510);
  let tmp42 = null;
  if (isFocused) {
    tmp42 = null;
    if (!result) {
      tmp42 = projectId1;
    }
  }
  const trackConjureBuilderOpened = tmp(19651).useTrackConjureBuilderOpened(tmp42, entryPoint, () =>
    isShowingProject(c4, closure_0, closure_7, c2),
  );
  const tmpResult46 = tmp(19651);
  const items10 = [stateFromStores6];
  const items11 = [projectId1];
  const stateFromStoresObject = tmp(504).useStateFromStoresObject(
    items10,
    () => {
      const project = ConjureProjectStore.getProject(c4);
      const obj2 = {
        projectExists: null != project,
        projectUnavailable: null,
        projectName: null,
        projectGuildId: null,
        previewAppId: null,
      };
      result = ConjureActionCreators.isConjureProjectUnavailable(c4);
      if (!result) {
        result = "failed" === ConjureProjectStore.getProjectLoadStatus(c4);
      }
      obj2.projectUnavailable = result;
      let name;
      if (project != null) {
        name = project.name;
      }
      if (name == null) {
        name = null;
      }
      obj2.projectName = name;
      let guild_id;
      if (project != null) {
        guild_id = project.guild_id;
      }
      if (guild_id == null) {
        guild_id = null;
      }
      obj2.projectGuildId = guild_id;
      let prop;
      if (project != null) {
        prop = project.preview_application_id;
      }
      if (prop == null) {
        prop = null;
      }
      obj2.previewAppId = prop;
      return obj2;
    },
    items11,
  );
  ({ projectExists, projectName, projectGuildId, previewAppId } = stateFromStoresObject);
  const tmpResult47 = tmp(504);
  const items12 = [stateFromStores6];
  const items13 = [projectId1];
  stateFromStores1 = tmp(504).useStateFromStores(
    items12,
    () => {
      result = null == ConjureProjectStore.getProject(c4);
      if (result) {
        result = ConjureRemix.isConjureRemixCreating(c4);
      }
      return result;
    },
    items13,
  );
  const tmpResult48 = tmp(504);
  const items14 = [stateFromStores6];
  const items15 = [guildId, null != context];
  const stateFromStores2 = tmp(504).useStateFromStores(
    items14,
    () => {
      if (closure_7) {
        let ownedProjectsFetchState = ConjureProjectStore.getOwnedProjectsFetchState();
      } else {
        ownedProjectsFetchState = ConjureProjectStore.getGuildProjectsFetchState(closure_0);
      }
      let tmp3 = "unattempted" === ownedProjectsFetchState;
      if (!tmp3) {
        tmp3 = "loading" === ownedProjectsFetchState;
      }
      return tmp3;
    },
    items15,
  );
  const tmpResult49 = tmp(504);
  const items16 = [stateFromStores6, result1];
  const items17 = [projectId1];
  const stateFromStores3 = tmp(504).useStateFromStores(
    items16,
    () => {
      let integrationStatus = ConjureProjectStore.getIntegrationStatus(c4);
      if (integrationStatus == null) {
        integrationStatus = ConjureLastIntegrationStatusStore.getIntegrationStatus(c4);
      }
      return integrationStatus;
    },
    items17,
  );
  let preview_ready;
  if (stateFromStores3 != null) {
    preview_ready = stateFromStores3.preview_ready;
  }
  let install_scope;
  if (stateFromStores != null) {
    install_scope = stateFromStores.install_scope;
  }
  if (install_scope == null) {
    install_scope = null;
  }
  const tmpResult50 = tmp(504);
  isLoading = tmp(7836).useApplication(previewAppId).isLoading;
  const tmpResult51 = tmp(7836);
  const items18 = [activeMode];
  const items19 = [projectId1];
  const stateFromStores4 = tmp(504).useStateFromStores(
    items18,
    () => ConjurePublishStatusStore.getPublishStatus(c4),
    items19,
  );
  const tmpResult52 = tmp(504);
  const items20 = [availability];
  const items21 = [projectId1];
  const stateFromStores5 = tmp(504).useStateFromStores(
    items20,
    () => ConjureLastPublishStatusStore.getPublishStatus(c4),
    items21,
  );
  const tmpResult53 = tmp(504);
  const fallbackConjurePublishStatus = tmp(11061).resolveFallbackConjurePublishStatus(
    stateFromStores4,
    stateFromStores5,
    stateFromStores,
    stateFromStores3,
  );
  previewAppChannels = undefined;
  if (stateFromStores4 != null) {
    previewAppChannels = stateFromStores4.previewAppChannels;
  }
  if (previewAppChannels == null) {
    let preview_app_channels;
    if (stateFromStores3 != null) {
      preview_app_channels = stateFromStores3.preview_app_channels;
    }
    previewAppChannels = preview_app_channels;
  }
  if (previewAppChannels == null) {
    let previewAppChannels1;
    if (stateFromStores5 != null) {
      previewAppChannels1 = stateFromStores5.previewAppChannels;
    }
    previewAppChannels = previewAppChannels1;
  }
  views1 = undefined;
  if (fallbackConjurePublishStatus != null) {
    const views = fallbackConjurePublishStatus.views;
    if (views != null) {
      views1 = views.views;
    }
  }
  const tmpResult54 = tmp(11061);
  let previewBot;
  if (fallbackConjurePublishStatus != null) {
    previewBot = fallbackConjurePublishStatus.previewBot;
  }
  result1 = tmp(19653).isCommandsOnlyBotPreview(previewBot, stateFromStores);
  let surface;
  if (fallbackConjurePublishStatus != null) {
    surface = fallbackConjurePublishStatus.surface;
  }
  if (surface == null) {
    surface = null;
  }
  const tmp61 = useConjureExternalAppCopyDefault(projectId1);
  const tmpResult55 = tmp(19653);
  const items22 = [views1];
  const items23 = [projectId1];
  stateFromStores6 = tmp(504).useStateFromStores(items22, () => ConjurePreviewSurfaceOrderStore.getOrder(c4), items23);
  const tmpResult56 = tmp(504);
  const items24 = [views1];
  const items25 = [projectId1];
  const stateFromStores7 = tmp(504).useStateFromStores(
    items24,
    () => ConjurePreviewSurfaceOrderStore.hasSynced(c4),
    items25,
  );
  value = setAppChannel.get(projectId1);
  if (value == null) {
    value = null;
  }
  const items26 = [projectId1];
  const callback1 = obj4.useCallback((mode) => {
    if (map.has(c4)) {
      map.delete(c4);
    }
    result = map.set(c4, mode);
    if (map.size > 50) {
      value = map.keys().next().value;
      if (null != value) {
        map.delete(value);
      }
      const iter = map.keys();
    }
  }, items26);
  const tmpResult57 = tmp(504);
  let obj5 = {
    applicationId: previewAppId,
    previewApplicationId: previewAppId,
    declaredActivity: null,
    previewSupportedSurfaces: null,
    installScope: null,
    ownerAuthorizationRevoked: null,
    testAppAuthorizationMissing: null,
    mainCardOnly: true,
    previewAppChannels: null,
    previewViews: null,
    previewSurfaceOrder: null,
    previewSurfaceOrderReady: null,
    initialSelection: null,
    onSelectionChange: null,
  };
  let has_activity;
  if (stateFromStores3 != null) {
    has_activity = stateFromStores3.has_activity;
  }
  obj5.declaredActivity = true === has_activity;
  let prop;
  if (stateFromStores != null) {
    prop = stateFromStores.preview_supported_surfaces;
  }
  obj5.previewSupportedSurfaces = prop;
  obj5.installScope = install_scope;
  let prop1;
  if (stateFromStores3 != null) {
    prop1 = stateFromStores3.owner_authorization_revoked;
  }
  obj5.ownerAuthorizationRevoked = true === prop1;
  let prop2;
  if (stateFromStores3 != null) {
    prop2 = stateFromStores3.test_app_authorization_missing;
  }
  obj5.testAppAuthorizationMissing = true === prop2;
  obj5.previewAppChannels = previewAppChannels;
  obj5.previewViews = views1;
  obj5.previewSurfaceOrder = stateFromStores6;
  obj5.previewSurfaceOrderReady = stateFromStores7;
  obj5.initialSelection = value;
  obj5.onSelectionChange = callback1;
  const conjurePreviewMode = tmp(19655).useConjurePreviewMode(obj5);
  availability = conjurePreviewMode.availability;
  activeMode = conjurePreviewMode.activeMode;
  setMode = conjurePreviewMode.setMode;
  frameSurface = conjurePreviewMode.frameSurface;
  frameSurfaceOptions = conjurePreviewMode.frameSurfaceOptions;
  setFrameSurface = conjurePreviewMode.setFrameSurface;
  appChannel = conjurePreviewMode.appChannel;
  setAppChannel = conjurePreviewMode.setAppChannel;
  view = conjurePreviewMode.view;
  setView = conjurePreviewMode.setView;
  ({ frameLaunchParams, widgetApplicationId, isResolving } = conjurePreviewMode);
  const tmpResult58 = tmp(19655);
  const conjurePreviewModeRequests = tmp(11157).useConjurePreviewModeRequests(projectId1, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const tmpResult59 = tmp(11157);
  const conjureTraceRequests = tmp(19657).useConjureTraceRequests(projectId1, () =>
    _undefined2.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, { projectId }),
  );
  const tmpResult60 = tmp(19657);
  [tmp74, c31] = obj4.useState(null);
  const tmp16Result7 = _slicedToArray(obj4.useState(null), 2);
  closure_32 = tmp16Result7[1];
  const items27 = [projectId1, null != context, stateFromStores1, result];
  const effect2 = obj4.useEffect(() => {
    let tmp = stateFromStores1;
    if (!stateFromStores1) {
      tmp = c5;
    }
    if (!tmp) {
      if (closure_7) {
        if (null == ConjureProjectStore.getProject(c4)) {
          const missingConjureProjectNow = ConjureActionCreators.fetchMissingConjureProjectNow(c4);
        }
      }
      const project = ConjureActionCreators.getProject(c4);
      project.then(
        () => closure_1_31(projectId),
        () => closure_1_32(projectId),
      );
    }
  }, items27);
  const tmp77 = null != previewAppId && null != getURLForApplicationDefault(previewAppId);
  const items28 = [projectId1, guildId];
  callback2 = obj4.useCallback(
    asyncGeneratorStep(async () => {
      if (dependencyMap === 2) {
        dependencyMap = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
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
          dependencyMap = 2;
          if (0 === v1) {
            if (arg0 === 1) {
              dependencyMap = 3;
              throw value;
            } else if (arg0 === 2) {
              dependencyMap = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              v1 = 1;
              dependencyMap = 1;
              const obj6 = { value: tmp4(19658).retryConjurePreviewBot(c4, tmp4), done: false };
              return obj6;
            }
          } else if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            if (!value) {
              const obj8 = { text: null, variant: "critical" };
              const obj = v1(6117);
              obj8.text = tmp4(19658).conjurePreviewBotInstallFailedMessage(closure_128_4, closure_128_0);
              obj.open("CONJURE_PREVIEW_BOT_INSTALL_FAILED", obj8);
              obj3 = tmp4(19658);
            }
            dependencyMap = 3;
            return { value: "Icon", done: null };
          }
        } catch (tmp17) {
          dependencyMap = tmp;
          throw tmp17;
        }
      }
    }),
    items28,
  );
  [first1] = obj4.useState(false);
  closure_35 = tmp83;
  ref = obj4.useRef(null);
  const tmp16Result = _slicedToArray(obj4.useState(null), 2);
  const tmp79 = asyncGeneratorStep;
  [tmp86, tmp87] = obj4.useState(false);
  const tmp16Result9 = _slicedToArray(obj4.useState(false), 2);
  [tmp89, tmp90] = obj4.useState(() => {
    let str = "loaded";
    if (c5) {
      str = "waiting";
    }
    return str;
  });
  c37 = tmp90;
  let tmp91 = "waiting" === tmp89;
  closure_38 = tmp91;
  const tmp16Result10 = _slicedToArray(
    obj4.useState(() => {
      let str = "loaded";
      if (c5) {
        str = "waiting";
      }
      return str;
    }),
    2,
  );
  const first2 = _slicedToArray(obj4.useState(projectId1), 2)[0];
  if (first2 !== projectId1) {
    let result2 = tmp(11392).isResolvedPendingNativeCreate(first2, projectId1);
    tmp94(projectId1);
    if (!result2) {
      tmp83(false);
      tmp87(false);
      let str = "loaded";
      if (result) {
        str = "waiting";
      }
      tmp90(str);
    }
    const tmpResult61 = tmp(11392);
  } else {
    if (!tmp95) {
      tmp90("waiting");
    }
    tmp95 = null == stateFromStores3 || tmp78 || tmp91;
  }
  let tmp102 = 0 === availability.modes.length;
  if (tmp102) {
    let tmp103 = "automod" === surface;
    if (!tmp103) {
      let tmp104 = null == surface;
      if (tmp104) {
        let hasItem;
        if (stateFromStores != null) {
          const preview_supported_surfaces = stateFromStores.preview_supported_surfaces;
          if (preview_supported_surfaces != null) {
            hasItem = preview_supported_surfaces.includes(tmp(5553).ConjureSupportedSurface.AUTOMOD);
          }
        }
        tmp104 = true === hasItem;
      }
      tmp103 = tmp104;
    }
    tmp102 = tmp103;
  }
  let tmp107 = tmp78;
  if (true === preview_ready) {
    tmp107 = null != previewAppId;
  }
  if (tmp107) {
    tmp107 = !isResolving;
  }
  if (tmp107) {
    tmp107 = tmp106;
  }
  closure_39 = tmp107;
  let tmp108 = null == stateFromStores3 && tmp16Result7[0] !== projectId1;
  if (!tmp108) {
    let tmp109 = tmp78;
    if (tmp78) {
      tmp109 = null != previewAppId;
    }
    if (tmp109) {
      tmp109 = isResolving;
    }
    tmp108 = tmp109;
  }
  let tmp110 = tmp91;
  if (!tmp91) {
    let tmp111 = !tmp107;
    if (!tmp107) {
      tmp111 = !tmp108;
    }
    tmp110 = tmp111;
  }
  closure_40 = tmp110;
  let tmp112 = tmp110;
  if (!tmp110) {
    tmp112 = first1;
  }
  first1 = tmp112;
  const tmp16Result11 = _slicedToArray(obj4.useState(projectId1), 2);
  const items29 = [previewAppChannels];
  const items30 = [projectId1];
  stateFromStores8 = tmp(504).useStateFromStores(items29, () => ConjurePreviewPauseStore.isPaused(c4), items30);
  const tmpResult62 = tmp(504);
  conjureAgentNeedsPreview = tmp(8038).useConjureAgentNeedsPreview(projectId1);
  const tmpResult63 = tmp(8038);
  const conjureMoveSettlingState = tmp(11344).useConjureMoveSettlingState(projectId1);
  const tmp116 = useConjurePreviewBotDefault(stateFromStores, stateFromStores3, activeMode);
  closure_44 = tmp116;
  hasItem1 = tmp107;
  if (tmp107) {
    hasItem1 = tmp77;
  }
  if (hasItem1) {
    let modes = availability.modes;
    hasItem1 = modes.includes("frame");
  }
  if (hasItem1) {
    hasItem1 = "settling" !== conjureMoveSettlingState;
  }
  if (hasItem1) {
    hasItem1 = !tmp116;
  }
  let tmp118 = hasItem1;
  if (hasItem1) {
    tmp118 = !stateFromStores8;
  }
  let tmp119 = tmp118;
  if (tmp118) {
    tmp119 = "frame" === activeMode;
  }
  let tmp120 = tmp119;
  if (tmp119) {
    tmp120 = !tmp91;
  }
  closure_46 = tmp120;
  if (tmp118) {
    let tmp121 = tmp86;
    if (!tmp86) {
      tmp121 = tmp119;
    }
    if (!tmp121) {
      tmp121 = conjureAgentNeedsPreview;
    }
    tmp118 = tmp121;
  }
  let tmp122 = tmp118;
  if (tmp118) {
    tmp122 = !tmp86;
  }
  if (tmp122) {
    tmp87(true);
  }
  const tmpResult64 = tmp(11344);
  let obj6 = { installScope: install_scope, previewReady: true === preview_ready, integrationInstalled: null };
  let prop3;
  if (stateFromStores3 != null) {
    prop3 = stateFromStores3.integration_installed;
  }
  if (prop3 == null) {
    prop3 = null;
  }
  obj6.integrationInstalled = prop3;
  result3 = tmp(11101).previewBotInstallBlocksMode(activeMode, obj6);
  const items31 = [tmp116, result3, callback2, isLoading];
  const items32 = [availability.modes, frameSurfaceOptions, previewAppChannels, views1, result1, stateFromStores6];
  const memo = obj4.useMemo(() => {
    let tmp = null;
    if (result3) {
      const obj = { onAddBot: callback2, loading: null };
      let tmp3 = isLoading;
      if (!isLoading) {
        tmp3 = closure_44;
      }
      obj.loading = tmp3;
      tmp = obj;
    }
    return tmp;
  }, items31);
  memo1 = obj4.useMemo(() => {
    const obj = conjurePreviewTargets;
    return obj.orderPreviewTargets(
      conjurePreviewTargets.previewTargets(availability.modes, frameSurfaceOptions, previewAppChannels, views1, {
        commandsOnlyBot: result1,
      }),
      stateFromStores6,
    );
  }, items32);
  const items33 = [activeMode, frameSurface, appChannel, view];
  memo2 = obj4.useMemo(
    () => conjurePreviewTargets.activePreviewTarget(activeMode, frameSurface, appChannel, view),
    items33,
  );
  const items34 = [setAppChannel, setFrameSurface, setMode, setView];
  callback3 = obj4.useCallback(
    (mode) => conjurePreviewTargets.selectPreviewTarget(mode, setMode, setFrameSurface, setAppChannel, setView),
    items34,
  );
  const items35 = [memo2, callback3, memo1];
  const callback4 = obj4.useCallback((arg0) => {
    if (memo1.length > 1) {
      if (null != memo2) {
        closure_0 = conjurePreviewTargets.previewTargetKey(tmp7);
        const findIndexResult = memo1.findIndex((item) => closure_0(c2[50]).previewTargetKey(item) === closure_0);
        if (-1 !== findIndexResult) {
          const sum = findIndexResult + arg0;
          if (!tmp3) {
            result = HapticUtils.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.SELECTION);
            callback3(memo1[sum]);
            const tmp9Result = HapticUtils;
          }
          tmp3 = sum < 0 || sum >= memo1.length;
        }
      }
    }
  }, items35);
  const items36 = [tmp91];
  const callback5 = obj4.useCallback((arg0) => {
    _undefined4(arg0);
    if (closure_38) {
      closure_35(false);
    }
  }, items36);
  const first3 = memo1[0];
  let mode;
  if (first3 != null) {
    mode = first3.mode;
  }
  if (mode == null) {
    mode = availability.modes[0];
  }
  if (tmp91) {
    tmp91 = tmp107;
  }
  if (tmp91) {
    if (null != mode) {
      if (activeMode !== mode) {
        setMode(mode);
      }
    }
    if (!tmp133) {
      callback5("loaded");
    }
    tmp133 = "frame" === mode && tmp77;
  }
  const tmpResult65 = tmp(11101);
  [tmp137, c51] = obj4.useState(top + tmp(19659).CONJURE_EDITOR_HEADER_HEIGHT);
  const callback6 = obj4.useCallback((nativeEvent) => _undefined5(nativeEvent.nativeEvent.layout.height), []);
  if (!tmp110) {
    let sum = top + c31;
  }
  if (tmp110) {
    num = 1;
  } else {
    num = 0;
  }
  const tmp16Result12 = _slicedToArray(obj4.useState(top + tmp(19659).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  sharedValue3 = tmp(1662).useSharedValue(num);
  ref = obj4.useRef(false);
  const items37 = [num, sharedValue3];
  const effect3 = obj4.useEffect(() => {
    ref.current = false;
    if (ref.current) {
      let withTimingResult = timing_timing.withTiming(num, obj3);
      const tmp2Result = timing_timing;
    } else {
      withTimingResult = spring_spring.withSpring(num, springPresets.springStandard);
      const tmp2Result2 = spring_spring;
    }
    result = sharedValue3.set(withTimingResult);
  }, items37);
  const items38 = [sharedValue1, sharedValue2];
  const callback7 = obj4.useCallback(() => {
    closure_54.current = true;
    result = sharedValue1.set(true);
    result1 = sharedValue2.set(true);
    closure_35(true);
    const current = ref.current;
    if (current != null) {
      current.focus();
    }
  }, items38);
  callback8 = obj4.useCallback(() => {
    closure_35(true);
  }, []);
  const items39 = [first1];
  const effect4 = obj4.useEffect(() => {
    if (first1) {
      const PortalKeyboardUIStore = PortalKeyboardUIStore2.PortalKeyboardUIStore;
      const field = PortalKeyboardUIStore.getField("keyboard");
      if (field != null) {
        const current = field.chatInputRef.current;
        if (current != null) {
          current.closeCustomKeyboard();
        }
      }
    }
  }, items39);
  const items40 = [sharedValue2];
  callback9 = obj4.useCallback(() => {
    const State = native.RNTextInput.State;
    if (null != State.currentlyFocusedInput()) {
      result = sharedValue2.set(true);
      metroImportDefault.dismiss();
    }
  }, items40);
  const items41 = [callback9];
  callback10 = obj4.useCallback((arg0) => {
    if (!arg0) {
      callback9();
    }
    closure_35(arg0);
  }, items41);
  const items42 = [callback10];
  callback11 = obj4.useCallback(() => callback10(false), items42);
  const items43 = [sharedValue1, sharedValue2, tmp112, sharedValue, tmp20];
  const layoutEffect = obj4.useLayoutEffect(() => {
    result = sharedValue.set(first1);
    if (!first1) {
      result1 = sharedValue1.set(false);
      if (closure_8.get() <= 0) {
        const result2 = sharedValue2.set(false);
      }
    }
  }, items43);
  const tmpResult66 = tmp(1662);
  const items44 = [first1, tmp112, , , ,];
  let tmp149 = tmp107;
  if (tmp107) {
    tmp149 = "bot" === activeMode;
  }
  if (tmp149) {
    tmp149 = appChannel;
  }
  items44[2] = tmp149;
  items44[3] = sharedValue2;
  items44[4] = tmp20;
  items44[5] = first;
  [tmp150, tmp151, tmp152, tmp153, tmp154, tmp155] = items44;
  class ConjureChatSceneTsx3 {
    constructor() {
      num = 0;
      if (!closure_0) {
        tmp = closure_1;
        num = 0;
        if (!closure_1) {
          tmp2 = closure_2;
          num = 0;
          if (!closure_2.get()) {
            tmp3 = globalThis;
            _Math = Math;
            tmp4 = closure_3;
            tmp5 = closure_4;
            num = Math.max(0, closure_3.get() - closure_4);
          }
        }
      }
      obj = { transform: null };
      obj1 = { translateY: -num };
      items = [];
      items[0] = obj1;
      obj.transform = items;
      return obj;
    }
  }
  const items45 = [tmp151, tmp152, tmp153, tmp154, tmp155];
  ConjureChatSceneTsx3.__closure = items45;
  ConjureChatSceneTsx3.__workletHash = 1981481739268;
  ConjureChatSceneTsx3.__initData = tmp150;
  const items46 = [hasItem1, projectId1];
  const animatedStyle = tmp(1662).useAnimatedStyle(ConjureChatSceneTsx3);
  const effect5 = obj4.useEffect(() => {
    if (hasItem1) {
      return ConjurePlatformUtils.registerNativeConjurePreviewHost(c4);
    }
  }, items46);
  const items47 = [previewAppId];
  const layoutEffect1 = obj4.useLayoutEffect(() => {
    if (null != previewAppId) {
      result = ConjurePreviewActionCreators.setBuilderPreviewApplicationId(tmp);
      return () => closure_1_0(_undefined2[59]).setBuilderPreviewApplicationId(null);
    }
  }, items47);
  const tmpResult67 = tmp(1662);
  const items48 = [sharedValue2];
  stateFromStores9 = tmp(504).useStateFromStores(items48, () => "active" === sharedValue2.getState(), []);
  const tmpResult68 = tmp(504);
  const items49 = [sharedValue2];
  stateFromStores10 = tmp(504).useStateFromStores(items49, () => "background" !== sharedValue2.getState(), []);
  obj4.useRef(Symbol("ConjureChatScene"));
  const items50 = [conjureAgentNeedsPreview, stateFromStores10, isFocused, previewAppId, projectId1];
  const effect6 = obj4.useEffect(() => {
    if (null != previewAppId) {
      const current = ref2.current;
      if (!isFocused) {
        if (!conjureAgentNeedsPreview) {
          result = closure_0(_undefined2[60]).releaseConjurePreviewFrameHold(previewAppId, c4, current);
          const obj = closure_0(_undefined2[60]);
        }
        return () => {
          result = releaseConjurePreviewFrame.releaseConjurePreviewFrameHold(previewAppId, c4, current);
        };
      }
      result1 = closure_0(_undefined2[60]).acquireConjurePreviewFrameHold(previewAppId, current);
      const obj2 = closure_0(_undefined2[60]);
    }
  }, items50);
  const tmp162 = useConjureNativePublishButtonDefault(projectId1, guildId);
  const tmp163 = useIsConjureAccessRefusedDefault(projectId1);
  const items51 = [guildId, navigation, null != context];
  memo3 = obj4.useMemo(() => {
    if (closure_7) {
      function openHere(projectId) {
        _undefined2.push(closure_0(dependencyMap[42]).ConjureScreenScenes.CHAT, { projectId, entryPoint: "remix" });
      }
    } else {
      openHere = conjureStandaloneScenes.projectOpener(closure_0, (id) =>
        closure_0(dependencyMap[42]).pushServerProjectScreen(closure_1_0, id, "remix"),
      );
    }
    return openHere;
  }, items51);
  const items52 = [guildId, memo3, stateFromStores];
  callback12 = obj4.useCallback(() => {
    if (null != stateFromStores) {
      const obj2 = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: null };
      obj3 = { project: tmp, currentGuildId, onRemixed: memo3 };
      obj2.content = closure_2_25(ConjureRemixSheetDefault, obj3);
      ActionSheetActionCreators.showActionSheet(obj2);
    }
  }, items52);
  closure_64 = obj4.useRef(false);
  _require = tmp79(function* (arg0) {
    if (1 === tmp8) {
      if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c7 = 3;
        return { value, done: true };
      } else if (ref.current) {
        c7 = 3;
      } else {
        ref.current = true;
        const obj8 = { text: null, icon: null };
        const intl2 = closure_0(1114).intl;
        obj8.text = intl2.string(_undefined(4499).qqlUiW);
        obj8.icon = closure_0(12374).UndoIcon;
        _undefined(6117).open("CONJURE_VERSION_RESTORING", obj8);
        c5 = 2;
        _undefined(6117);
        c6 = 4;
        c7 = 1;
        return { value: closure_0(11299).restoreSourceHistoryEntry(closure_4, closure_130_0.sha), done: false };
      }
    } else if (2 === tmp8) {
      c5 = 0;
      ref.current = false;
      throw closure_4;
    } else if (3 === tmp8) {
      const intl = closure_0(1114).intl;
      closure_0(6116).presentError(intl.string(_undefined(4499)["PSdo+w"]));
      c5 = 0;
      ref.current = false;
      c7 = 3;
      return { value: undefined, done: true };
    } else {
      if (4 === tmp8) {
        if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 0;
          ref.current = false;
          c7 = 3;
          return { value, done: true };
        } else {
          c5 = 1;
          const obj13 = { text: null, icon: null };
          const intl3 = closure_0(1114).intl;
          const obj16 = { title: null };
          obj16.title = closure_0(11293).versionTitle(closure_130_0.subject).short;
          obj13.text = intl3.formatToPlainString(_undefined(4499).Z4n6LX, obj16);
          obj13.icon = closure_0(12374).UndoIcon;
          _undefined(6117).open("CONJURE_VERSION_RESTORED", obj13);
          closure_0(11293);
          _undefined(6117);
        }
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 === 2) {
        c5 = 0;
        ref.current = false;
        c7 = 3;
        return { value, done: true };
      } else {
        closure_130_2 = value;
        if (null != closure_130_2) {
          closure_0(6116).presentError(closure_130_2);
          closure_0(6116);
        }
      }
      c5 = 0;
      ref.current = false;
    }
    yield closure_0(11304).rewindDataAfterVersionRestore(closure_4, closure_130_1);
    closure_3 = tmp4;
    closure_130_0 = closure_0;
    let tmp57 = closure_1;
    if (closure_1 === undefined) {
      tmp57 = null;
    }
    closure_130_1 = tmp57;
    return "Set";
  });
  const items53 = [projectId1];
  callback13 = obj4.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items53);
  const items54 = [callback13, projectId1];
  callback14 = obj4.useCallback(() => {
    const obj2 = {
      key: ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY,
      content: closure_2_25(ConjureHistorySheetDefault, { projectId, onRestoreVersion: callback13 }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items54);
  const tmpResult69 = tmp(504);
  conjureDebugPaneEnabled = tmp(19666).useConjureDebugPaneEnabled();
  const items55 = [navigation, projectId1];
  callback15 = obj4.useCallback(
    () => _undefined2.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, { projectId }),
    items55,
  );
  customId = undefined;
  if (frameLaunchParams != null) {
    customId = frameLaunchParams.customId;
  }
  const items56 = [frameSurface, customId];
  const memo4 = obj4.useMemo(
    () => conjurePreviewSurface.getConjurePreviewSurface(undefined, frameSurface, customId),
    items56,
  );
  const tmp172 = useFrameBySurfaceDefault(previewAppId, memo4);
  user = tmp172;
  const tmp174 = frameSurface(tmp172);
  closure_71 = tmp174;
  let id;
  const tmp173 = frameSurface;
  const tmpResult70 = tmp(19666);
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  let tmp177 = null;
  if (tmp107) {
    tmp177 = previewAppId;
  }
  useConjurePreviewPresenceSyncDefault(id, tmp177);
  const items57 = [previewAppId];
  callback16 = obj4.useCallback(() => {
    if (null != previewAppId) {
      restartFrames.restartAppFrames(tmp);
    }
  }, items57);
  const items58 = [projectId1];
  let id1;
  const callback17 = obj4.useCallback(() => {
    ConjurePreviewActionCreators.resumeConjurePreview(c4);
  }, items58);
  if (tmp172 != null) {
    id1 = tmp172.id;
  }
  const items59 = [id1, stateFromStores8, projectId1];
  callback18 = obj4.useCallback(() => {
    const obj = ConjurePreviewActionCreators;
    if (stateFromStores8) {
      obj.resumeConjurePreview(c4);
    } else {
      let id;
      if (user != null) {
        id = user.id;
      }
      obj.pauseConjurePreview(c4, id);
    }
  }, items59);
  const tmp12Result = useConjurePreviewPresenceSyncDefault;
  tmp(1510).useRoute().key;
  const tmpResult71 = tmp(1510);
  let tmp183;
  if (
    tmpResult72.useNavigationState((arg0) => {
      const first = arg0.routes[0];
      key = undefined;
      if (first != null) {
        key = first.key;
      }
      return key === key;
    })
  ) {
    tmp183 = onExit;
  }
  onExit = tmp183;
  const items60 = [tmp183, navigation, tmp8, projectId];
  callback19 = obj4.useCallback(() => {
    if (null != pendingNativeCreate) {
      result = conjurePendingNativeCreate.abandonPendingNativeCreate(c1);
    }
    if (null != onExit) {
      tmp5();
    } else {
      _undefined2.goBack();
    }
  }, items60);
  const items61 = [callback19, projectId1];
  callback20 = obj4.useCallback(() => {
    application_id(c4);
    callback19();
  }, items61);
  tmpResult72 = tmp(1510);
  const items62 = [stateFromStores6];
  const items63 = [projectId1];
  stateFromStores11 = tmp(504).useStateFromStores(items62, () => ConjureProjectStore.isProjectDeleting(c4), items63);
  const items64 = [stateFromStores11, callback20, projectId1, guildId, null != context, navigation];
  const effect7 = obj4.useEffect(() => {
    let tmp = stateFromStores11;
    if (stateFromStores11) {
      tmp = isShowingProject(c4, closure_0, closure_7, c2);
    }
    if (tmp) {
      callback20();
    }
  }, items64);
  let obj7 = { projectId: projectId1, home: null, isShowing: null, onBack: null, onClose: null };
  let tmp189 = null;
  const tmpResult73 = tmp(504);
  if (null == context) {
    tmp189 = guildId;
  }
  obj7.home = tmp189;
  obj7.isShowing = function isShowing() {
    return isShowingProject(c4, closure_0, closure_7, c2);
  };
  obj7.onBack = callback19;
  obj7.onClose = callback20;
  useConjureProjectLeaveDefault(obj7);
  const tmp191 = useConjurePreviewMenuDefault({ projectId: projectId1 });
  preview = tmp191;
  const effect8 = obj4.useEffect(
    () => () => _undefined(5835).hideActionSheet(closure_1_0(19090).CONJURE_PROJECT_MORE_SHEET_KEY),
    [],
  );
  const tmp12Result8 = useConjureProjectLeaveDefault;
  conjurePreviewOpenDestination = tmp(19674).useConjurePreviewOpenDestination(stateFromStores, memo2);
  const items65 = [conjurePreviewOpenDestination];
  memo5 = obj4.useMemo(() => {
    let type;
    if (conjurePreviewOpenDestination != null) {
      type = conjurePreviewOpenDestination.type;
    }
    let fn;
    if ("app_channel" === type) {
      fn = () => closure_0(c2[82]).openConjureDestination(conjurePreviewOpenDestination);
    }
    return fn;
  }, items65);
  const items66 = [conjurePreviewOpenDestination];
  memo6 = obj4.useMemo(() => {
    let type;
    if (conjurePreviewOpenDestination != null) {
      type = conjurePreviewOpenDestination.type;
    }
    let fn;
    if ("bot_dm" === type) {
      fn = () => closure_0(c2[82]).openConjureDestination(conjurePreviewOpenDestination);
    }
    return fn;
  }, items66);
  active = isLoading(projectId1).active;
  const tmpResult74 = tmp(19674);
  conjureControlActive = tmp(8039).useConjureControlActive(projectId1);
  const tmpResult75 = tmp(8039);
  const items67 = [sharedValue1];
  let tmp198 = null;
  const stateFromStores12 = tmp(504).useStateFromStores(items67, () => sharedValue1.isDeviceMuted());
  if (!tmp110) {
    tmp198 = null;
    if (tmp107) {
      tmp198 = null;
      if ("widget" === activeMode) {
        tmp198 = null;
        if ("available" === availability.profileState) {
          tmp198 = widgetApplicationId;
        }
      }
    }
  }
  widgetApplicationId = tmp198;
  const tmp199 = useApplicationWidgetRefreshDefault(tmp198);
  pending = tmp199.pending;
  refresh = tmp199.refresh;
  const items68 = [active, projectId1];
  callback21 = obj4.useCallback(() => {
    if (active) {
      colors(c4);
    } else {
      gesture(c4);
    }
  }, items68);
  conjureAppSoundToggle = null;
  if (!tmp110) {
    conjureAppSoundToggle = null;
    if (tmp107) {
      conjureAppSoundToggle = null;
      if ("frame" === activeMode) {
        conjureAppSoundToggle = null;
        if (!stateFromStores8) {
          conjureAppSoundToggle = null;
          if (tmp173(tmp172)) {
            conjureAppSoundToggle = null;
            if (tmpResult77.showsFrameSoundToggle(tmp172)) {
              conjureAppSoundToggle = tmp(12337).getConjureAppSoundToggle(
                tmp172.id,
                tmp172.data.userMuted,
                stateFromStores12,
              );
              const tmpResult78 = tmp(12337);
            }
            tmpResult77 = tmp(12336);
          }
        }
      }
    }
  }
  const items69 = [activeMode, tmp110, callback16, tmp107, tmp174, stateFromStores8, refresh, tmp198, pending];
  const memo7 = obj4.useMemo(() => {
    let tmp = null;
    if (!closure_40) {
      tmp = null;
      if (closure_39) {
        let tmp3 = activeMode;
        if ("frame" === activeMode) {
          if (closure_71) {
            if (!stateFromStores8) {
              let obj = { accessibilityLabel: null, disabled: false, onPress: null };
              const intl = util.intl;
              obj.accessibilityLabel = intl.string(_modDef4499.FZIHQN);
              obj.onPress = callback16;
            }
          }
        }
        let tmp11 = null;
        if ("widget" === tmp3) {
          tmp11 = null;
          if (null != widgetApplicationId) {
            const obj2 = { accessibilityLabel: null, disabled: null, onPress: null };
            const intl2 = util.intl;
            obj2.accessibilityLabel = intl2.string(_modDef4499["/nOi5n"]);
            tmp3 = pending;
            obj2.disabled = pending;
            obj2.onPress = refresh;
            tmp11 = obj2;
          }
        }
        obj = tmp11;
      }
    }
    return tmp;
  }, items69);
  const items70 = [activeMode, conjureControlActive, active, tmp110, tmp120, callback21, tmp107];
  const items71 = [
    activeMode,
    hasItem1,
    tmp110,
    conjureDebugPaneEnabled,
    guildId,
    memo6,
    memo5,
    callback15,
    callback14,
    callback12,
    callback8,
    callback18,
    previewAppId,
    tmp107,
    ,
    ,
    ,
    ,
    ,
  ];
  let id2;
  const memo8 = obj4.useMemo(() => {
    let tmp = null;
    if (!closure_40) {
      tmp = null;
      if (closure_39) {
        tmp = null;
        if ("frame" === activeMode) {
          tmp = null;
          if (closure_46) {
            const intl = util.intl;
            const obj = { accessibilityLabel: null, active: null, disabled: null, onPress: null };
            obj.accessibilityLabel = intl.string(conjureControlActive ? obj.agwlrD : obj["XWU+XF"]);
            obj.active = active;
            obj.disabled = conjureControlActive;
            obj.onPress = callback21;
            const tmp8 = conjureControlActive ? obj.agwlrD : obj["XWU+XF"];
          }
        }
      }
    }
    return tmp;
  }, items70);
  if (tmp172 != null) {
    id2 = tmp172.id;
  }
  items71[14] = id2;
  items71[15] = tmp174;
  items71[16] = tmp191;
  items71[17] = stateFromStores8;
  items71[18] = stateFromStores;
  items71[19] = conjureAppSoundToggle;
  const callback22 = obj4.useCallback(() => {
    if (null != stateFromStores) {
      const obj2 = { key: ConjureProjectMoreSheet.CONJURE_PROJECT_MORE_SHEET_KEY, content: null };
      obj3 = {
        project: tmp,
        guildId,
        openChat: callback8,
        onOpenChannel: memo5,
        onOpenBotDm: memo6,
        soundToggle: null,
        pausePreview: null,
        presence: null,
        onHistory: null,
        onMakeCopy: null,
        onDebug: null,
        preview: null,
      };
      let tmp2 = null;
      const obj4 = ActionSheetActionCreators;
      if (null != conjureAppSoundToggle) {
        const obj = { label: null, IconComponent: null, onPress: null };
        ({
          accessibilityLabel: obj.label,
          IconComponent: obj.IconComponent,
          onPress: obj.onPress,
        } = conjureAppSoundToggle);
        tmp2 = obj;
      }
      obj3.soundToggle = tmp2;
      let tmp4 = null;
      if ("frame" === activeMode) {
        tmp4 = null;
        if (hasItem1) {
          const obj5 = { paused: stateFromStores8, onToggle: callback18 };
          tmp4 = obj5;
        }
      }
      obj3.pausePreview = tmp4;
      let tmp9 = null;
      if (!closure_40) {
        tmp9 = null;
        if (closure_39) {
          tmp9 = null;
          if (null != previewAppId) {
            const obj6 = { previewApplicationId: tmp11, previewFrameId: null };
            let id = null;
            if (closure_71) {
              id = user.id;
            }
            obj6.previewFrameId = id;
            tmp9 = obj6;
          }
        }
      }
      obj3.presence = tmp9;
      obj3.onHistory = callback14;
      obj3.onMakeCopy = callback12;
      let tmp18;
      if (conjureDebugPaneEnabled) {
        tmp18 = callback15;
      }
      obj3.onDebug = tmp18;
      obj3.preview = preview;
      obj2.content = closure_2_25(ConjureProjectMoreSheetDefault, obj3);
      obj4.showActionSheet(obj2);
    }
  }, items71);
  let tmp206 = first1;
  if (first1) {
    tmp206 = !tmp110;
  }
  closure_90 = tmp206;
  const items72 = [tmp183, callback11, tmp206];
  let tmp208 = "guild" === install_scope;
  const callback23 = obj4.useCallback(() => {
    if (closure_90) {
      callback11();
      let flag = true;
    } else {
      flag = null != onExit;
      if (flag) {
        tmp();
        flag = true;
      }
    }
    return flag;
  }, items72);
  if (tmp208) {
    const publish = tmp162.publish;
    let adds;
    if (publish != null) {
      adds = publish.adds;
    }
    tmp208 = true === adds;
  }
  if (tmp208) {
    const status = tmp162.publish.status;
    let safetyHold;
    if (status != null) {
      safetyHold = status.safetyHold;
    }
    tmp208 = true !== safetyHold;
  }
  if (tmp208) {
    tmp208 = !tmp162.publish.awaitingApproval;
  }
  let tmp212Result = null;
  if (!tmp110) {
    tmp212Result = null;
    if (tmp107) {
      tmp212Result = null;
      if (null != stateFromStores) {
        tmp212Result = null;
        if (memo1.length > 1) {
          let obj8 = { targets: memo1, activeTarget: memo2, projectName: null, onSelect: null, onSwipe: null };
          if (projectName == null) {
            projectName = "";
          }
          obj8.projectName = projectName;
          obj8.onSelect = callback3;
          obj8.onSwipe = callback4;
          tmp212Result = frameSurfaceOptions(tmp12(19675), obj8);
          const tmp12Result9 = tmp12(19675);
        }
      }
    }
  }
  if (null != stateFromStores) {
    if (!tmp163) {
      const obj9 = {
        style: tmp19.headerAction,
        hitSlop: tmp12(575).space.PX_4 / 2,
        onPress: callback22,
        accessibilityRole: "button",
        accessibilityLabel: null,
        children: null,
      };
      let intl = tmp(1114).intl;
      obj9.accessibilityLabel = intl.string(tmp(1114).t["UKOtz+"]);
      const obj10 = { size: "md", color: tmp12(575).colors.INTERACTIVE_ICON_DEFAULT };
      obj9.children = frameSurfaceOptions(tmp(8088).MoreHorizontalIcon, obj10);
      let tmp216 = frameSurfaceOptions(tmp12(15336), obj9);
      const tmp12Result10 = tmp12(15336);
    }
    const obj11 = { onLayout: callback6, children: null };
    const obj12 = { onBackPress: callback23 };
    const items73 = [frameSurfaceOptions(ref, obj12)];
    let obj13 = { onBack: callback19, center: tmp212Result, rightAction: tmp216 };
    items73[1] = frameSurfaceOptions(tmp12(19659), obj13);
    obj11.children = items73;
    const tmp225 = setFrameSurface(sharedValue, obj11);
    let tmp223Result = null;
    if (tmp12(9302)()) {
      tmp223Result = tmp223(tmp12(19677), {});
    }
    const items74 = [stateFromStores9, result, isFocused, projectId1];
    const effect9 = obj4.useEffect(() => {
      if (isFocused) {
        if (stateFromStores9) {
          if (!c5) {
            return state(c4);
          }
        }
      }
    }, items74);
    let routeFocused;
    if (context != null) {
      routeFocused = context.routeFocused;
    }
    closure_91 = tmp229;
    const items75 = [true === routeFocused && isFocused && !result, projectId1];
    const effect10 = obj4.useEffect(() => {
      if (closure_91) {
        const globalChatProject = ConjureActionCreators.selectGlobalChatProject(c4);
        return () => closure_0(c2[33]).clearGlobalChatProject(projectId);
      }
    }, items75);
    const items76 = [guildId, projectId1, tmp14, result, isFocused];
    const effect11 = obj4.useEffect(() => {
      if (!closure_7) {
        if (isFocused) {
          if (!c5) {
            result = ConjureActionCreators.setSelectedProjectForGuild(closure_0, c4);
            return () => closure_0(c2[33]).setSelectedProjectForGuild(closure_1_0, null);
          }
        }
      }
    }, items76);
    let tmp232 = !tmp14;
    if (tmp14) {
      tmp232 = null != projectGuildId;
    }
    closure_92 = tmp232;
    const items77 = [result, tmp232, projectId1];
    const effect12 = obj4.useEffect(() => {
      if (closure_92) {
        if (!c5) {
          result = conjureServerProjectSidebar.visitConjureServerProject(c4, true);
          return () => closure_0(c2[93]).visitConjureServerProject(projectId, false);
        }
      }
    }, items77);
    if (null != tmp8) {
      const obj14 = { style: tmp19.contentBare, children: null };
      const items78 = [tmp223Result, tmp225];
      const obj15 = { style: null, children: null };
      const items79 = [,];
      ({ content: arr95[0], centered: arr95[1] } = tmp19);
      obj15.style = items79;
      let obj16 = { style: tmp19.listError, children: null };
      const obj17 = { variant: "body-md/normal", color: "text-feedback-critical", children: tmp8.error };
      const items80 = [tmp223(tmp(5926).Text, obj17)];
      const obj18 = { variant: "secondary", size: "sm", text: null, onPress: null };
      const intl6 = tmp(1114).intl;
      obj18.text = intl6.string(tmp12(4499)["WFJ/vb"]);
      obj18.onPress = tmp8.retry;
      items80[1] = tmp223(tmp(5940).Button, obj18);
      obj16.children = items80;
      obj15.children = tmp221(tmp222, obj16);
      items78[2] = tmp223(tmp222, obj15);
      obj14.children = items78;
      let obj19 = obj14;
    } else {
      if (!projectExists) {
        if (!result) {
          if (tmp74 !== projectId1) {
            if (!tmp163) {
              obj19 = { style: tmp19.contentBare, children: null };
              const items81 = [tmp223Result, tmp225];
              const obj20 = { style: null, children: null };
              const items82 = [,];
              ({ content: arr81[0], centered: arr81[1] } = tmp19);
              obj20.style = items82;
              if (!stateFromStores2) {
                if (!stateFromStores1) {
                  const obj21 = { style: tmp19.listError, children: null };
                  const obj22 = { variant: "heading-lg/semibold", color: "text-default", children: null };
                  let intl2 = tmp(1114).intl;
                  obj22.children = intl2.string(tmp12(4499).G1WwgK);
                  const items83 = [tmp223(tmp(5926).Text, obj22), ,];
                  const obj23 = { variant: "body-md/normal", color: "text-muted", children: null };
                  let intl3 = tmp(1114).intl;
                  obj23.children = intl3.string(tmp12(4499).fINulo);
                  items83[1] = tmp223(tmp(5926).Text, obj23);
                  const obj24 = { variant: "secondary", size: "sm", text: null, onPress: null };
                  const intl4 = tmp(1114).intl;
                  obj24.text = intl4.string(tmp12(4499)["WFJ/vb"]);
                  obj24.onPress = function onPress() {
                    const obj = ConjureActionCreators;
                    if (closure_7) {
                      let missingConjureProjectNow = obj.fetchMissingConjureProjectNow(c4);
                    } else {
                      missingConjureProjectNow = obj.listGuildProjects(closure_0);
                    }
                    return missingConjureProjectNow;
                  };
                  items83[2] = tmp223(tmp(5940).Button, obj24);
                  obj21.children = items83;
                  let tmp223Result7 = tmp221(tmp222, obj21);
                }
                obj20.children = tmp223Result7;
                items81[2] = tmp223(tmp222, obj20);
                obj19.children = items81;
              }
              tmp223Result7 = tmp223(pendingNativeCreate, {});
            }
          }
        }
      }
      if (null != tmp61) {
        if (!tmp163) {
          if (projectExists) {
            const obj25 = { style: tmp19.contentBare, children: null };
            const items84 = [tmp223Result, tmp225];
            const obj26 = { style: null, children: null };
            const items85 = [,];
            ({ content: arr84[0], centered: arr84[1] } = tmp19);
            obj26.style = items85;
            const obj27 = { style: tmp19.externalAppPanel, children: null };
            const obj28 = { variant: "heading-lg/semibold", color: "text-default", children: tmp61.title };
            const items86 = [tmp223(tmp(5926).Text, obj28)];
            const obj29 = { variant: "body-md/normal", color: "text-muted", children: tmp61.body };
            items86[1] = tmp223(tmp(5926).Text, obj29);
            obj27.children = items86;
            obj26.children = tmp221(tmp222, obj27);
            items84[2] = tmp223(tmp222, obj26);
            obj25.children = items84;
          }
        }
      }
      if (!tmp163) {
        if (projectExists) {
          let obj30 = { style: tmp19.editor, children: null };
          const obj31 = { style: tmp19.editorStage, children: null };
          const obj32 = { style: null, pointerEvents: "none", children: null };
          const items87 = [tmp19.contentBare, absoluteFill.absoluteFill];
          obj32.style = items87;
          obj32.children = tmp223Result;
          const items88 = [tmp223(tmp222, obj32), tmp225];
          const obj33 = { style: tmp19.previewClip, children: null };
          const obj34 = { style: null, children: null };
          const items89 = [tmp19.editor, animatedStyle];
          obj34.style = items89;
          if (!tmp110) {
            const items90 = [tmp19.stage];
            let dockedStage = tmp110;
            if (tmp110) {
              dockedStage = tmp19.dockedStage;
            }
            const obj35 = { style: null, children: null };
            items90[1] = dockedStage;
            obj35.style = items90;
            const obj36 = { bare: tmp110, children: null };
            let tmp223Result8 = null;
            if (tmp108) {
              const obj37 = { style: tmp19.centered, children: tmp223(pendingNativeCreate, {}) };
              tmp223Result8 = tmp223(tmp222, obj37);
            }
            const items91 = [tmp223Result8, ,];
            let tmp223Result9 = null;
            if (tmp118) {
              tmp223Result9 = null;
              if (null != previewAppId) {
                const obj38 = {
                  style: tmp119 ? tmp19.pane : tmp19.paneBackstage,
                  pointerEvents: null,
                  accessibilityElementsHidden: null,
                  importantForAccessibility: null,
                  children: null,
                };
                let str12 = "none";
                if (tmp120) {
                  str12 = "auto";
                }
                obj38.pointerEvents = str12;
                obj38.accessibilityElementsHidden = !tmp120;
                let str13 = "no-hide-descendants";
                if (tmp120) {
                  str13 = "auto";
                }
                obj38.importantForAccessibility = str13;
                const obj39 = {
                  applicationId: previewAppId,
                  projectId: projectId1,
                  frameSurface,
                  launch: frameLaunchParams,
                  onLoadEnd: null,
                  visible: null,
                  canLaunch: null,
                  moved: null,
                };
                let tmp241;
                if ("loaded" !== tmp89) {
                  if (tmp119) {
                    tmp241 = callback5;
                  }
                }
                obj39.onLoadEnd = tmp241;
                if (tmp120) {
                  tmp120 = !first1;
                }
                if (tmp120) {
                  tmp120 = isFocused;
                }
                if (tmp120) {
                  tmp120 = stateFromStores10;
                }
                obj39.visible = tmp120;
                let tmp242 = isFocused;
                if (isFocused) {
                  tmp242 = stateFromStores10;
                }
                if (!tmp242) {
                  tmp242 = conjureAgentNeedsPreview;
                }
                obj39.canLaunch = tmp242;
                obj39.moved = "settled" === conjureMoveSettlingState;
                obj38.children = tmp223(tmp(19679).PreviewFrame, obj39);
                tmp223Result9 = tmp223(tmp222, obj38);
              }
            }
            items91[1] = tmp223Result9;
            let tmp223Result10 = null;
            if (tmp107) {
              tmp223Result10 = null;
              if (null != previewAppId) {
                tmp223Result10 = null;
                if (!tmp119) {
                  const obj40 = { style: tmp19.pane, children: null };
                  const obj41 = {
                    projectId: projectId1,
                    previewApplicationId: previewAppId,
                    mode: activeMode,
                    availability,
                    frameSurface,
                    frameLaunchParams,
                    widgetApplicationId,
                    frameHostAvailable: tmp77,
                    botInstall: memo,
                    waitingForPreviewBot: tmp116,
                    moveSettling: conjureMoveSettlingState,
                    paused: stateFromStores8,
                    onResume: callback17,
                  };
                  obj40.children = tmp223(tmp12(19679), obj41);
                  tmp223Result10 = tmp223(tmp222, obj40);
                }
              }
            }
            items91[2] = tmp223Result10;
            obj36.children = items91;
            obj35.children = tmp221(tmp(19678).InsetFrameCard, obj36);
            let tmp223Result11 = tmp223(tmp222, obj35);
          } else {
            tmp223Result11 = null;
          }
          obj34.children = tmp223Result11;
          obj33.children = tmp223(tmp12(1662).View, obj34);
          items88[2] = tmp223(tmp222, obj33);
          obj31.children = items88;
          const items92 = [tmp221(tmp222, obj31), ,];
          let tmp223Result12 = null;
          if (!tmp110) {
            tmp223Result12 = null;
            if (!tmp108) {
              tmp223Result12 = null;
              if (first > 0) {
                const obj42 = {
                  projectId: projectId1,
                  bottomOffset: first + tmp12(575).space.PX_20,
                  chatOpen: tmp112,
                  hidden: null,
                  onOpenChat: null,
                };
                let tmp246 = tmp112;
                if (!tmp112) {
                  tmp246 = !isFocused;
                }
                if (!tmp246) {
                  tmp246 = !stateFromStores9;
                }
                obj42.hidden = tmp246;
                obj42.onOpenChat = callback8;
                tmp223Result12 = tmp223(tmp12(19699), obj42, projectId1);
                const tmp12Result11 = tmp12(19699);
              }
            }
          }
          items92[1] = tmp223Result12;
          const obj43 = {
            projectId: projectId1,
            guildId: null,
            progress: null,
            open: null,
            docked: null,
            top: null,
            keyboardHeight: null,
            themeGradient: null,
            onOpenChange: null,
            onDragDismissKeyboard: null,
            onClose: null,
            onRestingHeightChange: null,
            onSwipeSurface: null,
            bar: null,
            children: null,
          };
          if (projectGuildId == null) {
            projectGuildId = guildId;
          }
          obj43.guildId = projectGuildId;
          obj43.progress = sharedValue3;
          obj43.open = first1;
          obj43.docked = tmp110;
          obj43.top = sum;
          obj43.keyboardHeight = tmp20;
          obj43.themeGradient = tmp223Result;
          obj43.onOpenChange = callback10;
          obj43.onDragDismissKeyboard = callback9;
          obj43.onClose = callback11;
          obj43.onRestingHeightChange = tmp17[1];
          let tmp248;
          if (memo1.length > 1) {
            tmp248 = callback4;
          }
          obj43.onSwipeSurface = tmp248;
          const obj44 = {
            projectId: projectId1,
            paused: null,
            annotateAction: null,
            publishAction: null,
            onOpenMenu: null,
            onOpenChat: null,
          };
          let tmp250 = tmp112;
          const tmp12Result12 = tmp12(19700);
          if (!tmp112) {
            tmp250 = !isFocused;
          }
          if (!tmp250) {
            tmp250 = !stateFromStores9;
          }
          obj44.paused = tmp250;
          obj44.annotateAction = memo8;
          let tmp223Result13 = null;
          if (null != stateFromStores) {
            tmp223Result13 = null;
            if (!tmp163) {
              tmp223Result13 = null;
              if (null == tmp61) {
                if (!tmp208) {
                  const obj45 = { project: stateFromStores, button: tmp162 };
                  tmp223Result13 = tmp223(tmp12(19711), obj45);
                } else {
                  tmp223Result13 = null;
                  if (tmp78) {
                    tmp223Result13 = null;
                    if (!tmp108) {
                      if (tmp106) {
                        tmp223Result13 = null;
                      }
                    }
                  }
                }
              }
            }
          }
          obj44.publishAction = tmp223Result13;
          obj44.onOpenMenu = callback22;
          obj44.onOpenChat = callback7;
          obj43.bar = tmp223(tmp12(19707), obj44);
          const obj46 = { style: tmp19.chatPane, children: null };
          const obj47 = { value: tmp162.publishOptions, children: null };
          const obj48 = { value: projectId1, children: null };
          const obj49 = {
            projectId: projectId1,
            transcriptTopInset: tmp26,
            onRestoreVersion: callback13,
            hidden: !tmp112,
            screenFocused: isFocused,
            composerRef: ref,
            onComposerFocusChange: callback,
          };
          obj48.children = tmp223(tmp12(19733), obj49);
          obj47.children = tmp223(tmp(11204).ConjureFileMentionProjectContext.Provider, obj48);
          obj46.children = tmp223(tmp(11090).ConjurePublishActionContext.Provider, obj47);
          obj43.children = tmp223(tmp222, obj46);
          items92[2] = tmp223(tmp12Result12, obj43);
          obj30.children = items92;
          const tmp12Result13 = tmp12(19707);
        }
      }
      const obj50 = { style: tmp19.contentBare, children: null };
      const items93 = [tmp223Result, tmp225];
      const obj52 = { style: null, children: null };
      const items94 = [,];
      ({ content: arr93[0], centered: arr93[1] } = tmp19);
      obj52.style = items94;
      const obj53 = { style: tmp19.listError, children: null };
      const obj54 = { variant: "heading-lg/semibold", color: "text-default", children: null };
      const intl5 = tmp(1114).intl;
      obj54.children = intl5.string(tmp12(4499).Y2sGrh);
      obj53.children = tmp223(tmp(5926).Text, obj54);
      obj52.children = tmp223(tmp222, obj53);
      items93[2] = tmp223(tmp222, obj52);
      obj50.children = items93;
      obj30 = obj50;
    }
    return setFrameSurface(sharedValue, obj19);
  }
  let tmp218Result = null;
  if (null != memo7) {
    const obj55 = {
      style: tmp19.headerAction,
      hitSlop: tmp12(575).space.PX_4 / 2,
      onPress: null,
      disabled: null,
      accessibilityRole: "button",
      accessibilityLabel: null,
      accessibilityState: null,
      children: null,
    };
    ({ onPress: obj51.onPress, disabled: obj51.disabled, accessibilityLabel: obj51.accessibilityLabel } = memo7);
    const obj56 = { disabled: memo7.disabled };
    obj55.accessibilityState = obj56;
    let headerActionDisabled = memo7.disabled;
    if (headerActionDisabled) {
      headerActionDisabled = tmp19.headerActionDisabled;
    }
    const obj57 = { style: headerActionDisabled, children: null };
    const obj58 = { size: "md", color: tmp12(575).colors.INTERACTIVE_ICON_DEFAULT };
    obj57.children = frameSurfaceOptions(tmp(13077).RefreshIcon, obj58);
    obj55.children = frameSurfaceOptions(sharedValue, obj57);
    tmp218Result = tmp218(tmp12(15336), obj55);
    const tmp12Result14 = tmp12(15336);
  }
  tmp216 = tmp218Result;
}
