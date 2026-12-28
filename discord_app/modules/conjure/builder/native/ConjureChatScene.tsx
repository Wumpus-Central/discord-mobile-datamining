// discord_app/modules/conjure/builder/native/ConjureChatScene.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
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
import useFrameBySurfaceDefault from "../../../frames/utils/useFrameBySurface.tsx";
import restartFrames from "../../../frames/native/restartFrames.tsx";
import InsetFrame from "../../shared/native/InsetFrame.tsx";
import ConjureGlobalScreenContextDefault from "ConjureGlobalScreenContext.tsx";
import useAnimatedKeyboardHeightDefault from "../../../keyboard/native/useAnimatedKeyboardHeight.tsx";
import useConjureExternalAppCopyDefault from "../../publish/useConjureExternalAppCopy.tsx";
import conjureStandaloneScenes from "conjureStandaloneScenes.tsx";
import useConjurePreviewBotDefault from "../../preview/useConjurePreviewBot.tsx";
import conjurePreviewTargets from "../../preview/conjurePreviewTargets.tsx";
import ConjureEditorChatSheet from "ConjureEditorChatSheet.tsx";
import useConjureNativePublishButtonDefault from "../../publish/native/useConjureNativePublishButton.tsx";
import useIsConjureAccessRefusedDefault from "../../connection/useIsConjureAccessRefused.tsx";
import useConjureProjectLeaveDefault from "useConjureProjectLeave.tsx";
import useConjurePreviewMenuDefault from "../../preview/native/useConjurePreviewMenu.tsx";
import ConjureProjectMoreSheet from "../../projects/native/ConjureProjectMoreSheet.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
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
function isShowingProject(c1, isFocused) {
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
  if (null != isFocused) {
    let name;
    if (findLastResult != null) {
      name = findLastResult.name;
    }
    return "conjure" === name && isFocused.isFocused();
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
    let subRouteId;
    if (coerceChannelRouteResult != null) {
      subRouteId = coerceChannelRouteResult.params.subRouteId;
    }
    return subRouteId === c1;
  }
}
function BackPressHandler(onBackPress) {
  useNavigatorBackPressHandler.useNavigatorBackPressHandler(onBackPress.onBackPress);
  return null;
}
get_ActivityIndicator = fn(17);
({ ActivityIndicator: closure_6, StyleSheet: metroImportDefault, View: closure_8 } = get_ActivityIndicator);
const ConjureConnectionStore = fn(8040);
({ closeConnection: closure_10, openConjureBuilder: closure_11 } = ConjureConnectionStore);
const isLaunched = fn(5580).isLaunched;
const jsxProd = fn(21);
({ jsx: closure_18, jsxs: closure_19 } = jsxProd);
let PlatformUtils = fn(1383);
PlatformUtils = PlatformUtils.isAndroid();
let result = !PlatformUtils;
if (PlatformUtils) {
  result = fn(12139).isAnimatedAndroidKeyboard();
  let obj2 = fn(12139);
}
const map = new Map();
let obj3 = { duration: 260, easing: null };
const Easing = fn(1662).Easing;
obj3.easing = Easing.bezier(0.38, 0.7, 0.125, 1);
const createStyles = fn(5398);
let closure_23 = createStyles.createStyles((paddingBottom, paddingBottom2) => {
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
  obj.chatPane = { flex: 1, paddingBottom };
  obj.paneBackstage = { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0 };
  return obj;
});
const PX_16 = nativeDefault.space.PX_16;
let closure_25 = {
  code: "(function ConjureChatSceneTsx1(e){let[chatComposerFocused,chatOwnedKeyboard]=this.__closure;if(e.height>0&&!chatComposerFocused.get())chatOwnedKeyboard.set(false);})",
};
let closure_26 = {
  code: "(function ConjureChatSceneTsx2(e){let[chatComposerFocused,chatShownShared,chatOwnedKeyboard,scheduleOnRN,setChatKeyboardCover,safeAreaBottom]=this.__closure;if(!chatComposerFocused.get()&&(e.height<=0||chatShownShared.get()))chatOwnedKeyboard.set(false);scheduleOnRN(setChatKeyboardCover,Math.max(0,e.height-safeAreaBottom));})",
};
let closure_27 = {
  code: "(function ConjureChatSceneTsx3(){let[chatShown,botLiftsOwnKeyboard,chatOwnedKeyboard,keyboardHeight,sheetRestingHeight]=this.__closure;const lift=chatShown||botLiftsOwnKeyboard||chatOwnedKeyboard.get()?0:Math.max(0,keyboardHeight.get()-sheetRestingHeight);return{transform:[{translateY:-lift}]};})",
};
const size = fn(2);
let result1 = size.fileFinishedImporting("modules/conjure/builder/native/ConjureChatScene.tsx");

export default function ConjureChatScene(guildId) {
  guildId = guildId.guildId;
  _require = guildId;
  const projectId = guildId.projectId;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  let stateFromStores;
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
  c25 = undefined;
  closure_26 = undefined;
  let callback2;
  first2 = undefined;
  closure_29 = undefined;
  c31 = undefined;
  closure_32 = undefined;
  closure_33 = undefined;
  closure_34 = undefined;
  let stateFromStores5;
  let conjureAgentNeedsPreview;
  closure_37 = undefined;
  let hasItem1;
  let canAnnotate;
  c40 = undefined;
  let first3;
  let memo1;
  let memo2;
  let callback3;
  c45 = undefined;
  let num;
  let sharedValue3;
  let ref;
  let callback8;
  let isFocused;
  let stateFromStores6;
  let memo4;
  let callback10;
  closure_55 = undefined;
  let callback11;
  let callback12;
  let conjureDebugPaneEnabled;
  let callback13;
  let customId;
  let id;
  closure_62 = undefined;
  let callback14;
  let callback16;
  onExit = undefined;
  let callback17;
  let callback18;
  let stateFromStores7;
  let preview;
  let conjurePreviewOpenDestination;
  let memo6;
  closure_73 = undefined;
  closure_74 = undefined;
  let intl = _require;
  let stringResult = dependencyMap;
  ({ entryPoint, onExit } = guildId);
  const navigation = require("useNavigation").useNavigation();
  dependencyMap = navigation;
  let obj2 = noop;
  const context = noop.useContext(ConjureGlobalScreenContextDefault);
  asyncGeneratorStep = tmp5;
  let obj = require("useNavigation");
  ({ top, bottom } = useSafeAreaInsetsDefault());
  const tmp8 = _slicedToArray(noop.useState(0), 2);
  let first = tmp8[0];
  let tmp183Result18 = view(bottom, first);
  const tmp11 = useAnimatedKeyboardHeightDefault();
  _slicedToArray = tmp11;
  const tmp6 = useSafeAreaInsetsDefault();
  const sharedValue = require("../../../../../_runtime/metro/01662__.js").useSharedValue(false);
  noop = sharedValue;
  obj3 = require("../../../../../_runtime/metro/01662__.js");
  const sharedValue1 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(false);
  let obj4 = require("../../../../../_runtime/metro/01662__.js");
  const sharedValue2 = require("../../../../../_runtime/metro/01662__.js").useSharedValue(false);
  items = [sharedValue1, sharedValue2];
  const callback = noop.useCallback((arg0) => {
    result = sharedValue1.set(arg0);
    if (arg0) {
      const result1 = sharedValue2.set(true);
    }
  }, items);
  const tmp16 = _slicedToArray(noop.useState(0), 2);
  const first1 = tmp16[0];
  const obj5 = require("../../../../../_runtime/metro/01662__.js");
  const items1 = [c25, sharedValue1, sharedValue2];
  _require = undefined;
  importDefault = undefined;
  [tmp18, tmp19, tmp20] = items1;
  let obj7 = { onStart: null, onEnd: null };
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
  const items2 = [tmp19, tmp20];
  ConjureChatSceneTsx1.__closure = items2;
  ConjureChatSceneTsx1.__workletHash = 543192859245;
  ConjureChatSceneTsx1.__initData = tmp18;
  obj7.onStart = ConjureChatSceneTsx1;
  const items3 = [closure_26, sharedValue1, sharedValue, sharedValue2, intl(1715).scheduleOnRN, tmp16[1], bottom];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  asyncGeneratorStep = undefined;
  _slicedToArray = undefined;
  noop = undefined;
  [tmp21, tmp22, tmp23, tmp24, tmp25, tmp26, tmp27] = items3;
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
  const items4 = [tmp22, tmp23, tmp24, tmp25, tmp26, tmp27];
  ConjureChatSceneTsx2.__closure = items4;
  ConjureChatSceneTsx2.__workletHash = 10313113607729;
  ConjureChatSceneTsx2.__initData = tmp21;
  obj7.onEnd = ConjureChatSceneTsx2;
  const items5 = [sharedValue1, sharedValue2, sharedValue, bottom];
  require("KeyboardChatScrollView").useKeyboardHandler(obj7, items5);
  let obj6 = require("KeyboardChatScrollView");
  const items6 = [views1];
  const items7 = [projectId];
  stateFromStores = intl(504).useStateFromStores(
    items6,
    () => {
      let project = ConjureProjectStore.getProject(c1);
      if (project == null) {
        project = null;
      }
      return project;
    },
    items7,
  );
  const intlResult = intl(504);
  const trackConjureBuilderOpened = intl(19516).useTrackConjureBuilderOpened(projectId, entryPoint);
  const intlResult1 = intl(19516);
  const items8 = [views1];
  const items9 = [projectId];
  const stateFromStoresObject = intl(504).useStateFromStoresObject(
    items8,
    () => {
      const project = ConjureProjectStore.getProject(c1);
      const obj2 = {
        projectExists: null != project,
        projectUnavailable: null,
        projectName: null,
        projectGuildId: null,
        previewAppId: null,
      };
      result = ConjureActionCreators.isConjureProjectUnavailable(c1);
      if (!result) {
        result = "failed" === ConjureProjectStore.getProjectLoadStatus(c1);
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
    items9,
  );
  ({ projectExists, projectName, projectGuildId, previewAppId } = stateFromStoresObject);
  const intlResult2 = intl(504);
  const items10 = [views1];
  const items11 = [projectId];
  stateFromStores1 = intl(504).useStateFromStores(
    items10,
    () => {
      result = null == ConjureProjectStore.getProject(c1);
      if (result) {
        result = ConjureRemix.isConjureRemixCreating(c1);
      }
      return result;
    },
    items11,
  );
  const intlResult3 = intl(504);
  const items12 = [views1];
  const items13 = [guildId, null != context];
  let tmp34 =
    intl(504).useStateFromStores(
      items12,
      () => {
        if (c3) {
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
      items13,
    ) || stateFromStores1;
  if (!tmp34) {
    let tmp35 = tmp5;
    if (tmp5) {
      tmp35 = !projectExists;
    }
    if (tmp35) {
      tmp35 = !stateFromStoresObject.projectUnavailable;
    }
    tmp34 = tmp35;
  }
  const intlResult4 = intl(504);
  const items14 = [views1, previewAppChannels];
  const items15 = [projectId];
  const stateFromStores2 = intl(504).useStateFromStores(
    items14,
    () => {
      let integrationStatus = ConjureProjectStore.getIntegrationStatus(c1);
      if (integrationStatus == null) {
        integrationStatus = ConjureLastIntegrationStatusStore.getIntegrationStatus(c1);
      }
      return integrationStatus;
    },
    items15,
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
  const intlResult5 = intl(504);
  isLoading = intl(7835).useApplication(previewAppId).isLoading;
  const intlResult6 = intl(7835);
  const items16 = [activeMode];
  const items17 = [projectId];
  const stateFromStores3 = intl(504).useStateFromStores(
    items16,
    () => ConjurePublishStatusStore.getPublishStatus(c1),
    items17,
  );
  const intlResult7 = intl(504);
  const items18 = [availability];
  const items19 = [projectId];
  const stateFromStores4 = intl(504).useStateFromStores(
    items18,
    () => ConjureLastPublishStatusStore.getPublishStatus(c1),
    items19,
  );
  const intlResult8 = intl(504);
  const fallbackConjurePublishStatus = intl(11050).resolveFallbackConjurePublishStatus(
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
  const tmp48 = useConjureExternalAppCopyDefault(projectId);
  value = appChannel.get(projectId);
  if (value == null) {
    value = null;
  }
  const items20 = [projectId];
  const callback1 = obj2.useCallback((mode) => {
    if (map.has(c1)) {
      map.delete(c1);
    }
    result = map.set(c1, mode);
    if (map.size > 50) {
      value = map.keys().next().value;
      if (null != value) {
        map.delete(value);
      }
      const iter = map.keys();
    }
  }, items20);
  const intlResult9 = intl(11050);
  let obj8 = {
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
  obj8.declaredActivity = true === has_activity;
  let prop;
  if (stateFromStores != null) {
    prop = stateFromStores.preview_supported_surfaces;
  }
  obj8.previewSupportedSurfaces = prop;
  obj8.installScope = install_scope;
  let prop1;
  if (stateFromStores2 != null) {
    prop1 = stateFromStores2.owner_authorization_revoked;
  }
  obj8.ownerAuthorizationRevoked = true === prop1;
  let prop2;
  if (stateFromStores2 != null) {
    prop2 = stateFromStores2.test_app_authorization_missing;
  }
  obj8.testAppAuthorizationMissing = true === prop2;
  obj8.previewAppChannels = previewAppChannels;
  obj8.previewViews = views1;
  obj8.initialSelection = value;
  obj8.onSelectionChange = callback1;
  const conjurePreviewMode = intl(19518).useConjurePreviewMode(obj8);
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
  const intlResult10 = intl(19518);
  const conjurePreviewModeRequests = intl(15565).useConjurePreviewModeRequests(projectId, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const intlResult11 = intl(15565);
  const conjureTraceRequests = intl(19520).useConjureTraceRequests(projectId, () =>
    _undefined.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, { projectId }),
  );
  const intlResult12 = intl(19520);
  [tmp59, c25] = obj2.useState(null);
  const tmp7Result8 = _slicedToArray(obj2.useState(null), 2);
  closure_26 = tmp7Result8[1];
  const items21 = [projectId, null != context, stateFromStores1];
  const effect = obj2.useEffect(() => {
    if (!stateFromStores1) {
      if (c3) {
        if (null == ConjureProjectStore.getProject(c1)) {
          const missingConjureProjectNow = ConjureActionCreators.fetchMissingConjureProjectNow(c1);
        }
      }
      const project = ConjureActionCreators.getProject(c1);
      project.then(
        () => closure_1_25(projectId),
        () => closure_1_26(projectId),
      );
    }
  }, items21);
  const tmp62 = null != previewAppId && null != getURLForApplicationDefault(previewAppId);
  const items22 = [projectId, guildId];
  callback2 = obj2.useCallback(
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
              const obj6 = { value: tmp4(19522).retryConjurePreviewBot(v1, tmp4), done: false };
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
              const obj = v1(6116);
              obj8.text = tmp4(19522).conjurePreviewBotInstallFailedMessage(closure_128_1, closure_128_0);
              obj.open("CONJURE_PREVIEW_BOT_INSTALL_FAILED", obj8);
              obj3 = tmp4(19522);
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
    items22,
  );
  [first2] = obj2.useState("closed");
  closure_29 = tmp68;
  ref = obj2.useRef(null);
  const tmp64 = asyncGeneratorStep;
  const tmp7Result = _slicedToArray(obj2.useState(null), 2);
  [tmp71, tmp72] = obj2.useState(false);
  const tmp7Result10 = _slicedToArray(obj2.useState(false), 2);
  [tmp74, tmp75] = obj2.useState("loaded");
  c31 = tmp75;
  let tmp76 = "waiting" === tmp74;
  closure_32 = tmp76;
  const tmp7Result12 = _slicedToArray(obj2.useState(projectId), 2);
  if (tmp7Result12[0] !== projectId) {
    tmp7Result12[1](projectId);
    tmp68("closed");
    tmp72(false);
    tmp75("loaded");
  } else {
    if (!tmp78) {
      tmp75("waiting");
    }
    tmp78 = null == stateFromStores2 || tmp63 || tmp76;
  }
  let tmp84 = 0 === availability.modes.length;
  if (tmp84) {
    let tmp85 = "automod" === surface;
    if (!tmp85) {
      let tmp86 = null == surface;
      if (tmp86) {
        let hasItem;
        if (stateFromStores != null) {
          const preview_supported_surfaces = stateFromStores.preview_supported_surfaces;
          if (preview_supported_surfaces != null) {
            hasItem = preview_supported_surfaces.includes(intl(5553).ConjureSupportedSurface.AUTOMOD);
          }
        }
        tmp86 = true === hasItem;
      }
      tmp85 = tmp86;
    }
    tmp84 = tmp85;
  }
  let tmp89 = tmp63;
  if (true === preview_ready) {
    tmp89 = null != previewAppId;
  }
  if (tmp89) {
    tmp89 = !isResolving;
  }
  if (tmp89) {
    tmp89 = tmp88;
  }
  let tmp90 = null == stateFromStores2 && tmp7Result8[0] !== projectId;
  if (!tmp90) {
    let tmp91 = tmp63;
    if (tmp63) {
      tmp91 = null != previewAppId;
    }
    if (tmp91) {
      tmp91 = isResolving;
    }
    tmp90 = tmp91;
  }
  let tmp92 = tmp76;
  if (!tmp76) {
    let tmp93 = !tmp89;
    if (!tmp89) {
      tmp93 = !tmp90;
    }
    tmp92 = tmp93;
  }
  let tmp94 = "closed" !== first2;
  closure_33 = tmp92;
  let tmp95 = tmp92;
  if (!tmp92) {
    tmp95 = tmp94;
  }
  closure_34 = tmp95;
  const tmp7Result11 = _slicedToArray(obj2.useState("loaded"), 2);
  const items23 = [isLoading];
  const items24 = [projectId];
  stateFromStores5 = intl(504).useStateFromStores(items23, () => ConjurePreviewPauseStore.isPaused(c1), items24);
  const intlResult13 = intl(504);
  conjureAgentNeedsPreview = intl(8024).useConjureAgentNeedsPreview(projectId);
  const intlResult14 = intl(8024);
  const conjureMoveSettlingState = intl(11324).useConjureMoveSettlingState(projectId);
  const tmp99 = useConjurePreviewBotDefault(stateFromStores, stateFromStores2, activeMode);
  closure_37 = tmp99;
  hasItem1 = tmp89;
  if (tmp89) {
    hasItem1 = tmp62;
  }
  if (hasItem1) {
    let modes = availability.modes;
    hasItem1 = modes.includes("frame");
  }
  if (hasItem1) {
    hasItem1 = "settling" !== conjureMoveSettlingState;
  }
  if (hasItem1) {
    hasItem1 = !tmp99;
  }
  let tmp101 = hasItem1;
  if (hasItem1) {
    tmp101 = !stateFromStores5;
  }
  let tmp102 = tmp101;
  if (tmp101) {
    tmp102 = "frame" === activeMode;
  }
  let tmp103 = tmp102;
  if (tmp102) {
    tmp103 = !tmp76;
  }
  canAnnotate = tmp103;
  if (tmp101) {
    let tmp104 = tmp71;
    if (!tmp71) {
      tmp104 = tmp102;
    }
    if (!tmp104) {
      tmp104 = conjureAgentNeedsPreview;
    }
    tmp101 = tmp104;
  }
  let tmp105 = tmp101;
  if (tmp101) {
    tmp105 = !tmp71;
  }
  if (tmp105) {
    tmp72(true);
  }
  const intlResult15 = intl(11324);
  const obj9 = { installScope: install_scope, previewReady: true === preview_ready, integrationInstalled: null };
  let prop3;
  if (stateFromStores2 != null) {
    prop3 = stateFromStores2.integration_installed;
  }
  if (prop3 == null) {
    prop3 = null;
  }
  obj9.integrationInstalled = prop3;
  result = intl(11086).previewBotInstallBlocksMode(activeMode, obj9);
  c40 = result;
  const items25 = [tmp99, result, callback2, isLoading];
  const memo = obj2.useMemo(() => {
    let tmp = null;
    if (c40) {
      const obj = { onAddBot: callback2, loading: null };
      let tmp3 = isLoading;
      if (!isLoading) {
        tmp3 = closure_37;
      }
      obj.loading = tmp3;
      tmp = obj;
    }
    return tmp;
  }, items25);
  const tmp7Result13 = _slicedToArray(obj2.useState(0), 2);
  first3 = tmp7Result13[0];
  const items26 = [availability.modes, frameSurfaceOptions, previewAppChannels, views1];
  memo1 = obj2.useMemo(
    () => conjurePreviewTargets.previewTargets(availability.modes, frameSurfaceOptions, previewAppChannels, views1),
    items26,
  );
  const items27 = [activeMode, frameSurface, appChannel, view];
  memo2 = obj2.useMemo(
    () => conjurePreviewTargets.activePreviewTarget(activeMode, frameSurface, appChannel, view),
    items27,
  );
  const items28 = [setAppChannel, setFrameSurface, setMode, setView];
  callback3 = obj2.useCallback(
    (mode) => conjurePreviewTargets.selectPreviewTarget(mode, setMode, setFrameSurface, setAppChannel, setView),
    items28,
  );
  const items29 = [memo2, callback3, memo1];
  const callback4 = obj2.useCallback((arg0) => {
    if (memo1.length > 1) {
      if (null != memo2) {
        closure_0 = conjurePreviewTargets.previewTargetKey(tmp7);
        const findIndexResult = memo1.findIndex((item) => closure_0(c2[43]).previewTargetKey(item) === closure_0);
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
  }, items29);
  const items30 = [tmp76];
  const callback5 = obj2.useCallback((arg0) => {
    _undefined5(arg0);
    if (closure_32) {
      closure_29("closed");
    }
  }, items30);
  const first4 = availability.modes[0];
  if (tmp76) {
    tmp76 = tmp89;
  }
  if (tmp76) {
    if (null != first4) {
      if (activeMode !== first4) {
        setMode(first4);
      }
    }
    if (!tmp117) {
      callback5("loaded");
    }
    tmp117 = "frame" === first4 && tmp62;
  }
  const intlResult16 = intl(11086);
  [tmp121, c45] = obj2.useState(top + intl(19525).CONJURE_EDITOR_HEADER_HEIGHT);
  const callback6 = obj2.useCallback((nativeEvent) => _undefined6(nativeEvent.nativeEvent.layout.height), []);
  if (!tmp92) {
    let sum = top + setView;
  }
  num = 1;
  if (!tmp92) {
    num = intl(19526).sheetProgressForSnap(first2);
    const intlResult17 = intl(19526);
  }
  const tmp7Result14 = _slicedToArray(obj2.useState(top + intl(19525).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  sharedValue3 = intl(1662).useSharedValue(num);
  ref = obj2.useRef(false);
  const items31 = [num, sharedValue3];
  const effect1 = obj2.useEffect(() => {
    ref.current = false;
    if (ref.current) {
      let withTimingResult = timing_timing.withTiming(num, obj3);
      const tmp2Result = timing_timing;
    } else {
      withTimingResult = spring_spring.withSpring(num, springPresets.springStandard);
      const tmp2Result2 = spring_spring;
    }
    result = sharedValue3.set(withTimingResult);
  }, items31);
  const items32 = [sharedValue1, sharedValue2];
  const callback7 = obj2.useCallback(() => {
    closure_48.current = true;
    result = sharedValue1.set(true);
    const result1 = sharedValue2.set(true);
    closure_29("peek");
    const current = ref.current;
    if (current != null) {
      current.focus();
    }
  }, items32);
  callback8 = obj2.useCallback(() => {
    closure_29((arg0) => {
      let str = "peek";
      if ("closed" !== arg0) {
        str = arg0;
      }
      return str;
    });
  }, []);
  const items33 = [sharedValue1, sharedValue2, tmp95, sharedValue, tmp11];
  const callback9 = obj2.useCallback(() => closure_29("closed"), []);
  const layoutEffect = obj2.useLayoutEffect(() => {
    result = _undefined4.set(closure_34);
    if (!closure_34) {
      const result1 = sharedValue1.set(false);
      if (_undefined3.get() <= 0) {
        const result2 = sharedValue2.set(false);
      }
    }
  }, items33);
  const intlResult18 = intl(1662);
  const items34 = [callback2, tmp95, , , ,];
  let tmp130 = tmp89;
  if (tmp89) {
    tmp130 = "bot" === activeMode;
  }
  if (tmp130) {
    tmp130 = setFrameSurface;
  }
  items34[2] = tmp130;
  items34[3] = sharedValue2;
  items34[4] = tmp11;
  items34[5] = first;
  [tmp131, tmp132, tmp133, tmp134, tmp135, tmp136] = items34;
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
  const items35 = [tmp132, tmp133, tmp134, tmp135, tmp136];
  ConjureChatSceneTsx3.__closure = items35;
  ConjureChatSceneTsx3.__workletHash = 1981481739268;
  ConjureChatSceneTsx3.__initData = tmp131;
  const items36 = [tmp92, first1, first2, first3];
  const animatedStyle = intl(1662).useAnimatedStyle(ConjureChatSceneTsx3);
  const items37 = [hasItem1, projectId];
  const memo3 = obj2.useMemo(() => {
    if (!closure_33) {
      if ("peek" === first2) {
        if (first3 > 0) {
          result = (1 - ConjureEditorChatSheet.CONJURE_CHAT_SHEET_PEEK_PROGRESS) * tmp7;
          const _Math = Math;
          const _Math2 = Math;
          const _Math3 = Math;
          return Math.max(0, Math.round(result - Math.min(result, 0.72 * first1)));
        }
      }
    }
    return 0;
  }, items36);
  const effect2 = obj2.useEffect(() => {
    if (hasItem1) {
      return ConjurePlatformUtils.registerNativeConjurePreviewHost(c1);
    }
  }, items37);
  const items38 = [previewAppId];
  const layoutEffect1 = obj2.useLayoutEffect(() => {
    if (null != previewAppId) {
      result = ConjurePreviewActionCreators.setBuilderPreviewApplicationId(tmp);
      return () => closure_1_0(_undefined[51]).setBuilderPreviewApplicationId(null);
    }
  }, items38);
  const intlResult19 = intl(1662);
  isFocused = intl(1510).useIsFocused();
  const intlResult20 = intl(1510);
  const items39 = [stateFromStores];
  stateFromStores6 = intl(504).useStateFromStores(items39, () => "active" === stateFromStores.getState(), []);
  obj2.useRef(Symbol("ConjureChatScene"));
  const items40 = [conjureAgentNeedsPreview, stateFromStores6, isFocused, previewAppId, projectId];
  const effect3 = obj2.useEffect(() => {
    if (null != previewAppId) {
      const current = ref2.current;
      if (!isFocused) {
        if (!conjureAgentNeedsPreview) {
          result = closure_0(_undefined[53]).releaseConjurePreviewFrameHold(previewAppId, c1, current);
          const obj = closure_0(_undefined[53]);
        }
        return () => {
          result = releaseConjurePreviewFrame.releaseConjurePreviewFrameHold(previewAppId, c1, current);
        };
      }
      const result1 = closure_0(_undefined[53]).acquireConjurePreviewFrameHold(previewAppId, current);
      const obj2 = closure_0(_undefined[53]);
    }
  }, items40);
  const tmp144 = useConjureNativePublishButtonDefault(projectId, guildId);
  const tmp145 = useIsConjureAccessRefusedDefault(projectId);
  if (projectGuildId == null) {
    projectGuildId = guildId;
  }
  const items41 = [guildId, navigation, null != context];
  memo4 = obj2.useMemo(() => {
    if (c3) {
      function openHere(projectId) {
        _undefined.push(closure_0(dependencyMap[35]).ConjureScreenScenes.CHAT, { projectId, entryPoint: "remix" });
      }
    } else {
      openHere = conjureStandaloneScenes.projectOpener(closure_0, (id) =>
        closure_0(dependencyMap[35]).pushServerProjectScreen(closure_1_0, id, "remix"),
      );
    }
    return openHere;
  }, items41);
  const items42 = [guildId, memo4, stateFromStores];
  callback10 = obj2.useCallback(() => {
    if (null != stateFromStores) {
      const obj2 = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: null };
      obj3 = { project: tmp, currentGuildId, onRemixed: memo4 };
      obj2.content = collapsedCategories(ConjureRemixSheetDefault, obj3);
      ActionSheetActionCreators.showActionSheet(obj2);
    }
  }, items42);
  closure_55 = obj2.useRef(false);
  _require = tmp64(function* (arg0) {
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp7 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        obj3 = { value, done: true };
        return obj3;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            closure_3 = tmp4;
            closure_2 = tmp8;
            closure_130_1 = undefined;
            closure_130_0 = closure_0;
            let tmp57 = closure_1;
            if (closure_1 === undefined) {
              tmp57 = null;
            }
            closure_130_1 = tmp57;
            closure_130_2 = undefined;
            c6 = 1;
            c7 = 1;
            return { value: "formatToPlainString", done: null };
          }
        } else {
          if (1 === tmp8) {
            if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c7 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else if (ref.current) {
              c7 = 3;
            } else {
              ref.current = true;
              c5 = 1;
              const obj8 = { text: null, icon: null };
              const intl2 = closure_0(1114).intl;
              obj8.text = intl2.string(projectId(4499).qqlUiW);
              obj8.icon = closure_0(17703).UndoIcon;
              projectId(6116).open("CONJURE_VERSION_RESTORING", obj8);
              c5 = 2;
              const obj7 = projectId(6116);
              c6 = 4;
              c7 = 1;
              const obj10 = {
                value: closure_0(11278).restoreSourceHistoryEntry(closure_1, closure_130_0.sha),
                done: false,
              };
              return obj10;
            }
          } else if (2 === tmp8) {
            c5 = 0;
            ref.current = false;
            throw closure_4;
          } else if (3 === tmp8) {
            c5 = 1;
            const intl = closure_0(1114).intl;
            closure_0(6115).presentError(intl.string(projectId(4499)["PSdo+w"]));
            c5 = 0;
            ref.current = false;
            c7 = 3;
            const obj11 = { value: undefined, done: true };
            return obj11;
          } else {
            if (4 === tmp8) {
              if (arg0 === 1) {
                c7 = 3;
                throw value;
              } else if (arg0 === 2) {
                c5 = 0;
                ref.current = false;
                c7 = 3;
                const obj12 = { value, done: true };
                return obj12;
              } else {
                c5 = 1;
                const obj13 = { text: null, icon: null };
                const intl3 = closure_0(1114).intl;
                const obj16 = { title: null };
                const obj15 = projectId(6116);
                obj16.title = closure_0(11272).versionTitle(closure_130_0.subject).short;
                obj13.text = intl3.formatToPlainString(projectId(4499).Z4n6LX, obj16);
                obj13.icon = closure_0(17703).UndoIcon;
                obj15.open("CONJURE_VERSION_RESTORED", obj13);
                const obj18 = closure_0(11272);
              }
            } else if (arg0 === 1) {
              c7 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 0;
              ref.current = false;
              c7 = 3;
              const obj = { value, done: true };
              return obj;
            } else {
              closure_130_2 = value;
              if (null != closure_130_2) {
                closure_0(6115).presentError(closure_130_2);
                const obj14 = closure_0(6115);
              }
            }
            c5 = 0;
            ref.current = false;
          }
          c6 = 5;
          c7 = 1;
          const obj17 = {
            value: closure_0(11283).rewindDataAfterVersionRestore(closure_1, closure_130_1),
            done: false,
          };
          return obj17;
        }
      } catch (tmp58) {
        closure_4 = tmp58;
        if (tmp5 === c5) {
          c7 = tmp3;
          throw tmp58;
        } else if (tmp2 === tmp60) {
          c6 = tmp;
        } else {
          c6 = tmp3;
        }
      }
    }
  });
  const items43 = [projectId];
  callback11 = obj2.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items43);
  const items44 = [callback11, projectId];
  callback12 = obj2.useCallback(() => {
    const obj2 = {
      key: ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY,
      content: collapsedCategories(ConjureHistorySheetDefault, { projectId, onRestoreVersion: callback11 }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items44);
  const intlResult21 = intl(504);
  conjureDebugPaneEnabled = intl(19542).useConjureDebugPaneEnabled();
  const items45 = [navigation, projectId];
  callback13 = obj2.useCallback(
    () => _undefined.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, { projectId }),
    items45,
  );
  customId = undefined;
  if (frameLaunchParams != null) {
    customId = frameLaunchParams.customId;
  }
  const items46 = [frameSurface, customId];
  const memo5 = obj2.useMemo(
    () => conjurePreviewSurface.getConjurePreviewSurface(undefined, frameSurface, customId),
    items46,
  );
  const tmp154 = useFrameBySurfaceDefault(previewAppId, memo5);
  const tmp155 = setMode(tmp154);
  closure_62 = tmp155;
  const items47 = [previewAppId];
  callback14 = obj2.useCallback(() => {
    if (null != previewAppId) {
      restartFrames.restartAppFrames(tmp);
    }
  }, items47);
  const items48 = [projectId];
  id = undefined;
  const callback15 = obj2.useCallback(() => {
    ConjurePreviewActionCreators.resumeConjurePreview(c1);
  }, items48);
  if (tmp154 != null) {
    id = tmp154.id;
  }
  const items49 = [id, stateFromStores5, projectId];
  callback16 = obj2.useCallback(() => {
    const obj = ConjurePreviewActionCreators;
    if (stateFromStores5) {
      obj.resumeConjurePreview(c1);
    } else {
      id = undefined;
      if (id != null) {
        id = id.id;
      }
      obj.pauseConjurePreview(c1, id);
    }
  }, items49);
  const intlResult22 = intl(19542);
  intl(1510).useRoute().key;
  const intlResult23 = intl(1510);
  let tmp160;
  if (
    intlResult24.useNavigationState((arg0) => {
      const first = arg0.routes[0];
      key = undefined;
      if (first != null) {
        key = first.key;
      }
      return key === key;
    })
  ) {
    tmp160 = onExit;
  }
  onExit = tmp160;
  const items50 = [tmp160, navigation];
  callback17 = obj2.useCallback(() => {
    if (null != onExit) {
      tmp();
    } else {
      _undefined.goBack();
    }
  }, items50);
  const items51 = [callback17, projectId];
  callback18 = obj2.useCallback(() => {
    refs(c1);
    callback17();
  }, items51);
  intlResult24 = intl(1510);
  const items52 = [views1];
  const items53 = [projectId];
  stateFromStores7 = intl(504).useStateFromStores(items52, () => ConjureProjectStore.isProjectDeleting(c1), items53);
  const items54 = [stateFromStores7, callback18, projectId, null != context, navigation];
  const effect4 = obj2.useEffect(() => {
    let tmp = stateFromStores7;
    if (stateFromStores7) {
      let tmp5 = null;
      if (c3) {
        tmp5 = c2;
      }
      tmp = isShowingProject(c1, tmp5);
    }
    if (tmp) {
      callback18();
    }
  }, items54);
  let obj10 = { projectId, home: null, isShowing: null, onBack: null, onClose: null };
  let tmp166 = null;
  const intlResult25 = intl(504);
  if (null == context) {
    tmp166 = guildId;
  }
  obj10.home = tmp166;
  obj10.isShowing = function isShowing() {
    let tmp3 = null;
    if (c3) {
      tmp3 = c2;
    }
    return isShowingProject(c1, tmp3);
  };
  obj10.onBack = callback17;
  obj10.onClose = callback18;
  useConjureProjectLeaveDefault(obj10);
  let obj11 = { projectId, refreshApplicationId: null };
  const modes2 = availability.modes;
  const tmp3Result = useConjureProjectLeaveDefault;
  let tmp169 = null;
  if (modes2.includes("widget")) {
    tmp169 = null;
    if ("available" === availability.profileState) {
      tmp169 = widgetApplicationId;
    }
  }
  obj11.refreshApplicationId = tmp169;
  const tmp3Result1Result = useConjurePreviewMenuDefault(obj11);
  preview = tmp3Result1Result;
  const effect5 = obj2.useEffect(
    () => () => projectId(5834).hideActionSheet(closure_1_0(19550).CONJURE_PROJECT_MORE_SHEET_KEY),
    [],
  );
  const tmp3Result8 = useConjurePreviewMenuDefault;
  conjurePreviewOpenDestination = intl(19566).useConjurePreviewOpenDestination(stateFromStores, memo2);
  const items55 = [conjurePreviewOpenDestination];
  memo6 = obj2.useMemo(() => {
    let type;
    if (conjurePreviewOpenDestination != null) {
      type = conjurePreviewOpenDestination.type;
    }
    let fn;
    if ("app_channel" === type) {
      fn = () => closure_0(c2[74]).openConjureDestination(conjurePreviewOpenDestination);
    }
    return fn;
  }, items55);
  const items56 = [
    hasItem1,
    conjureDebugPaneEnabled,
    tmp103,
    guildId,
    callback13,
    callback12,
    memo6,
    callback10,
    callback14,
    callback8,
    callback16,
    tmp155,
    tmp3Result1Result,
    stateFromStores5,
    stateFromStores,
  ];
  const callback19 = obj2.useCallback(() => {
    if (null != stateFromStores) {
      obj3 = { key: ConjureProjectMoreSheet.CONJURE_PROJECT_MORE_SHEET_KEY, content: null };
      const obj4 = {
        project: tmp,
        canAnnotate,
        guildId,
        openChat: callback8,
        onRefresh: null,
        pausePreview: null,
        onOpenChannel: null,
        onHistory: null,
        onMakeCopy: null,
        onDebug: null,
        preview: null,
      };
      let tmp3;
      const obj2 = ActionSheetActionCreators;
      if (closure_62) {
        if (!stateFromStores5) {
          tmp3 = callback14;
        }
      }
      obj4.onRefresh = tmp3;
      let tmp5 = null;
      if (hasItem1) {
        const obj = { paused: stateFromStores5, onToggle: callback16 };
        tmp5 = obj;
      }
      obj4.pausePreview = tmp5;
      obj4.onOpenChannel = memo6;
      obj4.onHistory = callback12;
      obj4.onMakeCopy = callback10;
      let tmp12;
      if (conjureDebugPaneEnabled) {
        tmp12 = callback13;
      }
      obj4.onDebug = tmp12;
      obj4.preview = preview;
      obj3.content = collapsedCategories(ConjureProjectMoreSheetDefault, obj4);
      obj2.showActionSheet(obj3);
    }
  }, items56);
  if (projectName != null) {
    if (tmp94) {
      tmp94 = !tmp92;
    }
    closure_73 = tmp94;
    const items57 = [tmp160, tmp94];
    let tmp178 = "guild" === install_scope;
    const callback20 = obj2.useCallback(() => {
      if (closure_73) {
        closure_29("closed");
        let flag = true;
      } else {
        flag = null != onExit;
        if (flag) {
          tmp();
          flag = true;
        }
      }
      return flag;
    }, items57);
    if (tmp178) {
      const publish = tmp144.publish;
      let adds;
      if (publish != null) {
        adds = publish.adds;
      }
      tmp178 = true === adds;
    }
    if (tmp178) {
      const status = tmp144.publish.status;
      let safetyHold;
      if (status != null) {
        safetyHold = status.safetyHold;
      }
      tmp178 = true !== safetyHold;
    }
    if (tmp178) {
      tmp178 = !tmp144.publish.awaitingApproval;
    }
    let obj12 = { onLayout: callback6, children: null };
    let obj13 = { onBackPress: callback20 };
    const items58 = [frameSurface(closure_29, obj13)];
    let obj14 = { onBack: callback17, title: null, actions: null };
    let tmp187 = null;
    const tmp3Result9 = tmp3(19525);
    if (!tmp145) {
      tmp187 = stateFromStores;
    }
    let obj15 = { project: tmp187, title: projectName, onPress: callback19 };
    obj14.title = frameSurface(tmp3(19567), obj15);
    let tmp183Result = null;
    if (null != stateFromStores) {
      tmp183Result = null;
      if (!tmp145) {
        tmp183Result = null;
        if (null == tmp48) {
          if (!tmp178) {
            let obj16 = { project: stateFromStores, button: tmp144 };
            tmp183Result = tmp183(tmp3(19568), obj16);
          } else {
            tmp183Result = null;
            if (tmp63) {
              tmp183Result = null;
              if (!tmp90) {
                if (tmp88) {
                  tmp183Result = null;
                }
              }
            }
          }
        }
      }
    }
    obj14.actions = tmp183Result;
    items58[1] = frameSurface(tmp3Result9, obj14);
    obj12.children = items58;
    let tmp183Result19 = tmp181(tmp182, obj12);
    let tmp183Result10 = null;
    if (tmp3(9303)()) {
      tmp183Result10 = tmp183(tmp3(19593), {});
    }
    const items59 = [stateFromStores6, isFocused, projectId];
    const effect6 = obj2.useEffect(() => {
      if (isFocused) {
        if (stateFromStores6) {
          return closure_2_11(c1);
        }
      }
    }, items59);
    let routeFocused;
    if (context != null) {
      routeFocused = context.routeFocused;
    }
    closure_74 = tmp193;
    const items60 = [true === routeFocused && isFocused, projectId];
    const effect7 = obj2.useEffect(() => {
      if (closure_74) {
        const globalChatProject = ConjureActionCreators.selectGlobalChatProject(c1);
        return () => closure_0(c2[27]).clearGlobalChatProject(projectId);
      }
    }, items60);
    const items61 = [guildId, projectId, tmp5, isFocused];
    const effect8 = obj2.useEffect(() => {
      if (!c3) {
        if (isFocused) {
          result = ConjureActionCreators.setSelectedProjectForGuild(closure_0, c1);
          return () => closure_0(c2[27]).setSelectedProjectForGuild(closure_1_0, null);
        }
      }
    }, items61);
    if (!projectExists) {
      if (tmp59 !== projectId) {
        if (!tmp145) {
          let obj17 = { style: tmp183Result18.contentBare, children: null };
          const items62 = [tmp183Result10, tmp183Result19];
          let obj18 = { style: null, children: null };
          const items63 = [,];
          ({ content: arr65[0], centered: arr65[1] } = tmp183Result18);
          obj18.style = items63;
          if (tmp34) {
            let tmp183Result11 = tmp183(sharedValue1, {});
          } else {
            const obj19 = { style: tmp183Result18.listError, children: null };
            const obj20 = { variant: "heading-lg/semibold", color: "text-default", children: null };
            let intl2 = intl(1114).intl;
            obj20.children = intl2.string(tmp3(4499).G1WwgK);
            const items64 = [tmp183(intl(5925).Text, obj20), ,];
            const obj21 = { variant: "body-md/normal", color: "text-muted", children: null };
            let intl3 = intl(1114).intl;
            obj21.children = intl3.string(tmp3(4499).fINulo);
            items64[1] = tmp183(intl(5925).Text, obj21);
            const obj22 = { variant: "secondary", size: "sm", text: null, onPress: null };
            const intl4 = intl(1114).intl;
            obj22.text = intl4.string(tmp3(4499)["WFJ/vb"]);
            obj22.onPress = function onPress() {
              const obj = ConjureActionCreators;
              if (c3) {
                let missingConjureProjectNow = obj.fetchMissingConjureProjectNow(c1);
              } else {
                missingConjureProjectNow = obj.listGuildProjects(closure_0);
              }
              return missingConjureProjectNow;
            };
            items64[2] = tmp183(intl(5939).Button, obj22);
            obj19.children = items64;
            tmp183Result11 = tmp181(tmp182, obj19);
          }
          obj18.children = tmp183Result11;
          items62[2] = tmp183(tmp182, obj18);
          obj17.children = items62;
          return tmp181(tmp182, obj17);
        }
      }
    }
    if (null != tmp48) {
      if (!tmp145) {
        if (projectExists) {
          const obj23 = { style: tmp183Result18.contentBare, children: null };
          const items65 = [tmp183Result10, tmp183Result19];
          const obj24 = { style: null, children: null };
          const items66 = [,];
          ({ content: arr68[0], centered: arr68[1] } = tmp183Result18);
          obj24.style = items66;
          const obj25 = { style: tmp183Result18.externalAppPanel, children: null };
          const obj26 = { variant: "heading-lg/semibold", color: "text-default", children: tmp48.title };
          const items67 = [tmp183(intl(5925).Text, obj26)];
          const obj27 = { variant: "body-md/normal", color: "text-muted", children: tmp48.body };
          items67[1] = tmp183(intl(5925).Text, obj27);
          obj25.children = items67;
          obj24.children = tmp181(tmp182, obj25);
          items65[2] = tmp183(tmp182, obj24);
          obj23.children = items65;
        }
      }
    }
    if (!tmp145) {
      if (projectExists) {
        let obj28 = { style: tmp183Result18.editor, children: null };
        const obj29 = { style: tmp183Result18.editorStage, children: null };
        const obj30 = { style: null, pointerEvents: "none", children: null };
        const items68 = [tmp183Result18.contentBare, sharedValue2.absoluteFill];
        obj30.style = items68;
        obj30.children = tmp183Result10;
        const items69 = [tmp183(tmp182, obj30), tmp183Result19];
        const obj31 = { style: tmp183Result18.previewClip, children: null };
        const obj32 = { style: null, children: null };
        const items70 = [tmp183Result18.editor, animatedStyle];
        obj32.style = items70;
        if (!tmp92) {
          const items71 = [tmp183Result18.stage];
          let dockedStage = tmp92;
          if (tmp92) {
            dockedStage = tmp183Result18.dockedStage;
          }
          const obj33 = { style: null, children: null };
          items71[1] = dockedStage;
          obj33.style = items71;
          const obj34 = { bare: tmp92, children: null };
          let tmp183Result12 = null;
          if (tmp90) {
            const obj35 = { style: tmp183Result18.centered, children: tmp183(sharedValue1, {}) };
            tmp183Result12 = tmp183(tmp182, obj35);
          }
          const items72 = [tmp183Result12, ,];
          let tmp183Result13 = null;
          if (tmp101) {
            tmp183Result13 = null;
            if (null != previewAppId) {
              const obj36 = {
                style: tmp102 ? tmp183Result18.pane : tmp183Result18.paneBackstage,
                pointerEvents: null,
                accessibilityElementsHidden: null,
                importantForAccessibility: null,
                children: null,
              };
              let str9 = "none";
              if (tmp103) {
                str9 = "auto";
              }
              obj36.pointerEvents = str9;
              obj36.accessibilityElementsHidden = !tmp103;
              let str10 = "no-hide-descendants";
              if (tmp103) {
                str10 = "auto";
              }
              obj36.importantForAccessibility = str10;
              const obj37 = {
                applicationId: previewAppId,
                projectId,
                frameSurface,
                launch: frameLaunchParams,
                onLoadEnd: null,
                visible: null,
                canLaunch: null,
                moved: null,
              };
              let tmp203;
              if ("loaded" !== tmp74) {
                if (tmp102) {
                  tmp203 = callback5;
                }
              }
              obj37.onLoadEnd = tmp203;
              if (tmp103) {
                tmp103 = "full" !== first2;
              }
              if (tmp103) {
                tmp103 = isFocused;
              }
              if (tmp103) {
                tmp103 = stateFromStores6;
              }
              obj37.visible = tmp103;
              let tmp204 = isFocused;
              if (isFocused) {
                tmp204 = stateFromStores6;
              }
              if (!tmp204) {
                tmp204 = conjureAgentNeedsPreview;
              }
              obj37.canLaunch = tmp204;
              obj37.moved = "settled" === conjureMoveSettlingState;
              obj36.children = tmp183(intl(19594).PreviewFrame, obj37);
              tmp183Result13 = tmp183(tmp182, obj36);
            }
          }
          items72[1] = tmp183Result13;
          let tmp183Result14 = null;
          if (tmp89) {
            tmp183Result14 = null;
            if (null != previewAppId) {
              tmp183Result14 = null;
              if (!tmp102) {
                const obj38 = { style: tmp183Result18.pane, children: null };
                const obj39 = {
                  projectId,
                  previewApplicationId: previewAppId,
                  mode: activeMode,
                  availability,
                  frameSurface,
                  frameLaunchParams,
                  widgetApplicationId,
                  frameHostAvailable: tmp62,
                  botInstall: memo,
                  waitingForPreviewBot: tmp99,
                  moveSettling: conjureMoveSettlingState,
                  paused: stateFromStores5,
                  onResume: callback15,
                };
                obj38.children = tmp183(tmp3(19594), obj39);
                tmp183Result14 = tmp183(tmp182, obj38);
              }
            }
          }
          items72[2] = tmp183Result14;
          obj34.children = items72;
          obj33.children = tmp181(intl(19513).InsetFrameCard, obj34);
          let tmp183Result15 = tmp183(tmp182, obj33);
        } else {
          tmp183Result15 = null;
        }
        const items73 = [tmp183Result15];
        let tmp183Result16 = null;
        if (!tmp92) {
          tmp183Result16 = null;
          if (tmp89) {
            tmp183Result16 = null;
            if (memo1.length > 1) {
              const obj40 = { targets: memo1, activeTarget: memo2, projectName: null, onSelect: null, onSwipe: null };
              if (projectName == null) {
                projectName = "";
              }
              obj40.projectName = projectName;
              obj40.onSelect = callback3;
              obj40.onSwipe = callback4;
              tmp183Result16 = tmp183(tmp3(19614), obj40);
              const tmp3Result11 = tmp3(19614);
            }
          }
        }
        items73[1] = tmp183Result16;
        obj32.children = items73;
        obj31.children = tmp181(tmp3(1662).View, obj32);
        items69[2] = tmp183(tmp182, obj31);
        obj29.children = items69;
        const items74 = [tmp181(tmp182, obj29), ,];
        let tmp183Result17 = null;
        if (!tmp92) {
          tmp183Result17 = null;
          if (first > 0) {
            const obj41 = { projectId, bottomOffset: null, chatOpen: null, hidden: null, onOpenChat: null };
            let _Math = Math;
            obj41.bottomOffset = Math.max(0, first - tmp3(575).space.PX_12);
            obj41.chatOpen = tmp95;
            let tmp210 = tmp95;
            if (!tmp95) {
              tmp210 = !isFocused;
            }
            if (!tmp210) {
              tmp210 = !stateFromStores6;
            }
            obj41.hidden = tmp210;
            obj41.onOpenChat = callback8;
            tmp183Result17 = tmp183(tmp3(19616), obj41, projectId);
            const tmp3Result12 = tmp3(19616);
          }
        }
        items74[1] = tmp183Result17;
        const obj42 = {
          projectId,
          guildId: projectGuildId,
          progress: sharedValue3,
          snap: first2,
          docked: tmp92,
          top: sum,
          keyboardHeight: tmp11,
          themeGradient: tmp183Result10,
          onSnapChange: tmp68,
          onClose: callback9,
          onRestingHeightChange: tmp8[1],
          onTravelChange: tmp7Result13[1],
          onSwipeSurface: null,
          bar: null,
          children: null,
        };
        let tmp212;
        if (memo1.length > 1) {
          tmp212 = callback4;
        }
        obj42.onSwipeSurface = tmp212;
        const obj43 = { projectId, guildId: projectGuildId, paused: null, onOpenMenu: null, onOpenChat: null };
        let tmp214 = tmp95;
        const tmp3Result13 = tmp3(19526);
        if (!tmp95) {
          tmp214 = !isFocused;
        }
        if (!tmp214) {
          tmp214 = !stateFromStores6;
        }
        obj43.paused = tmp214;
        obj43.onOpenMenu = callback19;
        obj43.onOpenChat = callback7;
        obj42.bar = tmp183(tmp3(19618), obj43);
        const obj44 = { style: tmp183Result18.chatPane, children: null };
        const obj45 = { value: tmp144.publishOptions, children: null };
        const obj46 = { value: projectId, children: null };
        const obj47 = {
          projectId,
          transcriptTopInset: first1 + memo3,
          onRestoreVersion: callback11,
          hidden: !tmp95,
          composerRef: ref,
          onComposerFocusChange: callback,
        };
        obj46.children = tmp183(tmp3(19631), obj47);
        obj45.children = tmp183(intl(11180).ConjureFileMentionProjectContext.Provider, obj46);
        obj44.children = tmp183(intl(11075).ConjurePublishActionContext.Provider, obj45);
        obj42.children = tmp183(tmp182, obj44);
        items74[2] = tmp183(tmp3Result13, obj42);
        obj28.children = items74;
        const tmp3Result14 = tmp3(19618);
      }
    }
    const obj48 = { style: tmp183Result18.contentBare, children: null };
    const items75 = [tmp183Result10, tmp183Result19];
    const obj49 = { style: null, children: null };
    const items76 = [,];
    ({ content: arr78[0], centered: arr78[1] } = tmp183Result18);
    obj49.style = items76;
    const obj50 = { style: tmp183Result18.listError, children: null };
    const obj51 = { variant: "heading-lg/semibold", color: "text-default", children: null };
    intl = intl(1114).intl;
    stringResult = intl.string(tmp3(4499).Y2sGrh);
    obj51.children = stringResult;
    tmp183Result18 = tmp183(intl(5925).Text, obj51);
    obj50.children = tmp183Result18;
    tmp183Result10 = tmp183(tmp182, obj50);
    obj49.children = tmp183Result10;
    tmp183Result19 = tmp183(tmp182, obj49);
    items75[2] = tmp183Result19;
    obj48.children = items75;
    obj28 = obj48;
    const tmp3Result10 = tmp3(19567);
  } else {
    if (!projectExists) {
      if (!tmp34) {
        if (tmp59 !== projectId) {
          let uk6jhJ = tmp3(4499).G1WwgK;
        }
        tmp175(uk6jhJ);
      }
    }
    uk6jhJ = tmp3(4499).uk6jhJ;
  }
}
