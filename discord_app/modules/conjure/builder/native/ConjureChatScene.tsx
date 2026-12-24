// discord_app/modules/conjure/builder/native/ConjureChatScene.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import NavigationRouteUtils from "../../../main_tabs_v2/helpers/NavigationRouteUtils.native.tsx";
import RootNavigationRef from "../../../main_tabs_v2/RootNavigationRef.native.tsx";
import getURLForApplicationDefault from "../../../activities/getURLForApplication.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import spring_spring from "../../../../design/animation/reanimated/spring/spring.tsx";
import springPresets from "../../../../design/animation/reanimated/spring/springPresets.tsx";
import useNavigatorBackPressHandler from "../../../../design/components/Navigator/native/useNavigatorBackPressHandler.native.tsx";
import ConjureActionCreators from "../../projects/ConjureActionCreators.tsx";
import conjurePreviewSurface from "../../preview/conjurePreviewSurface.tsx";
import ConjurePreviewActionCreators from "../../preview/ConjurePreviewActionCreators.tsx";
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
import useConjureNativePublishButtonDefault from "../../publish/native/useConjureNativePublishButton.tsx";
import useIsConjureAccessRefusedDefault from "../../connection/useIsConjureAccessRefused.tsx";
import useConjureProjectLeaveDefault from "useConjureProjectLeave.tsx";
import useConjurePreviewMenuDefault from "../../preview/native/useConjurePreviewMenu.tsx";
import ConjureProjectMoreSheet from "../../projects/native/ConjureProjectMoreSheet.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AppStateStore from "../../../../stores/native/AppStateStore.tsx";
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
const ConjureConnectionStore = fn(8038);
({ closeConnection: closure_10, openConjureBuilder: closure_11 } = ConjureConnectionStore);
const isLaunched = fn(5580).isLaunched;
const jsxProd = fn(21);
({ jsx: closure_17, jsxs: closure_18 } = jsxProd);
const createStyles = fn(5398);
let closure_19 = createStyles.createStyles((paddingBottom) => {
  const obj = {
    content: { flex: 1, paddingBottom },
    contentBare: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST },
    centered: null,
    listError: null,
    externalAppPanel: null,
    editor: null,
    stage: null,
    pane: null,
    chatPane: null,
    paneBackstage: null,
  };
  const obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
  obj.centered = { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 };
  const obj3 = { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 };
  obj.listError = { alignItems: "center", gap: nativeDefault.space.PX_12 };
  const obj4 = { alignItems: "center", gap: nativeDefault.space.PX_12 };
  obj.externalAppPanel = { alignItems: "center", gap: nativeDefault.space.PX_12 };
  obj.editor = { flex: 1 };
  obj.stage = InsetFrame.insetFrameStage;
  obj.pane = { flex: 1 };
  obj.chatPane = { flex: 1, paddingBottom };
  obj.paneBackstage = { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0 };
  return obj;
});
const PX_16 = nativeDefault.space.PX_16;
let closure_21 = {
  code: "(function ConjureChatSceneTsx1(e){let[scheduleOnRN,setChatKeyboardCover,safeAreaBottom]=this.__closure;scheduleOnRN(setChatKeyboardCover,Math.max(0,e.height-safeAreaBottom));})",
};
let closure_22 = {
  code: "(function ConjureChatSceneTsx2(){let[chatShown,botFaceShowing,sheetRestingHeight,keyboardHeight]=this.__closure;return{paddingBottom:chatShown||botFaceShowing?sheetRestingHeight:Math.max(keyboardHeight.get(),sheetRestingHeight)};})",
};
let closure_23 = {
  code: "(function ConjureChatSceneTsx3(){let[chatShown,keyboardHeight,safeAreaBottom]=this.__closure;return{transform:[{translateY:chatShown?-Math.max(0,keyboardHeight.get()-safeAreaBottom):0}]};})",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureChatScene.tsx");

export default function ConjureChatScene(guildId) {
  guildId = guildId.guildId;
  _require = guildId;
  const projectId = guildId.projectId;
  dependencyMap = undefined;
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
  c20 = undefined;
  closure_21 = undefined;
  let onAddBot;
  c23 = undefined;
  let ref;
  c25 = undefined;
  closure_26 = undefined;
  c27 = undefined;
  closure_28 = undefined;
  let canAnnotate;
  c30 = undefined;
  c31 = undefined;
  let sharedValue;
  let callback5;
  let memo3;
  let callback7;
  closure_36 = undefined;
  let callback8;
  let callback9;
  let conjureDebugPaneEnabled;
  let callback10;
  let customId;
  closure_42 = undefined;
  let callback11;
  onExit = undefined;
  let callback12;
  let callback13;
  let stateFromStores5;
  let preview;
  let conjurePreviewOpenDestination;
  let memo5;
  closure_52 = undefined;
  let isFocused;
  let stateFromStores6;
  closure_55 = undefined;
  let intl = _require;
  let stringResult = dependencyMap;
  ({ entryPoint, onExit } = guildId);
  const navigation = require("useNavigation").useNavigation();
  const context = previewAppId.useContext(ConjureGlobalScreenContextDefault);
  asyncGeneratorStep = tmp5;
  let obj = require("useNavigation");
  ({ top, bottom } = useSafeAreaInsetsDefault());
  let tmp163Result16 = setView(bottom);
  const tmp8 = useAnimatedKeyboardHeightDefault();
  const tmp6 = useSafeAreaInsetsDefault();
  [tmp11, tmp12] = stateFromStores(previewAppId.useState(0), 2);
  const tmp10 = stateFromStores(previewAppId.useState(0), 2);
  items = [closure_21, require("../../../../../_runtime/metro/01715__.js").scheduleOnRN, tmp12, bottom];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp13, tmp14, tmp15, tmp16] = items;
  let obj4 = { onEnd: null };
  class ConjureChatSceneTsx1 {
    constructor(arg0) {
      tmp = closure_0(closure_1, Math.max(0, guildId.height - closure_2));
      return;
    }
  }
  const items1 = [tmp14, tmp15, tmp16];
  ConjureChatSceneTsx1.__closure = items1;
  ConjureChatSceneTsx1.__workletHash = 12344605944798;
  ConjureChatSceneTsx1.__initData = tmp13;
  obj4.onEnd = ConjureChatSceneTsx1;
  const items2 = [bottom];
  require("KeyboardChatScrollView").useKeyboardHandler(obj4, items2);
  let obj3 = require("KeyboardChatScrollView");
  const items3 = [frameSurface];
  const items4 = [projectId];
  stateFromStores = intl(504).useStateFromStores(
    items3,
    () => {
      let project = ConjureProjectStore.getProject(c1);
      if (project == null) {
        project = null;
      }
      return project;
    },
    items4,
  );
  const intlResult = intl(504);
  const trackConjureBuilderOpened = intl(19507).useTrackConjureBuilderOpened(projectId, entryPoint);
  const intlResult1 = intl(19507);
  const items5 = [frameSurface];
  const items6 = [projectId];
  const stateFromStoresObject = intl(504).useStateFromStoresObject(
    items5,
    () => {
      const project = ConjureProjectStore.getProject(c1);
      const obj2 = {
        projectExists: null != project,
        projectUnavailable: null,
        projectName: null,
        projectGuildId: null,
        previewAppId: null,
      };
      let result = ConjureActionCreators.isConjureProjectUnavailable(c1);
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
    items6,
  );
  ({ projectExists, projectName, projectGuildId, previewAppId } = stateFromStoresObject);
  const intlResult2 = intl(504);
  const items7 = [frameSurface];
  const items8 = [projectId];
  stateFromStores1 = intl(504).useStateFromStores(
    items7,
    () => {
      let result = null == ConjureProjectStore.getProject(c1);
      if (result) {
        result = ConjureRemix.isConjureRemixCreating(c1);
      }
      return result;
    },
    items8,
  );
  const intlResult3 = intl(504);
  const items9 = [frameSurface];
  const items10 = [guildId, null != context];
  let tmp23 =
    intl(504).useStateFromStores(
      items9,
      () => {
        if (closure_3) {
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
      items10,
    ) || stateFromStores1;
  if (!tmp23) {
    let tmp24 = tmp5;
    if (tmp5) {
      tmp24 = !projectExists;
    }
    if (tmp24) {
      tmp24 = !stateFromStoresObject.projectUnavailable;
    }
    tmp23 = tmp24;
  }
  const intlResult4 = intl(504);
  const items11 = [frameSurface, setMode];
  const items12 = [projectId];
  const stateFromStores2 = intl(504).useStateFromStores(
    items11,
    () => {
      let integrationStatus = ConjureProjectStore.getIntegrationStatus(c1);
      if (integrationStatus == null) {
        integrationStatus = ConjureLastIntegrationStatusStore.getIntegrationStatus(c1);
      }
      return integrationStatus;
    },
    items12,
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
  const items13 = [setFrameSurface];
  const items14 = [projectId];
  const stateFromStores3 = intl(504).useStateFromStores(
    items13,
    () => ConjurePublishStatusStore.getPublishStatus(c1),
    items14,
  );
  const intlResult7 = intl(504);
  const items15 = [frameSurfaceOptions];
  const items16 = [projectId];
  const stateFromStores4 = intl(504).useStateFromStores(
    items15,
    () => ConjureLastPublishStatusStore.getPublishStatus(c1),
    items16,
  );
  const intlResult8 = intl(504);
  const fallbackConjurePublishStatus = intl(11049).resolveFallbackConjurePublishStatus(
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
  const tmp37 = useConjureExternalAppCopyDefault(projectId);
  const intlResult9 = intl(11049);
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
  const conjurePreviewMode = intl(19509).useConjurePreviewMode(obj5);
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
  const intlResult10 = intl(19509);
  const conjurePreviewModeRequests = intl(15557).useConjurePreviewModeRequests(projectId, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const intlResult11 = intl(15557);
  const conjureTraceRequests = intl(19511).useConjureTraceRequests(projectId, () =>
    _undefined.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, { projectId }),
  );
  const intlResult12 = intl(19511);
  [tmp46, c20] = stateFromStores(previewAppId.useState(null), 2);
  const tmp9Result8 = stateFromStores(previewAppId.useState(null), 2);
  closure_21 = tmp9Result8[1];
  const items17 = [projectId, null != context, stateFromStores1];
  const effect = obj2.useEffect(() => {
    if (!stateFromStores1) {
      if (closure_3) {
        if (null == ConjureProjectStore.getProject(c1)) {
          const missingConjureProjectNow = ConjureActionCreators.fetchMissingConjureProjectNow(c1);
        }
      }
      const project = ConjureActionCreators.getProject(c1);
      project.then(
        () => closure_1_20(projectId),
        () => closure_1_21(projectId),
      );
    }
  }, items17);
  const tmp49 = null != previewAppId && null != getURLForApplicationDefault(previewAppId);
  const items18 = [projectId, guildId];
  onAddBot = obj2.useCallback(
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
              const obj6 = { value: tmp4(19513).retryConjurePreviewBot(v1, tmp4), done: false };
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
              obj8.text = tmp4(19513).conjurePreviewBotInstallFailedMessage(closure_128_1, closure_128_0);
              obj.open("CONJURE_PREVIEW_BOT_INSTALL_FAILED", obj8);
              const obj3 = tmp4(19513);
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
    items18,
  );
  const tmp51 = asyncGeneratorStep;
  const tmp9Result = stateFromStores(previewAppId.useState(null), 2);
  [tmp54, tmp55] = stateFromStores(previewAppId.useState(false), 2);
  c23 = tmp55;
  ref = obj2.useRef(null);
  const tmp9Result9 = stateFromStores(previewAppId.useState(false), 2);
  [tmp58, tmp59] = stateFromStores(previewAppId.useState(false), 2);
  const tmp9Result10 = stateFromStores(previewAppId.useState(false), 2);
  [tmp61, tmp62] = stateFromStores(previewAppId.useState("loaded"), 2);
  c25 = tmp62;
  let tmp63 = "waiting" === tmp61;
  closure_26 = tmp63;
  const tmp9Result12 = stateFromStores(previewAppId.useState(projectId), 2);
  if (tmp9Result12[0] !== projectId) {
    tmp9Result12[1](projectId);
    tmp55(false);
    tmp59(false);
    tmp62("loaded");
  } else {
    if (!tmp65) {
      tmp62("waiting");
    }
    tmp65 = null == stateFromStores2 || tmp50 || tmp63;
  }
  let tmp71 = 0 === availability.modes.length;
  if (tmp71) {
    let tmp72 = "automod" === surface;
    if (!tmp72) {
      let tmp73 = null == surface;
      if (tmp73) {
        let hasItem;
        if (stateFromStores != null) {
          const preview_supported_surfaces = stateFromStores.preview_supported_surfaces;
          if (preview_supported_surfaces != null) {
            hasItem = preview_supported_surfaces.includes(intl(5553).ConjureSupportedSurface.AUTOMOD);
          }
        }
        tmp73 = true === hasItem;
      }
      tmp72 = tmp73;
    }
    tmp71 = tmp72;
  }
  let tmp76 = tmp50;
  if (true === preview_ready) {
    tmp76 = null != previewAppId;
  }
  if (tmp76) {
    tmp76 = !isResolving;
  }
  if (tmp76) {
    tmp76 = tmp75;
  }
  let tmp77 = null == stateFromStores2 && tmp9Result8[0] !== projectId;
  if (!tmp77) {
    let tmp78 = tmp50;
    if (tmp50) {
      tmp78 = null != previewAppId;
    }
    if (tmp78) {
      tmp78 = isResolving;
    }
    tmp77 = tmp78;
  }
  let tmp79 = tmp63;
  if (!tmp63) {
    let tmp80 = !tmp76;
    if (!tmp76) {
      tmp80 = !tmp77;
    }
    tmp79 = tmp80;
  }
  let tmp81 = tmp79;
  if (!tmp79) {
    tmp81 = tmp54;
  }
  c27 = tmp81;
  const tmp9Result11 = stateFromStores(previewAppId.useState("loaded"), 2);
  const conjureAgentNeedsPreview = intl(19514).useConjureAgentNeedsPreview(projectId);
  const intlResult13 = intl(19514);
  const conjureMoveSettlingState = intl(11323).useConjureMoveSettlingState(projectId);
  const tmp84 = useConjurePreviewBotDefault(stateFromStores, stateFromStores2, activeMode);
  closure_28 = tmp84;
  let hasItem1 = tmp76;
  if (tmp76) {
    hasItem1 = tmp49;
  }
  if (hasItem1) {
    let modes = availability.modes;
    hasItem1 = modes.includes("frame");
  }
  if (hasItem1) {
    hasItem1 = "settling" !== conjureMoveSettlingState;
  }
  if (hasItem1) {
    hasItem1 = !tmp84;
  }
  let tmp86 = hasItem1;
  if (hasItem1) {
    tmp86 = "frame" === activeMode;
  }
  let tmp87 = tmp86;
  if (tmp86) {
    tmp87 = !tmp63;
  }
  canAnnotate = tmp87;
  if (hasItem1) {
    let tmp88 = tmp58;
    if (!tmp58) {
      tmp88 = tmp86;
    }
    if (!tmp88) {
      tmp88 = conjureAgentNeedsPreview;
    }
    hasItem1 = tmp88;
  }
  let tmp89 = hasItem1;
  if (hasItem1) {
    tmp89 = !tmp58;
  }
  if (tmp89) {
    tmp59(true);
  }
  const intlResult14 = intl(11323);
  let obj6 = { installScope: install_scope, previewReady: true === preview_ready, integrationInstalled: null };
  let prop3;
  if (stateFromStores2 != null) {
    prop3 = stateFromStores2.integration_installed;
  }
  if (prop3 == null) {
    prop3 = null;
  }
  obj6.integrationInstalled = prop3;
  let result = intl(11085).previewBotInstallBlocksMode(activeMode, obj6);
  c30 = result;
  const items19 = [tmp84, result, onAddBot, isLoading];
  const memo = obj2.useMemo(() => {
    let tmp = null;
    if (c30) {
      const obj = { onAddBot, loading: null };
      let tmp3 = isLoading;
      if (!isLoading) {
        tmp3 = closure_28;
      }
      obj.loading = tmp3;
      tmp = obj;
    }
    return tmp;
  }, items19);
  const intlResult15 = intl(11085);
  [tmp95, tmp96] = stateFromStores(previewAppId.useState(0), 2);
  const tmp9Result13 = stateFromStores(previewAppId.useState(0), 2);
  const items20 = [onAddBot, tmp81, , ,];
  let tmp97 = tmp76;
  if (tmp76) {
    tmp97 = "bot" === activeMode;
  }
  items20[2] = tmp97;
  items20[3] = tmp95;
  items20[4] = tmp8;
  [tmp98, tmp99, tmp100, tmp101, tmp102] = items20;
  class ConjureChatSceneTsx2 {
    constructor() {
      if (!closure_0) {
        tmp = closure_1;
        if (!closure_1) {
          tmp2 = globalThis;
          _Math = Math;
          tmp3 = closure_3;
          tmp4 = closure_2;
          bound = Math.max(closure_3.get(), closure_2);
        }
        obj = { paddingBottom: null };
        obj.paddingBottom = bound;
        return obj;
      }
      bound = closure_2;
      return;
    }
  }
  const items21 = [tmp99, tmp100, tmp101, tmp102];
  ConjureChatSceneTsx2.__closure = items21;
  ConjureChatSceneTsx2.__workletHash = 8744494359972;
  ConjureChatSceneTsx2.__initData = tmp98;
  const animatedStyle = intl(1662).useAnimatedStyle(ConjureChatSceneTsx2);
  const intlResult16 = intl(1662);
  const items22 = [c23, tmp81, tmp8, bottom];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp104, tmp105, tmp106, tmp107] = items22;
  class ConjureChatSceneTsx3 {
    constructor() {
      num = 0;
      if (closure_0) {
        tmp = globalThis;
        _Math = Math;
        tmp2 = closure_1;
        tmp3 = closure_2;
        num = -Math.max(0, closure_1.get() - closure_2);
      }
      obj = { transform: null };
      items = [];
      items[0] = { translateY: num };
      obj.transform = items;
      return obj;
    }
  }
  const items23 = [tmp105, tmp106, tmp107];
  ConjureChatSceneTsx3.__closure = items23;
  ConjureChatSceneTsx3.__workletHash = 17093540483902;
  ConjureChatSceneTsx3.__initData = tmp104;
  const items24 = [availability.modes, frameSurfaceOptions, previewAppChannels, views1];
  const animatedStyle1 = intl(1662).useAnimatedStyle(ConjureChatSceneTsx3);
  const memo1 = obj2.useMemo(
    () => conjurePreviewTargets.previewTargets(availability.modes, frameSurfaceOptions, previewAppChannels, views1),
    items24,
  );
  const items25 = [activeMode, frameSurface, appChannel, view];
  const memo2 = obj2.useMemo(
    () => conjurePreviewTargets.activePreviewTarget(activeMode, frameSurface, appChannel, view),
    items25,
  );
  const items26 = [setAppChannel, setFrameSurface, setMode, setView];
  const items27 = [tmp63];
  const callback1 = obj2.useCallback(
    (mode) => conjurePreviewTargets.selectPreviewTarget(mode, setMode, setFrameSurface, setAppChannel, setView),
    items26,
  );
  const callback2 = obj2.useCallback((arg0) => {
    _undefined3(arg0);
    if (closure_26) {
      _undefined2(false);
    }
  }, items27);
  let first = availability.modes[0];
  if (tmp63) {
    tmp63 = tmp76;
  }
  if (tmp63) {
    if (null != first) {
      if (activeMode !== first) {
        setMode(first);
      }
    }
    if (!tmp113) {
      callback2("loaded");
    }
    tmp113 = "frame" === first && tmp49;
  }
  const intlResult17 = intl(1662);
  [tmp117, c31] = stateFromStores(previewAppId.useState(top + intl(19517).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  const callback3 = obj2.useCallback((nativeEvent) => _undefined4(nativeEvent.nativeEvent.layout.height), []);
  if (!tmp79) {
    const sum = top + c20;
  }
  const tmp9Result14 = stateFromStores(previewAppId.useState(top + intl(19517).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  let num = 0;
  if (tmp81) {
    num = 1;
  }
  sharedValue = intl(1662).useSharedValue(num);
  const items28 = [tmp81, sharedValue];
  const effect1 = obj2.useEffect(() => {
    let num = 0;
    if (c27) {
      num = 1;
    }
    const result = sharedValue.set(spring_spring.withSpring(num, springPresets.springStandard));
  }, items28);
  const callback4 = obj2.useCallback(() => {
    _undefined2(true);
    const current = ref.current;
    if (current != null) {
      current.focus();
    }
  }, []);
  callback5 = obj2.useCallback(() => _undefined2(true), []);
  const items29 = [previewAppId];
  const callback6 = obj2.useCallback(() => _undefined2(false), []);
  const layoutEffect = obj2.useLayoutEffect(() => {
    if (null != previewAppId) {
      const result = ConjurePreviewActionCreators.setBuilderPreviewApplicationId(tmp);
      return () => closure_1_0(_undefined[44]).setBuilderPreviewApplicationId(null);
    }
  }, items29);
  const items30 = [previewAppId];
  const effect2 = obj2.useEffect(() => (null != previewAppId ? () => c1(c2[45])(previewAppId) : undefined), items30);
  const tmp127 = useConjureNativePublishButtonDefault(projectId, guildId);
  const tmp128 = useIsConjureAccessRefusedDefault(projectId);
  const items31 = [guildId, navigation, null != context];
  memo3 = obj2.useMemo(() => {
    if (closure_3) {
      function openHere(projectId) {
        _undefined.push(closure_0(dependencyMap[31]).ConjureScreenScenes.CHAT, { projectId, entryPoint: "remix" });
      }
    } else {
      openHere = conjureStandaloneScenes.projectOpener(closure_0, (id) =>
        closure_0(dependencyMap[31]).pushServerProjectScreen(closure_1_0, id, "remix"),
      );
    }
    return openHere;
  }, items31);
  const items32 = [guildId, memo3, stateFromStores];
  callback7 = obj2.useCallback(() => {
    if (null != stateFromStores) {
      const obj2 = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: null };
      const obj3 = { project: tmp, currentGuildId, onRemixed: memo3 };
      obj2.content = closure_2_17(ConjureRemixSheetDefault, obj3);
      ActionSheetActionCreators.showActionSheet(obj2);
    }
  }, items32);
  closure_36 = obj2.useRef(false);
  _require = tmp51(function* (arg0) {
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp7 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj3 = { value, done: true };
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
              obj8.icon = closure_0(17694).UndoIcon;
              projectId(6116).open("CONJURE_VERSION_RESTORING", obj8);
              c5 = 2;
              const obj7 = projectId(6116);
              c6 = 4;
              c7 = 1;
              const obj10 = {
                value: closure_0(11277).restoreSourceHistoryEntry(closure_1, closure_130_0.sha),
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
                obj16.title = closure_0(11271).versionTitle(closure_130_0.subject).short;
                obj13.text = intl3.formatToPlainString(projectId(4499).Z4n6LX, obj16);
                obj13.icon = closure_0(17694).UndoIcon;
                obj15.open("CONJURE_VERSION_RESTORED", obj13);
                const obj18 = closure_0(11271);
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
            value: closure_0(11282).rewindDataAfterVersionRestore(closure_1, closure_130_1),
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
  const items33 = [projectId];
  callback8 = obj2.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items33);
  const items34 = [callback8, projectId];
  callback9 = obj2.useCallback(() => {
    const obj2 = {
      key: ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY,
      content: closure_2_17(ConjureHistorySheetDefault, { projectId, onRestoreVersion: callback8 }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items34);
  const intlResult18 = intl(1662);
  conjureDebugPaneEnabled = intl(19525).useConjureDebugPaneEnabled();
  const items35 = [navigation, projectId];
  callback10 = obj2.useCallback(
    () => _undefined.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, { projectId }),
    items35,
  );
  customId = undefined;
  if (frameLaunchParams != null) {
    customId = frameLaunchParams.customId;
  }
  const items36 = [frameSurface, customId];
  const memo4 = obj2.useMemo(
    () => conjurePreviewSurface.getConjurePreviewSurface(undefined, frameSurface, customId),
    items36,
  );
  const tmp137 = appChannel(useFrameBySurfaceDefault(previewAppId, memo4));
  closure_42 = tmp137;
  const items37 = [previewAppId];
  callback11 = obj2.useCallback(() => {
    if (null != previewAppId) {
      restartFrames.restartAppFrames(tmp);
    }
  }, items37);
  const intlResult19 = intl(19525);
  intl(1510).useRoute().key;
  const intlResult20 = intl(1510);
  let tmp139;
  if (
    intlResult21.useNavigationState((arg0) => {
      const first = arg0.routes[0];
      key = undefined;
      if (first != null) {
        key = first.key;
      }
      return key === key;
    })
  ) {
    tmp139 = onExit;
  }
  onExit = tmp139;
  const items38 = [tmp139, navigation];
  callback12 = obj2.useCallback(() => {
    if (null != onExit) {
      tmp();
    } else {
      _undefined.goBack();
    }
  }, items38);
  const items39 = [callback12, projectId];
  callback13 = obj2.useCallback(() => {
    refs(c1);
    callback12();
  }, items39);
  intlResult21 = intl(1510);
  const items40 = [frameSurface];
  const items41 = [projectId];
  stateFromStores5 = intl(504).useStateFromStores(items40, () => ConjureProjectStore.isProjectDeleting(c1), items41);
  const items42 = [stateFromStores5, callback13, projectId, null != context, navigation];
  const effect3 = obj2.useEffect(() => {
    let tmp = stateFromStores5;
    if (stateFromStores5) {
      let tmp5 = null;
      if (closure_3) {
        tmp5 = c2;
      }
      tmp = isShowingProject(c1, tmp5);
    }
    if (tmp) {
      callback13();
    }
  }, items42);
  let obj7 = { projectId, home: null, isShowing: null, onBack: null, onClose: null };
  let tmp145 = null;
  const intlResult22 = intl(504);
  if (null == context) {
    tmp145 = guildId;
  }
  obj7.home = tmp145;
  obj7.isShowing = function isShowing() {
    let tmp3 = null;
    if (closure_3) {
      tmp3 = c2;
    }
    return isShowingProject(c1, tmp3);
  };
  obj7.onBack = callback12;
  obj7.onClose = callback13;
  useConjureProjectLeaveDefault(obj7);
  let obj8 = { projectId, refreshApplicationId: null };
  const modes2 = availability.modes;
  const tmp3Result = useConjureProjectLeaveDefault;
  let tmp148 = null;
  if (modes2.includes("widget")) {
    tmp148 = null;
    if ("available" === availability.profileState) {
      tmp148 = widgetApplicationId;
    }
  }
  obj8.refreshApplicationId = tmp148;
  const tmp3Result1Result = useConjurePreviewMenuDefault(obj8);
  preview = tmp3Result1Result;
  const effect4 = obj2.useEffect(
    () => () => projectId(5834).hideActionSheet(closure_1_0(19533).CONJURE_PROJECT_MORE_SHEET_KEY),
    [],
  );
  const tmp3Result7 = useConjurePreviewMenuDefault;
  conjurePreviewOpenDestination = intl(19549).useConjurePreviewOpenDestination(stateFromStores, memo2);
  const items43 = [conjurePreviewOpenDestination];
  memo5 = obj2.useMemo(() => {
    let type;
    if (conjurePreviewOpenDestination != null) {
      type = conjurePreviewOpenDestination.type;
    }
    let fn;
    if ("app_channel" === type) {
      fn = () => closure_0(c2[67]).openConjureDestination(conjurePreviewOpenDestination);
    }
    return fn;
  }, items43);
  const items44 = [
    conjureDebugPaneEnabled,
    tmp87,
    guildId,
    callback10,
    callback9,
    memo5,
    callback7,
    callback11,
    callback5,
    tmp137,
    tmp3Result1Result,
    stateFromStores,
  ];
  const callback14 = obj2.useCallback(() => {
    if (null != stateFromStores) {
      const obj2 = { key: ConjureProjectMoreSheet.CONJURE_PROJECT_MORE_SHEET_KEY, content: null };
      const obj3 = {
        project: tmp,
        canAnnotate,
        guildId,
        openChat: callback5,
        onRefresh: null,
        onOpenChannel: null,
        onHistory: null,
        onMakeCopy: null,
        onDebug: null,
        preview: null,
      };
      let tmp2;
      const obj = ActionSheetActionCreators;
      if (closure_42) {
        tmp2 = callback11;
      }
      obj3.onRefresh = tmp2;
      obj3.onOpenChannel = memo5;
      obj3.onHistory = callback9;
      obj3.onMakeCopy = callback7;
      let tmp7;
      if (conjureDebugPaneEnabled) {
        tmp7 = callback10;
      }
      obj3.onDebug = tmp7;
      obj3.preview = preview;
      obj2.content = closure_2_17(ConjureProjectMoreSheetDefault, obj3);
      obj.showActionSheet(obj2);
    }
  }, items44);
  if (projectName != null) {
    let tmp156 = tmp54;
    if (tmp54) {
      tmp156 = !tmp79;
    }
    closure_52 = tmp156;
    const items45 = [tmp139, tmp156];
    let tmp158 = "guild" === install_scope;
    const callback15 = obj2.useCallback(() => {
      if (closure_52) {
        _undefined2(false);
        let flag = true;
      } else {
        flag = null != onExit;
        if (flag) {
          tmp();
          flag = true;
        }
      }
      return flag;
    }, items45);
    if (tmp158) {
      const publish = tmp127.publish;
      let adds;
      if (publish != null) {
        adds = publish.adds;
      }
      tmp158 = true === adds;
    }
    if (tmp158) {
      const status = tmp127.publish.status;
      let safetyHold;
      if (status != null) {
        safetyHold = status.safetyHold;
      }
      tmp158 = true !== safetyHold;
    }
    if (tmp158) {
      tmp158 = !tmp127.publish.awaitingApproval;
    }
    const obj9 = { onLayout: callback3, children: null };
    let obj10 = { onBackPress: callback15 };
    const items46 = [setAppChannel(c25, obj10)];
    let obj11 = { onBack: callback12, title: null, actions: null };
    let tmp167 = null;
    const tmp3Result8 = tmp3(19517);
    if (!tmp128) {
      tmp167 = stateFromStores;
    }
    let obj12 = { project: tmp167, title: projectName, onPress: callback14 };
    obj11.title = setAppChannel(tmp3(19550), obj12);
    let tmp163Result = null;
    if (null != stateFromStores) {
      tmp163Result = null;
      if (!tmp128) {
        tmp163Result = null;
        if (null == tmp37) {
          if (!tmp158) {
            let obj13 = { project: stateFromStores, button: tmp127 };
            tmp163Result = tmp163(tmp3(19551), obj13);
          } else {
            tmp163Result = null;
            if (tmp50) {
              tmp163Result = null;
              if (!tmp77) {
                if (tmp75) {
                  tmp163Result = null;
                }
              }
            }
          }
        }
      }
    }
    obj11.actions = tmp163Result;
    items46[1] = setAppChannel(tmp3Result8, obj11);
    obj9.children = items46;
    let tmp163Result17 = tmp161(tmp162, obj9);
    let tmp163Result9 = null;
    if (tmp3(9302)()) {
      tmp163Result9 = tmp163(tmp3(10819), { absolute: true, mix: true });
    }
    const tmp3Result9 = tmp3(19550);
    isFocused = intl(1510).useIsFocused();
    const intlResult24 = intl(1510);
    const items47 = [views1];
    stateFromStores6 = intl(504).useStateFromStores(items47, () => "active" === views1.getState(), []);
    const items48 = [stateFromStores6, isFocused, projectId];
    const effect5 = obj2.useEffect(() => {
      if (isFocused) {
        if (stateFromStores6) {
          return closure_2_11(c1);
        }
      }
    }, items48);
    let routeFocused;
    if (context != null) {
      routeFocused = context.routeFocused;
    }
    closure_55 = tmp176;
    const items49 = [true === routeFocused && isFocused, projectId];
    const effect6 = obj2.useEffect(() => {
      if (closure_55) {
        const globalChatProject = ConjureActionCreators.selectGlobalChatProject(c1);
        return () => closure_0(c2[23]).clearGlobalChatProject(projectId);
      }
    }, items49);
    const items50 = [guildId, projectId, tmp5];
    const effect7 = obj2.useEffect(() => {
      if (!closure_3) {
        const result = ConjureActionCreators.setSelectedProjectForGuild(closure_0, c1);
        return () => closure_0(c2[23]).setSelectedProjectForGuild(closure_1_0, null);
      }
    }, items50);
    if (!projectExists) {
      if (tmp46 !== projectId) {
        if (!tmp128) {
          let obj14 = { style: tmp163Result16.contentBare, children: null };
          const items51 = [tmp163Result9, tmp163Result17];
          let obj15 = { style: null, children: null };
          const items52 = [,];
          ({ content: arr54[0], centered: arr54[1] } = tmp163Result16);
          obj15.style = items52;
          if (tmp23) {
            let tmp163Result10 = tmp163(stateFromStores1, {});
          } else {
            let obj16 = { style: tmp163Result16.listError, children: null };
            let obj17 = { variant: "heading-lg/semibold", color: "text-default", children: null };
            let intl2 = intl(1114).intl;
            obj17.children = intl2.string(tmp3(4499).G1WwgK);
            const items53 = [tmp163(intl(5925).Text, obj17), ,];
            let obj18 = { variant: "body-md/normal", color: "text-muted", children: null };
            let intl3 = intl(1114).intl;
            obj18.children = intl3.string(tmp3(4499).fINulo);
            items53[1] = tmp163(intl(5925).Text, obj18);
            const obj19 = { variant: "secondary", size: "sm", text: null, onPress: null };
            const intl4 = intl(1114).intl;
            obj19.text = intl4.string(tmp3(4499)["WFJ/vb"]);
            obj19.onPress = function onPress() {
              const obj = ConjureActionCreators;
              if (closure_3) {
                let missingConjureProjectNow = obj.fetchMissingConjureProjectNow(c1);
              } else {
                missingConjureProjectNow = obj.listGuildProjects(closure_0);
              }
              return missingConjureProjectNow;
            };
            items53[2] = tmp163(intl(5939).Button, obj19);
            obj16.children = items53;
            tmp163Result10 = tmp161(tmp162, obj16);
          }
          obj15.children = tmp163Result10;
          items51[2] = tmp163(tmp162, obj15);
          obj14.children = items51;
          return tmp161(tmp162, obj14);
        }
      }
    }
    if (null != tmp37) {
      if (!tmp128) {
        if (projectExists) {
          const obj20 = { style: tmp163Result16.contentBare, children: null };
          const items54 = [tmp163Result9, tmp163Result17];
          const obj21 = { style: null, children: null };
          const items55 = [,];
          ({ content: arr57[0], centered: arr57[1] } = tmp163Result16);
          obj21.style = items55;
          const obj22 = { style: tmp163Result16.externalAppPanel, children: null };
          const obj23 = { variant: "heading-lg/semibold", color: "text-default", children: tmp37.title };
          const items56 = [tmp163(intl(5925).Text, obj23)];
          const obj24 = { variant: "body-md/normal", color: "text-muted", children: tmp37.body };
          items56[1] = tmp163(intl(5925).Text, obj24);
          obj22.children = items56;
          obj21.children = tmp161(tmp162, obj22);
          items54[2] = tmp163(tmp162, obj21);
          obj20.children = items54;
        }
      }
    }
    if (!tmp128) {
      if (projectExists) {
        let obj25 = { style: tmp163Result16.contentBare, children: null };
        const items57 = [tmp163Result9, ,];
        const obj26 = { style: null, children: null };
        const items58 = [tmp163Result16.editor, animatedStyle];
        obj26.style = items58;
        const items59 = [tmp163Result17, ,];
        if (!tmp79) {
          const obj27 = { style: tmp163Result16.stage, children: null };
          const obj28 = { bare: tmp79, children: null };
          let tmp163Result11 = null;
          if (tmp77) {
            const obj29 = { style: tmp163Result16.centered, children: tmp163(stateFromStores1, {}) };
            tmp163Result11 = tmp163(tmp162, obj29);
          }
          const items60 = [tmp163Result11, ,];
          let tmp163Result12 = null;
          if (hasItem1) {
            tmp163Result12 = null;
            if (null != previewAppId) {
              const obj30 = {
                style: tmp86 ? tmp163Result16.pane : tmp163Result16.paneBackstage,
                pointerEvents: null,
                accessibilityElementsHidden: null,
                importantForAccessibility: null,
                children: null,
              };
              let str9 = "none";
              if (tmp87) {
                str9 = "auto";
              }
              obj30.pointerEvents = str9;
              obj30.accessibilityElementsHidden = !tmp87;
              let str10 = "no-hide-descendants";
              if (tmp87) {
                str10 = "auto";
              }
              obj30.importantForAccessibility = str10;
              const obj31 = {
                applicationId: previewAppId,
                projectId,
                frameSurface,
                launch: frameLaunchParams,
                onLoadEnd: null,
                visible: null,
                moved: null,
              };
              let tmp185;
              if ("loaded" !== tmp61) {
                if (tmp86) {
                  tmp185 = callback2;
                }
              }
              obj31.onLoadEnd = tmp185;
              if (tmp87) {
                tmp87 = !tmp54;
              }
              obj31.visible = tmp87;
              obj31.moved = "settled" === conjureMoveSettlingState;
              obj30.children = tmp163(intl(19576).PreviewFrame, obj31);
              tmp163Result12 = tmp163(tmp162, obj30);
            }
          }
          items60[1] = tmp163Result12;
          let tmp163Result13 = null;
          if (tmp76) {
            tmp163Result13 = null;
            if (null != previewAppId) {
              tmp163Result13 = null;
              if (!tmp86) {
                const obj32 = { style: tmp163Result16.pane, children: null };
                const obj33 = {
                  projectId,
                  previewApplicationId: previewAppId,
                  mode: activeMode,
                  availability,
                  frameSurface,
                  frameLaunchParams,
                  widgetApplicationId,
                  frameHostAvailable: tmp49,
                  botInstall: memo,
                  waitingForPreviewBot: tmp84,
                  moveSettling: conjureMoveSettlingState,
                };
                obj32.children = tmp163(tmp3(19576), obj33);
                tmp163Result13 = tmp163(tmp162, obj32);
              }
            }
          }
          items60[2] = tmp163Result13;
          obj28.children = items60;
          const items61 = [tmp161(intl(19504).InsetFrameCard, obj28), ,];
          let tmp163Result14 = null;
          if (tmp79) {
            const obj34 = { style: null, children: null };
            const items62 = [tmp163Result16.contentBare, isLoading.absoluteFill];
            obj34.style = items62;
            obj34.children = tmp163Result9;
            tmp163Result14 = tmp163(tmp162, obj34);
          }
          items61[1] = tmp163Result14;
          const obj35 = { projectId, hidden: null, onOpenChat: null };
          let tmp190 = tmp81;
          if (!tmp81) {
            tmp190 = !isFocused;
          }
          if (!tmp190) {
            tmp190 = !stateFromStores6;
          }
          obj35.hidden = tmp190;
          obj35.onOpenChat = callback5;
          items61[2] = tmp163(tmp3(19596), obj35, projectId);
          obj27.children = items61;
          let tmp161Result2 = tmp161(tmp162, obj27);
          const tmp3Result10 = tmp3(19596);
        } else {
          tmp161Result2 = null;
        }
        items59[1] = tmp161Result2;
        let tmp163Result15 = null;
        if (!tmp79) {
          tmp163Result15 = null;
          if (tmp76) {
            tmp163Result15 = null;
            if (memo1.length > 1) {
              const obj36 = { targets: memo1, activeTarget: memo2, projectName: null, onSelect: null };
              if (projectName == null) {
                projectName = "";
              }
              obj36.projectName = projectName;
              obj36.onSelect = callback1;
              tmp163Result15 = tmp163(tmp3(19598), obj36);
              const tmp3Result11 = tmp3(19598);
            }
          }
        }
        items59[2] = tmp163Result15;
        obj26.children = items59;
        items57[1] = tmp161(tmp3(1662).View, obj26);
        const obj37 = {
          projectId,
          guildId: null,
          progress: null,
          open: null,
          docked: null,
          top: null,
          onOpen: null,
          onClose: null,
          onRestingHeightChange: null,
          bar: null,
          children: null,
        };
        if (projectGuildId == null) {
          projectGuildId = guildId;
        }
        obj37.guildId = projectGuildId;
        obj37.progress = sharedValue;
        obj37.open = tmp54;
        obj37.docked = tmp79;
        obj37.top = sum;
        obj37.onOpen = callback5;
        obj37.onClose = callback6;
        obj37.onRestingHeightChange = tmp96;
        const obj38 = { projectId, onOpenMenu: callback14, onOpenChat: callback4 };
        obj37.bar = tmp163(tmp3(19609), obj38);
        const obj39 = { style: null, children: null };
        const items63 = [tmp163Result16.chatPane, animatedStyle1];
        obj39.style = items63;
        const obj40 = { value: tmp127.publishOptions, children: null };
        const obj41 = { value: projectId, children: null };
        const obj42 = {
          projectId,
          transcriptTopInset: tmp11,
          onRestoreVersion: callback8,
          hidden: !tmp81,
          composerRef: ref,
        };
        obj41.children = tmp163(tmp3(19616), obj42);
        obj40.children = tmp163(intl(11179).ConjureFileMentionProjectContext.Provider, obj41);
        obj39.children = tmp163(intl(11074).ConjurePublishActionContext.Provider, obj40);
        obj37.children = tmp163(tmp3(1662).View, obj39);
        items57[2] = tmp163(tmp3(19600), obj37);
        obj25.children = items57;
        const tmp3Result12 = tmp3(19600);
      }
    }
    const obj43 = { style: tmp163Result16.contentBare, children: null };
    const items64 = [tmp163Result9, tmp163Result17];
    const obj44 = { style: null, children: null };
    const items65 = [,];
    ({ content: arr67[0], centered: arr67[1] } = tmp163Result16);
    obj44.style = items65;
    const obj45 = { style: tmp163Result16.listError, children: null };
    const obj46 = { variant: "heading-lg/semibold", color: "text-default", children: null };
    intl = intl(1114).intl;
    stringResult = intl.string(tmp3(4499).Y2sGrh);
    obj46.children = stringResult;
    tmp163Result16 = tmp163(intl(5925).Text, obj46);
    obj45.children = tmp163Result16;
    tmp163Result9 = tmp163(tmp162, obj45);
    obj44.children = tmp163Result9;
    tmp163Result17 = tmp163(tmp162, obj44);
    items64[2] = tmp163Result17;
    obj43.children = items64;
    obj25 = obj43;
    const intlResult25 = intl(504);
  } else {
    if (!projectExists) {
      if (!tmp23) {
        if (tmp46 !== projectId) {
          let uk6jhJ = tmp3(4499).G1WwgK;
        }
        tmp154(uk6jhJ);
      }
    }
    uk6jhJ = tmp3(4499).uk6jhJ;
  }
}
