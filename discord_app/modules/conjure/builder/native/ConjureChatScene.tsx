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
import conjurePreviewTargets from "../../preview/conjurePreviewTargets.tsx";
import releaseConjurePreviewFrame from "../../preview/releaseConjurePreviewFrame.tsx";
import ConjurePlatformUtils from "../../shared/ConjurePlatformUtils.native.tsx";
import ConjureRemixSheet from "../../remix/native/ConjureRemixSheet.tsx";
import ConjureRemix from "../../remix/ConjureRemix.tsx";
import PinUprightIcon from "../../../../design/components/Icon/native/redesign/generated/PinUprightIcon.tsx";
import ConjurePreviewActionCreators from "../../preview/ConjurePreviewActionCreators.tsx";
import ConjureHistorySheet from "../../history/native/ConjureHistorySheet.tsx";
import useAnimatedKeyboardHeightDefault from "../../../keyboard/native/useAnimatedKeyboardHeight.tsx";
import conjurePendingNativeCreate from "../../create/native/conjurePendingNativeCreate.tsx";
import RefreshIcon from "../../../../design/components/Icon/native/redesign/generated/RefreshIcon.tsx";
import useFrameBySurfaceDefault from "../../../frames/utils/useFrameBySurface.tsx";
import restartFrames from "../../../frames/native/restartFrames.tsx";
import useApplicationWidgetRefreshDefault from "../../../application_widget/hooks/useApplicationWidgetRefresh.tsx";
import InsetFrame from "../../shared/native/InsetFrame.tsx";
import ConjureGlobalScreenContextDefault from "ConjureGlobalScreenContext.tsx";
import useConjureExternalAppCopyDefault from "../../publish/useConjureExternalAppCopy.tsx";
import conjureStandaloneScenes from "conjureStandaloneScenes.tsx";
import useConjurePreviewBotDefault from "../../preview/useConjurePreviewBot.tsx";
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
import ConjurePreviewSurfaceOrderStore from "../../preview/ConjurePreviewSurfaceOrderStore.tsx";
import ConjureLastIntegrationStatusStore from "../../projects/ConjureLastIntegrationStatusStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";
import ConjureLastPublishStatusStore from "../../publish/ConjureLastPublishStatusStore.tsx";
import ConjurePublishStatusStore from "../../publish/ConjurePublishStatusStore.tsx";
import ConjurePinnedAppsStore from "../../rail/ConjurePinnedAppsStore.tsx";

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
const ConjureConnectionStore = fn(8052);
({ closeConnection: closure_12, openConjureBuilder: map1 } = ConjureConnectionStore);
const conjureDesignFeedbackStore = fn(19610);
({
  enterConjureDesignFeedback: closure_14,
  exitConjureDesignFeedback: closure_15,
  useConjureDesignFeedback: closure_16,
} = conjureDesignFeedbackStore);
const StaticChannelRoute = fn(5256).StaticChannelRoute;
const isLaunched = fn(5580).isLaunched;
const jsxProd = fn(21);
({ jsx: closure_26, jsxs: closure_27, Fragment: closure_28 } = jsxProd);
let PlatformUtils = fn(1383);
PlatformUtils = PlatformUtils.isAndroid();
let result = !PlatformUtils;
if (PlatformUtils) {
  result = fn(12270).isAnimatedAndroidKeyboard();
  let obj2 = fn(12270);
}
const map = new Map();
let obj3 = { duration: 260, easing: null };
const Easing = fn(1662).Easing;
obj3.easing = Easing.bezier(0.38, 0.7, 0.125, 1);
const createStyles = fn(5398);
let closure_32 = createStyles.createStyles((paddingBottom, paddingBottom2) => {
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
let closure_34 = {
  code: "(function ConjureChatSceneTsx1(e){let[chatComposerFocused,chatOwnedKeyboard]=this.__closure;if(e.height>0&&!chatComposerFocused.get())chatOwnedKeyboard.set(false);})",
};
let closure_35 = {
  code: "(function ConjureChatSceneTsx2(e){let[chatComposerFocused,chatShownShared,chatOwnedKeyboard,scheduleOnRN,setChatKeyboardCover,safeAreaBottom]=this.__closure;if(!chatComposerFocused.get()&&(e.height<=0||chatShownShared.get()))chatOwnedKeyboard.set(false);scheduleOnRN(setChatKeyboardCover,Math.max(0,e.height-safeAreaBottom));})",
};
let closure_36 = {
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
  label = undefined;
  let stateFromStores1;
  let isLoading;
  let previewAppChannels;
  let views1;
  let stateFromStores5;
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
  first2 = undefined;
  closure_35 = undefined;
  c37 = undefined;
  closure_38 = undefined;
  closure_39 = undefined;
  closure_40 = undefined;
  closure_41 = undefined;
  let stateFromStores7;
  let conjureAgentNeedsPreview;
  closure_44 = undefined;
  let hasItem1;
  closure_46 = undefined;
  let result2;
  let first4;
  let memo1;
  let memo2;
  let callback3;
  c52 = undefined;
  let num;
  let sharedValue3;
  let ref;
  let callback8;
  let callback9;
  let callback10;
  let callback11;
  let stateFromStores8;
  let stateFromStores9;
  let memo4;
  let callback12;
  closure_65 = undefined;
  let callback13;
  let callback14;
  let conjureDebugPaneEnabled;
  let callback15;
  let customId;
  let id;
  closure_72 = undefined;
  let callback16;
  let callback18;
  onExit = undefined;
  let callback19;
  let callback20;
  let stateFromStores10;
  let preview;
  let conjurePreviewOpenDestination;
  let id2;
  let stateFromStores11;
  let result3;
  let active;
  let conjureControlActive;
  widgetApplicationId = undefined;
  let pending;
  let refresh;
  let callback21;
  let conjureAppSoundToggle;
  closure_92 = undefined;
  closure_93 = undefined;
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
  result = tmp(11391).isPendingNativeCreateId(projectId1);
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
      return () => closure_0(c2[25]).abandonPendingNativeCreate(_undefined);
    }
    obj = conjurePendingNativeCreate;
  }, items1);
  const context = obj4.useContext(ConjureGlobalScreenContextDefault);
  closure_7 = tmp14;
  const tmpResult = tmp(11391);
  ({ top, bottom } = useSafeAreaInsetsDefault());
  const tmp17 = _slicedToArray(obj4.useState(0), 2);
  let first = tmp17[0];
  const tmp19 = closure_32(bottom, first);
  const tmp20 = useAnimatedKeyboardHeightDefault();
  absoluteFill = tmp20;
  let tmp15 = useSafeAreaInsetsDefault();
  sharedValue = tmp(1662).useSharedValue(false);
  const tmpResult43 = tmp(1662);
  sharedValue1 = tmp(1662).useSharedValue(false);
  const tmpResult44 = tmp(1662);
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
  const tmpResult45 = tmp(1662);
  const items3 = [first2, sharedValue1, sharedValue2];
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
  const items5 = [closure_35, sharedValue1, sharedValue, sharedValue2, tmp(1715).scheduleOnRN, tmp25[1], bottom];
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
  const tmpResult46 = tmp(1651);
  const items8 = [stateFromStores5];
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
  const tmpResult47 = tmp(504);
  isFocused = tmp(1510).useIsFocused();
  const tmpResult48 = tmp(1510);
  let tmp41 = null;
  if (isFocused) {
    tmp41 = null;
    if (!result) {
      tmp41 = projectId1;
    }
  }
  const trackConjureBuilderOpened = tmp(19613).useTrackConjureBuilderOpened(tmp41, entryPoint, () =>
    isShowingProject(c4, closure_0, closure_7, c2),
  );
  const tmpResult49 = tmp(19613);
  const items10 = [stateFromStores5];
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
  ({ projectExists, projectName, projectGuildId, previewAppId: label } = stateFromStoresObject);
  const tmpResult50 = tmp(504);
  const items12 = [stateFromStores5];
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
  const tmpResult51 = tmp(504);
  const items14 = [stateFromStores5];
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
  const tmpResult52 = tmp(504);
  const items16 = [stateFromStores5, views1];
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
  const tmpResult53 = tmp(504);
  isLoading = tmp(7836).useApplication(label).isLoading;
  const tmpResult54 = tmp(7836);
  const items18 = [activeMode];
  const items19 = [projectId1];
  const stateFromStores3 = tmp(504).useStateFromStores(
    items18,
    () => ConjurePublishStatusStore.getPublishStatus(c4),
    items19,
  );
  const tmpResult55 = tmp(504);
  const items20 = [availability];
  const items21 = [projectId1];
  const stateFromStores4 = tmp(504).useStateFromStores(
    items20,
    () => ConjureLastPublishStatusStore.getPublishStatus(c4),
    items21,
  );
  const tmpResult56 = tmp(504);
  const fallbackConjurePublishStatus = tmp(11059).resolveFallbackConjurePublishStatus(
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
  const tmpResult57 = tmp(11059);
  const items22 = [previewAppChannels];
  const items23 = [projectId1];
  stateFromStores5 = tmp(504).useStateFromStores(items22, () => ConjurePreviewSurfaceOrderStore.getOrder(c4), items23);
  const tmpResult58 = tmp(504);
  const items24 = [previewAppChannels];
  const items25 = [projectId1];
  const stateFromStores6 = tmp(504).useStateFromStores(
    items24,
    () => ConjurePreviewSurfaceOrderStore.hasSynced(c4),
    items25,
  );
  value = setView.get(projectId1);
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
  const tmpResult59 = tmp(504);
  const obj5 = {
    applicationId: label,
    previewApplicationId: label,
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
  obj5.previewSurfaceOrder = stateFromStores5;
  obj5.previewSurfaceOrderReady = stateFromStores6;
  obj5.initialSelection = value;
  obj5.onSelectionChange = callback1;
  const conjurePreviewMode = tmp(19616).useConjurePreviewMode(obj5);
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
  const tmpResult60 = tmp(19616);
  const conjurePreviewModeRequests = tmp(11155).useConjurePreviewModeRequests(projectId1, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const tmpResult61 = tmp(11155);
  const conjureTraceRequests = tmp(19618).useConjureTraceRequests(projectId1, () =>
    _undefined2.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, { projectId }),
  );
  const tmpResult62 = tmp(19618);
  [tmp72, c31] = obj4.useState(null);
  const tmp16Result8 = _slicedToArray(obj4.useState(null), 2);
  closure_32 = tmp16Result8[1];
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
  const tmp75 = null != label && null != getURLForApplicationDefault(label);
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
              const obj6 = { value: tmp4(19620).retryConjurePreviewBot(c4, tmp4), done: false };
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
              obj8.text = tmp4(19620).conjurePreviewBotInstallFailedMessage(closure_128_4, closure_128_0);
              obj.open("CONJURE_PREVIEW_BOT_INSTALL_FAILED", obj8);
              obj3 = tmp4(19620);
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
    items28,
  );
  [first2] = obj4.useState("closed");
  closure_35 = tmp81;
  ref = obj4.useRef(null);
  const tmp16Result = _slicedToArray(obj4.useState(null), 2);
  const tmp77 = asyncGeneratorStep;
  [tmp84, tmp85] = obj4.useState(false);
  const tmp16Result10 = _slicedToArray(obj4.useState(false), 2);
  [tmp87, tmp88] = obj4.useState(() => {
    let str = "loaded";
    if (c5) {
      str = "waiting";
    }
    return str;
  });
  c37 = tmp88;
  let tmp89 = "waiting" === tmp87;
  closure_38 = tmp89;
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
    let result1 = tmp(11391).isResolvedPendingNativeCreate(first3, projectId1);
    tmp92(projectId1);
    if (!result1) {
      tmp81("closed");
      tmp85(false);
      let str = "loaded";
      if (result) {
        str = "waiting";
      }
      tmp88(str);
    }
    const tmpResult63 = tmp(11391);
  } else {
    if (!tmp93) {
      tmp88("waiting");
    }
    tmp93 = null == stateFromStores2 || tmp76 || tmp89;
  }
  let tmp100 = 0 === availability.modes.length;
  if (tmp100) {
    let tmp101 = "automod" === surface;
    if (!tmp101) {
      let tmp102 = null == surface;
      if (tmp102) {
        let hasItem;
        if (stateFromStores != null) {
          const preview_supported_surfaces = stateFromStores.preview_supported_surfaces;
          if (preview_supported_surfaces != null) {
            hasItem = preview_supported_surfaces.includes(tmp(5553).ConjureSupportedSurface.AUTOMOD);
          }
        }
        tmp102 = true === hasItem;
      }
      tmp101 = tmp102;
    }
    tmp100 = tmp101;
  }
  let tmp105 = tmp76;
  if (true === preview_ready) {
    tmp105 = null != label;
  }
  if (tmp105) {
    tmp105 = !isResolving;
  }
  if (tmp105) {
    tmp105 = tmp104;
  }
  closure_39 = tmp105;
  let tmp106 = null == stateFromStores2 && tmp16Result8[0] !== projectId1;
  if (!tmp106) {
    let tmp107 = tmp76;
    if (tmp76) {
      tmp107 = null != label;
    }
    if (tmp107) {
      tmp107 = isResolving;
    }
    tmp106 = tmp107;
  }
  let tmp108 = tmp89;
  if (!tmp89) {
    let tmp109 = !tmp105;
    if (!tmp105) {
      tmp109 = !tmp106;
    }
    tmp108 = tmp109;
  }
  let tmp110 = "closed" !== first2;
  closure_40 = tmp108;
  let tmp111 = tmp108;
  if (!tmp108) {
    tmp111 = tmp110;
  }
  closure_41 = tmp111;
  const tmp16Result12 = _slicedToArray(obj4.useState(projectId1), 2);
  const items29 = [isLoading];
  const items30 = [projectId1];
  stateFromStores7 = tmp(504).useStateFromStores(items29, () => ConjurePreviewPauseStore.isPaused(c4), items30);
  const tmpResult64 = tmp(504);
  conjureAgentNeedsPreview = tmp(8037).useConjureAgentNeedsPreview(projectId1);
  const tmpResult65 = tmp(8037);
  const conjureMoveSettlingState = tmp(11342).useConjureMoveSettlingState(projectId1);
  const tmp115 = useConjurePreviewBotDefault(stateFromStores, stateFromStores2, activeMode);
  closure_44 = tmp115;
  hasItem1 = tmp105;
  if (tmp105) {
    hasItem1 = tmp75;
  }
  if (hasItem1) {
    let modes = availability.modes;
    hasItem1 = modes.includes("frame");
  }
  if (hasItem1) {
    hasItem1 = "settling" !== conjureMoveSettlingState;
  }
  if (hasItem1) {
    hasItem1 = !tmp115;
  }
  let tmp117 = hasItem1;
  if (hasItem1) {
    tmp117 = !stateFromStores7;
  }
  let tmp118 = tmp117;
  if (tmp117) {
    tmp118 = "frame" === activeMode;
  }
  let tmp119 = tmp118;
  if (tmp118) {
    tmp119 = !tmp89;
  }
  closure_46 = tmp119;
  if (tmp117) {
    let tmp120 = tmp84;
    if (!tmp84) {
      tmp120 = tmp118;
    }
    if (!tmp120) {
      tmp120 = conjureAgentNeedsPreview;
    }
    tmp117 = tmp120;
  }
  let tmp121 = tmp117;
  if (tmp117) {
    tmp121 = !tmp84;
  }
  if (tmp121) {
    tmp85(true);
  }
  const tmpResult66 = tmp(11342);
  let obj6 = { installScope: install_scope, previewReady: true === preview_ready, integrationInstalled: null };
  let prop3;
  if (stateFromStores2 != null) {
    prop3 = stateFromStores2.integration_installed;
  }
  if (prop3 == null) {
    prop3 = null;
  }
  obj6.integrationInstalled = prop3;
  result2 = tmp(11099).previewBotInstallBlocksMode(activeMode, obj6);
  const items31 = [tmp115, result2, callback2, isLoading];
  const memo = obj4.useMemo(() => {
    let tmp = null;
    if (result2) {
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
  const tmp16Result13 = _slicedToArray(obj4.useState(0), 2);
  first4 = tmp16Result13[0];
  const items32 = [availability.modes, frameSurfaceOptions, previewAppChannels, views1, stateFromStores5];
  memo1 = obj4.useMemo(() => {
    const obj = conjurePreviewTargets;
    return obj.orderPreviewTargets(
      conjurePreviewTargets.previewTargets(availability.modes, frameSurfaceOptions, previewAppChannels, views1),
      stateFromStores5,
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
  const items36 = [tmp89];
  const callback5 = obj4.useCallback((arg0) => {
    _undefined4(arg0);
    if (closure_38) {
      closure_35("closed");
    }
  }, items36);
  const first5 = memo1[0];
  let mode;
  if (first5 != null) {
    mode = first5.mode;
  }
  if (mode == null) {
    mode = availability.modes[0];
  }
  if (tmp89) {
    tmp89 = tmp105;
  }
  if (tmp89) {
    if (null != mode) {
      if (activeMode !== mode) {
        setMode(mode);
      }
    }
    if (!tmp134) {
      callback5("loaded");
    }
    tmp134 = "frame" === mode && tmp75;
  }
  const tmpResult67 = tmp(11099);
  [tmp138, c52] = obj4.useState(top + tmp(19621).CONJURE_EDITOR_HEADER_HEIGHT);
  const callback6 = obj4.useCallback((nativeEvent) => _undefined5(nativeEvent.nativeEvent.layout.height), []);
  if (!tmp108) {
    let sum = top + callback2;
  }
  num = 1;
  if (!tmp108) {
    num = tmp(19622).sheetProgressForSnap(first2);
    const tmpResult68 = tmp(19622);
  }
  const tmp16Result14 = _slicedToArray(obj4.useState(top + tmp(19621).CONJURE_EDITOR_HEADER_HEIGHT), 2);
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
    closure_55.current = true;
    result = sharedValue1.set(true);
    const result1 = sharedValue2.set(true);
    closure_35("peek");
    const current = ref.current;
    if (current != null) {
      current.focus();
    }
  }, items38);
  callback8 = obj4.useCallback(() => {
    closure_35((arg0) => {
      let str = "peek";
      if ("closed" !== arg0) {
        str = arg0;
      }
      return str;
    });
  }, []);
  const items39 = [sharedValue2];
  callback9 = obj4.useCallback(() => {
    const State = native.RNTextInput.State;
    if (null != State.currentlyFocusedInput()) {
      result = sharedValue2.set(true);
      metroImportDefault.dismiss();
    }
  }, items39);
  const items40 = [callback9];
  callback10 = obj4.useCallback((arg0) => {
    if ("closed" === arg0) {
      callback9();
    }
    closure_35(arg0);
  }, items40);
  const items41 = [callback10];
  callback11 = obj4.useCallback(() => callback10("closed"), items41);
  const items42 = [sharedValue1, sharedValue2, tmp111, sharedValue, tmp20];
  const layoutEffect = obj4.useLayoutEffect(() => {
    result = sharedValue.set(closure_41);
    if (!closure_41) {
      const result1 = sharedValue1.set(false);
      if (closure_8.get() <= 0) {
        result2 = sharedValue2.set(false);
      }
    }
  }, items42);
  const tmpResult69 = tmp(1662);
  const items43 = [ref, tmp111, , , ,];
  let tmp149 = tmp105;
  if (tmp105) {
    tmp149 = "bot" === activeMode;
  }
  if (tmp149) {
    tmp149 = view;
  }
  items43[2] = tmp149;
  items43[3] = sharedValue2;
  items43[4] = tmp20;
  items43[5] = first;
  [tmp150, tmp151, tmp152, tmp153, tmp154, tmp155] = items43;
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
  const items44 = [tmp151, tmp152, tmp153, tmp154, tmp155];
  ConjureChatSceneTsx3.__closure = items44;
  ConjureChatSceneTsx3.__workletHash = 1981481739268;
  ConjureChatSceneTsx3.__initData = tmp150;
  const items45 = [tmp108, first1, first2, first4];
  const animatedStyle = tmp(1662).useAnimatedStyle(ConjureChatSceneTsx3);
  let num2 = 0;
  const memo3 = obj4.useMemo(() => {
    if (!closure_40) {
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
  }, items45);
  if (tmp111) {
    num2 = first1;
  }
  const items46 = [hasItem1, projectId1];
  const sum1 = num2 + memo3;
  const effect4 = obj4.useEffect(() => {
    if (hasItem1) {
      return ConjurePlatformUtils.registerNativeConjurePreviewHost(c4);
    }
  }, items46);
  const items47 = [label];
  const layoutEffect1 = obj4.useLayoutEffect(() => {
    if (null != label) {
      result = ConjurePreviewActionCreators.setBuilderPreviewApplicationId(tmp);
      return () => closure_1_0(_undefined2[59]).setBuilderPreviewApplicationId(null);
    }
  }, items47);
  const tmpResult70 = tmp(1662);
  const items48 = [sharedValue2];
  stateFromStores8 = tmp(504).useStateFromStores(items48, () => "active" === sharedValue2.getState(), []);
  const tmpResult71 = tmp(504);
  const items49 = [sharedValue2];
  stateFromStores9 = tmp(504).useStateFromStores(items49, () => "background" !== sharedValue2.getState(), []);
  obj4.useRef(Symbol("ConjureChatScene"));
  const items50 = [conjureAgentNeedsPreview, stateFromStores9, isFocused, label, projectId1];
  const effect5 = obj4.useEffect(() => {
    if (null != label) {
      const current = ref2.current;
      if (!isFocused) {
        if (!conjureAgentNeedsPreview) {
          result = closure_0(_undefined2[60]).releaseConjurePreviewFrameHold(label, c4, current);
          const obj = closure_0(_undefined2[60]);
        }
        return () => {
          result = releaseConjurePreviewFrame.releaseConjurePreviewFrameHold(label, c4, current);
        };
      }
      const result1 = closure_0(_undefined2[60]).acquireConjurePreviewFrameHold(label, current);
      const obj2 = closure_0(_undefined2[60]);
    }
  }, items50);
  const tmp164 = useConjureNativePublishButtonDefault(projectId1, guildId);
  const tmp165 = useIsConjureAccessRefusedDefault(projectId1);
  if (projectGuildId == null) {
    projectGuildId = guildId;
  }
  const items51 = [guildId, navigation, null != context];
  memo4 = obj4.useMemo(() => {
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
  const items52 = [guildId, memo4, stateFromStores];
  callback12 = obj4.useCallback(() => {
    if (null != stateFromStores) {
      const obj2 = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: null };
      obj3 = { project: tmp, currentGuildId, onRemixed: memo4 };
      obj2.content = closure_2_26(ConjureRemixSheetDefault, obj3);
      ActionSheetActionCreators.showActionSheet(obj2);
    }
  }, items52);
  closure_65 = obj4.useRef(false);
  _require = tmp77(function* (arg0) {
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
        obj8.icon = closure_0(12352).UndoIcon;
        _undefined(6117).open("CONJURE_VERSION_RESTORING", obj8);
        c5 = 2;
        _undefined(6117);
        c6 = 4;
        c7 = 1;
        return { value: closure_0(11297).restoreSourceHistoryEntry(closure_4, closure_130_0.sha), done: false };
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
          obj16.title = closure_0(11291).versionTitle(closure_130_0.subject).short;
          obj13.text = intl3.formatToPlainString(_undefined(4499).Z4n6LX, obj16);
          obj13.icon = closure_0(12352).UndoIcon;
          _undefined(6117).open("CONJURE_VERSION_RESTORED", obj13);
          closure_0(11291);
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
    yield closure_0(11302).rewindDataAfterVersionRestore(closure_4, closure_130_1);
    closure_3 = tmp4;
    closure_130_0 = closure_0;
    let tmp57 = closure_1;
    if (closure_1 === undefined) {
      tmp57 = null;
    }
    closure_130_1 = tmp57;
    return "formatToPlainString";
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
      content: closure_2_26(ConjureHistorySheetDefault, { projectId, onRestoreVersion: callback13 }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items54);
  const tmpResult72 = tmp(504);
  conjureDebugPaneEnabled = tmp(19636).useConjureDebugPaneEnabled();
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
  const memo5 = obj4.useMemo(
    () => conjurePreviewSurface.getConjurePreviewSurface(undefined, frameSurface, customId),
    items56,
  );
  const tmp174 = useFrameBySurfaceDefault(label, memo5);
  const tmp176 = frameSurfaceOptions(tmp174);
  closure_72 = tmp176;
  id = undefined;
  const tmp175 = frameSurfaceOptions;
  const tmpResult73 = tmp(19636);
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  let tmp179 = null;
  if (tmp105) {
    tmp179 = label;
  }
  useConjurePreviewPresenceSyncDefault(id, tmp179);
  const tmp12Result = useConjurePreviewPresenceSyncDefault;
  let length = tmp(19062).useConjurePreviewPresences(projectId1, label).hasAny;
  const items57 = [label];
  callback16 = obj4.useCallback(() => {
    if (null != label) {
      restartFrames.restartAppFrames(tmp);
    }
  }, items57);
  const items58 = [projectId1];
  let id1;
  const callback17 = obj4.useCallback(() => {
    ConjurePreviewActionCreators.resumeConjurePreview(c4);
  }, items58);
  if (tmp174 != null) {
    id1 = tmp174.id;
  }
  const items59 = [id1, stateFromStores7, projectId1];
  callback18 = obj4.useCallback(() => {
    const obj = ConjurePreviewActionCreators;
    if (stateFromStores7) {
      obj.resumeConjurePreview(c4);
    } else {
      id = undefined;
      if (id != null) {
        id = id.id;
      }
      obj.pauseConjurePreview(c4, id);
    }
  }, items59);
  const tmpResult74 = tmp(19062);
  tmp(1510).useRoute().key;
  const tmpResult75 = tmp(1510);
  let tmp185;
  if (
    tmpResult76.useNavigationState((arg0) => {
      const first = arg0.routes[0];
      key = undefined;
      if (first != null) {
        key = first.key;
      }
      return key === key;
    })
  ) {
    tmp185 = onExit;
  }
  onExit = tmp185;
  const items60 = [tmp185, navigation, tmp8, projectId];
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
  tmpResult76 = tmp(1510);
  const items62 = [stateFromStores5];
  const items63 = [projectId1];
  stateFromStores10 = tmp(504).useStateFromStores(items62, () => ConjureProjectStore.isProjectDeleting(c4), items63);
  const items64 = [stateFromStores10, callback20, projectId1, guildId, null != context, navigation];
  const effect6 = obj4.useEffect(() => {
    let tmp = stateFromStores10;
    if (stateFromStores10) {
      tmp = isShowingProject(c4, closure_0, closure_7, c2);
    }
    if (tmp) {
      callback20();
    }
  }, items64);
  let obj7 = { projectId: projectId1, home: null, isShowing: null, onBack: null, onClose: null };
  let tmp191 = null;
  const tmpResult77 = tmp(504);
  if (null == context) {
    tmp191 = guildId;
  }
  obj7.home = tmp191;
  obj7.isShowing = function isShowing() {
    return isShowingProject(c4, closure_0, closure_7, c2);
  };
  obj7.onBack = callback19;
  obj7.onClose = callback20;
  useConjureProjectLeaveDefault(obj7);
  const tmp193 = useConjurePreviewMenuDefault({ projectId: projectId1 });
  preview = tmp193;
  const effect7 = obj4.useEffect(
    () => () => _undefined(5835).hideActionSheet(closure_1_0(19645).CONJURE_PROJECT_MORE_SHEET_KEY),
    [],
  );
  const tmp12Result11 = useConjureProjectLeaveDefault;
  conjurePreviewOpenDestination = tmp(19658).useConjurePreviewOpenDestination(stateFromStores, memo2);
  id2 = undefined;
  if (stateFromStores != null) {
    id2 = stateFromStores.id;
  }
  const tmpResult78 = tmp(19658);
  const items65 = [setMode];
  const items66 = [id2];
  stateFromStores11 = tmp(504).useStateFromStores(items65, () => ConjurePinnedAppsStore.isPinned(id2), items66);
  result3 = tmp198;
  if ("frame" !== activeMode) {
    result3 = "bot" === activeMode;
  }
  if (result3) {
    result3 = tmp(11050).canPinConjureProjectToRail(stateFromStores, true);
    const tmpResult80 = tmp(11050);
  }
  const items67 = [conjurePreviewOpenDestination, result3, stateFromStores, stateFromStores11];
  let IconComponent = obj4.useMemo(() => {
    let type;
    if (conjurePreviewOpenDestination != null) {
      type = conjurePreviewOpenDestination.type;
    }
    if ("app_channel" === type) {
      const obj2 = {
        onPress() {
          return closure_0(11030).openConjureDestination(conjurePreviewOpenDestination);
        },
        label: "t",
        IconComponent: "default",
      };
      const tmp3 = obj2;
    } else if (result3) {
      if (null != stateFromStores) {
        if (stateFromStores11) {
          obj3 = {
            onPress() {
              return closure_0(11042).openConjurePinnedAppNative(user.id);
            },
            label: null,
            IconComponent: "t",
          };
          const intl2 = util.intl;
          obj3.label = intl2.string(_modDef4499.g9lhyb);
          let obj = obj3;
        } else {
          obj = {
            onPress() {
              return closure_0(11042).pinConjureApp(user.id, user.name);
            },
            label: null,
            IconComponent: null,
          };
          const intl = util.intl;
          obj.label = intl.string(_modDef4499.srLfk0);
          obj.IconComponent = PinUprightIcon.PinUprightIcon;
        }
      }
    }
    return tmp3;
  }, items67);
  if (IconComponent != null) {
    let onPress = IconComponent.onPress;
  }
  active = stateFromStores1(projectId1).active;
  const tmpResult79 = tmp(504);
  conjureControlActive = tmp(8038).useConjureControlActive(projectId1);
  const tmpResult81 = tmp(8038);
  const items68 = [sharedValue1];
  let tmp202 = null;
  const stateFromStores12 = tmp(504).useStateFromStores(items68, () => sharedValue1.isDeviceMuted());
  if (!tmp108) {
    tmp202 = null;
    if (tmp105) {
      tmp202 = null;
      if ("widget" === activeMode) {
        tmp202 = null;
        if ("available" === availability.profileState) {
          tmp202 = widgetApplicationId;
        }
      }
    }
  }
  widgetApplicationId = tmp202;
  const tmp203 = useApplicationWidgetRefreshDefault(tmp202);
  pending = tmp203.pending;
  refresh = tmp203.refresh;
  const items69 = [active, projectId1];
  callback21 = obj4.useCallback(() => {
    if (active) {
      colors(c4);
    } else {
      gesture(c4);
    }
  }, items69);
  conjureAppSoundToggle = null;
  if (!tmp108) {
    conjureAppSoundToggle = null;
    if (tmp105) {
      conjureAppSoundToggle = null;
      if (tmp198) {
        conjureAppSoundToggle = null;
        if (!stateFromStores7) {
          conjureAppSoundToggle = null;
          if (tmp175(tmp174)) {
            conjureAppSoundToggle = null;
            if (tmpResult83.showsFrameSoundToggle(tmp174)) {
              conjureAppSoundToggle = tmp(12321).getConjureAppSoundToggle(
                tmp174.id,
                tmp174.data.userMuted,
                stateFromStores12,
              );
              const tmpResult84 = tmp(12321);
            }
            tmpResult83 = tmp(12320);
          }
        }
      }
    }
  }
  const items70 = [
    activeMode,
    conjureControlActive,
    active,
    tmp108,
    tmp119,
    callback16,
    callback21,
    tmp105,
    tmp176,
    stateFromStores7,
    refresh,
    conjureAppSoundToggle,
    tmp202,
    pending,
  ];
  const items71 = [
    activeMode,
    hasItem1,
    conjureDebugPaneEnabled,
    guildId,
    callback15,
    callback14,
    callback12,
    callback8,
    callback18,
    tmp193,
    stateFromStores7,
    stateFromStores,
  ];
  const memo6 = obj4.useMemo(() => {
    if (!closure_40) {
      if (closure_39) {
        items = [];
        if ("frame" === activeMode) {
          let tmp15 = closure_72;
          if (closure_72) {
            tmp15 = !stateFromStores7;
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
          if (!closure_46) {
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
  }, items70);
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
          const obj = { paused: stateFromStores7, onToggle: callback18 };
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
      obj3.content = closure_2_26(ConjureProjectMoreSheetDefault, obj4);
      obj2.showActionSheet(obj3);
    }
  }, items71);
  if (projectName != null) {
    if (tmp110) {
      tmp110 = !tmp108;
    }
    closure_92 = tmp110;
    const items72 = [tmp185, callback11, tmp110];
    let tmp211 = "guild" === install_scope;
    const callback23 = obj4.useCallback(() => {
      if (closure_92) {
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
    if (tmp211) {
      const publish = tmp164.publish;
      let adds;
      if (publish != null) {
        adds = publish.adds;
      }
      tmp211 = true === adds;
    }
    if (tmp211) {
      const status = tmp164.publish.status;
      let safetyHold;
      if (status != null) {
        safetyHold = status.safetyHold;
      }
      tmp211 = true !== safetyHold;
    }
    if (tmp211) {
      tmp211 = !tmp164.publish.awaitingApproval;
    }
    let obj8 = { onLayout: callback6, children: null };
    const obj9 = { onBackPress: callback23 };
    const items73 = [setFrameSurface(closure_38, obj9)];
    const obj10 = { onBack: callback19, title: null, actions: null };
    let tmp220 = null;
    const tmp12Result12 = tmp12(19621);
    if (!tmp165) {
      tmp220 = stateFromStores;
    }
    const obj11 = { project: tmp220, title: projectName, onPress: callback22 };
    obj10.title = setFrameSurface(tmp12(19661), obj11);
    let tmp216Result = null;
    if (null != stateFromStores) {
      tmp216Result = null;
      if (!tmp165) {
        tmp216Result = null;
        if (null == tmp59) {
          if (!tmp211) {
            const obj12 = { project: stateFromStores, button: tmp164 };
            tmp216Result = tmp216(tmp12(19662), obj12);
          } else {
            tmp216Result = null;
            if (tmp76) {
              tmp216Result = null;
              if (!tmp106) {
                if (tmp104) {
                  tmp216Result = null;
                }
              }
            }
          }
        }
      }
    }
    obj10.actions = tmp216Result;
    items73[1] = setFrameSurface(tmp12Result12, obj10);
    obj8.children = items73;
    const tmp214Result = appChannel(sharedValue, obj8);
    let tmp216Result15 = null;
    if (tmp12(9300)()) {
      tmp216Result15 = tmp216(tmp12(19684), {});
    }
    const items74 = [stateFromStores8, result, isFocused, projectId1];
    const effect8 = obj4.useEffect(() => {
      if (isFocused) {
        if (stateFromStores8) {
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
    closure_93 = tmp226;
    const items75 = [true === routeFocused && isFocused && !result, projectId1];
    const effect9 = obj4.useEffect(() => {
      if (closure_93) {
        const globalChatProject = ConjureActionCreators.selectGlobalChatProject(c4);
        return () => closure_0(c2[34]).clearGlobalChatProject(projectId);
      }
    }, items75);
    const items76 = [guildId, projectId1, tmp14, result, isFocused];
    const effect10 = obj4.useEffect(() => {
      if (!closure_7) {
        if (isFocused) {
          if (!c5) {
            result = ConjureActionCreators.setSelectedProjectForGuild(closure_0, c4);
            return () => closure_0(c2[34]).setSelectedProjectForGuild(closure_1_0, null);
          }
        }
      }
    }, items76);
    if (null != tmp8) {
      let obj13 = { style: tmp19.contentBare, children: null };
      const items77 = [tmp216Result15, tmp214Result];
      const obj14 = { style: null, children: null };
      const items78 = [,];
      ({ content: arr99[0], centered: arr99[1] } = tmp19);
      obj14.style = items78;
      const obj15 = { style: tmp19.listError, children: null };
      let obj16 = { variant: "body-md/normal", color: "text-feedback-critical", children: tmp8.error };
      const items79 = [tmp216(tmp(5926).Text, obj16)];
      const obj17 = { variant: "secondary", size: "sm", text: null, onPress: null };
      const intl5 = tmp(1114).intl;
      obj17.text = intl5.string(tmp12(4499)["WFJ/vb"]);
      obj17.onPress = tmp8.retry;
      items79[1] = tmp216(tmp(5940).Button, obj17);
      obj15.children = items79;
      obj14.children = tmp214(tmp215, obj15);
      items77[2] = tmp216(tmp215, obj14);
      obj13.children = items77;
      let obj18 = obj13;
    } else {
      if (!projectExists) {
        if (!result) {
          if (tmp72 !== projectId1) {
            if (!tmp165) {
              obj18 = { style: tmp19.contentBare, children: null };
              const items80 = [tmp216Result15, tmp214Result];
              const obj19 = { style: null, children: null };
              const items81 = [,];
              ({ content: arr80[0], centered: arr80[1] } = tmp19);
              obj19.style = items81;
              if (tmp45) {
                let tmp216Result16 = tmp216(pendingNativeCreate, {});
              } else {
                const obj20 = { style: tmp19.listError, children: null };
                const obj21 = { variant: "heading-lg/semibold", color: "text-default", children: null };
                let intl = tmp(1114).intl;
                obj21.children = intl.string(tmp12(4499).G1WwgK);
                const items82 = [tmp216(tmp(5926).Text, obj21), ,];
                const obj22 = { variant: "body-md/normal", color: "text-muted", children: null };
                let intl2 = tmp(1114).intl;
                obj22.children = intl2.string(tmp12(4499).fINulo);
                items82[1] = tmp216(tmp(5926).Text, obj22);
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
                items82[2] = tmp216(tmp(5940).Button, obj23);
                obj20.children = items82;
                tmp216Result16 = tmp214(tmp215, obj20);
              }
              obj19.children = tmp216Result16;
              items80[2] = tmp216(tmp215, obj19);
              obj18.children = items80;
            }
          }
        }
      }
      if (null != tmp59) {
        if (!tmp165) {
          if (projectExists) {
            const obj24 = { style: tmp19.contentBare, children: null };
            const items83 = [tmp216Result15, tmp214Result];
            const obj25 = { style: null, children: null };
            const items84 = [,];
            ({ content: arr83[0], centered: arr83[1] } = tmp19);
            obj25.style = items84;
            const obj26 = { style: tmp19.externalAppPanel, children: null };
            const obj27 = { variant: "heading-lg/semibold", color: "text-default", children: tmp59.title };
            const items85 = [tmp216(tmp(5926).Text, obj27)];
            const obj28 = { variant: "body-md/normal", color: "text-muted", children: tmp59.body };
            items85[1] = tmp216(tmp(5926).Text, obj28);
            obj26.children = items85;
            obj25.children = tmp214(tmp215, obj26);
            items83[2] = tmp216(tmp215, obj25);
            obj24.children = items83;
          }
        }
      }
      if (!tmp165) {
        if (projectExists) {
          let obj29 = { style: tmp19.editor, children: null };
          const obj30 = { style: tmp19.editorStage, children: null };
          const obj31 = { style: null, pointerEvents: "none", children: null };
          const items86 = [tmp19.contentBare, absoluteFill.absoluteFill];
          obj31.style = items86;
          obj31.children = tmp216Result15;
          const items87 = [tmp216(tmp215, obj31), tmp214Result];
          const obj32 = { style: tmp19.previewClip, children: null };
          const obj33 = { style: null, children: null };
          const items88 = [tmp19.editor, animatedStyle];
          obj33.style = items88;
          if (!tmp108) {
            const items89 = [tmp19.stage];
            let dockedStage = tmp108;
            if (tmp108) {
              dockedStage = tmp19.dockedStage;
            }
            const obj34 = { style: null, children: null };
            items89[1] = dockedStage;
            obj34.style = items89;
            const obj35 = { bare: tmp108, children: null };
            let tmp216Result17 = null;
            if (tmp106) {
              const obj36 = { style: tmp19.centered, children: tmp216(pendingNativeCreate, {}) };
              tmp216Result17 = tmp216(tmp215, obj36);
            }
            const items90 = [tmp216Result17, ,];
            let tmp216Result18 = null;
            if (tmp117) {
              tmp216Result18 = null;
              if (null != label) {
                const obj37 = {
                  style: tmp118 ? tmp19.pane : tmp19.paneBackstage,
                  pointerEvents: null,
                  accessibilityElementsHidden: null,
                  importantForAccessibility: null,
                  children: null,
                };
                let str14 = "none";
                if (tmp119) {
                  str14 = "auto";
                }
                obj37.pointerEvents = str14;
                obj37.accessibilityElementsHidden = !tmp119;
                let str15 = "no-hide-descendants";
                if (tmp119) {
                  str15 = "auto";
                }
                obj37.importantForAccessibility = str15;
                const obj38 = {
                  applicationId: label,
                  projectId: projectId1,
                  frameSurface,
                  launch: frameLaunchParams,
                  onLoadEnd: null,
                  visible: null,
                  canLaunch: null,
                  moved: null,
                };
                let tmp236;
                if ("loaded" !== tmp87) {
                  if (tmp118) {
                    tmp236 = callback5;
                  }
                }
                obj38.onLoadEnd = tmp236;
                if (tmp119) {
                  tmp119 = "full" !== first2;
                }
                if (tmp119) {
                  tmp119 = isFocused;
                }
                if (tmp119) {
                  tmp119 = stateFromStores9;
                }
                obj38.visible = tmp119;
                let tmp237 = isFocused;
                if (isFocused) {
                  tmp237 = stateFromStores9;
                }
                if (!tmp237) {
                  tmp237 = conjureAgentNeedsPreview;
                }
                obj38.canLaunch = tmp237;
                obj38.moved = "settled" === conjureMoveSettlingState;
                obj37.children = tmp216(tmp(19685).PreviewFrame, obj38);
                tmp216Result18 = tmp216(tmp215, obj37);
              }
            }
            items90[1] = tmp216Result18;
            let tmp216Result19 = null;
            if (tmp105) {
              tmp216Result19 = null;
              if (null != label) {
                tmp216Result19 = null;
                if (!tmp118) {
                  const obj39 = { style: tmp19.pane, children: null };
                  const obj40 = {
                    projectId: projectId1,
                    previewApplicationId: label,
                    mode: activeMode,
                    availability,
                    frameSurface,
                    frameLaunchParams,
                    widgetApplicationId,
                    frameHostAvailable: tmp75,
                    botInstall: memo,
                    waitingForPreviewBot: tmp115,
                    moveSettling: conjureMoveSettlingState,
                    paused: stateFromStores7,
                    onResume: callback17,
                  };
                  obj39.children = tmp216(tmp12(19685), obj40);
                  tmp216Result19 = tmp216(tmp215, obj39);
                }
              }
            }
            items90[2] = tmp216Result19;
            obj35.children = items90;
            obj34.children = tmp214(tmp(19611).InsetFrameCard, obj35);
            let tmp216Result20 = tmp216(tmp215, obj34);
          } else {
            tmp216Result20 = null;
          }
          const items91 = [tmp216Result20];
          let tmp239 = null;
          if (!tmp108) {
            tmp239 = null;
            if (tmp105) {
              tmp239 = null;
              if (null != stateFromStores) {
                let tmp216Result21 = null;
                if (memo1.length > 1) {
                  tmp216Result21 = null;
                  if (length) {
                    tmp216Result21 = null;
                    if (null != onPress) {
                      const obj41 = { project: stateFromStores, previewApplicationId: label, previewFrameId: null };
                      let id3 = null;
                      if (tmp176) {
                        id3 = tmp174.id;
                      }
                      obj41.previewFrameId = id3;
                      tmp216Result21 = tmp216(tmp12(19704), obj41);
                      const tmp12Result14 = tmp12(19704);
                    }
                  }
                }
                const items92 = [tmp216Result21];
                let num3 = 0;
                if (memo1.length > 1) {
                  num3 = 1;
                }
                if (!length) {
                  let num4 = 0;
                } else {
                  num4 = 1;
                  if (memo1.length > 1) {
                    num4 = 1;
                  }
                }
                let num5 = 0;
                if (null != onPress) {
                  num5 = 1;
                }
                if (1 < num3 + num4 + num5) {
                  const items93 = [tmp19.previewControlsRow];
                  const obj42 = { style: null, children: null };
                  items93[1] = memo1.length <= 1 && tmp19.previewControlsCentered;
                  obj42.style = items93;
                  let tmp216Result22 = null;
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
                    tmp216Result22 = tmp216(tmp12(19705), obj43);
                    const tmp12Result15 = tmp12(19705);
                  }
                  const items94 = [tmp216Result22, ,];
                  let tmp216Result23 = null;
                  if (length) {
                    length = memo1.length;
                    if (length <= 1) {
                      length = tmp12(19704);
                      onPress = {
                        project: stateFromStores,
                        previewApplicationId: label,
                        previewFrameId: null,
                        inline: true,
                      };
                      label = null;
                      if (tmp176) {
                        label = tmp174.id;
                      }
                      onPress.previewFrameId = label;
                      tmp216Result23 = tmp216(length, onPress);
                    } else {
                      tmp216Result23 = null;
                    }
                  }
                  items94[1] = tmp216Result23;
                  let tmp216Result24 = null;
                  if (null != IconComponent) {
                    length = tmp12(19707);
                    onPress = { onPress: null, label: null, IconComponent: null, inline: true };
                    ({ onPress: obj47.onPress, label } = IconComponent);
                    onPress.label = label;
                    IconComponent = IconComponent.IconComponent;
                    onPress.IconComponent = IconComponent;
                    tmp216Result24 = tmp216(length, onPress);
                  }
                  items94[2] = tmp216Result24;
                  obj42.children = items94;
                  let tmp214Result3 = tmp214(tmp215, obj42);
                  const tmp251 = memo1.length <= 1 && tmp19.previewControlsCentered;
                } else {
                  let tmp216Result25 = null;
                  if (length) {
                    const obj44 = { project: stateFromStores, previewApplicationId: label, previewFrameId: null };
                    let id4 = null;
                    if (tmp176) {
                      id4 = tmp174.id;
                    }
                    obj44.previewFrameId = id4;
                    tmp216Result25 = tmp216(tmp12(19704), obj44);
                    const tmp12Result16 = tmp12(19704);
                  }
                  const items95 = [tmp216Result25, ,];
                  let tmp216Result26 = null;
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
                    tmp216Result26 = tmp216(tmp12(19705), obj45);
                    const tmp12Result17 = tmp12(19705);
                  }
                  items95[1] = tmp216Result26;
                  let tmp216Result27 = null;
                  if (null != IconComponent) {
                    ({
                      onPress: obj83.onPress,
                      label: obj83.label,
                      IconComponent: obj83.IconComponent,
                    } = IconComponent);
                    tmp216Result27 = tmp216(tmp12(19707), { onPress: null, label: null, IconComponent: null });
                    const obj46 = { onPress: null, label: null, IconComponent: null };
                  }
                  const obj48 = { children: null };
                  items95[2] = tmp216Result27;
                  obj48.children = items95;
                  tmp214Result3 = tmp214(tmp240, obj48);
                }
                const obj49 = { children: null };
                items92[1] = tmp214Result3;
                obj49.children = items92;
                tmp214(setAppChannel, obj49);
              }
            }
          }
          items91[1] = tmp239;
          obj33.children = items91;
          obj32.children = tmp214(tmp12(1662).View, obj33);
          items87[2] = tmp216(tmp215, obj32);
          obj30.children = items87;
          const items96 = [tmp214(tmp215, obj30), ,];
          let tmp216Result28 = null;
          if (!tmp108) {
            tmp216Result28 = null;
            if (first > 0) {
              const obj50 = {
                projectId: projectId1,
                bottomOffset: null,
                chatOpen: null,
                hidden: null,
                onOpenChat: null,
              };
              let _Math = Math;
              obj50.bottomOffset = Math.max(0, first - tmp12(575).space.PX_12);
              obj50.chatOpen = tmp111;
              let tmp259 = tmp111;
              if (!tmp111) {
                tmp259 = !isFocused;
              }
              if (!tmp259) {
                tmp259 = !stateFromStores8;
              }
              obj50.hidden = tmp259;
              obj50.onOpenChat = callback8;
              tmp216Result28 = tmp216(tmp12(19708), obj50, projectId1);
              const tmp12Result18 = tmp12(19708);
            }
          }
          items96[1] = tmp216Result28;
          const obj51 = {
            projectId: projectId1,
            guildId: projectGuildId,
            progress: sharedValue3,
            snap: first2,
            docked: tmp108,
            top: sum,
            keyboardHeight: tmp20,
            themeGradient: tmp216Result15,
            onSnapChange: callback10,
            onDragDismissKeyboard: callback9,
            onClose: callback11,
            onRestingHeightChange: tmp17[1],
            onTravelChange: tmp16Result13[1],
            onSwipeSurface: null,
            bar: null,
            children: null,
          };
          let tmp261;
          if (memo1.length > 1) {
            tmp261 = callback4;
          }
          obj51.onSwipeSurface = tmp261;
          const obj52 = {
            projectId: projectId1,
            guildId: projectGuildId,
            paused: null,
            surfaceActions: null,
            onOpenMenu: null,
            onOpenChat: null,
          };
          let tmp263 = tmp111;
          const tmp12Result19 = tmp12(19622);
          if (!tmp111) {
            tmp263 = !isFocused;
          }
          if (!tmp263) {
            tmp263 = !stateFromStores8;
          }
          obj52.paused = tmp263;
          obj52.surfaceActions = memo6;
          obj52.onOpenMenu = callback22;
          obj52.onOpenChat = callback7;
          obj51.bar = tmp216(tmp12(19709), obj52);
          const obj53 = { style: tmp19.chatPane, children: null };
          const obj54 = { value: tmp164.publishOptions, children: null };
          const obj55 = { value: projectId1, children: null };
          const obj56 = {
            projectId: projectId1,
            transcriptTopInset: sum1,
            onRestoreVersion: callback13,
            hidden: !tmp111,
            composerRef: ref,
            onComposerFocusChange: callback,
          };
          obj55.children = tmp216(tmp12(19717), obj56);
          obj54.children = tmp216(tmp(11202).ConjureFileMentionProjectContext.Provider, obj55);
          obj53.children = tmp216(tmp(11088).ConjurePublishActionContext.Provider, obj54);
          obj51.children = tmp216(tmp215, obj53);
          items96[2] = tmp216(tmp12Result19, obj51);
          obj29.children = items96;
          const tmp12Result20 = tmp12(19709);
        }
      }
      const obj57 = { style: tmp19.contentBare, children: null };
      const items97 = [tmp216Result15, tmp214Result];
      const obj58 = { style: null, children: null };
      const items98 = [,];
      ({ content: arr97[0], centered: arr97[1] } = tmp19);
      obj58.style = items98;
      const obj59 = { style: tmp19.listError, children: null };
      const obj60 = { variant: "heading-lg/semibold", color: "text-default", children: null };
      const intl4 = tmp(1114).intl;
      obj60.children = intl4.string(tmp12(4499).Y2sGrh);
      obj59.children = tmp216(tmp(5926).Text, obj60);
      obj58.children = tmp216(tmp215, obj59);
      items97[2] = tmp216(tmp215, obj58);
      obj57.children = items97;
      obj29 = obj57;
    }
    return appChannel(sharedValue, obj18);
  } else {
    if (!projectExists) {
      if (!tmp45) {
        if (!result) {
          if (tmp72 !== projectId1) {
            let uk6jhJ = tmp12(4499).G1WwgK;
          }
          tmp208(uk6jhJ);
        }
      }
    }
    uk6jhJ = tmp12(4499).uk6jhJ;
  }
}
