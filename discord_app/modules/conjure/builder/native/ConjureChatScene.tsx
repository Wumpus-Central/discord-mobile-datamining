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
import useNavigatorBackPressHandler from "../../../../design/components/Navigator/native/useNavigatorBackPressHandler.native.tsx";
import ConjureActionCreators from "../../projects/ConjureActionCreators.tsx";
import conjurePreviewSurface from "../../preview/conjurePreviewSurface.tsx";
import releaseConjurePreviewFrame from "../../preview/releaseConjurePreviewFrame.tsx";
import ConjurePreviewActionCreators from "../../preview/ConjurePreviewActionCreators.tsx";
import ConjurePlatformUtils from "../../shared/ConjurePlatformUtils.native.tsx";
import ConjureRemixSheet from "../../remix/native/ConjureRemixSheet.tsx";
import ConjureRemix from "../../remix/ConjureRemix.tsx";
import ConjureHistorySheet from "../../history/native/ConjureHistorySheet.tsx";
import RefreshIcon from "../../../../design/components/Icon/native/redesign/generated/RefreshIcon.tsx";
import useFrameBySurfaceDefault from "../../../frames/utils/useFrameBySurface.tsx";
import restartFrames from "../../../frames/native/restartFrames.tsx";
import useApplicationWidgetRefreshDefault from "../../../application_widget/hooks/useApplicationWidgetRefresh.tsx";
import InsetFrame from "../../shared/native/InsetFrame.tsx";
import conjurePendingNativeCreate from "../../create/native/conjurePendingNativeCreate.tsx";
import ConjureGlobalScreenContextDefault from "ConjureGlobalScreenContext.tsx";
import useAnimatedKeyboardHeightDefault from "../../../keyboard/native/useAnimatedKeyboardHeight.tsx";
import useConjureExternalAppCopyDefault from "../../publish/useConjureExternalAppCopy.tsx";
import conjureStandaloneScenes from "conjureStandaloneScenes.tsx";
import useConjurePreviewBotDefault from "../../preview/useConjurePreviewBot.tsx";
import conjurePreviewTargets from "../../preview/conjurePreviewTargets.tsx";
import ConjureEditorChatSheet from "ConjureEditorChatSheet.tsx";
import useConjureNativePublishButtonDefault from "../../publish/native/useConjureNativePublishButton.tsx";
import useIsConjureAccessRefusedDefault from "../../connection/useIsConjureAccessRefused.tsx";
import useConjurePreviewPresenceSyncDefault from "../../presence/useConjurePreviewPresenceSync.tsx";
import useConjureProjectLeaveDefault from "useConjureProjectLeave.tsx";
import useConjurePreviewMenuDefault from "../../preview/native/useConjurePreviewMenu.tsx";
import ConjureProjectMoreSheet from "../../projects/native/ConjureProjectMoreSheet.tsx";
import ExperimentalDirectSelectIcon from "../../../../design/components/Icon/native/redesign/generated/ExperimentalDirectSelectIcon.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import FramesStore from "../../../frames/FramesStore.tsx";
import AppStateStore from "../../../../stores/native/AppStateStore.tsx";
import ConjurePreviewPauseStore from "../../preview/ConjurePreviewPauseStore.tsx";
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
const ConjureConnectionStore = fn(8040);
({ closeConnection: closure_12, openConjureBuilder: map1 } = ConjureConnectionStore);
const conjureDesignFeedbackStore = fn(19536);
({
  enterConjureDesignFeedback: closure_14,
  exitConjureDesignFeedback: closure_15,
  useConjureDesignFeedback: closure_16,
} = conjureDesignFeedbackStore);
const StaticChannelRoute = fn(5256).StaticChannelRoute;
const isLaunched = fn(5580).isLaunched;
const jsxProd = fn(21);
({ jsx: closure_24, jsxs: closure_25, Fragment: closure_26 } = jsxProd);
let PlatformUtils = fn(1383);
PlatformUtils = PlatformUtils.isAndroid();
let result = !PlatformUtils;
if (PlatformUtils) {
  result = fn(12138).isAnimatedAndroidKeyboard();
  let obj2 = fn(12138);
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
    previewControlsRow: null,
    previewControlsCentered: null,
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
  obj.stage = InsetFrame.insetFrameStage;
  obj.dockedStage = { zIndex: -1 };
  obj.pane = { flex: 1 };
  const obj6 = { alignItems: "center", gap: nativeDefault.space.PX_12 };
  obj.previewControlsRow = {
    flexDirection: "row",
    alignItems: "center",
    gap: nativeDefault.space.PX_8,
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingVertical: nativeDefault.space.PX_4,
  };
  obj.previewControlsCentered = { justifyContent: "center" };
  obj.chatPane = { flex: 1, paddingBottom };
  obj.paneBackstage = { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0 };
  return obj;
});
const PX_16 = nativeDefault.space.PX_16;
let closure_32 = {
  code: "(function ConjureChatSceneTsx1(e){let[chatComposerFocused,chatOwnedKeyboard]=this.__closure;if(e.height>0&&!chatComposerFocused.get())chatOwnedKeyboard.set(false);})",
};
let closure_33 = {
  code: "(function ConjureChatSceneTsx2(e){let[chatComposerFocused,chatShownShared,chatOwnedKeyboard,scheduleOnRN,setChatKeyboardCover,safeAreaBottom]=this.__closure;if(!chatComposerFocused.get()&&(e.height<=0||chatShownShared.get()))chatOwnedKeyboard.set(false);scheduleOnRN(setChatKeyboardCover,Math.max(0,e.height-safeAreaBottom));})",
};
let closure_34 = {
  code: "(function ConjureChatSceneTsx3(){let[chatShown,botLiftsOwnKeyboard,chatOwnedKeyboard,keyboardHeight,sheetRestingHeight]=this.__closure;const lift=chatShown||botLiftsOwnKeyboard||chatOwnedKeyboard.get()?0:Math.max(0,keyboardHeight.get()-sheetRestingHeight);return{transform:[{translateY:-lift}]};})",
};
const size = fn(2);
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
  let first1;
  let stateFromStores;
  let isFocused;
  previewAppId = undefined;
  let stateFromStores1;
  let isLoading;
  let previewAppChannels;
  let views1;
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
  c30 = undefined;
  closure_31 = undefined;
  let callback2;
  first2 = undefined;
  closure_34 = undefined;
  c36 = undefined;
  closure_37 = undefined;
  closure_38 = undefined;
  closure_39 = undefined;
  closure_40 = undefined;
  let stateFromStores5;
  let conjureAgentNeedsPreview;
  closure_43 = undefined;
  let hasItem1;
  closure_45 = undefined;
  let result2;
  let first4;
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
  let stateFromStores6;
  let stateFromStores7;
  let memo4;
  let callback12;
  closure_64 = undefined;
  let callback13;
  let callback14;
  let conjureDebugPaneEnabled;
  let callback15;
  let customId;
  let id;
  closure_71 = undefined;
  let callback16;
  let callback18;
  onExit = undefined;
  let callback19;
  let callback20;
  let stateFromStores8;
  let preview;
  let conjurePreviewOpenDestination;
  let active;
  let conjureControlActive;
  widgetApplicationId = undefined;
  let pending;
  let refresh;
  let callback21;
  let conjureAppSoundToggle;
  closure_88 = undefined;
  closure_89 = undefined;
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
  result = tmp(19538).isPendingNativeCreateId(projectId1);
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
    obj = conjurePendingNativeCreate;
  }, items1);
  const context = obj4.useContext(ConjureGlobalScreenContextDefault);
  closure_7 = tmp14;
  const tmpResult = tmp(19538);
  ({ top, bottom } = useSafeAreaInsetsDefault());
  const tmp17 = _slicedToArray(obj4.useState(0), 2);
  let first = tmp17[0];
  const tmp19 = c30(bottom, first);
  const tmp20 = useAnimatedKeyboardHeightDefault();
  absoluteFill = tmp20;
  let tmp15 = useSafeAreaInsetsDefault();
  sharedValue = tmp(1662).useSharedValue(false);
  const tmpResult39 = tmp(1662);
  sharedValue1 = tmp(1662).useSharedValue(false);
  const tmpResult40 = tmp(1662);
  sharedValue2 = tmp(1662).useSharedValue(false);
  const items2 = [sharedValue1, sharedValue2];
  const callback = obj4.useCallback((arg0) => {
    result = sharedValue1.set(arg0);
    if (arg0) {
      const result1 = sharedValue2.set(true);
    }
  }, items2);
  const tmp25 = _slicedToArray(obj4.useState(0), 2);
  first1 = tmp25[0];
  const tmpResult41 = tmp(1662);
  const items3 = [callback2, sharedValue1, sharedValue2];
  _require = undefined;
  importDefault = undefined;
  [tmp27, tmp28, tmp29] = items3;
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
  const items4 = [tmp28, tmp29];
  ConjureChatSceneTsx1.__closure = items4;
  ConjureChatSceneTsx1.__workletHash = 543192859245;
  ConjureChatSceneTsx1.__initData = tmp27;
  obj3.onStart = ConjureChatSceneTsx1;
  const items5 = [first2, sharedValue1, sharedValue, sharedValue2, tmp(1715).scheduleOnRN, tmp25[1], bottom];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  asyncGeneratorStep = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  [tmp30, tmp31, tmp32, tmp33, tmp34, tmp35, tmp36] = items5;
  class ConjureChatSceneTsx2 {
    constructor(arg0) {
      value = closure_0.get();
      tmp2 = !value;
      if (!value) {
        num = 0;
        value1 = guildId.height <= 0;
        if (!value1) {
          tmp4 = closure_1;
          value1 = closure_1.get();
        }
        tmp2 = value1;
      }
      if (tmp2) {
        tmp5 = closure_2;
        flag = false;
        result = closure_2.set(false);
      }
      tmp7 = closure_3(closure_4, Math.max(0, guildId.height - closure_5));
      return;
    }
  }
  const items6 = [tmp31, tmp32, tmp33, tmp34, tmp35, tmp36];
  ConjureChatSceneTsx2.__closure = items6;
  ConjureChatSceneTsx2.__workletHash = 10313113607729;
  ConjureChatSceneTsx2.__initData = tmp30;
  obj3.onEnd = ConjureChatSceneTsx2;
  const items7 = [sharedValue1, sharedValue2, sharedValue, bottom];
  tmp(1651).useKeyboardHandler(obj3, items7);
  const tmpResult42 = tmp(1651);
  const items8 = [views1];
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
  const tmpResult43 = tmp(504);
  isFocused = tmp(1510).useIsFocused();
  const tmpResult44 = tmp(1510);
  let tmp41 = null;
  if (isFocused) {
    tmp41 = null;
    if (!result) {
      tmp41 = projectId1;
    }
  }
  const trackConjureBuilderOpened = tmp(19549).useTrackConjureBuilderOpened(tmp41, entryPoint, () =>
    isShowingProject(c4, closure_0, closure_7, c2),
  );
  const tmpResult45 = tmp(19549);
  const items10 = [views1];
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
  const tmpResult46 = tmp(504);
  const items12 = [views1];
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
  const tmpResult47 = tmp(504);
  const items14 = [views1];
  const items15 = [guildId, null != context];
  let tmp45 =
    tmp(504).useStateFromStores(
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
    ) || stateFromStores1;
  if (!tmp45) {
    let tmp46 = tmp14;
    if (tmp14) {
      tmp46 = !projectExists;
    }
    if (tmp46) {
      tmp46 = !stateFromStoresObject.projectUnavailable;
    }
    tmp45 = tmp46;
  }
  const tmpResult48 = tmp(504);
  const items16 = [views1, previewAppChannels];
  const items17 = [projectId1];
  const stateFromStores2 = tmp(504).useStateFromStores(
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
  if (stateFromStores2 != null) {
    preview_ready = stateFromStores2.preview_ready;
  }
  let install_scope;
  if (stateFromStores != null) {
    install_scope = stateFromStores.install_scope;
  }
  if (install_scope == null) {
    install_scope = null;
  }
  const tmpResult49 = tmp(504);
  isLoading = tmp(7836).useApplication(previewAppId).isLoading;
  const tmpResult50 = tmp(7836);
  const items18 = [activeMode];
  const items19 = [projectId1];
  const stateFromStores3 = tmp(504).useStateFromStores(
    items18,
    () => ConjurePublishStatusStore.getPublishStatus(c4),
    items19,
  );
  const tmpResult51 = tmp(504);
  const items20 = [availability];
  const items21 = [projectId1];
  const stateFromStores4 = tmp(504).useStateFromStores(
    items20,
    () => ConjureLastPublishStatusStore.getPublishStatus(c4),
    items21,
  );
  const tmpResult52 = tmp(504);
  const fallbackConjurePublishStatus = tmp(11050).resolveFallbackConjurePublishStatus(
    stateFromStores3,
    stateFromStores4,
    stateFromStores,
    stateFromStores2,
  );
  previewAppChannels = undefined;
  if (stateFromStores3 != null) {
    previewAppChannels = stateFromStores3.previewAppChannels;
  }
  if (previewAppChannels == null) {
    let preview_app_channels;
    if (stateFromStores2 != null) {
      preview_app_channels = stateFromStores2.preview_app_channels;
    }
    previewAppChannels = preview_app_channels;
  }
  if (previewAppChannels == null) {
    let previewAppChannels1;
    if (stateFromStores4 != null) {
      previewAppChannels1 = stateFromStores4.previewAppChannels;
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
  let surface;
  if (fallbackConjurePublishStatus != null) {
    surface = fallbackConjurePublishStatus.surface;
  }
  if (surface == null) {
    surface = null;
  }
  const tmp59 = useConjureExternalAppCopyDefault(projectId1);
  value = view.get(projectId1);
  if (value == null) {
    value = null;
  }
  const items22 = [projectId1];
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
  }, items22);
  const tmpResult53 = tmp(11050);
  const obj5 = {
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
    initialSelection: null,
    onSelectionChange: null,
  };
  let has_activity;
  if (stateFromStores2 != null) {
    has_activity = stateFromStores2.has_activity;
  }
  obj5.declaredActivity = true === has_activity;
  let prop;
  if (stateFromStores != null) {
    prop = stateFromStores.preview_supported_surfaces;
  }
  obj5.previewSupportedSurfaces = prop;
  obj5.installScope = install_scope;
  let prop1;
  if (stateFromStores2 != null) {
    prop1 = stateFromStores2.owner_authorization_revoked;
  }
  obj5.ownerAuthorizationRevoked = true === prop1;
  let prop2;
  if (stateFromStores2 != null) {
    prop2 = stateFromStores2.test_app_authorization_missing;
  }
  obj5.testAppAuthorizationMissing = true === prop2;
  obj5.previewAppChannels = previewAppChannels;
  obj5.previewViews = views1;
  obj5.initialSelection = value;
  obj5.onSelectionChange = callback1;
  const conjurePreviewMode = tmp(19552).useConjurePreviewMode(obj5);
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
  const tmpResult54 = tmp(19552);
  const conjurePreviewModeRequests = tmp(15616).useConjurePreviewModeRequests(projectId1, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const tmpResult55 = tmp(15616);
  const conjureTraceRequests = tmp(19554).useConjureTraceRequests(projectId1, () =>
    _undefined2.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, { projectId }),
  );
  const tmpResult56 = tmp(19554);
  [tmp70, c30] = obj4.useState(null);
  const tmp16Result8 = _slicedToArray(obj4.useState(null), 2);
  closure_31 = tmp16Result8[1];
  const items23 = [projectId1, null != context, stateFromStores1, result];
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
        () => closure_1_30(projectId),
        () => closure_1_31(projectId),
      );
    }
  }, items23);
  const tmp73 = null != previewAppId && null != getURLForApplicationDefault(previewAppId);
  const items24 = [projectId1, guildId];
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
          return { value: "JSON", done: null };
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
              const obj6 = { value: tmp4(19556).retryConjurePreviewBot(c4, tmp4), done: false };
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
              obj8.text = tmp4(19556).conjurePreviewBotInstallFailedMessage(closure_128_4, closure_128_0);
              obj.open("CONJURE_PREVIEW_BOT_INSTALL_FAILED", obj8);
              obj3 = tmp4(19556);
            }
            dependencyMap = 3;
            return { value: "JSON", done: null };
          }
        } catch (tmp17) {
          dependencyMap = tmp;
          throw tmp17;
        }
      }
    }),
    items24,
  );
  [first2] = obj4.useState("closed");
  closure_34 = tmp79;
  ref = obj4.useRef(null);
  const tmp16Result = _slicedToArray(obj4.useState(null), 2);
  const tmp75 = asyncGeneratorStep;
  [tmp82, tmp83] = obj4.useState(false);
  const tmp16Result10 = _slicedToArray(obj4.useState(false), 2);
  [tmp85, tmp86] = obj4.useState(() => {
    let str = "loaded";
    if (c5) {
      str = "waiting";
    }
    return str;
  });
  c36 = tmp86;
  let tmp87 = "waiting" === tmp85;
  closure_37 = tmp87;
  const tmp16Result11 = _slicedToArray(
    obj4.useState(() => {
      let str = "loaded";
      if (c5) {
        str = "waiting";
      }
      return str;
    }),
    2,
  );
  const first3 = _slicedToArray(obj4.useState(projectId1), 2)[0];
  if (first3 !== projectId1) {
    let result1 = tmp(19538).isResolvedPendingNativeCreate(first3, projectId1);
    tmp90(projectId1);
    if (!result1) {
      tmp79("closed");
      tmp83(false);
      let str = "loaded";
      if (result) {
        str = "waiting";
      }
      tmp86(str);
    }
    const tmpResult57 = tmp(19538);
  } else {
    if (!tmp91) {
      tmp86("waiting");
    }
    tmp91 = null == stateFromStores2 || tmp74 || tmp87;
  }
  let tmp98 = 0 === availability.modes.length;
  if (tmp98) {
    let tmp99 = "automod" === surface;
    if (!tmp99) {
      let tmp100 = null == surface;
      if (tmp100) {
        let hasItem;
        if (stateFromStores != null) {
          const preview_supported_surfaces = stateFromStores.preview_supported_surfaces;
          if (preview_supported_surfaces != null) {
            hasItem = preview_supported_surfaces.includes(tmp(5553).ConjureSupportedSurface.AUTOMOD);
          }
        }
        tmp100 = true === hasItem;
      }
      tmp99 = tmp100;
    }
    tmp98 = tmp99;
  }
  let tmp103 = tmp74;
  if (true === preview_ready) {
    tmp103 = null != previewAppId;
  }
  if (tmp103) {
    tmp103 = !isResolving;
  }
  if (tmp103) {
    tmp103 = tmp102;
  }
  closure_38 = tmp103;
  let tmp104 = null == stateFromStores2 && tmp16Result8[0] !== projectId1;
  if (!tmp104) {
    let tmp105 = tmp74;
    if (tmp74) {
      tmp105 = null != previewAppId;
    }
    if (tmp105) {
      tmp105 = isResolving;
    }
    tmp104 = tmp105;
  }
  let tmp106 = tmp87;
  if (!tmp87) {
    let tmp107 = !tmp103;
    if (!tmp103) {
      tmp107 = !tmp104;
    }
    tmp106 = tmp107;
  }
  let tmp108 = "closed" !== first2;
  closure_39 = tmp106;
  let tmp109 = tmp106;
  if (!tmp106) {
    tmp109 = tmp108;
  }
  closure_40 = tmp109;
  const tmp16Result12 = _slicedToArray(obj4.useState(projectId1), 2);
  const items25 = [isLoading];
  const items26 = [projectId1];
  stateFromStores5 = tmp(504).useStateFromStores(items25, () => ConjurePreviewPauseStore.isPaused(c4), items26);
  const tmpResult58 = tmp(504);
  conjureAgentNeedsPreview = tmp(8025).useConjureAgentNeedsPreview(projectId1);
  const tmpResult59 = tmp(8025);
  const conjureMoveSettlingState = tmp(11323).useConjureMoveSettlingState(projectId1);
  const tmp113 = useConjurePreviewBotDefault(stateFromStores, stateFromStores2, activeMode);
  closure_43 = tmp113;
  hasItem1 = tmp103;
  if (tmp103) {
    hasItem1 = tmp73;
  }
  if (hasItem1) {
    let modes = availability.modes;
    hasItem1 = modes.includes("frame");
  }
  if (hasItem1) {
    hasItem1 = "settling" !== conjureMoveSettlingState;
  }
  if (hasItem1) {
    hasItem1 = !tmp113;
  }
  let tmp115 = hasItem1;
  if (hasItem1) {
    tmp115 = !stateFromStores5;
  }
  let tmp116 = tmp115;
  if (tmp115) {
    tmp116 = "frame" === activeMode;
  }
  let tmp117 = tmp116;
  if (tmp116) {
    tmp117 = !tmp87;
  }
  closure_45 = tmp117;
  if (tmp115) {
    let tmp118 = tmp82;
    if (!tmp82) {
      tmp118 = tmp116;
    }
    if (!tmp118) {
      tmp118 = conjureAgentNeedsPreview;
    }
    tmp115 = tmp118;
  }
  let tmp119 = tmp115;
  if (tmp115) {
    tmp119 = !tmp82;
  }
  if (tmp119) {
    tmp83(true);
  }
  const tmpResult60 = tmp(11323);
  let obj6 = { installScope: install_scope, previewReady: true === preview_ready, integrationInstalled: null };
  let prop3;
  if (stateFromStores2 != null) {
    prop3 = stateFromStores2.integration_installed;
  }
  if (prop3 == null) {
    prop3 = null;
  }
  obj6.integrationInstalled = prop3;
  result2 = tmp(11086).previewBotInstallBlocksMode(activeMode, obj6);
  const items27 = [tmp113, result2, callback2, isLoading];
  const memo = obj4.useMemo(() => {
    let tmp = null;
    if (result2) {
      const obj = { onAddBot: callback2, loading: null };
      let tmp3 = isLoading;
      if (!isLoading) {
        tmp3 = closure_43;
      }
      obj.loading = tmp3;
      tmp = obj;
    }
    return tmp;
  }, items27);
  const tmp16Result13 = _slicedToArray(obj4.useState(0), 2);
  first4 = tmp16Result13[0];
  const items28 = [availability.modes, frameSurfaceOptions, previewAppChannels, views1];
  memo1 = obj4.useMemo(
    () => conjurePreviewTargets.previewTargets(availability.modes, frameSurfaceOptions, previewAppChannels, views1),
    items28,
  );
  const items29 = [activeMode, frameSurface, appChannel, view];
  memo2 = obj4.useMemo(
    () => conjurePreviewTargets.activePreviewTarget(activeMode, frameSurface, appChannel, view),
    items29,
  );
  const items30 = [setAppChannel, setFrameSurface, setMode, setView];
  callback3 = obj4.useCallback(
    (mode) => conjurePreviewTargets.selectPreviewTarget(mode, setMode, setFrameSurface, setAppChannel, setView),
    items30,
  );
  const items31 = [memo2, callback3, memo1];
  const callback4 = obj4.useCallback((arg0) => {
    if (memo1.length > 1) {
      if (null != memo2) {
        closure_0 = conjurePreviewTargets.previewTargetKey(tmp7);
        const findIndexResult = memo1.findIndex((item) => closure_0(c2[48]).previewTargetKey(item) === closure_0);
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
  }, items31);
  const items32 = [tmp87];
  const callback5 = obj4.useCallback((arg0) => {
    _undefined4(arg0);
    if (closure_37) {
      closure_34("closed");
    }
  }, items32);
  const first5 = availability.modes[0];
  if (tmp87) {
    tmp87 = tmp103;
  }
  if (tmp87) {
    if (null != first5) {
      if (activeMode !== first5) {
        setMode(first5);
      }
    }
    if (!tmp131) {
      callback5("loaded");
    }
    tmp131 = "frame" === first5 && tmp73;
  }
  const tmpResult61 = tmp(11086);
  [tmp135, c51] = obj4.useState(top + tmp(19559).CONJURE_EDITOR_HEADER_HEIGHT);
  const callback6 = obj4.useCallback((nativeEvent) => _undefined5(nativeEvent.nativeEvent.layout.height), []);
  if (!tmp106) {
    let sum = top + closure_31;
  }
  num = 1;
  if (!tmp106) {
    num = tmp(19560).sheetProgressForSnap(first2);
    const tmpResult62 = tmp(19560);
  }
  const tmp16Result14 = _slicedToArray(obj4.useState(top + tmp(19559).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  sharedValue3 = tmp(1662).useSharedValue(num);
  ref = obj4.useRef(false);
  const items33 = [num, sharedValue3];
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
  }, items33);
  const items34 = [sharedValue1, sharedValue2];
  const callback7 = obj4.useCallback(() => {
    closure_54.current = true;
    result = sharedValue1.set(true);
    const result1 = sharedValue2.set(true);
    closure_34("peek");
    const current = ref.current;
    if (current != null) {
      current.focus();
    }
  }, items34);
  callback8 = obj4.useCallback(() => {
    closure_34((arg0) => {
      let str = "peek";
      if ("closed" !== arg0) {
        str = arg0;
      }
      return str;
    });
  }, []);
  const items35 = [sharedValue2];
  callback9 = obj4.useCallback(() => {
    const State = native.RNTextInput.State;
    if (null != State.currentlyFocusedInput()) {
      result = sharedValue2.set(true);
      metroImportDefault.dismiss();
    }
  }, items35);
  const items36 = [callback9];
  callback10 = obj4.useCallback((arg0) => {
    if ("closed" === arg0) {
      callback9();
    }
    closure_34(arg0);
  }, items36);
  const items37 = [callback10];
  callback11 = obj4.useCallback(() => callback10("closed"), items37);
  const items38 = [sharedValue1, sharedValue2, tmp109, sharedValue, tmp20];
  const layoutEffect = obj4.useLayoutEffect(() => {
    result = sharedValue.set(closure_40);
    if (!closure_40) {
      const result1 = sharedValue1.set(false);
      if (closure_8.get() <= 0) {
        result2 = sharedValue2.set(false);
      }
    }
  }, items38);
  const tmpResult63 = tmp(1662);
  const items39 = [closure_34, tmp109, , , ,];
  let tmp146 = tmp103;
  if (tmp103) {
    tmp146 = "bot" === activeMode;
  }
  if (tmp146) {
    tmp146 = setAppChannel;
  }
  items39[2] = tmp146;
  items39[3] = sharedValue2;
  items39[4] = tmp20;
  items39[5] = first;
  [tmp147, tmp148, tmp149, tmp150, tmp151, tmp152] = items39;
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
  const items40 = [tmp148, tmp149, tmp150, tmp151, tmp152];
  ConjureChatSceneTsx3.__closure = items40;
  ConjureChatSceneTsx3.__workletHash = 1981481739268;
  ConjureChatSceneTsx3.__initData = tmp147;
  const items41 = [tmp106, first1, first2, first4];
  const animatedStyle = tmp(1662).useAnimatedStyle(ConjureChatSceneTsx3);
  let num2 = 0;
  const memo3 = obj4.useMemo(() => {
    if (!closure_39) {
      if ("full" !== first2) {
        if (first4 > 0) {
          result = (1 - ConjureEditorChatSheet.CONJURE_CHAT_SHEET_PEEK_PROGRESS) * tmp5;
          let num2 = 0;
          if ("peek" === tmp) {
            const _Math = Math;
            num2 = Math.min(result, 0.72 * first1);
          }
          const _Math2 = Math;
          const _Math3 = Math;
          return Math.max(0, Math.round(result - num2));
        }
      }
    }
    return 0;
  }, items41);
  if (tmp109) {
    num2 = first1;
  }
  const items42 = [hasItem1, projectId1];
  const sum1 = num2 + memo3;
  const effect4 = obj4.useEffect(() => {
    if (hasItem1) {
      return ConjurePlatformUtils.registerNativeConjurePreviewHost(c4);
    }
  }, items42);
  const items43 = [previewAppId];
  const layoutEffect1 = obj4.useLayoutEffect(() => {
    if (null != previewAppId) {
      result = ConjurePreviewActionCreators.setBuilderPreviewApplicationId(tmp);
      return () => closure_1_0(_undefined2[57]).setBuilderPreviewApplicationId(null);
    }
  }, items43);
  const tmpResult64 = tmp(1662);
  const items44 = [sharedValue2];
  stateFromStores6 = tmp(504).useStateFromStores(items44, () => "active" === sharedValue2.getState(), []);
  const tmpResult65 = tmp(504);
  const items45 = [sharedValue2];
  stateFromStores7 = tmp(504).useStateFromStores(items45, () => "background" !== sharedValue2.getState(), []);
  obj4.useRef(Symbol("ConjureChatScene"));
  const items46 = [conjureAgentNeedsPreview, stateFromStores7, isFocused, previewAppId, projectId1];
  const effect5 = obj4.useEffect(() => {
    if (null != previewAppId) {
      const current = ref2.current;
      if (!isFocused) {
        if (!conjureAgentNeedsPreview) {
          result = closure_0(_undefined2[58]).releaseConjurePreviewFrameHold(previewAppId, c4, current);
          const obj = closure_0(_undefined2[58]);
        }
        return () => {
          result = releaseConjurePreviewFrame.releaseConjurePreviewFrameHold(previewAppId, c4, current);
        };
      }
      const result1 = closure_0(_undefined2[58]).acquireConjurePreviewFrameHold(previewAppId, current);
      const obj2 = closure_0(_undefined2[58]);
    }
  }, items46);
  const tmp161 = useConjureNativePublishButtonDefault(projectId1, guildId);
  const tmp162 = useIsConjureAccessRefusedDefault(projectId1);
  if (projectGuildId == null) {
    projectGuildId = guildId;
  }
  const items47 = [guildId, navigation, null != context];
  memo4 = obj4.useMemo(() => {
    if (closure_7) {
      function openHere(projectId) {
        _undefined2.push(closure_0(dependencyMap[40]).ConjureScreenScenes.CHAT, { projectId, entryPoint: "remix" });
      }
    } else {
      openHere = conjureStandaloneScenes.projectOpener(closure_0, (id) =>
        closure_0(dependencyMap[40]).pushServerProjectScreen(closure_1_0, id, "remix"),
      );
    }
    return openHere;
  }, items47);
  const items48 = [guildId, memo4, stateFromStores];
  callback12 = obj4.useCallback(() => {
    if (null != stateFromStores) {
      const obj2 = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: null };
      obj3 = { project: tmp, currentGuildId, onRemixed: memo4 };
      obj2.content = set(ConjureRemixSheetDefault, obj3);
      ActionSheetActionCreators.showActionSheet(obj2);
    }
  }, items48);
  closure_64 = obj4.useRef(false);
  _require = tmp75(function* (arg0) {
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
        obj8.icon = closure_0(12215).UndoIcon;
        _undefined(6117).open("CONJURE_VERSION_RESTORING", obj8);
        c5 = 2;
        _undefined(6117);
        c6 = 4;
        c7 = 1;
        return { value: closure_0(11277).restoreSourceHistoryEntry(closure_4, closure_130_0.sha), done: false };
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
          obj16.title = closure_0(11271).versionTitle(closure_130_0.subject).short;
          obj13.text = intl3.formatToPlainString(_undefined(4499).Z4n6LX, obj16);
          obj13.icon = closure_0(12215).UndoIcon;
          _undefined(6117).open("CONJURE_VERSION_RESTORED", obj13);
          closure_0(11271);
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
    yield closure_0(11282).rewindDataAfterVersionRestore(closure_4, closure_130_1);
    closure_3 = tmp4;
    closure_130_0 = closure_0;
    let tmp57 = closure_1;
    if (closure_1 === undefined) {
      tmp57 = null;
    }
    closure_130_1 = tmp57;
    return "formatToPlainString";
  });
  const items49 = [projectId1];
  callback13 = obj4.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items49);
  const items50 = [callback13, projectId1];
  callback14 = obj4.useCallback(() => {
    const obj2 = {
      key: ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY,
      content: set(ConjureHistorySheetDefault, { projectId, onRestoreVersion: callback13 }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items50);
  const tmpResult66 = tmp(504);
  conjureDebugPaneEnabled = tmp(19574).useConjureDebugPaneEnabled();
  const items51 = [navigation, projectId1];
  callback15 = obj4.useCallback(
    () => _undefined2.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, { projectId }),
    items51,
  );
  customId = undefined;
  if (frameLaunchParams != null) {
    customId = frameLaunchParams.customId;
  }
  const items52 = [frameSurface, customId];
  const memo5 = obj4.useMemo(
    () => conjurePreviewSurface.getConjurePreviewSurface(undefined, frameSurface, customId),
    items52,
  );
  const tmp171 = useFrameBySurfaceDefault(previewAppId, memo5);
  const tmp173 = frameSurface(tmp171);
  closure_71 = tmp173;
  id = undefined;
  const tmp172 = frameSurface;
  const tmpResult67 = tmp(19574);
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  let tmp176 = null;
  if (tmp103) {
    tmp176 = previewAppId;
  }
  useConjurePreviewPresenceSyncDefault(id, tmp176);
  const tmp12Result = useConjurePreviewPresenceSyncDefault;
  let hasAny = tmp(18990).useConjurePreviewPresences(projectId1, previewAppId).hasAny;
  const items53 = [previewAppId];
  callback16 = obj4.useCallback(() => {
    if (null != previewAppId) {
      restartFrames.restartAppFrames(tmp);
    }
  }, items53);
  const items54 = [projectId1];
  let id1;
  const callback17 = obj4.useCallback(() => {
    ConjurePreviewActionCreators.resumeConjurePreview(c4);
  }, items54);
  if (tmp171 != null) {
    id1 = tmp171.id;
  }
  const items55 = [id1, stateFromStores5, projectId1];
  callback18 = obj4.useCallback(() => {
    const obj = ConjurePreviewActionCreators;
    if (stateFromStores5) {
      obj.resumeConjurePreview(c4);
    } else {
      id = undefined;
      if (id != null) {
        id = id.id;
      }
      obj.pauseConjurePreview(c4, id);
    }
  }, items55);
  const tmpResult68 = tmp(18990);
  tmp(1510).useRoute().key;
  const tmpResult69 = tmp(1510);
  let tmp182;
  if (
    tmpResult70.useNavigationState((arg0) => {
      const first = arg0.routes[0];
      key = undefined;
      if (first != null) {
        key = first.key;
      }
      return key === key;
    })
  ) {
    tmp182 = onExit;
  }
  onExit = tmp182;
  const items56 = [tmp182, navigation, tmp8, projectId];
  callback19 = obj4.useCallback(() => {
    if (null != pendingNativeCreate) {
      result = conjurePendingNativeCreate.abandonPendingNativeCreate(c1);
    }
    if (null != onExit) {
      tmp5();
    } else {
      _undefined2.goBack();
    }
  }, items56);
  const items57 = [callback19, projectId1];
  callback20 = obj4.useCallback(() => {
    application_id(c4);
    callback19();
  }, items57);
  tmpResult70 = tmp(1510);
  const items58 = [views1];
  const items59 = [projectId1];
  stateFromStores8 = tmp(504).useStateFromStores(items58, () => ConjureProjectStore.isProjectDeleting(c4), items59);
  const items60 = [stateFromStores8, callback20, projectId1, guildId, null != context, navigation];
  const effect6 = obj4.useEffect(() => {
    let tmp = stateFromStores8;
    if (stateFromStores8) {
      tmp = isShowingProject(c4, closure_0, closure_7, c2);
    }
    if (tmp) {
      callback20();
    }
  }, items60);
  let obj7 = { projectId: projectId1, home: null, isShowing: null, onBack: null, onClose: null };
  let tmp188 = null;
  const tmpResult71 = tmp(504);
  if (null == context) {
    tmp188 = guildId;
  }
  obj7.home = tmp188;
  obj7.isShowing = function isShowing() {
    return isShowingProject(c4, closure_0, closure_7, c2);
  };
  obj7.onBack = callback19;
  obj7.onClose = callback20;
  useConjureProjectLeaveDefault(obj7);
  const tmp190 = useConjurePreviewMenuDefault({ projectId: projectId1 });
  preview = tmp190;
  const effect7 = obj4.useEffect(
    () => () => _undefined(5835).hideActionSheet(closure_1_0(19583).CONJURE_PROJECT_MORE_SHEET_KEY),
    [],
  );
  const tmp12Result12 = useConjureProjectLeaveDefault;
  conjurePreviewOpenDestination = tmp(19596).useConjurePreviewOpenDestination(stateFromStores, memo2);
  const items61 = [conjurePreviewOpenDestination];
  const memo6 = obj4.useMemo(() => {
    let type;
    if (conjurePreviewOpenDestination != null) {
      type = conjurePreviewOpenDestination.type;
    }
    let fn;
    if ("app_channel" === type) {
      fn = () => closure_0(c2[81]).openConjureDestination(conjurePreviewOpenDestination);
    }
    return fn;
  }, items61);
  active = stateFromStores1(projectId1).active;
  const tmpResult72 = tmp(19596);
  conjureControlActive = tmp(8026).useConjureControlActive(projectId1);
  const tmpResult73 = tmp(8026);
  const items62 = [sharedValue1];
  let tmp196 = null;
  const stateFromStores9 = tmp(504).useStateFromStores(items62, () => sharedValue1.isDeviceMuted());
  if (!tmp106) {
    tmp196 = null;
    if (tmp103) {
      tmp196 = null;
      if ("widget" === activeMode) {
        tmp196 = null;
        if ("available" === availability.profileState) {
          tmp196 = widgetApplicationId;
        }
      }
    }
  }
  widgetApplicationId = tmp196;
  const tmp197 = useApplicationWidgetRefreshDefault(tmp196);
  pending = tmp197.pending;
  refresh = tmp197.refresh;
  const items63 = [active, projectId1];
  callback21 = obj4.useCallback(() => {
    if (active) {
      colors(c4);
    } else {
      gesture(c4);
    }
  }, items63);
  conjureAppSoundToggle = null;
  if (!tmp106) {
    conjureAppSoundToggle = null;
    if (tmp103) {
      conjureAppSoundToggle = null;
      if ("frame" === activeMode) {
        conjureAppSoundToggle = null;
        if (!stateFromStores5) {
          conjureAppSoundToggle = null;
          if (tmp172(tmp171)) {
            conjureAppSoundToggle = null;
            if (tmpResult75.showsFrameSoundToggle(tmp171)) {
              conjureAppSoundToggle = tmp(12183).getConjureAppSoundToggle(
                tmp171.id,
                tmp171.data.userMuted,
                stateFromStores9,
              );
              const tmpResult76 = tmp(12183);
            }
            tmpResult75 = tmp(12182);
          }
        }
      }
    }
  }
  const items64 = [
    activeMode,
    conjureControlActive,
    active,
    tmp106,
    tmp117,
    callback16,
    callback21,
    tmp103,
    tmp173,
    stateFromStores5,
    refresh,
    conjureAppSoundToggle,
    tmp196,
    pending,
  ];
  const items65 = [
    activeMode,
    hasItem1,
    conjureDebugPaneEnabled,
    guildId,
    callback15,
    callback14,
    callback12,
    callback8,
    callback18,
    tmp190,
    stateFromStores5,
    stateFromStores,
  ];
  const memo7 = obj4.useMemo(() => {
    if (!closure_39) {
      if (closure_38) {
        items = [];
        if ("frame" === activeMode) {
          let tmp15 = closure_71;
          if (closure_71) {
            tmp15 = !stateFromStores5;
          }
          if (tmp15) {
            const obj2 = {
              key: "reload",
              IconComponent: RefreshIcon.RefreshIcon,
              accessibilityLabel: null,
              onPress: null,
            };
            const intl2 = util.intl;
            obj2.accessibilityLabel = intl2.string(_modDef4499.FZIHQN);
            obj2.onPress = callback16;
            items.push(obj2);
          }
          if (!closure_45) {
            if (null != conjureAppSoundToggle) {
              ({
                IconComponent: obj4.IconComponent,
                accessibilityLabel: obj4.accessibilityLabel,
                onPress: obj4.onPress,
              } = conjureAppSoundToggle);
              items.push({ key: "sound", IconComponent: null, accessibilityLabel: null, onPress: null });
              obj3 = { key: "sound", IconComponent: null, accessibilityLabel: null, onPress: null };
            }
          } else {
            let obj7 = {
              key: "annotate",
              IconComponent: ExperimentalDirectSelectIcon.ExperimentalDirectSelectIcon,
              accessibilityLabel: null,
              active: null,
              disabled: null,
              onPress: null,
            };
            const intl3 = util.intl;
            let tmp30 = conjureControlActive;
            const tmp33 = _modDef4499;
            obj7.accessibilityLabel = intl3.string(conjureControlActive ? tmp33.agwlrD : tmp33["XWU+XF"]);
            obj7.active = active;
            obj7.disabled = tmp30;
            tmp30 = callback21;
            obj7.onPress = callback21;
            obj7 = items.push(obj7);
          }
        } else {
          let tmp5 = "widget" === tmp2;
          if (tmp5) {
            tmp5 = null != widgetApplicationId;
          }
          if (tmp5) {
            const obj = {
              key: "refresh-widget",
              IconComponent: RefreshIcon.RefreshIcon,
              accessibilityLabel: null,
              disabled: null,
              onPress: null,
            };
            const intl = util.intl;
            obj.accessibilityLabel = intl.string(_modDef4499["/nOi5n"]);
            obj.disabled = pending;
            obj.onPress = refresh;
            items.push(obj);
          }
        }
        return items;
      }
    }
    return [];
  }, items64);
  const callback22 = obj4.useCallback(() => {
    if (null != stateFromStores) {
      obj3 = { key: ConjureProjectMoreSheet.CONJURE_PROJECT_MORE_SHEET_KEY, content: null };
      const obj4 = {
        project: tmp,
        guildId,
        openChat: callback8,
        pausePreview: null,
        onHistory: null,
        onMakeCopy: null,
        onDebug: null,
        preview: null,
      };
      let tmp3 = null;
      const obj2 = ActionSheetActionCreators;
      if ("frame" === activeMode) {
        tmp3 = null;
        if (hasItem1) {
          const obj = { paused: stateFromStores5, onToggle: callback18 };
          tmp3 = obj;
        }
      }
      obj4.pausePreview = tmp3;
      obj4.onHistory = callback14;
      obj4.onMakeCopy = callback12;
      let tmp9;
      if (conjureDebugPaneEnabled) {
        tmp9 = callback15;
      }
      obj4.onDebug = tmp9;
      obj4.preview = preview;
      obj3.content = set(ConjureProjectMoreSheetDefault, obj4);
      obj2.showActionSheet(obj3);
    }
  }, items65);
  if (projectName != null) {
    if (tmp108) {
      tmp108 = !tmp106;
    }
    closure_88 = tmp108;
    const items66 = [tmp182, callback11, tmp108];
    let tmp205 = "guild" === install_scope;
    const callback23 = obj4.useCallback(() => {
      if (closure_88) {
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
    }, items66);
    if (tmp205) {
      const publish = tmp161.publish;
      let adds;
      if (publish != null) {
        adds = publish.adds;
      }
      tmp205 = true === adds;
    }
    if (tmp205) {
      const status = tmp161.publish.status;
      let safetyHold;
      if (status != null) {
        safetyHold = status.safetyHold;
      }
      tmp205 = true !== safetyHold;
    }
    if (tmp205) {
      tmp205 = !tmp161.publish.awaitingApproval;
    }
    let obj8 = { onLayout: callback6, children: null };
    const obj9 = { onBackPress: callback23 };
    const items67 = [frameSurfaceOptions(c36, obj9)];
    const obj10 = { onBack: callback19, title: null, actions: null };
    let tmp214 = null;
    const tmp12Result13 = tmp12(19559);
    if (!tmp162) {
      tmp214 = stateFromStores;
    }
    const obj11 = { project: tmp214, title: projectName, onPress: callback22 };
    obj10.title = frameSurfaceOptions(tmp12(19599), obj11);
    let tmp210Result = null;
    if (null != stateFromStores) {
      tmp210Result = null;
      if (!tmp162) {
        tmp210Result = null;
        if (null == tmp59) {
          if (!tmp205) {
            const obj12 = { project: stateFromStores, button: tmp161 };
            tmp210Result = tmp210(tmp12(19600), obj12);
          } else {
            tmp210Result = null;
            if (tmp74) {
              tmp210Result = null;
              if (!tmp104) {
                if (tmp102) {
                  tmp210Result = null;
                }
              }
            }
          }
        }
      }
    }
    obj10.actions = tmp210Result;
    items67[1] = frameSurfaceOptions(tmp12Result13, obj10);
    obj8.children = items67;
    const tmp208Result = setFrameSurface(sharedValue, obj8);
    let tmp210Result15 = null;
    if (tmp12(9303)()) {
      tmp210Result15 = tmp210(tmp12(19625), {});
    }
    const items68 = [stateFromStores6, result, isFocused, projectId1];
    const effect8 = obj4.useEffect(() => {
      if (isFocused) {
        if (stateFromStores6) {
          if (!c5) {
            return state(c4);
          }
        }
      }
    }, items68);
    let routeFocused;
    if (context != null) {
      routeFocused = context.routeFocused;
    }
    closure_89 = tmp220;
    const items69 = [true === routeFocused && isFocused && !result, projectId1];
    const effect9 = obj4.useEffect(() => {
      if (closure_89) {
        const globalChatProject = ConjureActionCreators.selectGlobalChatProject(c4);
        return () => closure_0(c2[32]).clearGlobalChatProject(projectId);
      }
    }, items69);
    const items70 = [guildId, projectId1, tmp14, result, isFocused];
    const effect10 = obj4.useEffect(() => {
      if (!closure_7) {
        if (isFocused) {
          if (!c5) {
            result = ConjureActionCreators.setSelectedProjectForGuild(closure_0, c4);
            return () => closure_0(c2[32]).setSelectedProjectForGuild(closure_1_0, null);
          }
        }
      }
    }, items70);
    if (null != tmp8) {
      let obj13 = { style: tmp19.contentBare, children: null };
      const items71 = [tmp210Result15, tmp208Result];
      const obj14 = { style: null, children: null };
      const items72 = [,];
      ({ content: arr93[0], centered: arr93[1] } = tmp19);
      obj14.style = items72;
      const obj15 = { style: tmp19.listError, children: null };
      let obj16 = { variant: "body-md/normal", color: "text-feedback-critical", children: tmp8.error };
      const items73 = [tmp210(tmp(5926).Text, obj16)];
      const obj17 = { variant: "secondary", size: "sm", text: null, onPress: null };
      const intl5 = tmp(1114).intl;
      obj17.text = intl5.string(tmp12(4499)["WFJ/vb"]);
      obj17.onPress = tmp8.retry;
      items73[1] = tmp210(tmp(5940).Button, obj17);
      obj15.children = items73;
      obj14.children = tmp208(tmp209, obj15);
      items71[2] = tmp210(tmp209, obj14);
      obj13.children = items71;
      let obj18 = obj13;
    } else {
      if (!projectExists) {
        if (!result) {
          if (tmp70 !== projectId1) {
            if (!tmp162) {
              obj18 = { style: tmp19.contentBare, children: null };
              const items74 = [tmp210Result15, tmp208Result];
              const obj19 = { style: null, children: null };
              const items75 = [,];
              ({ content: arr74[0], centered: arr74[1] } = tmp19);
              obj19.style = items75;
              if (tmp45) {
                let tmp210Result16 = tmp210(pendingNativeCreate, {});
              } else {
                const obj20 = { style: tmp19.listError, children: null };
                const obj21 = { variant: "heading-lg/semibold", color: "text-default", children: null };
                let intl = tmp(1114).intl;
                obj21.children = intl.string(tmp12(4499).G1WwgK);
                const items76 = [tmp210(tmp(5926).Text, obj21), ,];
                const obj22 = { variant: "body-md/normal", color: "text-muted", children: null };
                let intl2 = tmp(1114).intl;
                obj22.children = intl2.string(tmp12(4499).fINulo);
                items76[1] = tmp210(tmp(5926).Text, obj22);
                const obj23 = { variant: "secondary", size: "sm", text: null, onPress: null };
                let intl3 = tmp(1114).intl;
                obj23.text = intl3.string(tmp12(4499)["WFJ/vb"]);
                obj23.onPress = function onPress() {
                  const obj = ConjureActionCreators;
                  if (closure_7) {
                    let missingConjureProjectNow = obj.fetchMissingConjureProjectNow(c4);
                  } else {
                    missingConjureProjectNow = obj.listGuildProjects(closure_0);
                  }
                  return missingConjureProjectNow;
                };
                items76[2] = tmp210(tmp(5940).Button, obj23);
                obj20.children = items76;
                tmp210Result16 = tmp208(tmp209, obj20);
              }
              obj19.children = tmp210Result16;
              items74[2] = tmp210(tmp209, obj19);
              obj18.children = items74;
            }
          }
        }
      }
      if (null != tmp59) {
        if (!tmp162) {
          if (projectExists) {
            const obj24 = { style: tmp19.contentBare, children: null };
            const items77 = [tmp210Result15, tmp208Result];
            const obj25 = { style: null, children: null };
            const items78 = [,];
            ({ content: arr77[0], centered: arr77[1] } = tmp19);
            obj25.style = items78;
            const obj26 = { style: tmp19.externalAppPanel, children: null };
            const obj27 = { variant: "heading-lg/semibold", color: "text-default", children: tmp59.title };
            const items79 = [tmp210(tmp(5926).Text, obj27)];
            const obj28 = { variant: "body-md/normal", color: "text-muted", children: tmp59.body };
            items79[1] = tmp210(tmp(5926).Text, obj28);
            obj26.children = items79;
            obj25.children = tmp208(tmp209, obj26);
            items77[2] = tmp210(tmp209, obj25);
            obj24.children = items77;
          }
        }
      }
      if (!tmp162) {
        if (projectExists) {
          let obj29 = { style: tmp19.editor, children: null };
          const obj30 = { style: tmp19.editorStage, children: null };
          const obj31 = { style: null, pointerEvents: "none", children: null };
          const items80 = [tmp19.contentBare, absoluteFill.absoluteFill];
          obj31.style = items80;
          obj31.children = tmp210Result15;
          const items81 = [tmp210(tmp209, obj31), tmp208Result];
          const obj32 = { style: tmp19.previewClip, children: null };
          const obj33 = { style: null, children: null };
          const items82 = [tmp19.editor, animatedStyle];
          obj33.style = items82;
          if (!tmp106) {
            const items83 = [tmp19.stage];
            let dockedStage = tmp106;
            if (tmp106) {
              dockedStage = tmp19.dockedStage;
            }
            const obj34 = { style: null, children: null };
            items83[1] = dockedStage;
            obj34.style = items83;
            const obj35 = { bare: tmp106, children: null };
            let tmp210Result17 = null;
            if (tmp104) {
              const obj36 = { style: tmp19.centered, children: tmp210(pendingNativeCreate, {}) };
              tmp210Result17 = tmp210(tmp209, obj36);
            }
            const items84 = [tmp210Result17, ,];
            let tmp210Result18 = null;
            if (tmp115) {
              tmp210Result18 = null;
              if (null != previewAppId) {
                const obj37 = {
                  style: tmp116 ? tmp19.pane : tmp19.paneBackstage,
                  pointerEvents: null,
                  accessibilityElementsHidden: null,
                  importantForAccessibility: null,
                  children: null,
                };
                let str14 = "none";
                if (tmp117) {
                  str14 = "auto";
                }
                obj37.pointerEvents = str14;
                obj37.accessibilityElementsHidden = !tmp117;
                let str15 = "no-hide-descendants";
                if (tmp117) {
                  str15 = "auto";
                }
                obj37.importantForAccessibility = str15;
                const obj38 = {
                  applicationId: previewAppId,
                  projectId: projectId1,
                  frameSurface,
                  launch: frameLaunchParams,
                  onLoadEnd: null,
                  visible: null,
                  canLaunch: null,
                  moved: null,
                };
                let tmp230;
                if ("loaded" !== tmp85) {
                  if (tmp116) {
                    tmp230 = callback5;
                  }
                }
                obj38.onLoadEnd = tmp230;
                if (tmp117) {
                  tmp117 = "full" !== first2;
                }
                if (tmp117) {
                  tmp117 = isFocused;
                }
                if (tmp117) {
                  tmp117 = stateFromStores7;
                }
                obj38.visible = tmp117;
                let tmp231 = isFocused;
                if (isFocused) {
                  tmp231 = stateFromStores7;
                }
                if (!tmp231) {
                  tmp231 = conjureAgentNeedsPreview;
                }
                obj38.canLaunch = tmp231;
                obj38.moved = "settled" === conjureMoveSettlingState;
                obj37.children = tmp210(tmp(19626).PreviewFrame, obj38);
                tmp210Result18 = tmp210(tmp209, obj37);
              }
            }
            items84[1] = tmp210Result18;
            let tmp210Result19 = null;
            if (tmp103) {
              tmp210Result19 = null;
              if (null != previewAppId) {
                tmp210Result19 = null;
                if (!tmp116) {
                  const obj39 = { style: tmp19.pane, children: null };
                  const obj40 = {
                    projectId: projectId1,
                    previewApplicationId: previewAppId,
                    mode: activeMode,
                    availability,
                    frameSurface,
                    frameLaunchParams,
                    widgetApplicationId,
                    frameHostAvailable: tmp73,
                    botInstall: memo,
                    waitingForPreviewBot: tmp113,
                    moveSettling: conjureMoveSettlingState,
                    paused: stateFromStores5,
                    onResume: callback17,
                  };
                  obj39.children = tmp210(tmp12(19626), obj40);
                  tmp210Result19 = tmp210(tmp209, obj39);
                }
              }
            }
            items84[2] = tmp210Result19;
            obj35.children = items84;
            obj34.children = tmp208(tmp(19537).InsetFrameCard, obj35);
            let tmp210Result20 = tmp210(tmp209, obj34);
          } else {
            tmp210Result20 = null;
          }
          const items85 = [tmp210Result20];
          let tmp233 = null;
          if (!tmp106) {
            tmp233 = null;
            if (tmp103) {
              tmp233 = null;
              if (null != stateFromStores) {
                let tmp210Result21 = null;
                if (memo1.length > 1) {
                  tmp210Result21 = null;
                  if (hasAny) {
                    tmp210Result21 = null;
                    if (null != memo6) {
                      const obj41 = {
                        project: stateFromStores,
                        previewApplicationId: previewAppId,
                        previewFrameId: null,
                      };
                      let id2 = null;
                      if (tmp173) {
                        id2 = tmp171.id;
                      }
                      obj41.previewFrameId = id2;
                      tmp210Result21 = tmp210(tmp12(19646), obj41);
                      const tmp12Result15 = tmp12(19646);
                    }
                  }
                }
                const items86 = [tmp210Result21];
                let num3 = 0;
                if (memo1.length > 1) {
                  num3 = 1;
                }
                if (!hasAny) {
                  let num4 = 0;
                } else {
                  num4 = 1;
                  if (memo1.length > 1) {
                    num4 = 1;
                  }
                }
                let num5 = 0;
                if (null != memo6) {
                  num5 = 1;
                }
                if (1 < num3 + num4 + num5) {
                  const items87 = [tmp19.previewControlsRow];
                  const obj42 = { style: null, children: null };
                  items87[1] = memo1.length <= 1 && tmp19.previewControlsCentered;
                  obj42.style = items87;
                  let tmp210Result22 = null;
                  if (memo1.length > 1) {
                    const obj43 = {
                      targets: memo1,
                      activeTarget: memo2,
                      projectName: null,
                      onSelect: null,
                      onSwipe: null,
                      inline: true,
                    };
                    if (projectName == null) {
                      projectName = "";
                    }
                    obj43.projectName = projectName;
                    obj43.onSelect = callback3;
                    obj43.onSwipe = callback4;
                    tmp210Result22 = tmp210(tmp12(19647), obj43);
                    const tmp12Result16 = tmp12(19647);
                  }
                  const items88 = [tmp210Result22, ,];
                  let tmp210Result23 = null;
                  if (hasAny) {
                    hasAny = memo1.length;
                    if (hasAny <= 1) {
                      hasAny = {
                        project: stateFromStores,
                        previewApplicationId: previewAppId,
                        previewFrameId: null,
                        inline: true,
                      };
                      previewAppId = null;
                      if (tmp173) {
                        previewAppId = tmp171.id;
                      }
                      hasAny.previewFrameId = previewAppId;
                      tmp210Result23 = tmp210(tmp12(19646), hasAny);
                      const tmp12Result17 = tmp12(19646);
                    } else {
                      tmp210Result23 = null;
                    }
                  }
                  items88[1] = tmp210Result23;
                  let tmp210Result24 = null;
                  if (null != memo6) {
                    hasAny = { onPress: memo6, inline: true };
                    tmp210Result24 = tmp210(tmp12(19649), hasAny);
                  }
                  items88[2] = tmp210Result24;
                  obj42.children = items88;
                  let tmp208Result3 = tmp208(tmp209, obj42);
                  const tmp245 = memo1.length <= 1 && tmp19.previewControlsCentered;
                } else {
                  let tmp210Result25 = null;
                  if (hasAny) {
                    const obj44 = {
                      project: stateFromStores,
                      previewApplicationId: previewAppId,
                      previewFrameId: null,
                    };
                    let id3 = null;
                    if (tmp173) {
                      id3 = tmp171.id;
                    }
                    obj44.previewFrameId = id3;
                    tmp210Result25 = tmp210(tmp12(19646), obj44);
                    const tmp12Result18 = tmp12(19646);
                  }
                  const items89 = [tmp210Result25, ,];
                  let tmp210Result26 = null;
                  if (memo1.length > 1) {
                    const obj45 = {
                      targets: memo1,
                      activeTarget: memo2,
                      projectName: null,
                      onSelect: null,
                      onSwipe: null,
                    };
                    let str19 = projectName;
                    if (projectName == null) {
                      str19 = "";
                    }
                    obj45.projectName = str19;
                    obj45.onSelect = callback3;
                    obj45.onSwipe = callback4;
                    tmp210Result26 = tmp210(tmp12(19647), obj45);
                    const tmp12Result19 = tmp12(19647);
                  }
                  items89[1] = tmp210Result26;
                  let tmp210Result27 = null;
                  if (null != memo6) {
                    const obj46 = { onPress: memo6 };
                    tmp210Result27 = tmp210(tmp12(19649), obj46);
                  }
                  const obj47 = { children: null };
                  items89[2] = tmp210Result27;
                  obj47.children = items89;
                  tmp208Result3 = tmp208(tmp234, obj47);
                }
                const obj48 = { children: null };
                items86[1] = tmp208Result3;
                obj48.children = items86;
                tmp208(appChannel, obj48);
              }
            }
          }
          items85[1] = tmp233;
          obj33.children = items85;
          obj32.children = tmp208(tmp12(1662).View, obj33);
          items81[2] = tmp210(tmp209, obj32);
          obj30.children = items81;
          const items90 = [tmp208(tmp209, obj30), ,];
          let tmp210Result28 = null;
          if (!tmp106) {
            tmp210Result28 = null;
            if (first > 0) {
              const obj49 = {
                projectId: projectId1,
                bottomOffset: null,
                chatOpen: null,
                hidden: null,
                onOpenChat: null,
              };
              let _Math = Math;
              obj49.bottomOffset = Math.max(0, first - tmp12(575).space.PX_12);
              obj49.chatOpen = tmp109;
              let tmp254 = tmp109;
              if (!tmp109) {
                tmp254 = !isFocused;
              }
              if (!tmp254) {
                tmp254 = !stateFromStores6;
              }
              obj49.hidden = tmp254;
              obj49.onOpenChat = callback8;
              tmp210Result28 = tmp210(tmp12(19650), obj49, projectId1);
              const tmp12Result20 = tmp12(19650);
            }
          }
          items90[1] = tmp210Result28;
          const obj50 = {
            projectId: projectId1,
            guildId: projectGuildId,
            progress: sharedValue3,
            snap: first2,
            docked: tmp106,
            top: sum,
            keyboardHeight: tmp20,
            themeGradient: tmp210Result15,
            onSnapChange: callback10,
            onDragDismissKeyboard: callback9,
            onClose: callback11,
            onRestingHeightChange: tmp17[1],
            onTravelChange: tmp16Result13[1],
            onSwipeSurface: null,
            bar: null,
            children: null,
          };
          let tmp256;
          if (memo1.length > 1) {
            tmp256 = callback4;
          }
          obj50.onSwipeSurface = tmp256;
          const obj51 = {
            projectId: projectId1,
            guildId: projectGuildId,
            paused: null,
            surfaceActions: null,
            onOpenMenu: null,
            onOpenChat: null,
          };
          let tmp258 = tmp109;
          const tmp12Result21 = tmp12(19560);
          if (!tmp109) {
            tmp258 = !isFocused;
          }
          if (!tmp258) {
            tmp258 = !stateFromStores6;
          }
          obj51.paused = tmp258;
          obj51.surfaceActions = memo7;
          obj51.onOpenMenu = callback22;
          obj51.onOpenChat = callback7;
          obj50.bar = tmp210(tmp12(19652), obj51);
          const obj52 = { style: tmp19.chatPane, children: null };
          const obj53 = { value: tmp161.publishOptions, children: null };
          const obj54 = { value: projectId1, children: null };
          const obj55 = {
            projectId: projectId1,
            transcriptTopInset: sum1,
            onRestoreVersion: callback13,
            hidden: !tmp109,
            composerRef: ref,
            onComposerFocusChange: callback,
          };
          obj54.children = tmp210(tmp12(19665), obj55);
          obj53.children = tmp210(tmp(11180).ConjureFileMentionProjectContext.Provider, obj54);
          obj52.children = tmp210(tmp(11075).ConjurePublishActionContext.Provider, obj53);
          obj50.children = tmp210(tmp209, obj52);
          items90[2] = tmp210(tmp12Result21, obj50);
          obj29.children = items90;
          const tmp12Result22 = tmp12(19652);
        }
      }
      const obj56 = { style: tmp19.contentBare, children: null };
      const items91 = [tmp210Result15, tmp208Result];
      const obj57 = { style: null, children: null };
      const items92 = [,];
      ({ content: arr91[0], centered: arr91[1] } = tmp19);
      obj57.style = items92;
      const obj58 = { style: tmp19.listError, children: null };
      const obj59 = { variant: "heading-lg/semibold", color: "text-default", children: null };
      const intl4 = tmp(1114).intl;
      obj59.children = intl4.string(tmp12(4499).Y2sGrh);
      obj58.children = tmp210(tmp(5926).Text, obj59);
      obj57.children = tmp210(tmp209, obj58);
      items91[2] = tmp210(tmp209, obj57);
      obj56.children = items91;
      obj29 = obj56;
    }
    return setFrameSurface(sharedValue, obj18);
  } else {
    if (!projectExists) {
      if (!tmp45) {
        if (!result) {
          if (tmp70 !== projectId1) {
            let uk6jhJ = tmp12(4499).G1WwgK;
          }
          tmp202(uk6jhJ);
        }
      }
    }
    uk6jhJ = tmp12(4499).uk6jhJ;
  }
}
