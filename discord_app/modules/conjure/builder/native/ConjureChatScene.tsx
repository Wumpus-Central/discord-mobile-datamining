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
import conjureAppInServer from "../../projects/conjureAppInServer.tsx";
import ConjurePreviewActionCreators from "../../preview/ConjurePreviewActionCreators.tsx";
import ConjureRemixSheet from "../../remix/native/ConjureRemixSheet.tsx";
import ConjureRemix from "../../remix/ConjureRemix.tsx";
import openConjureDestination from "../../destinations/openConjureDestination.native.tsx";
import useIsConjureProjectLiveDefault from "../../publish/useIsConjureProjectLive.tsx";
import openConjureShareSheetDefault from "../../share/native/openConjureShareSheet.tsx";
import useFrameBySurfaceDefault from "../../../frames/utils/useFrameBySurface.tsx";
import restartFrames from "../../../frames/native/restartFrames.tsx";
import ConjureGlobalScreenContextDefault from "ConjureGlobalScreenContext.tsx";
import useAnimatedKeyboardHeightDefault from "../../../keyboard/native/useAnimatedKeyboardHeight.tsx";
import useConjureExternalAppCopyDefault from "../../publish/useConjureExternalAppCopy.tsx";
import conjureStandaloneScenes from "conjureStandaloneScenes.tsx";
import conjurePreviewTargets from "../../preview/conjurePreviewTargets.tsx";
import useConjureNativePublishButtonDefault from "../../publish/native/useConjureNativePublishButton.tsx";
import ConjureSettingsSheet from "../../settings/native/ConjureSettingsSheet.tsx";
import ConjureHistorySheet from "../../history/native/ConjureHistorySheet.tsx";
import showConjureMoveProjectSheetDefault from "../../server_share/native/showConjureMoveProjectSheet.tsx";
import ConjureConnectToolSheet from "../../external_connections/native/ConjureConnectToolSheet.tsx";
import useConjureProjectLeaveDefault from "useConjureProjectLeave.tsx";
import useConjurePreviewMenuDefault from "../../preview/native/useConjurePreviewMenu.tsx";
import ConjureChatMoreSheet from "ConjureChatMoreSheet.tsx";
import canMakeConjureCopyDefault from "../../remix/canMakeConjureCopy.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";
import AppStateStore from "../../../../stores/native/AppStateStore.tsx";
import ConjureConnectionStore_mod from "../../connection/ConjureConnectionStore.tsx";
import ConjureLastIntegrationStatusStore from "../../projects/ConjureLastIntegrationStatusStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";
import ConjureLastPublishStatusStore from "../../publish/ConjureLastPublishStatusStore.tsx";
import ConjurePublishStatusStore from "../../publish/ConjurePublishStatusStore.tsx";

const require = globalThis.__r;
const ConjureRemixSheetDefault = ConjureRemixSheet;
const ConjureSettingsSheetDefault = ConjureSettingsSheet;
const ConjureHistorySheetDefault = ConjureHistorySheet;
const ConjureConnectToolSheetDefault = ConjureConnectToolSheet;
const ConjureChatMoreSheetDefault = ConjureChatMoreSheet;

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
({ ActivityIndicator: closure_6, View: metroImportDefault } = get_ActivityIndicator);
let ConjureConnectionStore = fn(7928);
({ closeConnection: closure_10, openConjureBuilder: closure_11 } = ConjureConnectionStore);
let ConjureConnectionStore = ConjureConnectionStore_mod;
const isLaunched = fn(5498).isLaunched;
const jsxProd = fn(21);
({ jsx: closure_18, Fragment: closure_19, jsxs: closure_20 } = jsxProd);
const createStyles = fn(5307);
let closure_21 = createStyles.createStyles((paddingBottom) => {
  const obj = {
    content: { flex: 1, paddingBottom },
    contentBare: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST },
    centered: null,
    listError: null,
    externalAppPanel: null,
    editor: null,
    stage: null,
    card: null,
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
  const obj5 = { alignItems: "center", gap: nativeDefault.space.PX_12 };
  obj.stage = { flex: 1, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4 };
  const obj6 = { flex: 1, paddingHorizontal: nativeDefault.space.PX_8, paddingVertical: nativeDefault.space.PX_4 };
  obj.card = {
    flex: 1,
    borderRadius: nativeDefault.radii.xl,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_SUBTLE,
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER,
    overflow: "hidden",
  };
  obj.pane = { flex: 1 };
  obj.chatPane = { flex: 1, paddingBottom };
  obj.paneBackstage = { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0 };
  return obj;
});
const PX_16 = nativeDefault.space.PX_16;
let closure_23 = {
  code: "(function ConjureChatSceneTsx1(e){let[scheduleOnRN,setChatKeyboardCover,safeAreaBottom]=this.__closure;scheduleOnRN(setChatKeyboardCover,Math.max(0,e.height-safeAreaBottom));})",
};
let closure_24 = {
  code: "(function ConjureChatSceneTsx2(){let[chatShown,botFaceShowing,sheetRestingHeight,keyboardHeight]=this.__closure;return{paddingBottom:chatShown||botFaceShowing?sheetRestingHeight:Math.max(keyboardHeight.get(),sheetRestingHeight)};})",
};
let closure_25 = {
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
  let callback1;
  c24 = undefined;
  let ref;
  c26 = undefined;
  closure_27 = undefined;
  let canAnnotate;
  c29 = undefined;
  let result1;
  c31 = undefined;
  c32 = undefined;
  let sharedValue;
  let callback5;
  let canShare;
  let stateFromStores6;
  let stateFromStores7;
  projectGuildId = undefined;
  let callback7;
  let memo4;
  let callback8;
  let callback9;
  let callback10;
  let callback11;
  closure_45 = undefined;
  let callback12;
  let callback13;
  let conjureDebugPaneEnabled;
  let isConjureMcpUiEnabled;
  let callback14;
  let customId;
  closure_52 = undefined;
  let callback15;
  onExit = undefined;
  let callback16;
  let callback17;
  let stateFromStores8;
  let preview;
  let conjureRemoveTarget;
  closure_61 = undefined;
  closure_62 = undefined;
  let isFocused;
  let stateFromStores9;
  closure_65 = undefined;
  let intl = _require;
  let stringResult = dependencyMap;
  ({ entryPoint, onExit } = guildId);
  const navigation = require("useNavigation").useNavigation();
  const context = previewAppId.useContext(ConjureGlobalScreenContextDefault);
  asyncGeneratorStep = tmp5;
  let obj = require("useNavigation");
  ({ top, bottom } = useSafeAreaInsetsDefault());
  let tmp175Result16 = closure_21(bottom);
  const tmp8 = useAnimatedKeyboardHeightDefault();
  let tmp6 = useSafeAreaInsetsDefault();
  [tmp11, tmp12] = stateFromStores(previewAppId.useState(0), 2);
  const tmp10 = stateFromStores(previewAppId.useState(0), 2);
  items = [callback1, require("../../../../../_runtime/metro/01712__.js").scheduleOnRN, tmp12, bottom];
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
  const items3 = [frameSurfaceOptions];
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
  const trackConjureBuilderOpened = intl(19171).useTrackConjureBuilderOpened(projectId, entryPoint);
  const intlResult1 = intl(19171);
  const items5 = [frameSurfaceOptions];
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
  const items7 = [frameSurfaceOptions];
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
  const items9 = [frameSurfaceOptions];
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
  const items11 = [frameSurfaceOptions, frameSurface];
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
  isLoading = intl(7732).useApplication(previewAppId).isLoading;
  const intlResult6 = intl(7732);
  const items13 = [appChannel];
  const items14 = [projectId];
  const stateFromStores3 = intl(504).useStateFromStores(
    items13,
    () => ConjurePublishStatusStore.getPublishStatus(c1),
    items14,
  );
  const intlResult7 = intl(504);
  const items15 = [setFrameSurface];
  const items16 = [projectId];
  const stateFromStores4 = intl(504).useStateFromStores(
    items15,
    () => ConjureLastPublishStatusStore.getPublishStatus(c1),
    items16,
  );
  const intlResult8 = intl(504);
  const fallbackConjurePublishStatus = intl(10923).resolveFallbackConjurePublishStatus(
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
  let publishState;
  if (stateFromStores3 != null) {
    publishState = stateFromStores3.publishState;
  }
  if (publishState == null) {
    let publishState1;
    if (stateFromStores4 != null) {
      publishState1 = stateFromStores4.publishState;
    }
    publishState = publishState1;
  }
  if (publishState == null) {
    publishState = null;
  }
  const intlResult9 = intl(10923);
  const items17 = [setMode];
  const items18 = [projectId];
  const stateFromStores5 = intl(504).useStateFromStores(
    items17,
    () => {
      const connState = ConjureConnectionStore.getConnState(c1);
      let tmp2 = "failed" === connState;
      if (!tmp2) {
        tmp2 = "closed" === connState;
      }
      return tmp2;
    },
    items18,
  );
  const tmp41 = useConjureExternalAppCopyDefault(projectId);
  const intlResult10 = intl(504);
  const tmp39 = setMode;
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
  const conjurePreviewMode = intl(19173).useConjurePreviewMode(obj5);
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
  const intlResult11 = intl(19173);
  const conjurePreviewModeRequests = intl(15276).useConjurePreviewModeRequests(projectId, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const intlResult12 = intl(15276);
  const conjureTraceRequests = intl(19175).useConjureTraceRequests(projectId, () =>
    _undefined.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, { projectId }),
  );
  const intlResult13 = intl(19175);
  [tmp50, c20] = stateFromStores(previewAppId.useState(null), 2);
  const tmp9Result8 = stateFromStores(previewAppId.useState(null), 2);
  closure_21 = tmp9Result8[1];
  const items19 = [projectId, null != context, stateFromStores1];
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
  }, items19);
  const tmp53 = null != previewAppId && null != getURLForApplicationDefault(previewAppId);
  const items20 = [projectId, guildId];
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
          return { value: "JSON", done: "JSON" };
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
              const obj6 = { value: tmp4(19177).retryConjurePreviewBot(v1, tmp4), done: false };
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
              const obj = v1(6017);
              obj8.text = tmp4(19177).conjurePreviewBotInstallFailedMessage(closure_128_1, closure_128_0);
              obj.open("CONJURE_PREVIEW_BOT_INSTALL_FAILED", obj8);
              const obj3 = tmp4(19177);
            }
            dependencyMap = 3;
            return { value: "JSON", done: "JSON" };
          }
        } catch (tmp17) {
          dependencyMap = tmp;
          throw tmp17;
        }
      }
    }),
    items20,
  );
  const items21 = [stateFromStores];
  callback1 = obj2.useCallback(() => {
    if (null != stateFromStores) {
      const obj2 = { type: "bot_dm", botUserId: null };
      const obj = openConjureDestination;
      obj2.botUserId = conjureAppInServer.conjureProductionBotUserId(tmp);
      const result = obj.openConjureDestination(obj2);
    }
  }, items21);
  const tmp55 = asyncGeneratorStep;
  const tmp9Result = stateFromStores(previewAppId.useState(null), 2);
  [tmp59, tmp60] = stateFromStores(previewAppId.useState(false), 2);
  c24 = tmp60;
  ref = obj2.useRef(null);
  const tmp9Result9 = stateFromStores(previewAppId.useState(false), 2);
  [tmp63, tmp64] = stateFromStores(previewAppId.useState(false), 2);
  let tmp65 = null;
  if (null != stateFromStores2) {
    tmp65 = tmp54;
  }
  const tmp9Result10 = stateFromStores(previewAppId.useState(false), 2);
  [tmp67, tmp68] = stateFromStores(previewAppId.useState(tmp65), 2);
  const tmp9Result12 = stateFromStores(previewAppId.useState(projectId), 2);
  if (tmp9Result12[0] !== projectId) {
    tmp9Result12[1](projectId);
    tmp60(false);
    tmp64(false);
    tmp68(null);
  }
  let tmp74 = 0 === availability.modes.length;
  if (tmp74) {
    let tmp75 = "automod" === surface;
    if (!tmp75) {
      let tmp76 = null == surface;
      if (tmp76) {
        let hasItem;
        if (stateFromStores != null) {
          const preview_supported_surfaces = stateFromStores.preview_supported_surfaces;
          if (preview_supported_surfaces != null) {
            hasItem = preview_supported_surfaces.includes(intl(5487).ConjureSupportedSurface.AUTOMOD);
          }
        }
        tmp76 = true === hasItem;
      }
      tmp75 = tmp76;
    }
    tmp74 = tmp75;
  }
  let tmp79 = tmp54;
  if (true === preview_ready) {
    tmp79 = null != previewAppId;
  }
  if (tmp79) {
    tmp79 = !isResolving;
  }
  if (tmp79) {
    tmp79 = tmp78;
  }
  let tmp80 = null == stateFromStores2 && tmp9Result8[0] !== projectId;
  if (!tmp80) {
    let tmp81 = tmp54;
    if (tmp54) {
      tmp81 = null != previewAppId;
    }
    if (tmp81) {
      tmp81 = isResolving;
    }
    tmp80 = tmp81;
  }
  let tmp82 = !tmp79;
  if (!tmp79) {
    tmp82 = !tmp80;
  }
  let tmp83 = tmp82;
  if (!tmp82) {
    tmp83 = tmp59;
  }
  c26 = tmp83;
  tmp78 = availability.modes.length > 0 || tmp74;
  const tmp9Result11 = stateFromStores(previewAppId.useState(tmp65), 2);
  const conjureAgentNeedsPreview = intl(19178).useConjureAgentNeedsPreview(projectId);
  const intlResult14 = intl(19178);
  const conjureMoveSettlingState = intl(10933).useConjureMoveSettlingState(projectId);
  let tmp86 = tmp3(19177)(stateFromStores, stateFromStores2, activeMode);
  closure_27 = tmp86;
  let hasItem1 = tmp79;
  if (tmp79) {
    hasItem1 = tmp53;
  }
  if (hasItem1) {
    let modes = availability.modes;
    hasItem1 = modes.includes("frame");
  }
  if (hasItem1) {
    hasItem1 = "settling" !== conjureMoveSettlingState;
  }
  if (hasItem1) {
    hasItem1 = !tmp86;
  }
  let tmp88 = hasItem1;
  if (hasItem1) {
    tmp88 = "frame" === activeMode;
  }
  canAnnotate = tmp88;
  if (hasItem1) {
    let tmp89 = tmp63;
    if (!tmp63) {
      tmp89 = tmp88;
    }
    if (!tmp89) {
      tmp89 = conjureAgentNeedsPreview;
    }
    hasItem1 = tmp89;
  }
  let tmp90 = hasItem1;
  if (hasItem1) {
    tmp90 = !tmp63;
  }
  if (tmp90) {
    tmp64(true);
  }
  const modes2 = availability.modes;
  let hasItem2 = modes2.includes("frame");
  if (!hasItem2) {
    let hasItem3;
    if (stateFromStores != null) {
      const preview_supported_surfaces2 = stateFromStores.preview_supported_surfaces;
      if (preview_supported_surfaces2 != null) {
        hasItem3 = preview_supported_surfaces2.includes(intl(5487).ConjureSupportedSurface.OVERLAY);
      }
    }
    hasItem2 = true === hasItem3;
  }
  const intlResult15 = intl(10933);
  let obj6 = { installScope: install_scope, previewReady: true === preview_ready, integrationInstalled: null };
  let prop3;
  if (stateFromStores2 != null) {
    prop3 = stateFromStores2.integration_installed;
  }
  if (prop3 == null) {
    prop3 = null;
  }
  obj6.integrationInstalled = prop3;
  let result = intl(10938).previewBotInstallBlocksMode(activeMode, obj6);
  c29 = result;
  result1 = null != stateFromStores;
  if (result1) {
    let obj7 = {
      installScope: install_scope,
      previewReady: tmp54,
      publishState,
      hasFrame: hasItem2,
      usesPreviewApp: null,
    };
    const intlResult17 = intl(10938);
    obj7.usesPreviewApp = intl(5487).usesPreviewApp(stateFromStores);
    result1 = intlResult17.previewBotReleasedForLiveApp(activeMode, obj7);
    const intlResult18 = intl(5487);
  }
  let usesPreviewAppResult = result;
  if (result) {
    usesPreviewAppResult = !result1;
  }
  if (usesPreviewAppResult) {
    usesPreviewAppResult = !hasItem2;
  }
  if (usesPreviewAppResult) {
    usesPreviewAppResult = null != stateFromStores;
  }
  if (usesPreviewAppResult) {
    usesPreviewAppResult = intl(5487).usesPreviewApp(stateFromStores);
    const intlResult19 = intl(5487);
  }
  if (usesPreviewAppResult) {
    const supported_surfaces = stateFromStores.supported_surfaces;
    let num;
    if (supported_surfaces != null) {
      num = supported_surfaces.length;
    }
    if (num == null) {
      num = 0;
    }
    usesPreviewAppResult = num > 0;
  }
  if (usesPreviewAppResult) {
    usesPreviewAppResult = null == publishState;
  }
  if (usesPreviewAppResult) {
    usesPreviewAppResult = !stateFromStores5;
  }
  c31 = usesPreviewAppResult;
  const items22 = [tmp86, result, result1, onAddBot, isLoading, usesPreviewAppResult];
  const items23 = [result1, callback1];
  const memo = obj2.useMemo(() => {
    let tmp = null;
    if (c29) {
      tmp = null;
      if (!result1) {
        tmp = null;
        if (!c31) {
          const obj = { onAddBot, loading: null };
          let tmp5 = isLoading;
          if (!isLoading) {
            tmp5 = closure_27;
          }
          obj.loading = tmp5;
          tmp = obj;
        }
      }
    }
    return tmp;
  }, items22);
  const memo1 = obj2.useMemo(() => {
    let tmp = null;
    if (result1) {
      const obj = { onOpenBotDm: callback1 };
      tmp = obj;
    }
    return tmp;
  }, items23);
  const intlResult16 = intl(10938);
  [tmp101, tmp102] = stateFromStores(previewAppId.useState(0), 2);
  const tmp9Result13 = stateFromStores(previewAppId.useState(0), 2);
  const items24 = [c24, tmp83, , ,];
  let tmp103 = tmp79;
  if (tmp79) {
    tmp103 = "bot" === activeMode;
  }
  items24[2] = tmp103;
  items24[3] = tmp101;
  items24[4] = tmp8;
  [tmp104, tmp105, tmp106, tmp107, tmp108] = items24;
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
  const items25 = [tmp105, tmp106, tmp107, tmp108];
  ConjureChatSceneTsx2.__closure = items25;
  ConjureChatSceneTsx2.__workletHash = 8744494359972;
  ConjureChatSceneTsx2.__initData = tmp104;
  const animatedStyle = intl(1659).useAnimatedStyle(ConjureChatSceneTsx2);
  const intlResult20 = intl(1659);
  const items26 = [ref, tmp83, tmp8, bottom];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp110, tmp111, tmp112, tmp113] = items26;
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
  const items27 = [tmp111, tmp112, tmp113];
  ConjureChatSceneTsx3.__closure = items27;
  ConjureChatSceneTsx3.__workletHash = 17093540483902;
  ConjureChatSceneTsx3.__initData = tmp110;
  const items28 = [availability.modes, frameSurfaceOptions, previewAppChannels, views1];
  const animatedStyle1 = intl(1659).useAnimatedStyle(ConjureChatSceneTsx3);
  const memo2 = obj2.useMemo(
    () => conjurePreviewTargets.previewTargets(availability.modes, frameSurfaceOptions, previewAppChannels, views1),
    items28,
  );
  const items29 = [activeMode, frameSurface, appChannel, view];
  const items30 = [setAppChannel, setFrameSurface, setMode, setView];
  const memo3 = obj2.useMemo(
    () => conjurePreviewTargets.activePreviewTarget(activeMode, frameSurface, appChannel, view),
    items29,
  );
  let first = availability.modes[0];
  let tmp118 = null != stateFromStores2;
  const callback2 = obj2.useCallback(
    (mode) => conjurePreviewTargets.selectPreviewTarget(mode, setMode, setFrameSurface, setAppChannel, setView),
    items30,
  );
  if (tmp118) {
    tmp118 = tmp54 !== tmp67;
  }
  if (tmp118) {
    let tmp119 = false === tmp67 && tmp54;
    if (tmp119) {
      tmp119 = null != first || tmp74;
      const tmp120 = null != first || tmp74;
    }
    if (tmp119) {
      if (null != first) {
        setMode(first);
      }
      tmp60(false);
    }
    tmp68(tmp54);
  }
  const intlResult21 = intl(1659);
  [tmp125, c32] = stateFromStores(previewAppId.useState(top + intl(19181).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  const callback3 = obj2.useCallback((nativeEvent) => _undefined3(nativeEvent.nativeEvent.layout.height), []);
  if (!tmp82) {
    const sum = top + onAddBot;
  }
  const tmp9Result14 = stateFromStores(previewAppId.useState(top + intl(19181).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  let num2 = 0;
  if (tmp83) {
    num2 = 1;
  }
  sharedValue = intl(1659).useSharedValue(num2);
  const items31 = [tmp83, sharedValue];
  const effect1 = obj2.useEffect(() => {
    let num = 0;
    if (c26) {
      num = 1;
    }
    const result = sharedValue.set(spring_spring.withSpring(num, springPresets.springStandard));
  }, items31);
  const callback4 = obj2.useCallback(() => {
    _undefined2(true);
    const current = ref.current;
    if (current != null) {
      current.focus();
    }
  }, []);
  callback5 = obj2.useCallback(() => _undefined2(true), []);
  const items32 = [previewAppId];
  const callback6 = obj2.useCallback(() => _undefined2(false), []);
  const layoutEffect = obj2.useLayoutEffect(() => {
    if (null != previewAppId) {
      const result = ConjurePreviewActionCreators.setBuilderPreviewApplicationId(tmp);
      return () => currentGuildId(_undefined[46]).setBuilderPreviewApplicationId(null);
    }
  }, items32);
  const items33 = [previewAppId];
  const effect2 = obj2.useEffect(() => (null != previewAppId ? () => c1(c2[47])(previewAppId) : undefined), items33);
  const tmp135 = useConjureNativePublishButtonDefault(projectId, guildId);
  const intlResult22 = intl(1659);
  canShare = tmp3(19189)(projectId).canShare;
  const tmp136 = useIsConjureProjectLiveDefault(stateFromStores);
  const items34 = [previewAppChannels];
  stateFromStores6 = intl(504).useStateFromStores(items34, () => {
    const currentUser = previewAppChannels.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const intlResult23 = intl(504);
  const items35 = [tmp39];
  const items36 = [projectId, stateFromStores6];
  stateFromStores7 = intl(504).useStateFromStores(
    items35,
    () => ConjureConnectionStore.isAccessRefused(c1, stateFromStores6),
    items36,
  );
  if (projectGuildId == null) {
    projectGuildId = guildId;
  }
  const items37 = [callback5, projectId, projectGuildId];
  callback7 = obj2.useCallback(() => {
    const obj2 = {
      content: collapsedCategories(ConjureSettingsSheetDefault, {
        projectId,
        guildId: projectGuildId,
        isPreview: true,
        onOpenChat: callback5,
      }),
      key: ConjureSettingsSheet.CONJURE_SETTINGS_SHEET_KEY,
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items37);
  const items38 = [guildId, navigation, null != context];
  memo4 = obj2.useMemo(() => {
    if (closure_3) {
      function openHere(projectId) {
        _undefined.push(closure_0(dependencyMap[31]).ConjureScreenScenes.CHAT, { projectId, entryPoint: "remix" });
      }
    } else {
      openHere = conjureStandaloneScenes.projectOpener(closure_0, (id) =>
        closure_0(dependencyMap[31]).pushServerProjectScreen(currentGuildId, id, "remix"),
      );
    }
    return openHere;
  }, items38);
  const items39 = [guildId, memo4, stateFromStores];
  callback8 = obj2.useCallback(() => {
    if (null != stateFromStores) {
      const obj2 = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: null };
      const obj3 = { project: tmp, currentGuildId, onRemixed: memo4 };
      obj2.content = collapsedCategories(ConjureRemixSheetDefault, obj3);
      ActionSheetActionCreators.showActionSheet(obj2);
    }
  }, items39);
  const items40 = [callback8, projectId];
  callback9 = obj2.useCallback(() => showConjureMoveProjectSheetDefault({ projectId, onMakeCopy: callback8 }), items40);
  const items41 = [projectId];
  callback10 = obj2.useCallback(() => openConjureShareSheetDefault({ projectId }), items41);
  const items42 = [projectId];
  callback11 = obj2.useCallback(() => {
    const obj2 = {
      key: ConjureConnectToolSheet.CONJURE_CONNECT_TOOL_SHEET_KEY,
      content: collapsedCategories(ConjureConnectToolSheetDefault, { projectId }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items42);
  closure_45 = obj2.useRef(false);
  _require = tmp55(function* (arg0) {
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
        const intl2 = currentGuildId(1113).intl;
        obj8.text = intl2.string(projectId(4443).qqlUiW);
        obj8.icon = currentGuildId(17330).UndoIcon;
        projectId(6017).open("CONJURE_VERSION_RESTORING", obj8);
        c5 = 2;
        projectId(6017);
        c6 = 4;
        c7 = 1;
        return { value: currentGuildId(19256).restoreSourceHistoryEntry(closure_1, closure_130_0.sha), done: false };
      }
    } else if (2 === tmp8) {
      c5 = 0;
      ref.current = false;
      throw closure_4;
    } else if (3 === tmp8) {
      const intl = currentGuildId(1113).intl;
      currentGuildId(6016).presentError(intl.string(projectId(4443)["PSdo+w"]));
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
          const intl3 = currentGuildId(1113).intl;
          const obj16 = { title: null };
          obj16.title = currentGuildId(19253).versionTitle(closure_130_0.subject).short;
          obj13.text = intl3.formatToPlainString(projectId(4443).Z4n6LX, obj16);
          obj13.icon = currentGuildId(17330).UndoIcon;
          projectId(6017).open("CONJURE_VERSION_RESTORED", obj13);
          currentGuildId(19253);
          projectId(6017);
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
          currentGuildId(6016).presentError(closure_130_2);
          currentGuildId(6016);
        }
      }
      c5 = 0;
      ref.current = false;
    }
    yield closure_0(19261).rewindDataAfterVersionRestore(closure_1, closure_130_1);
    closure_3 = tmp4;
    closure_130_0 = currentGuildId;
    let tmp57 = closure_1;
    if (closure_1 === undefined) {
      tmp57 = null;
    }
    closure_130_1 = tmp57;
    return "formatToPlainString";
  });
  const items43 = [projectId];
  callback12 = obj2.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items43);
  const items44 = [callback12, projectId];
  callback13 = obj2.useCallback(() => {
    const obj2 = {
      key: ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY,
      content: collapsedCategories(ConjureHistorySheetDefault, { projectId, onRestoreVersion: callback12 }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items44);
  const intlResult24 = intl(504);
  conjureDebugPaneEnabled = intl(19299).useConjureDebugPaneEnabled();
  const intlResult25 = intl(19299);
  isConjureMcpUiEnabled = intl(19300).useIsConjureMcpUiEnabled("ConjureChatScene");
  const items45 = [navigation, projectId];
  callback14 = obj2.useCallback(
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
  const tmp152 = setAppChannel(useFrameBySurfaceDefault(previewAppId, memo5));
  closure_52 = tmp152;
  const items47 = [previewAppId];
  callback15 = obj2.useCallback(() => {
    if (null != previewAppId) {
      restartFrames.restartAppFrames(tmp);
    }
  }, items47);
  const intlResult26 = intl(19300);
  intl(1507).useRoute().key;
  const intlResult27 = intl(1507);
  let tmp154;
  if (
    intlResult28.useNavigationState((arg0) => {
      const first = arg0.routes[0];
      key = undefined;
      if (first != null) {
        key = first.key;
      }
      return key === key;
    })
  ) {
    tmp154 = onExit;
  }
  onExit = tmp154;
  const items48 = [tmp154, navigation];
  callback16 = obj2.useCallback(() => {
    if (null != onExit) {
      tmp();
    } else {
      _undefined.goBack();
    }
  }, items48);
  const items49 = [callback16, projectId];
  callback17 = obj2.useCallback(() => {
    refs(c1);
    callback16();
  }, items49);
  intlResult28 = intl(1507);
  const items50 = [frameSurfaceOptions];
  const items51 = [projectId];
  stateFromStores8 = intl(504).useStateFromStores(items50, () => ConjureProjectStore.isProjectDeleting(c1), items51);
  const items52 = [stateFromStores8, callback17, projectId, null != context, navigation];
  const effect3 = obj2.useEffect(() => {
    let tmp = stateFromStores8;
    if (stateFromStores8) {
      let tmp5 = null;
      if (closure_3) {
        tmp5 = c2;
      }
      tmp = isShowingProject(c1, tmp5);
    }
    if (tmp) {
      callback17();
    }
  }, items52);
  let obj8 = { projectId, home: null, isShowing: null, onBack: null, onClose: null };
  let tmp160 = null;
  const intlResult29 = intl(504);
  if (null == context) {
    tmp160 = guildId;
  }
  obj8.home = tmp160;
  obj8.isShowing = function isShowing() {
    let tmp3 = null;
    if (closure_3) {
      tmp3 = c2;
    }
    return isShowingProject(c1, tmp3);
  };
  obj8.onBack = callback16;
  obj8.onClose = callback17;
  useConjureProjectLeaveDefault(obj8);
  const obj9 = { projectId, refreshApplicationId: null };
  const modes3 = availability.modes;
  const tmp3Result = useConjureProjectLeaveDefault;
  let tmp163 = null;
  if (modes3.includes("widget")) {
    tmp163 = null;
    if ("available" === availability.profileState) {
      tmp163 = widgetApplicationId;
    }
  }
  obj9.refreshApplicationId = tmp163;
  const tmp3Result1Result = useConjurePreviewMenuDefault(obj9);
  preview = tmp3Result1Result;
  const tmp3Result9 = useConjurePreviewMenuDefault;
  conjureRemoveTarget = intl(12616).useConjureRemoveTarget(projectId);
  const intlResult30 = intl(12616);
  const conjureAdminUnpublishLookup = intl(19305).useConjureAdminUnpublishLookup(projectId);
  const effect4 = obj2.useEffect(
    () => () => projectId(5735).hideActionSheet(currentGuildId(19306).CONJURE_CHAT_MORE_SHEET_KEY),
    [],
  );
  const tmp168 = null != stateFromStores && canMakeConjureCopyDefault(stateFromStores, tmp136, tmp41);
  closure_61 = tmp168;
  const items53 = [
    stateFromStores7,
    tmp168,
    canShare,
    conjureDebugPaneEnabled,
    tmp88,
    callback11,
    callback14,
    callback13,
    callback9,
    callback8,
    callback7,
    callback10,
    callback15,
    isConjureMcpUiEnabled,
    tmp152,
    tmp3Result1Result,
    stateFromStores,
    conjureRemoveTarget,
  ];
  const callback18 = obj2.useCallback(() => {
    if (null != stateFromStores) {
      const obj2 = { key: ConjureChatMoreSheet.CONJURE_CHAT_MORE_SHEET_KEY, content: null };
      const obj3 = {
        project: tmp,
        removeTarget: conjureRemoveTarget,
        canAnnotate,
        onOpenSettings: null,
        onShare: null,
        onRefresh: null,
        onHistory: null,
        onMakeCopy: null,
        onMove: null,
        onDebug: null,
        onConnectTool: null,
        preview: null,
      };
      let tmp2;
      const obj = ActionSheetActionCreators;
      if (!stateFromStores7) {
        tmp2 = callback7;
      }
      obj3.onOpenSettings = tmp2;
      let tmp4;
      if (canShare) {
        tmp4 = callback10;
      }
      obj3.onShare = tmp4;
      let tmp6;
      if (closure_52) {
        tmp6 = callback15;
      }
      obj3.onRefresh = tmp6;
      obj3.onHistory = callback13;
      let tmp9;
      if (closure_61) {
        tmp9 = callback8;
      }
      obj3.onMakeCopy = tmp9;
      obj3.onMove = callback9;
      let tmp12;
      if (conjureDebugPaneEnabled) {
        tmp12 = callback14;
      }
      obj3.onDebug = tmp12;
      let tmp14;
      if (isConjureMcpUiEnabled) {
        tmp14 = callback11;
      }
      obj3.onConnectTool = tmp14;
      obj3.preview = preview;
      obj2.content = collapsedCategories(ConjureChatMoreSheetDefault, obj3);
      obj.showActionSheet(obj2);
    }
  }, items53);
  if (projectName != null) {
    let tmp172 = tmp59;
    if (tmp59) {
      tmp172 = !tmp82;
    }
    closure_62 = tmp172;
    const items54 = [tmp154, tmp172];
    const obj10 = { onLayout: callback3, children: null };
    const obj11 = {
      onBackPress: obj2.useCallback(() => {
        if (closure_62) {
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
      }, items54),
    };
    const items55 = [view(closure_27, obj11)];
    const obj12 = { onClose: callback16, title: null, actions: null };
    let tmp179 = null;
    const tmp3Result10 = tmp3(19181);
    if (projectExists) {
      tmp179 = null;
      if (!stateFromStores7) {
        tmp179 = stateFromStores;
      }
    }
    let obj13 = { project: tmp179, title: projectName, onPressIcon: callback7 };
    obj12.title = view(tmp3(19316), obj13);
    let tmp173Result = null;
    if (projectExists) {
      if (projectExists) {
        if (!stateFromStores7) {
          if (null == tmp41) {
            let tmp175Result9 = null;
          }
          const items56 = [tmp175Result9];
          let tmp175Result = null;
          if (null == tmp41) {
            const obj14 = { projectId, button: tmp135 };
            tmp175Result = tmp175(tmp3(19317), obj14);
          }
          const obj15 = { children: null };
          items56[1] = tmp175Result;
          obj15.children = items56;
          tmp173Result = tmp173(tmp181, obj15);
        }
      }
      let obj16 = { IconComponent: intl(7979).MoreHorizontalIcon, onPress: callback18, accessibilityLabel: null };
      let intl2 = intl(1113).intl;
      obj16.accessibilityLabel = intl2.string(intl(1113).t["UKOtz+"]);
      tmp175Result9 = tmp175(tmp3(19182), obj16);
      const tmp3Result12 = tmp3(19182);
    }
    obj12.actions = tmp173Result;
    items55[1] = view(tmp3Result10, obj12);
    obj10.children = items55;
    let tmp173Result3 = tmp173(tmp174, obj10);
    let tmp175Result10 = null;
    if (tmp3(9177)()) {
      tmp175Result10 = tmp175(tmp3(10692), { absolute: true, mix: true });
    }
    const tmp3Result11 = tmp3(19316);
    isFocused = intl(1507).useIsFocused();
    const intlResult32 = intl(1507);
    const items57 = [views1];
    stateFromStores9 = intl(504).useStateFromStores(items57, () => "active" === views1.getState(), []);
    const items58 = [stateFromStores9, isFocused, projectId];
    const effect5 = obj2.useEffect(() => {
      if (isFocused) {
        if (stateFromStores9) {
          return closure_2_11(c1);
        }
      }
    }, items58);
    let routeFocused;
    if (context != null) {
      routeFocused = context.routeFocused;
    }
    closure_65 = tmp192;
    const items59 = [true === routeFocused && isFocused, projectId];
    const effect6 = obj2.useEffect(() => {
      if (closure_65) {
        const globalChatProject = ConjureActionCreators.selectGlobalChatProject(c1);
        return () => closure_0(c2[23]).clearGlobalChatProject(projectId);
      }
    }, items59);
    const items60 = [guildId, projectId, tmp5];
    const effect7 = obj2.useEffect(() => {
      if (!closure_3) {
        const result = ConjureActionCreators.setSelectedProjectForGuild(closure_0, c1);
        return () => closure_0(c2[23]).setSelectedProjectForGuild(currentGuildId, null);
      }
    }, items60);
    if (!projectExists) {
      if (tmp50 !== projectId) {
        if (!stateFromStores7) {
          const obj17 = { style: tmp175Result16.contentBare, children: null };
          const items61 = [tmp175Result10, tmp173Result3];
          const obj18 = { style: null, children: null };
          const items62 = [,];
          ({ content: arr65[0], centered: arr65[1] } = tmp175Result16);
          obj18.style = items62;
          if (tmp23) {
            let tmp175Result11 = tmp175(stateFromStores1, {});
          } else {
            const obj19 = { style: tmp175Result16.listError, children: null };
            const obj20 = { variant: "heading-lg/semibold", color: "text-default", children: null };
            let intl3 = intl(1113).intl;
            obj20.children = intl3.string(tmp3(4443).G1WwgK);
            const items63 = [tmp175(intl(5826).Text, obj20), ,];
            const obj21 = { variant: "body-md/normal", color: "text-muted", children: null };
            const intl4 = intl(1113).intl;
            obj21.children = intl4.string(tmp3(4443).fINulo);
            items63[1] = tmp175(intl(5826).Text, obj21);
            const obj22 = { variant: "secondary", size: "sm", text: null, onPress: null };
            const intl5 = intl(1113).intl;
            obj22.text = intl5.string(tmp3(4443)["WFJ/vb"]);
            obj22.onPress = function onPress() {
              const obj = ConjureActionCreators;
              if (closure_3) {
                let missingConjureProjectNow = obj.fetchMissingConjureProjectNow(c1);
              } else {
                missingConjureProjectNow = obj.listGuildProjects(closure_0);
              }
              return missingConjureProjectNow;
            };
            items63[2] = tmp175(intl(5840).Button, obj22);
            obj19.children = items63;
            tmp175Result11 = tmp173(tmp174, obj19);
          }
          obj18.children = tmp175Result11;
          items61[2] = tmp175(tmp174, obj18);
          obj17.children = items61;
          return tmp173(tmp174, obj17);
        }
      }
    }
    if (null != tmp41) {
      if (!stateFromStores7) {
        if (projectExists) {
          const obj23 = { style: tmp175Result16.contentBare, children: null };
          const items64 = [tmp175Result10, tmp173Result3];
          const obj24 = { style: null, children: null };
          const items65 = [,];
          ({ content: arr68[0], centered: arr68[1] } = tmp175Result16);
          obj24.style = items65;
          const obj25 = { style: tmp175Result16.externalAppPanel, children: null };
          const obj26 = { variant: "heading-lg/semibold", color: "text-default", children: tmp41.title };
          const items66 = [tmp175(intl(5826).Text, obj26)];
          const obj27 = { variant: "body-md/normal", color: "text-muted", children: tmp41.body };
          items66[1] = tmp175(intl(5826).Text, obj27);
          obj25.children = items66;
          obj24.children = tmp173(tmp174, obj25);
          items64[2] = tmp175(tmp174, obj24);
          obj23.children = items64;
        }
      }
    }
    if (!stateFromStores7) {
      if (projectExists) {
        let obj28 = { style: tmp175Result16.contentBare, children: null };
        const items67 = [tmp175Result10, ,];
        const obj29 = { style: null, children: null };
        const items68 = [tmp175Result16.editor, animatedStyle];
        obj29.style = items68;
        const items69 = [tmp173Result3, ,];
        let tmp173Result4 = null;
        if (!tmp82) {
          const obj30 = { style: tmp175Result16.stage, children: null };
          const obj31 = { style: tmp175Result16.card, children: null };
          let tmp175Result12 = null;
          if (tmp80) {
            const obj32 = { style: tmp175Result16.centered, children: tmp175(stateFromStores1, {}) };
            tmp175Result12 = tmp175(tmp174, obj32);
          }
          const items70 = [tmp175Result12, ,];
          let tmp175Result13 = null;
          if (hasItem1) {
            tmp175Result13 = null;
            if (null != previewAppId) {
              const obj33 = {
                style: tmp88 ? tmp175Result16.pane : tmp175Result16.paneBackstage,
                pointerEvents: null,
                accessibilityElementsHidden: null,
                importantForAccessibility: null,
                children: null,
              };
              let str7 = "none";
              if (tmp88) {
                str7 = "auto";
              }
              obj33.pointerEvents = str7;
              obj33.accessibilityElementsHidden = !tmp88;
              let str8 = "no-hide-descendants";
              if (tmp88) {
                str8 = "auto";
              }
              obj33.importantForAccessibility = str8;
              const obj34 = {
                applicationId: previewAppId,
                projectId,
                frameSurface,
                launch: frameLaunchParams,
                visible: null,
                moved: null,
              };
              let tmp201 = tmp88;
              if (tmp88) {
                tmp201 = !tmp59;
              }
              obj34.visible = tmp201;
              obj34.moved = "settled" === conjureMoveSettlingState;
              obj33.children = tmp175(intl(19338).PreviewFrame, obj34);
              tmp175Result13 = tmp175(tmp174, obj33);
            }
          }
          items70[1] = tmp175Result13;
          let tmp175Result14 = null;
          if (tmp79) {
            tmp175Result14 = null;
            if (null != previewAppId) {
              tmp175Result14 = null;
              if (!tmp88) {
                const obj35 = { style: tmp175Result16.pane, children: null };
                const obj36 = {
                  projectId,
                  previewApplicationId: previewAppId,
                  mode: activeMode,
                  availability,
                  frameSurface,
                  frameLaunchParams,
                  widgetApplicationId,
                  frameHostAvailable: tmp53,
                  botInstall: memo,
                  botLive: memo1,
                  waitingForPreviewBot: null,
                  moveSettling: null,
                };
                if (!tmp86) {
                  tmp86 = usesPreviewAppResult;
                }
                obj36.waitingForPreviewBot = tmp86;
                obj36.moveSettling = conjureMoveSettlingState;
                obj35.children = tmp175(tmp3(19338), obj36);
                tmp175Result14 = tmp175(tmp174, obj35);
                const tmp3Result13 = tmp3(19338);
              }
            }
          }
          items70[2] = tmp175Result14;
          obj31.children = items70;
          const items71 = [tmp173(tmp174, obj31)];
          const obj37 = { projectId, hidden: null, onOpenChat: null };
          let tmp205 = tmp83;
          if (!tmp83) {
            tmp205 = !isFocused;
          }
          if (!tmp205) {
            tmp205 = !stateFromStores9;
          }
          obj37.hidden = tmp205;
          obj37.onOpenChat = callback5;
          items71[1] = tmp175(tmp3(19361), obj37, projectId);
          obj30.children = items71;
          tmp173Result4 = tmp173(tmp174, obj30);
          const tmp3Result14 = tmp3(19361);
        }
        items69[1] = tmp173Result4;
        let tmp175Result15 = null;
        if (!tmp82) {
          tmp175Result15 = null;
          if (tmp79) {
            tmp175Result15 = null;
            if (memo2.length > 1) {
              const obj38 = { targets: memo2, activeTarget: memo3, projectName: null, onSelect: null };
              if (projectName == null) {
                projectName = "";
              }
              obj38.projectName = projectName;
              obj38.onSelect = callback2;
              tmp175Result15 = tmp175(tmp3(19363), obj38);
              const tmp3Result15 = tmp3(19363);
            }
          }
        }
        items69[2] = tmp175Result15;
        obj29.children = items69;
        items67[1] = tmp173(tmp3(1659).View, obj29);
        const obj39 = {
          projectId,
          guildId: projectGuildId,
          progress: sharedValue,
          open: tmp59,
          docked: tmp82,
          top: sum,
          onOpen: callback5,
          onClose: callback6,
          onRestingHeightChange: tmp102,
          bar: null,
          children: null,
        };
        const obj40 = { projectId, onOpenMenu: callback18, onOpenChat: callback4 };
        obj39.bar = tmp175(tmp3(19375), obj40);
        const obj41 = { style: null, children: null };
        const items72 = [tmp175Result16.chatPane, animatedStyle1];
        obj41.style = items72;
        const obj42 = { value: tmp135.publishOptions, children: null };
        const obj43 = { value: projectId, children: null };
        const obj44 = {
          projectId,
          transcriptTopInset: tmp11,
          onRestoreVersion: callback12,
          hidden: !tmp83,
          composerRef: ref,
        };
        obj43.children = tmp175(tmp3(19382), obj44);
        obj42.children = tmp175(intl(19226).ConjureFileMentionProjectContext.Provider, obj43);
        obj41.children = tmp175(intl(10940).ConjurePublishActionContext.Provider, obj42);
        obj39.children = tmp175(tmp3(1659).View, obj41);
        items67[2] = tmp175(tmp3(19366), obj39);
        obj28.children = items67;
        const tmp3Result16 = tmp3(19366);
      }
    }
    const obj45 = { style: tmp175Result16.contentBare, children: null };
    const items73 = [tmp175Result10, tmp173Result3];
    const obj46 = { style: null, children: null };
    const items74 = [,];
    ({ content: arr77[0], centered: arr77[1] } = tmp175Result16);
    obj46.style = items74;
    const obj47 = { style: tmp175Result16.listError, children: null };
    const obj48 = { variant: "heading-lg/semibold", color: "text-default", children: null };
    intl = intl(1113).intl;
    stringResult = intl.string(tmp3(4443).Y2sGrh);
    obj48.children = stringResult;
    tmp175Result16 = tmp175(intl(5826).Text, obj48);
    obj47.children = tmp175Result16;
    tmp175Result10 = tmp175(tmp174, obj47);
    obj46.children = tmp175Result10;
    tmp173Result3 = tmp175(tmp174, obj46);
    items73[2] = tmp173Result3;
    obj45.children = items73;
    obj28 = obj45;
    const intlResult33 = intl(504);
  } else {
    if (!projectExists) {
      if (!tmp23) {
        if (tmp50 !== projectId) {
          let uk6jhJ = tmp3(4443).G1WwgK;
        }
        tmp170(uk6jhJ);
      }
    }
    uk6jhJ = tmp3(4443).uk6jhJ;
  }
}
