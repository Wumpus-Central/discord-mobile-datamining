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
import useFrameBySurfaceDefault from "../../../frames/utils/useFrameBySurface.tsx";
import restartFrames from "../../../frames/native/restartFrames.tsx";
import ConjureGlobalScreenContextDefault from "ConjureGlobalScreenContext.tsx";
import useAnimatedKeyboardHeightDefault from "../../../keyboard/native/useAnimatedKeyboardHeight.tsx";
import useConjureExternalAppCopyDefault from "../../publish/useConjureExternalAppCopy.tsx";
import conjureStandaloneScenes from "conjureStandaloneScenes.tsx";
import conjurePreviewTargets from "../../preview/conjurePreviewTargets.tsx";
import useConjureNativePublishButtonDefault from "../../publish/native/useConjureNativePublishButton.tsx";
import useIsConjureAccessRefusedDefault from "../../connection/useIsConjureAccessRefused.tsx";
import ConjureSettingsSheet from "../../settings/native/ConjureSettingsSheet.tsx";
import ConjureHistorySheet from "../../history/native/ConjureHistorySheet.tsx";
import ConjureConnectToolSheet from "../../external_connections/native/ConjureConnectToolSheet.tsx";
import useConjureProjectLeaveDefault from "useConjureProjectLeave.tsx";
import useConjurePreviewMenuDefault from "../../preview/native/useConjurePreviewMenu.tsx";
import ConjureProjectMoreSheet from "../../projects/native/ConjureProjectMoreSheet.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import AppStateStore from "../../../../stores/native/AppStateStore.tsx";
import ConjureConnectionStore_mod from "../../connection/ConjureConnectionStore.tsx";
import ConjureLastIntegrationStatusStore from "../../projects/ConjureLastIntegrationStatusStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";
import ConjureLastPublishStatusStore from "../../publish/ConjureLastPublishStatusStore.tsx";
import ConjurePublishStatusStore from "../../publish/ConjurePublishStatusStore.tsx";

const require = globalThis.__r;
const ConjureRemixSheetDefault = ConjureRemixSheet;
const ConjureHistorySheetDefault = ConjureHistorySheet;
const ConjureConnectToolSheetDefault = ConjureConnectToolSheet;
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
({ ActivityIndicator: closure_6, View: metroImportDefault } = get_ActivityIndicator);
let ConjureConnectionStore = fn(7934);
({ closeConnection: closure_9, openConjureBuilder: closure_10 } = ConjureConnectionStore);
let ConjureConnectionStore = ConjureConnectionStore_mod;
const isLaunched = fn(5501).isLaunched;
const jsxProd = fn(21);
({ jsx: closure_17, Fragment: closure_18, jsxs: closure_19 } = jsxProd);
const createStyles = fn(5310);
let closure_20 = createStyles.createStyles((paddingBottom) => {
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
let closure_22 = {
  code: "(function ConjureChatSceneTsx1(e){let[scheduleOnRN,setChatKeyboardCover,safeAreaBottom]=this.__closure;scheduleOnRN(setChatKeyboardCover,Math.max(0,e.height-safeAreaBottom));})",
};
let closure_23 = {
  code: "(function ConjureChatSceneTsx2(){let[chatShown,botFaceShowing,sheetRestingHeight,keyboardHeight]=this.__closure;return{paddingBottom:chatShown||botFaceShowing?sheetRestingHeight:Math.max(keyboardHeight.get(),sheetRestingHeight)};})",
};
let closure_24 = {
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
  let memo4;
  let callback8;
  let callback9;
  closure_38 = undefined;
  let callback10;
  let callback11;
  let conjureDebugPaneEnabled;
  let isConjureMcpUiEnabled;
  let callback12;
  let customId;
  closure_45 = undefined;
  let callback13;
  onExit = undefined;
  let callback14;
  let callback15;
  let stateFromStores6;
  let preview;
  let conjurePreviewOpenDestination;
  let memo6;
  closure_55 = undefined;
  let isFocused;
  let stateFromStores7;
  closure_58 = undefined;
  let intl = _require;
  let stringResult = dependencyMap;
  ({ entryPoint, onExit } = guildId);
  const navigation = require("useNavigation").useNavigation();
  const context = previewAppId.useContext(ConjureGlobalScreenContextDefault);
  asyncGeneratorStep = tmp5;
  let obj = require("useNavigation");
  ({ top, bottom } = useSafeAreaInsetsDefault());
  let tmp169Result16 = c20(bottom);
  const tmp8 = useAnimatedKeyboardHeightDefault();
  const tmp6 = useSafeAreaInsetsDefault();
  [tmp11, tmp12] = stateFromStores(previewAppId.useState(0), 2);
  const tmp10 = stateFromStores(previewAppId.useState(0), 2);
  items = [onAddBot, require("../../../../../_runtime/metro/01713__.js").scheduleOnRN, tmp12, bottom];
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
  const trackConjureBuilderOpened = intl(19187).useTrackConjureBuilderOpened(projectId, entryPoint);
  const intlResult1 = intl(19187);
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
  isLoading = intl(7738).useApplication(previewAppId).isLoading;
  const intlResult6 = intl(7738);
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
  const fallbackConjurePublishStatus = intl(10929).resolveFallbackConjurePublishStatus(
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
  const intlResult9 = intl(10929);
  const items17 = [activeMode];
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
  const tmp40 = useConjureExternalAppCopyDefault(projectId);
  const intlResult10 = intl(504);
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
  const conjurePreviewMode = intl(19189).useConjurePreviewMode(obj5);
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
  const intlResult11 = intl(19189);
  const conjurePreviewModeRequests = intl(15289).useConjurePreviewModeRequests(projectId, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const intlResult12 = intl(15289);
  const conjureTraceRequests = intl(19191).useConjureTraceRequests(projectId, () =>
    _undefined.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, { projectId }),
  );
  const intlResult13 = intl(19191);
  [tmp49, c20] = stateFromStores(previewAppId.useState(null), 2);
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
  const tmp52 = null != previewAppId && null != getURLForApplicationDefault(previewAppId);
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
          return { value: "IconComponent", done: "IconComponent" };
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
              const obj6 = { value: tmp4(19193).retryConjurePreviewBot(v1, tmp4), done: false };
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
              const obj = v1(6022);
              obj8.text = tmp4(19193).conjurePreviewBotInstallFailedMessage(closure_128_1, closure_128_0);
              obj.open("CONJURE_PREVIEW_BOT_INSTALL_FAILED", obj8);
              const obj3 = tmp4(19193);
            }
            dependencyMap = 3;
            return { value: "IconComponent", done: "IconComponent" };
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
  const tmp54 = asyncGeneratorStep;
  const tmp9Result = stateFromStores(previewAppId.useState(null), 2);
  [tmp58, tmp59] = stateFromStores(previewAppId.useState(false), 2);
  c24 = tmp59;
  ref = obj2.useRef(null);
  const tmp9Result9 = stateFromStores(previewAppId.useState(false), 2);
  [tmp62, tmp63] = stateFromStores(previewAppId.useState(false), 2);
  let tmp64 = null;
  if (null != stateFromStores2) {
    tmp64 = tmp53;
  }
  const tmp9Result10 = stateFromStores(previewAppId.useState(false), 2);
  [tmp66, tmp67] = stateFromStores(previewAppId.useState(tmp64), 2);
  const tmp9Result12 = stateFromStores(previewAppId.useState(projectId), 2);
  if (tmp9Result12[0] !== projectId) {
    tmp9Result12[1](projectId);
    tmp59(false);
    tmp63(false);
    tmp67(null);
  }
  let tmp73 = 0 === availability.modes.length;
  if (tmp73) {
    let tmp74 = "automod" === surface;
    if (!tmp74) {
      let tmp75 = null == surface;
      if (tmp75) {
        let hasItem;
        if (stateFromStores != null) {
          const preview_supported_surfaces = stateFromStores.preview_supported_surfaces;
          if (preview_supported_surfaces != null) {
            hasItem = preview_supported_surfaces.includes(intl(5490).ConjureSupportedSurface.AUTOMOD);
          }
        }
        tmp75 = true === hasItem;
      }
      tmp74 = tmp75;
    }
    tmp73 = tmp74;
  }
  let tmp78 = tmp53;
  if (true === preview_ready) {
    tmp78 = null != previewAppId;
  }
  if (tmp78) {
    tmp78 = !isResolving;
  }
  if (tmp78) {
    tmp78 = tmp77;
  }
  let tmp79 = null == stateFromStores2 && tmp9Result8[0] !== projectId;
  if (!tmp79) {
    let tmp80 = tmp53;
    if (tmp53) {
      tmp80 = null != previewAppId;
    }
    if (tmp80) {
      tmp80 = isResolving;
    }
    tmp79 = tmp80;
  }
  let tmp81 = !tmp78;
  if (!tmp78) {
    tmp81 = !tmp79;
  }
  let tmp82 = tmp81;
  if (!tmp81) {
    tmp82 = tmp58;
  }
  c26 = tmp82;
  tmp77 = availability.modes.length > 0 || tmp73;
  const tmp9Result11 = stateFromStores(previewAppId.useState(tmp64), 2);
  const conjureAgentNeedsPreview = intl(19194).useConjureAgentNeedsPreview(projectId);
  const intlResult14 = intl(19194);
  const conjureMoveSettlingState = intl(10939).useConjureMoveSettlingState(projectId);
  let tmp85 = tmp3(19193)(stateFromStores, stateFromStores2, activeMode);
  closure_27 = tmp85;
  let hasItem1 = tmp78;
  if (tmp78) {
    hasItem1 = tmp52;
  }
  if (hasItem1) {
    let modes = availability.modes;
    hasItem1 = modes.includes("frame");
  }
  if (hasItem1) {
    hasItem1 = "settling" !== conjureMoveSettlingState;
  }
  if (hasItem1) {
    hasItem1 = !tmp85;
  }
  let tmp87 = hasItem1;
  if (hasItem1) {
    tmp87 = "frame" === activeMode;
  }
  canAnnotate = tmp87;
  if (hasItem1) {
    let tmp88 = tmp62;
    if (!tmp62) {
      tmp88 = tmp87;
    }
    if (!tmp88) {
      tmp88 = conjureAgentNeedsPreview;
    }
    hasItem1 = tmp88;
  }
  let tmp89 = hasItem1;
  if (hasItem1) {
    tmp89 = !tmp62;
  }
  if (tmp89) {
    tmp63(true);
  }
  const modes2 = availability.modes;
  let hasItem2 = modes2.includes("frame");
  if (!hasItem2) {
    let hasItem3;
    if (stateFromStores != null) {
      const preview_supported_surfaces2 = stateFromStores.preview_supported_surfaces;
      if (preview_supported_surfaces2 != null) {
        hasItem3 = preview_supported_surfaces2.includes(intl(5490).ConjureSupportedSurface.OVERLAY);
      }
    }
    hasItem2 = true === hasItem3;
  }
  const intlResult15 = intl(10939);
  let obj6 = { installScope: install_scope, previewReady: true === preview_ready, integrationInstalled: null };
  let prop3;
  if (stateFromStores2 != null) {
    prop3 = stateFromStores2.integration_installed;
  }
  if (prop3 == null) {
    prop3 = null;
  }
  obj6.integrationInstalled = prop3;
  let result = intl(10944).previewBotInstallBlocksMode(activeMode, obj6);
  c29 = result;
  result1 = null != stateFromStores;
  if (result1) {
    let obj7 = {
      installScope: install_scope,
      previewReady: tmp53,
      publishState,
      hasFrame: hasItem2,
      usesPreviewApp: null,
    };
    const intlResult17 = intl(10944);
    obj7.usesPreviewApp = intl(5490).usesPreviewApp(stateFromStores);
    result1 = intlResult17.previewBotReleasedForLiveApp(activeMode, obj7);
    const intlResult18 = intl(5490);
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
    usesPreviewAppResult = intl(5490).usesPreviewApp(stateFromStores);
    const intlResult19 = intl(5490);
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
  const items22 = [tmp85, result, result1, onAddBot, isLoading, usesPreviewAppResult];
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
  const intlResult16 = intl(10944);
  [tmp100, tmp101] = stateFromStores(previewAppId.useState(0), 2);
  const tmp9Result13 = stateFromStores(previewAppId.useState(0), 2);
  const items24 = [callback1, tmp82, , ,];
  let tmp102 = tmp78;
  if (tmp78) {
    tmp102 = "bot" === activeMode;
  }
  items24[2] = tmp102;
  items24[3] = tmp100;
  items24[4] = tmp8;
  [tmp103, tmp104, tmp105, tmp106, tmp107] = items24;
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
  const items25 = [tmp104, tmp105, tmp106, tmp107];
  ConjureChatSceneTsx2.__closure = items25;
  ConjureChatSceneTsx2.__workletHash = 8744494359972;
  ConjureChatSceneTsx2.__initData = tmp103;
  const animatedStyle = intl(1660).useAnimatedStyle(ConjureChatSceneTsx2);
  const intlResult20 = intl(1660);
  const items26 = [c24, tmp82, tmp8, bottom];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp109, tmp110, tmp111, tmp112] = items26;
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
  const items27 = [tmp110, tmp111, tmp112];
  ConjureChatSceneTsx3.__closure = items27;
  ConjureChatSceneTsx3.__workletHash = 17093540483902;
  ConjureChatSceneTsx3.__initData = tmp109;
  const items28 = [availability.modes, frameSurfaceOptions, previewAppChannels, views1];
  const animatedStyle1 = intl(1660).useAnimatedStyle(ConjureChatSceneTsx3);
  const memo2 = obj2.useMemo(
    () => conjurePreviewTargets.previewTargets(availability.modes, frameSurfaceOptions, previewAppChannels, views1),
    items28,
  );
  const items29 = [activeMode, frameSurface, appChannel, view];
  const memo3 = obj2.useMemo(
    () => conjurePreviewTargets.activePreviewTarget(activeMode, frameSurface, appChannel, view),
    items29,
  );
  const items30 = [setAppChannel, setFrameSurface, setMode, setView];
  let first = availability.modes[0];
  let tmp117 = null != stateFromStores2;
  const callback2 = obj2.useCallback(
    (mode) => conjurePreviewTargets.selectPreviewTarget(mode, setMode, setFrameSurface, setAppChannel, setView),
    items30,
  );
  if (tmp117) {
    tmp117 = tmp53 !== tmp66;
  }
  if (tmp117) {
    let tmp118 = false === tmp66 && tmp53;
    if (tmp118) {
      tmp118 = null != first || tmp73;
      const tmp119 = null != first || tmp73;
    }
    if (tmp118) {
      if (null != first) {
        setMode(first);
      }
      tmp59(false);
    }
    tmp67(tmp53);
  }
  const intlResult21 = intl(1660);
  [tmp124, c32] = stateFromStores(previewAppId.useState(top + intl(19197).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  const callback3 = obj2.useCallback((nativeEvent) => _undefined3(nativeEvent.nativeEvent.layout.height), []);
  if (!tmp81) {
    const sum = top + closure_21;
  }
  const tmp9Result14 = stateFromStores(previewAppId.useState(top + intl(19197).CONJURE_EDITOR_HEADER_HEIGHT), 2);
  let num2 = 0;
  if (tmp82) {
    num2 = 1;
  }
  sharedValue = intl(1660).useSharedValue(num2);
  const items31 = [tmp82, sharedValue];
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
      return () => closure_1_0(_undefined[45]).setBuilderPreviewApplicationId(null);
    }
  }, items32);
  const items33 = [previewAppId];
  const effect2 = obj2.useEffect(() => (null != previewAppId ? () => c1(c2[46])(previewAppId) : undefined), items33);
  const tmp134 = useConjureNativePublishButtonDefault(projectId, guildId);
  const tmp135 = useIsConjureAccessRefusedDefault(projectId);
  const items34 = [guildId, callback5, projectId];
  const items35 = [guildId, navigation, null != context];
  const callback7 = obj2.useCallback(
    () => ConjureSettingsSheet.openConjureProjectSettings(c1, closure_0, callback5),
    items34,
  );
  memo4 = obj2.useMemo(() => {
    if (closure_3) {
      function openHere(projectId) {
        _undefined.push(closure_0(dependencyMap[30]).ConjureScreenScenes.CHAT, { projectId, entryPoint: "remix" });
      }
    } else {
      openHere = conjureStandaloneScenes.projectOpener(closure_0, (id) =>
        closure_0(dependencyMap[30]).pushServerProjectScreen(closure_1_0, id, "remix"),
      );
    }
    return openHere;
  }, items35);
  const items36 = [guildId, memo4, stateFromStores];
  callback8 = obj2.useCallback(() => {
    if (null != stateFromStores) {
      const obj2 = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: null };
      const obj3 = { project: tmp, currentGuildId, onRemixed: memo4 };
      obj2.content = closure_2_17(ConjureRemixSheetDefault, obj3);
      ActionSheetActionCreators.showActionSheet(obj2);
    }
  }, items36);
  const items37 = [projectId];
  callback9 = obj2.useCallback(() => {
    const obj2 = {
      key: ConjureConnectToolSheet.CONJURE_CONNECT_TOOL_SHEET_KEY,
      content: closure_2_17(ConjureConnectToolSheetDefault, { projectId }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items37);
  closure_38 = obj2.useRef(false);
  _require = tmp54(function* (arg0) {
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
        obj8.text = intl2.string(projectId(4451).qqlUiW);
        obj8.icon = closure_0(17344).UndoIcon;
        projectId(6022).open("CONJURE_VERSION_RESTORING", obj8);
        c5 = 2;
        projectId(6022);
        c6 = 4;
        c7 = 1;
        return { value: closure_0(19272).restoreSourceHistoryEntry(closure_1, closure_130_0.sha), done: false };
      }
    } else if (2 === tmp8) {
      c5 = 0;
      ref.current = false;
      throw closure_4;
    } else if (3 === tmp8) {
      const intl = closure_0(1114).intl;
      closure_0(6021).presentError(intl.string(projectId(4451)["PSdo+w"]));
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
          obj16.title = closure_0(19269).versionTitle(closure_130_0.subject).short;
          obj13.text = intl3.formatToPlainString(projectId(4451).Z4n6LX, obj16);
          obj13.icon = closure_0(17344).UndoIcon;
          projectId(6022).open("CONJURE_VERSION_RESTORED", obj13);
          closure_0(19269);
          projectId(6022);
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
          closure_0(6021).presentError(closure_130_2);
          closure_0(6021);
        }
      }
      c5 = 0;
      ref.current = false;
    }
    yield closure_0(19277).rewindDataAfterVersionRestore(closure_1, closure_130_1);
    closure_3 = tmp4;
    closure_130_0 = closure_0;
    let tmp57 = closure_1;
    if (closure_1 === undefined) {
      tmp57 = null;
    }
    closure_130_1 = tmp57;
    return "format";
  });
  const items38 = [projectId];
  callback10 = obj2.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items38);
  const items39 = [callback10, projectId];
  callback11 = obj2.useCallback(() => {
    const obj2 = {
      key: ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY,
      content: closure_2_17(ConjureHistorySheetDefault, { projectId, onRestoreVersion: callback10 }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items39);
  const intlResult22 = intl(1660);
  conjureDebugPaneEnabled = intl(19307).useConjureDebugPaneEnabled();
  const intlResult23 = intl(19307);
  isConjureMcpUiEnabled = intl(19308).useIsConjureMcpUiEnabled("ConjureChatScene");
  const items40 = [navigation, projectId];
  callback12 = obj2.useCallback(
    () => _undefined.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, { projectId }),
    items40,
  );
  customId = undefined;
  if (frameLaunchParams != null) {
    customId = frameLaunchParams.customId;
  }
  const items41 = [frameSurface, customId];
  const memo5 = obj2.useMemo(
    () => conjurePreviewSurface.getConjurePreviewSurface(undefined, frameSurface, customId),
    items41,
  );
  const tmp147 = appChannel(useFrameBySurfaceDefault(previewAppId, memo5));
  closure_45 = tmp147;
  const items42 = [previewAppId];
  callback13 = obj2.useCallback(() => {
    if (null != previewAppId) {
      restartFrames.restartAppFrames(tmp);
    }
  }, items42);
  const intlResult24 = intl(19308);
  intl(1508).useRoute().key;
  const intlResult25 = intl(1508);
  let tmp149;
  if (
    intlResult26.useNavigationState((arg0) => {
      const first = arg0.routes[0];
      key = undefined;
      if (first != null) {
        key = first.key;
      }
      return key === key;
    })
  ) {
    tmp149 = onExit;
  }
  onExit = tmp149;
  const items43 = [tmp149, navigation];
  callback14 = obj2.useCallback(() => {
    if (null != onExit) {
      tmp();
    } else {
      _undefined.goBack();
    }
  }, items43);
  const items44 = [callback14, projectId];
  callback15 = obj2.useCallback(() => {
    React6(c1);
    callback14();
  }, items44);
  intlResult26 = intl(1508);
  const items45 = [frameSurface];
  const items46 = [projectId];
  stateFromStores6 = intl(504).useStateFromStores(items45, () => ConjureProjectStore.isProjectDeleting(c1), items46);
  const items47 = [stateFromStores6, callback15, projectId, null != context, navigation];
  const effect3 = obj2.useEffect(() => {
    let tmp = stateFromStores6;
    if (stateFromStores6) {
      let tmp5 = null;
      if (closure_3) {
        tmp5 = c2;
      }
      tmp = isShowingProject(c1, tmp5);
    }
    if (tmp) {
      callback15();
    }
  }, items47);
  let obj8 = { projectId, home: null, isShowing: null, onBack: null, onClose: null };
  let tmp155 = null;
  const intlResult27 = intl(504);
  if (null == context) {
    tmp155 = guildId;
  }
  obj8.home = tmp155;
  obj8.isShowing = function isShowing() {
    let tmp3 = null;
    if (closure_3) {
      tmp3 = c2;
    }
    return isShowingProject(c1, tmp3);
  };
  obj8.onBack = callback14;
  obj8.onClose = callback15;
  useConjureProjectLeaveDefault(obj8);
  const obj9 = { projectId, refreshApplicationId: null };
  const modes3 = availability.modes;
  const tmp3Result = useConjureProjectLeaveDefault;
  let tmp158 = null;
  if (modes3.includes("widget")) {
    tmp158 = null;
    if ("available" === availability.profileState) {
      tmp158 = widgetApplicationId;
    }
  }
  obj9.refreshApplicationId = tmp158;
  const tmp3Result1Result = useConjurePreviewMenuDefault(obj9);
  preview = tmp3Result1Result;
  const effect4 = obj2.useEffect(
    () => () => projectId(5740).hideActionSheet(closure_1_0(19314).CONJURE_PROJECT_MORE_SHEET_KEY),
    [],
  );
  const tmp3Result9 = useConjurePreviewMenuDefault;
  conjurePreviewOpenDestination = intl(19332).useConjurePreviewOpenDestination(stateFromStores, memo3);
  const items48 = [conjurePreviewOpenDestination];
  memo6 = obj2.useMemo(() => {
    let type;
    if (conjurePreviewOpenDestination != null) {
      type = conjurePreviewOpenDestination.type;
    }
    let fn;
    if ("app_channel" === type) {
      fn = () => closure_0(c2[34]).openConjureDestination(conjurePreviewOpenDestination);
    }
    return fn;
  }, items48);
  const items49 = [
    conjureDebugPaneEnabled,
    tmp87,
    guildId,
    callback9,
    callback12,
    callback11,
    memo6,
    callback8,
    callback13,
    callback5,
    isConjureMcpUiEnabled,
    tmp147,
    tmp3Result1Result,
    stateFromStores,
  ];
  const callback16 = obj2.useCallback(() => {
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
        onConnectTool: null,
        preview: null,
      };
      let tmp2;
      const obj = ActionSheetActionCreators;
      if (closure_45) {
        tmp2 = callback13;
      }
      obj3.onRefresh = tmp2;
      obj3.onOpenChannel = memo6;
      obj3.onHistory = callback11;
      obj3.onMakeCopy = callback8;
      let tmp7;
      if (conjureDebugPaneEnabled) {
        tmp7 = callback12;
      }
      obj3.onDebug = tmp7;
      let tmp9;
      if (isConjureMcpUiEnabled) {
        tmp9 = callback9;
      }
      obj3.onConnectTool = tmp9;
      obj3.preview = preview;
      obj2.content = closure_2_17(ConjureProjectMoreSheetDefault, obj3);
      obj.showActionSheet(obj2);
    }
  }, items49);
  if (projectName != null) {
    let tmp166 = tmp58;
    if (tmp58) {
      tmp166 = !tmp81;
    }
    closure_55 = tmp166;
    const items50 = [tmp149, tmp166];
    const obj10 = { onLayout: callback3, children: null };
    const obj11 = {
      onBackPress: obj2.useCallback(() => {
        if (closure_55) {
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
      }, items50),
    };
    const items51 = [setAppChannel(c26, obj11)];
    const obj12 = { onClose: callback14, title: null, actions: null };
    let tmp173 = null;
    const tmp3Result10 = tmp3(19197);
    if (projectExists) {
      tmp173 = null;
      if (!tmp135) {
        tmp173 = stateFromStores;
      }
    }
    let obj13 = { project: tmp173, title: projectName, onPressIcon: callback7 };
    obj12.title = setAppChannel(tmp3(19334), obj13);
    let tmp167Result = null;
    if (projectExists) {
      if (projectExists) {
        if (!tmp135) {
          if (null == tmp40) {
            let tmp169Result9 = null;
          }
          const items52 = [tmp169Result9];
          let tmp169Result = null;
          if (null == tmp40) {
            const obj14 = { projectId, button: tmp134 };
            tmp169Result = tmp169(tmp3(19335), obj14);
          }
          const obj15 = { children: null };
          items52[1] = tmp169Result;
          obj15.children = items52;
          tmp167Result = tmp167(tmp175, obj15);
        }
      }
      let obj16 = { IconComponent: intl(7985).MoreHorizontalIcon, onPress: callback16, accessibilityLabel: null };
      let intl2 = intl(1114).intl;
      obj16.accessibilityLabel = intl2.string(intl(1114).t["UKOtz+"]);
      tmp169Result9 = tmp169(tmp3(19198), obj16);
      const tmp3Result12 = tmp3(19198);
    }
    obj12.actions = tmp167Result;
    items51[1] = setAppChannel(tmp3Result10, obj12);
    obj10.children = items51;
    let tmp167Result3 = tmp167(tmp168, obj10);
    let tmp169Result10 = null;
    if (tmp3(9183)()) {
      tmp169Result10 = tmp169(tmp3(10698), { absolute: true, mix: true });
    }
    const tmp3Result11 = tmp3(19334);
    isFocused = intl(1508).useIsFocused();
    const intlResult29 = intl(1508);
    const items53 = [previewAppChannels];
    stateFromStores7 = intl(504).useStateFromStores(items53, () => "active" === previewAppChannels.getState(), []);
    const items54 = [stateFromStores7, isFocused, projectId];
    const effect5 = obj2.useEffect(() => {
      if (isFocused) {
        if (stateFromStores7) {
          return refs(c1);
        }
      }
    }, items54);
    let routeFocused;
    if (context != null) {
      routeFocused = context.routeFocused;
    }
    closure_58 = tmp186;
    const items55 = [true === routeFocused && isFocused, projectId];
    const effect6 = obj2.useEffect(() => {
      if (closure_58) {
        const globalChatProject = ConjureActionCreators.selectGlobalChatProject(c1);
        return () => closure_0(c2[22]).clearGlobalChatProject(projectId);
      }
    }, items55);
    const items56 = [guildId, projectId, tmp5];
    const effect7 = obj2.useEffect(() => {
      if (!closure_3) {
        const result = ConjureActionCreators.setSelectedProjectForGuild(closure_0, c1);
        return () => closure_0(c2[22]).setSelectedProjectForGuild(closure_1_0, null);
      }
    }, items56);
    if (!projectExists) {
      if (tmp49 !== projectId) {
        if (!tmp135) {
          const obj17 = { style: tmp169Result16.contentBare, children: null };
          const items57 = [tmp169Result10, tmp167Result3];
          const obj18 = { style: null, children: null };
          const items58 = [,];
          ({ content: arr61[0], centered: arr61[1] } = tmp169Result16);
          obj18.style = items58;
          if (tmp23) {
            let tmp169Result11 = tmp169(stateFromStores1, {});
          } else {
            const obj19 = { style: tmp169Result16.listError, children: null };
            const obj20 = { variant: "heading-lg/semibold", color: "text-default", children: null };
            let intl3 = intl(1114).intl;
            obj20.children = intl3.string(tmp3(4451).G1WwgK);
            const items59 = [tmp169(intl(5831).Text, obj20), ,];
            const obj21 = { variant: "body-md/normal", color: "text-muted", children: null };
            const intl4 = intl(1114).intl;
            obj21.children = intl4.string(tmp3(4451).fINulo);
            items59[1] = tmp169(intl(5831).Text, obj21);
            const obj22 = { variant: "secondary", size: "sm", text: null, onPress: null };
            const intl5 = intl(1114).intl;
            obj22.text = intl5.string(tmp3(4451)["WFJ/vb"]);
            obj22.onPress = function onPress() {
              const obj = ConjureActionCreators;
              if (closure_3) {
                let missingConjureProjectNow = obj.fetchMissingConjureProjectNow(c1);
              } else {
                missingConjureProjectNow = obj.listGuildProjects(closure_0);
              }
              return missingConjureProjectNow;
            };
            items59[2] = tmp169(intl(5845).Button, obj22);
            obj19.children = items59;
            tmp169Result11 = tmp167(tmp168, obj19);
          }
          obj18.children = tmp169Result11;
          items57[2] = tmp169(tmp168, obj18);
          obj17.children = items57;
          return tmp167(tmp168, obj17);
        }
      }
    }
    if (null != tmp40) {
      if (!tmp135) {
        if (projectExists) {
          const obj23 = { style: tmp169Result16.contentBare, children: null };
          const items60 = [tmp169Result10, tmp167Result3];
          const obj24 = { style: null, children: null };
          const items61 = [,];
          ({ content: arr64[0], centered: arr64[1] } = tmp169Result16);
          obj24.style = items61;
          const obj25 = { style: tmp169Result16.externalAppPanel, children: null };
          const obj26 = { variant: "heading-lg/semibold", color: "text-default", children: tmp40.title };
          const items62 = [tmp169(intl(5831).Text, obj26)];
          const obj27 = { variant: "body-md/normal", color: "text-muted", children: tmp40.body };
          items62[1] = tmp169(intl(5831).Text, obj27);
          obj25.children = items62;
          obj24.children = tmp167(tmp168, obj25);
          items60[2] = tmp169(tmp168, obj24);
          obj23.children = items60;
        }
      }
    }
    if (!tmp135) {
      if (projectExists) {
        let obj28 = { style: tmp169Result16.contentBare, children: null };
        const items63 = [tmp169Result10, ,];
        const obj29 = { style: null, children: null };
        const items64 = [tmp169Result16.editor, animatedStyle];
        obj29.style = items64;
        const items65 = [tmp167Result3, ,];
        let tmp167Result4 = null;
        if (!tmp81) {
          const obj30 = { style: tmp169Result16.stage, children: null };
          const obj31 = { style: tmp169Result16.card, children: null };
          let tmp169Result12 = null;
          if (tmp79) {
            const obj32 = { style: tmp169Result16.centered, children: tmp169(stateFromStores1, {}) };
            tmp169Result12 = tmp169(tmp168, obj32);
          }
          const items66 = [tmp169Result12, ,];
          let tmp169Result13 = null;
          if (hasItem1) {
            tmp169Result13 = null;
            if (null != previewAppId) {
              const obj33 = {
                style: tmp87 ? tmp169Result16.pane : tmp169Result16.paneBackstage,
                pointerEvents: null,
                accessibilityElementsHidden: null,
                importantForAccessibility: null,
                children: null,
              };
              let str7 = "none";
              if (tmp87) {
                str7 = "auto";
              }
              obj33.pointerEvents = str7;
              obj33.accessibilityElementsHidden = !tmp87;
              let str8 = "no-hide-descendants";
              if (tmp87) {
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
              let tmp195 = tmp87;
              if (tmp87) {
                tmp195 = !tmp58;
              }
              obj34.visible = tmp195;
              obj34.moved = "settled" === conjureMoveSettlingState;
              obj33.children = tmp169(intl(19355).PreviewFrame, obj34);
              tmp169Result13 = tmp169(tmp168, obj33);
            }
          }
          items66[1] = tmp169Result13;
          let tmp169Result14 = null;
          if (tmp78) {
            tmp169Result14 = null;
            if (null != previewAppId) {
              tmp169Result14 = null;
              if (!tmp87) {
                const obj35 = { style: tmp169Result16.pane, children: null };
                const obj36 = {
                  projectId,
                  previewApplicationId: previewAppId,
                  mode: activeMode,
                  availability,
                  frameSurface,
                  frameLaunchParams,
                  widgetApplicationId,
                  frameHostAvailable: tmp52,
                  botInstall: memo,
                  botLive: memo1,
                  waitingForPreviewBot: null,
                  moveSettling: null,
                };
                if (!tmp85) {
                  tmp85 = usesPreviewAppResult;
                }
                obj36.waitingForPreviewBot = tmp85;
                obj36.moveSettling = conjureMoveSettlingState;
                obj35.children = tmp169(tmp3(19355), obj36);
                tmp169Result14 = tmp169(tmp168, obj35);
                const tmp3Result13 = tmp3(19355);
              }
            }
          }
          items66[2] = tmp169Result14;
          obj31.children = items66;
          const items67 = [tmp167(tmp168, obj31)];
          const obj37 = { projectId, hidden: null, onOpenChat: null };
          let tmp199 = tmp82;
          if (!tmp82) {
            tmp199 = !isFocused;
          }
          if (!tmp199) {
            tmp199 = !stateFromStores7;
          }
          obj37.hidden = tmp199;
          obj37.onOpenChat = callback5;
          items67[1] = tmp169(tmp3(19378), obj37, projectId);
          obj30.children = items67;
          tmp167Result4 = tmp167(tmp168, obj30);
          const tmp3Result14 = tmp3(19378);
        }
        items65[1] = tmp167Result4;
        let tmp169Result15 = null;
        if (!tmp81) {
          tmp169Result15 = null;
          if (tmp78) {
            tmp169Result15 = null;
            if (memo2.length > 1) {
              const obj38 = { targets: memo2, activeTarget: memo3, projectName: null, onSelect: null };
              if (projectName == null) {
                projectName = "";
              }
              obj38.projectName = projectName;
              obj38.onSelect = callback2;
              tmp169Result15 = tmp169(tmp3(19380), obj38);
              const tmp3Result15 = tmp3(19380);
            }
          }
        }
        items65[2] = tmp169Result15;
        obj29.children = items65;
        items63[1] = tmp167(tmp3(1660).View, obj29);
        const obj39 = {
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
        obj39.guildId = projectGuildId;
        obj39.progress = sharedValue;
        obj39.open = tmp58;
        obj39.docked = tmp81;
        obj39.top = sum;
        obj39.onOpen = callback5;
        obj39.onClose = callback6;
        obj39.onRestingHeightChange = tmp101;
        const obj40 = { projectId, onOpenMenu: callback16, onOpenChat: callback4 };
        obj39.bar = tmp169(tmp3(19392), obj40);
        const obj41 = { style: null, children: null };
        const items68 = [tmp169Result16.chatPane, animatedStyle1];
        obj41.style = items68;
        const obj42 = { value: tmp134.publishOptions, children: null };
        const obj43 = { value: projectId, children: null };
        const obj44 = {
          projectId,
          transcriptTopInset: tmp11,
          onRestoreVersion: callback10,
          hidden: !tmp82,
          composerRef: ref,
        };
        obj43.children = tmp169(tmp3(19399), obj44);
        obj42.children = tmp169(intl(19242).ConjureFileMentionProjectContext.Provider, obj43);
        obj41.children = tmp169(intl(10946).ConjurePublishActionContext.Provider, obj42);
        obj39.children = tmp169(tmp3(1660).View, obj41);
        items63[2] = tmp169(tmp3(19383), obj39);
        obj28.children = items63;
        const tmp3Result16 = tmp3(19383);
      }
    }
    const obj45 = { style: tmp169Result16.contentBare, children: null };
    const items69 = [tmp169Result10, tmp167Result3];
    const obj46 = { style: null, children: null };
    const items70 = [,];
    ({ content: arr73[0], centered: arr73[1] } = tmp169Result16);
    obj46.style = items70;
    const obj47 = { style: tmp169Result16.listError, children: null };
    const obj48 = { variant: "heading-lg/semibold", color: "text-default", children: null };
    intl = intl(1114).intl;
    stringResult = intl.string(tmp3(4451).Y2sGrh);
    obj48.children = stringResult;
    tmp169Result16 = tmp169(intl(5831).Text, obj48);
    obj47.children = tmp169Result16;
    tmp169Result10 = tmp169(tmp168, obj47);
    obj46.children = tmp169Result10;
    tmp167Result3 = tmp169(tmp168, obj46);
    items69[2] = tmp167Result3;
    obj45.children = items69;
    obj28 = obj45;
    const intlResult30 = intl(504);
  } else {
    if (!projectExists) {
      if (!tmp23) {
        if (tmp49 !== projectId) {
          let uk6jhJ = tmp3(4451).G1WwgK;
        }
        tmp164(uk6jhJ);
      }
    }
    uk6jhJ = tmp3(4451).uk6jhJ;
  }
}
