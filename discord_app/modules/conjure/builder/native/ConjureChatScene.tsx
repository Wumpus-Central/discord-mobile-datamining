// discord_app/modules/conjure/builder/native/ConjureChatScene.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _modDef4381 from "../../intl/ConjureUntranslated.messages.js";
import NavigationRouteUtils from "../../../main_tabs_v2/helpers/NavigationRouteUtils.native.tsx";
import RootNavigationRef from "../../../main_tabs_v2/RootNavigationRef.native.tsx";
import getURLForApplicationDefault from "../../../activities/getURLForApplication.tsx";
import ActionSheetActionCreators from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import useNavigatorBackPressHandler from "../../../../design/components/Navigator/native/useNavigatorBackPressHandler.native.tsx";
import ConjureActionCreators from "../../projects/ConjureActionCreators.tsx";
import conjurePreviewSurface from "../../preview/conjurePreviewSurface.tsx";
import ConjurePreviewActionCreators from "../../preview/ConjurePreviewActionCreators.tsx";
import ConjureRemixSheet from "../../remix/native/ConjureRemixSheet.tsx";
import ConjureRemix from "../../remix/ConjureRemix.tsx";
import useIsConjureProjectLiveDefault from "../../publish/useIsConjureProjectLive.tsx";
import openConjureShareSheetDefault from "../../share/native/openConjureShareSheet.tsx";
import useFrameBySurfaceDefault from "../../../frames/utils/useFrameBySurface.tsx";
import restartFrames from "../../../frames/native/restartFrames.tsx";
import ConjureGlobalScreenContextDefault from "ConjureGlobalScreenContext.tsx";
import useAnimatedKeyboardHeightDefault from "../../../keyboard/native/useAnimatedKeyboardHeight.tsx";
import useConjureExternalAppCopyDefault from "../../publish/useConjureExternalAppCopy.tsx";
import conjureStandaloneScenes from "conjureStandaloneScenes.tsx";
import useConjurePreviewBotDefault from "../../preview/useConjurePreviewBot.tsx";
import conjurePreviewTargets from "../../preview/conjurePreviewTargets.tsx";
import useConjureNativePublishButtonDefault from "../../publish/native/useConjureNativePublishButton.tsx";
import ConjureSettingsSheet from "../../settings/native/ConjureSettingsSheet.tsx";
import ConjureHistorySheet from "../../history/native/ConjureHistorySheet.tsx";
import showConjureMoveProjectSheetDefault from "../../server_share/native/showConjureMoveProjectSheet.tsx";
import ConjureConnectToolSheet from "../../external_connections/native/ConjureConnectToolSheet.tsx";
import useConjureProjectLeaveDefault from "useConjureProjectLeave.tsx";
import useConjurePreviewMenuDefault from "../../preview/native/useConjurePreviewMenu.tsx";
import ConjureChatMoreSheet from "ConjureChatMoreSheet.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import UserStore from "../../../../stores/UserStore.tsx";
import AppStateStore from "../../../../stores/native/AppStateStore.tsx";
import ConjureConnectionStore_mod from "../../connection/ConjureConnectionStore.tsx";
import ConjureLastIntegrationStatusStore from "../../projects/ConjureLastIntegrationStatusStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";
import ConjurePublishStatusStore from "../../publish/ConjurePublishStatusStore.tsx";

const require = globalThis.__r;
const ConjureRemixSheetDefault = ConjureRemixSheet;
const ConjureSettingsSheetDefault = ConjureSettingsSheet;
const ConjureHistorySheetDefault = ConjureHistorySheet;
const ConjureConnectToolSheetDefault = ConjureConnectToolSheet;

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
function ExitOnBackPress(onExit) {
  onExit = onExit.onExit;
  useNavigatorBackPressHandler.useNavigatorBackPressHandler(() => {
    onExit();
    return true;
  });
  return null;
}
get_ActivityIndicator = fn(17);
({ ActivityIndicator: closure_6, Keyboard: metroImportDefault, View: closure_8 } = get_ActivityIndicator);
let ConjureConnectionStore = fn(7863);
({ closeConnection: closure_11, openConjureBuilder: closure_12 } = ConjureConnectionStore);
let ConjureConnectionStore = ConjureConnectionStore_mod;
const canRemixProject = fn(5423).canRemixProject;
const isLaunched = fn(5435).isLaunched;
const jsxProd = fn(21);
({ jsx: closure_19, Fragment: closure_20, jsxs: closure_21 } = jsxProd);
const createStyles = fn(5244);
let closure_22 = createStyles.createStyles((paddingBottom) => {
  const obj = {
    content: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, paddingBottom },
    contentBare: null,
    centered: null,
    listError: null,
    externalAppPanel: null,
    segments: null,
    panes: null,
    pane: null,
    chatPane: null,
    paneHidden: null,
    paneBackstage: null,
  };
  const obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, paddingBottom };
  obj.contentBare = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
  const obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
  obj.centered = { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 };
  const obj4 = { flex: 1, alignItems: "center", justifyContent: "center", padding: nativeDefault.space.PX_24 };
  obj.listError = { alignItems: "center", gap: nativeDefault.space.PX_12 };
  const obj5 = { alignItems: "center", gap: nativeDefault.space.PX_12 };
  obj.externalAppPanel = { alignItems: "center", gap: nativeDefault.space.PX_12 };
  const obj6 = { alignItems: "center", gap: nativeDefault.space.PX_12 };
  obj.segments = {
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingTop: nativeDefault.space.PX_4,
    paddingBottom: nativeDefault.space.PX_8,
    borderBottomWidth: 1,
    borderBottomColor: nativeDefault.colors.STANDALONE_CHANNEL_HEADER_BORDER,
  };
  obj.panes = { flex: 1, overflow: "hidden" };
  obj.pane = { flex: 1 };
  obj.chatPane = { flex: 1, paddingBottom };
  obj.paneHidden = { display: "none" };
  obj.paneBackstage = { position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0 };
  return obj;
});
const PX_16 = nativeDefault.space.PX_16;
let closure_24 = {
  code: "(function ConjureChatSceneTsx1(e){let[scheduleOnRN,setChatKeyboardCover,safeAreaBottom]=this.__closure;scheduleOnRN(setChatKeyboardCover,Math.max(0,e.height-safeAreaBottom));})",
};
let closure_25 = {
  code: "(function ConjureChatSceneTsx2(){let[previewShowing,botFaceShowing,keyboardHeight,safeAreaBottom]=this.__closure;return{paddingBottom:previewShowing&&!botFaceShowing?Math.max(keyboardHeight.get(),safeAreaBottom):0};})",
};
let closure_26 = {
  code: "(function ConjureChatSceneTsx3(){let[previewShowing,keyboardHeight,safeAreaBottom]=this.__closure;return{transform:[{translateY:previewShowing?0:-Math.max(0,keyboardHeight.get()-safeAreaBottom)}]};})",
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
  let stateFromStores3;
  let stateFromStores4;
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
  let onAddBot;
  c22 = undefined;
  closure_23 = undefined;
  closure_24 = undefined;
  closure_25 = undefined;
  let canAnnotate;
  c27 = undefined;
  let memo1;
  let memo2;
  c30 = undefined;
  closure_31 = undefined;
  let num2;
  let activeIndex;
  let setActiveIndex;
  closure_35 = undefined;
  let canShare;
  let stateFromStores6;
  let stateFromStores7;
  projectGuildId = undefined;
  let callback2;
  let memo5;
  let callback3;
  let callback4;
  let callback5;
  let callback6;
  closure_46 = undefined;
  let callback7;
  let callback8;
  let conjureDebugPaneEnabled;
  let isConjureMcpUiEnabled;
  let callback9;
  let customId;
  closure_53 = undefined;
  let callback10;
  onExit = undefined;
  let callback11;
  let callback12;
  let stateFromStores8;
  let preview;
  let conjureRemoveTarget;
  let isFocused;
  let stateFromStores9;
  closure_64 = undefined;
  let intl = _require;
  let stringResult1 = dependencyMap;
  ({ entryPoint, onExit } = guildId);
  const navigation = require("useNavigation").useNavigation();
  const context = previewAppId.useContext(ConjureGlobalScreenContextDefault);
  asyncGeneratorStep = tmp5;
  const bottom = useSafeAreaInsetsDefault().bottom;
  let tmp151Result14 = c22(bottom);
  const tmp7 = useAnimatedKeyboardHeightDefault();
  let obj = require("useNavigation");
  [tmp10, tmp11] = stateFromStores(previewAppId.useState(0), 2);
  const tmp9 = stateFromStores(previewAppId.useState(0), 2);
  items = [closure_24, require("../../../../../_runtime/metro/01712__.js").scheduleOnRN, tmp11, bottom];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp12, tmp13, tmp14, tmp15] = items;
  const obj4 = { onEnd: null };
  class ConjureChatSceneTsx1 {
    constructor(arg0) {
      tmp = closure_0(closure_1, Math.max(0, guildId.height - closure_2));
      return;
    }
  }
  let items1 = [tmp13, tmp14, tmp15];
  ConjureChatSceneTsx1.__closure = items1;
  ConjureChatSceneTsx1.__workletHash = 12344605944798;
  ConjureChatSceneTsx1.__initData = tmp12;
  obj4.onEnd = ConjureChatSceneTsx1;
  let items2 = [bottom];
  require("KeyboardChatScrollView").useKeyboardHandler(obj4, items2);
  let obj3 = require("KeyboardChatScrollView");
  const items3 = [setFrameSurface];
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
  const trackConjureBuilderOpened = intl(19085).useTrackConjureBuilderOpened(projectId, entryPoint);
  const intlResult1 = intl(19085);
  const items5 = [setFrameSurface];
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
  const items7 = [setFrameSurface];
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
  const items9 = [setFrameSurface];
  const items10 = [guildId, null != context];
  let tmp22 =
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
  if (!tmp22) {
    let tmp23 = tmp5;
    if (tmp5) {
      tmp23 = !projectExists;
    }
    if (tmp23) {
      tmp23 = !stateFromStoresObject.projectUnavailable;
    }
    tmp22 = tmp23;
  }
  const intlResult4 = intl(504);
  const items11 = [setFrameSurface, frameSurfaceOptions];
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
  isLoading = intl(7668).useApplication(previewAppId).isLoading;
  const intlResult6 = intl(7668);
  const items13 = [setAppChannel];
  const items14 = [projectId];
  stateFromStores3 = intl(504).useStateFromStores(
    items13,
    () => {
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(c1);
      let previewAppChannels;
      if (publishStatus != null) {
        previewAppChannels = publishStatus.previewAppChannels;
      }
      return previewAppChannels;
    },
    items14,
  );
  if (stateFromStores3 == null) {
    let preview_app_channels;
    if (stateFromStores2 != null) {
      preview_app_channels = stateFromStores2.preview_app_channels;
    }
    stateFromStores3 = preview_app_channels;
  }
  const intlResult7 = intl(504);
  const items15 = [setAppChannel];
  const items16 = [projectId];
  stateFromStores4 = intl(504).useStateFromStores(
    items15,
    () => {
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(c1);
      let views1;
      if (publishStatus != null) {
        const views = publishStatus.views;
        if (views != null) {
          views1 = views.views;
        }
      }
      return views1;
    },
    items16,
  );
  const intlResult8 = intl(504);
  const items17 = [setAppChannel];
  const items18 = [projectId];
  const stateFromStores5 = intl(504).useStateFromStores(
    items17,
    () => {
      const publishStatus = ConjurePublishStatusStore.getPublishStatus(c1);
      let surface;
      if (publishStatus != null) {
        surface = publishStatus.surface;
      }
      if (surface == null) {
        surface = null;
      }
      return surface;
    },
    items18,
  );
  const tmp33 = useConjureExternalAppCopyDefault(projectId);
  const intlResult9 = intl(504);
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
  obj5.previewAppChannels = stateFromStores3;
  obj5.previewViews = stateFromStores4;
  const conjurePreviewMode = intl(19087).useConjurePreviewMode(obj5);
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
  const intlResult10 = intl(19087);
  const conjurePreviewModeRequests = intl(15200).useConjurePreviewModeRequests(projectId, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const intlResult11 = intl(15200);
  const conjureTraceRequests = intl(19089).useConjureTraceRequests(projectId, () =>
    _undefined.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, { projectId }),
  );
  const intlResult12 = intl(19089);
  [tmp42, c20] = stateFromStores(previewAppId.useState(null), 2);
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
        () => {},
      );
    }
  }, items19);
  const tmp44 = null != previewAppId && null != getURLForApplicationDefault(previewAppId);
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
              const obj3 = { value, done: true };
              return obj3;
            } else {
              v1 = 1;
              dependencyMap = 1;
              const obj5 = { value: tmp4(19091).retryConjurePreviewBot(v1, tmp4), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 3;
            const obj6 = { value, done: true };
            return obj6;
          } else {
            if (!value) {
              const obj7 = { text: null, variant: "critical" };
              const intl = tmp4(1113).intl;
              obj7.text = intl.string(v1(4381).ThLkCA);
              v1(5953).open("CONJURE_PREVIEW_BOT_INSTALL_FAILED", obj7);
              const obj = v1(5953);
            }
            dependencyMap = 3;
            return { value: "JSON", done: "JSON" };
          }
        } catch (tmp16) {
          dependencyMap = tmp;
          throw tmp16;
        }
      }
    }),
    items20,
  );
  const tmp46 = asyncGeneratorStep;
  const tmp8Result = stateFromStores(previewAppId.useState(null), 2);
  [tmp49, tmp50] = stateFromStores(previewAppId.useState(true), 2);
  c22 = tmp50;
  const tmp8Result5 = stateFromStores(previewAppId.useState(true), 2);
  [tmp52, tmp53] = stateFromStores(previewAppId.useState(false), 2);
  let tmp54 = null;
  if (null != stateFromStores2) {
    tmp54 = tmp45;
  }
  const tmp8Result6 = stateFromStores(previewAppId.useState(false), 2);
  [tmp56, tmp57] = stateFromStores(previewAppId.useState(tmp54), 2);
  const tmp8Result8 = stateFromStores(previewAppId.useState(projectId), 2);
  if (tmp8Result8[0] !== projectId) {
    tmp8Result8[1](projectId);
    tmp50(true);
    tmp53(false);
    tmp57(null);
  }
  let tmp63 = 0 === availability.modes.length;
  if (tmp63) {
    let tmp64 = "automod" === stateFromStores5;
    if (!tmp64) {
      let tmp65 = null == stateFromStores5;
      if (tmp65) {
        let hasItem;
        if (stateFromStores != null) {
          const preview_supported_surfaces = stateFromStores.preview_supported_surfaces;
          if (preview_supported_surfaces != null) {
            hasItem = preview_supported_surfaces.includes(intl(5424).ConjureSupportedSurface.AUTOMOD);
          }
        }
        tmp65 = true === hasItem;
      }
      tmp64 = tmp65;
    }
    tmp63 = tmp64;
  }
  closure_23 = tmp67;
  let tmp68 = tmp45;
  if (true === preview_ready) {
    tmp68 = null != previewAppId;
  }
  if (tmp68) {
    tmp68 = !isResolving;
  }
  if (tmp68) {
    tmp68 = tmp67;
  }
  let tmp69 = tmp68;
  if (tmp68) {
    tmp69 = !tmp49;
  }
  closure_24 = tmp69;
  const tmp8Result7 = stateFromStores(previewAppId.useState(tmp54), 2);
  const conjureAgentNeedsPreview = intl(19092).useConjureAgentNeedsPreview(projectId);
  const intlResult13 = intl(19092);
  const conjureMoveSettlingState = intl(10862).useConjureMoveSettlingState(projectId);
  const tmp72 = useConjurePreviewBotDefault(stateFromStores, stateFromStores2, activeMode);
  closure_25 = tmp72;
  let hasItem1 = tmp68;
  if (tmp68) {
    hasItem1 = tmp44;
  }
  if (hasItem1) {
    let modes = availability.modes;
    hasItem1 = modes.includes("frame");
  }
  if (hasItem1) {
    hasItem1 = "settling" !== conjureMoveSettlingState;
  }
  if (hasItem1) {
    hasItem1 = !tmp72;
  }
  let tmp74 = hasItem1;
  if (hasItem1) {
    tmp74 = tmp69;
  }
  if (tmp74) {
    tmp74 = "frame" === activeMode;
  }
  canAnnotate = tmp74;
  if (hasItem1) {
    let tmp75 = tmp52;
    if (!tmp52) {
      tmp75 = tmp74;
    }
    if (!tmp75) {
      tmp75 = conjureAgentNeedsPreview;
    }
    hasItem1 = tmp75;
  }
  let tmp76 = hasItem1;
  if (hasItem1) {
    tmp76 = !tmp52;
  }
  if (tmp76) {
    tmp53(true);
  }
  const intlResult14 = intl(10862);
  let obj6 = { installScope: install_scope, previewReady: true === preview_ready, integrationInstalled: null };
  let prop3;
  if (stateFromStores2 != null) {
    prop3 = stateFromStores2.integration_installed;
  }
  if (prop3 == null) {
    prop3 = null;
  }
  obj6.integrationInstalled = prop3;
  let result = intl(10867).previewBotInstallBlocksMode(activeMode, obj6);
  c27 = result;
  const items21 = [tmp72, result, onAddBot, isLoading];
  const memo = obj2.useMemo(() => {
    let tmp = null;
    if (c27) {
      const obj = { onAddBot, loading: null };
      let tmp3 = isLoading;
      if (!isLoading) {
        tmp3 = closure_25;
      }
      obj.loading = tmp3;
      tmp = obj;
    }
    return tmp;
  }, items21);
  const intlResult15 = intl(10867);
  const items22 = [closure_25, tmp69, , ,];
  let tmp81 = tmp69;
  if (tmp69) {
    tmp81 = "bot" === activeMode;
  }
  items22[2] = tmp81;
  items22[3] = tmp7;
  items22[4] = bottom;
  [tmp82, tmp83, tmp84, tmp85, tmp86] = items22;
  class ConjureChatSceneTsx2 {
    constructor() {
      paddingBottom = 0;
      if (closure_0) {
        tmp = closure_1;
        paddingBottom = 0;
        if (!closure_1) {
          tmp2 = globalThis;
          _Math = Math;
          tmp3 = closure_2;
          tmp4 = closure_3;
          paddingBottom = Math.max(closure_2.get(), closure_3);
        }
      }
      return { paddingBottom };
    }
  }
  const items23 = [tmp83, tmp84, tmp85, tmp86];
  ConjureChatSceneTsx2.__closure = items23;
  ConjureChatSceneTsx2.__workletHash = 8818171941973;
  ConjureChatSceneTsx2.__initData = tmp82;
  const animatedStyle = intl(1659).useAnimatedStyle(ConjureChatSceneTsx2);
  const intlResult16 = intl(1659);
  const items24 = [canAnnotate, tmp69, tmp7, bottom];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp88, tmp89, tmp90, tmp91] = items24;
  class ConjureChatSceneTsx3 {
    constructor() {
      num = 0;
      if (!closure_0) {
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
  const items25 = [tmp89, tmp90, tmp91];
  ConjureChatSceneTsx3.__closure = items25;
  ConjureChatSceneTsx3.__workletHash = 6849996535358;
  ConjureChatSceneTsx3.__initData = tmp88;
  const items26 = [availability.modes, frameSurfaceOptions, stateFromStores3, stateFromStores4];
  const animatedStyle1 = intl(1659).useAnimatedStyle(ConjureChatSceneTsx3);
  memo1 = obj2.useMemo(
    () =>
      conjurePreviewTargets.previewTargets(availability.modes, frameSurfaceOptions, stateFromStores3, stateFromStores4),
    items26,
  );
  const items27 = [activeMode, frameSurface, appChannel, view];
  memo2 = obj2.useMemo(
    () => conjurePreviewTargets.activePreviewTarget(activeMode, frameSurface, appChannel, view),
    items27,
  );
  let intl2 = intl(1113).intl;
  const stringResult = intl2.string(_modDef4381["N+VA1J"]);
  c30 = stringResult;
  const items28 = [memo2, availability.modes.length > 0 || tmp63, stringResult, tmp69];
  const memo3 = obj2.useMemo(() => {
    const obj = { id: "chat", label: null, page: null };
    let obj2 = require;
    let obj3 = dependencyMap;
    const intl = util.intl;
    let string = intl.string;
    obj.label = string(_modDef4381["1HH2p9"]);
    items = [obj];
    if (closure_23) {
      if (!closure_24) {
        let previewTargetLabel = c30;
        obj3 = { id: "preview", label: previewTargetLabel, page: null };
        const items1 = [obj3];
      } else {
        string = memo2;
      }
      obj2 = conjurePreviewTargets;
      previewTargetLabel = obj2.getPreviewTargetLabel(string);
    } else {
      const items2 = [];
      HermesBuiltin.arraySpread(items2, 1);
      return items;
    }
  }, items28);
  let tmp97 = null != memo2;
  const callback1 = obj2.useCallback((arg0) => {
    metroImportDefault.dismiss();
    _undefined2(0 === arg0);
  }, []);
  if (tmp97) {
    tmp97 = memo1.length > 1;
  }
  closure_31 = tmp97;
  const items29 = [memo2, tmp97, stringResult, tmp69, setAppChannel, setFrameSurface, setMode, setView, memo1];
  let first = availability.modes[0];
  let tmp100 = null != stateFromStores2;
  const memo4 = obj2.useMemo(() => {
    let tmp;
    if (null != memo2) {
      let tmp3;
      if (closure_24) {
        tmp3 = c30;
      }
      const obj = { prefix: tmp3, renderTrailingIcon: null, menuLabel: null, onShowMenu: null };
      let fn;
      if (closure_24) {
        if (closure_31) {
          fn = (color) => setView(closure_1_0(12955).ChevronSmallDownIcon, { size: "xs", color });
        }
      }
      obj.renderTrailingIcon = fn;
      const intl = util.intl;
      obj.menuLabel = intl.string(_modDef4381.I2ucou);
      let fn2;
      if (closure_31) {
        fn2 = () =>
          c1(19095)({
            targets,
            target,
            onChange(mode) {
              const previewTarget = closure_2_0(19093).selectPreviewTarget(
                mode,
                closure_1_12,
                closure_1_15,
                closure_1_17,
                closure_1_19,
              );
              closure_1_22(false);
            },
          });
      }
      const obj2 = { preview: null };
      obj.onShowMenu = fn2;
      obj2.preview = obj;
      tmp = obj2;
    }
    return tmp;
  }, items29);
  if (tmp100) {
    tmp100 = tmp45 !== tmp56;
  }
  if (tmp100) {
    let tmp101 = false === tmp56 && tmp45;
    if (tmp101) {
      tmp101 = null != first || tmp63;
      const tmp102 = null != first || tmp63;
    }
    if (tmp101) {
      if (null != first) {
        setMode(first);
      }
      tmp50(false);
    }
    tmp57(tmp45);
  }
  const intlResult17 = intl(1659);
  const intlResult18 = intl(9286);
  const segmentedControlState = intlResult18.useSegmentedControlState({
    items: memo3,
    pageWidth: useWindowDimensionsDefault().width - 2 * closure_23,
    onSetActiveIndex: callback1,
  });
  if (tmp49) {
    num2 = 0;
  } else {
    num2 = 1;
  }
  activeIndex = segmentedControlState.activeIndex;
  setActiveIndex = segmentedControlState.setActiveIndex;
  const items30 = [num2, activeIndex, setActiveIndex];
  const effect1 = obj2.useEffect(() => {
    if (activeIndex.get() !== num2) {
      setActiveIndex(tmp, false);
    }
  }, items30);
  const items31 = [previewAppId];
  const layoutEffect = obj2.useLayoutEffect(() => {
    if (null != previewAppId) {
      const result = ConjurePreviewActionCreators.setBuilderPreviewApplicationId(tmp);
      return () => closure_1_0(_undefined[45]).setBuilderPreviewApplicationId(null);
    }
  }, items31);
  const items32 = [previewAppId];
  const effect2 = obj2.useEffect(() => (null != previewAppId ? () => c1(c2[46])(previewAppId) : undefined), items32);
  let obj7 = {
    items: memo3,
    pageWidth: useWindowDimensionsDefault().width - 2 * closure_23,
    onSetActiveIndex: callback1,
  };
  ({ publishOptions, publish, indicator, hint, pendingChanges, text } = useConjureNativePublishButtonDefault(
    projectId,
    guildId,
  ));
  closure_35 = tmp3(19102)(projectId, publish, publishOptions);
  const tmp110 = useConjureNativePublishButtonDefault(projectId, guildId);
  canShare = tmp3(19132)(projectId).canShare;
  const tmp111 = useIsConjureProjectLiveDefault(stateFromStores);
  const items33 = [stateFromStores4];
  stateFromStores6 = intl(504).useStateFromStores(items33, () => {
    const currentUser = stateFromStores4.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const intlResult19 = intl(504);
  const items34 = [frameSurface];
  const items35 = [projectId, stateFromStores6];
  stateFromStores7 = intl(504).useStateFromStores(
    items34,
    () => ConjureConnectionStore.isAccessRefused(c1, stateFromStores6),
    items35,
  );
  if (projectGuildId == null) {
    projectGuildId = guildId;
  }
  const items36 = [projectId, projectGuildId];
  callback2 = obj2.useCallback(() => {
    const obj2 = {
      content: closure_2_19(ConjureSettingsSheetDefault, {
        projectId,
        guildId: projectGuildId,
        isPreview: true,
        onOpenChat() {
          return _undefined2(true);
        },
      }),
      key: ConjureSettingsSheet.CONJURE_SETTINGS_SHEET_KEY,
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items36);
  const items37 = [guildId, navigation, null != context];
  memo5 = obj2.useMemo(() => {
    if (closure_3) {
      function openHere(projectId) {
        _undefined.push(closure_0(dependencyMap[29]).ConjureScreenScenes.CHAT, { projectId, entryPoint: "remix" });
      }
    } else {
      openHere = conjureStandaloneScenes.projectOpener(closure_0, (id) =>
        closure_0(dependencyMap[29]).pushServerProjectScreen(closure_1_0, id, "remix"),
      );
    }
    return openHere;
  }, items37);
  const items38 = [guildId, memo5, stateFromStores];
  callback3 = obj2.useCallback(() => {
    if (null != stateFromStores) {
      const obj2 = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: null };
      const obj3 = { project: tmp, currentGuildId, onRemixed: memo5 };
      obj2.content = closure_2_19(ConjureRemixSheetDefault, obj3);
      ActionSheetActionCreators.showActionSheet(obj2);
    }
  }, items38);
  const items39 = [callback3, projectId];
  callback4 = obj2.useCallback(() => showConjureMoveProjectSheetDefault({ projectId, onMakeCopy: callback3 }), items39);
  const items40 = [projectId];
  callback5 = obj2.useCallback(() => openConjureShareSheetDefault({ projectId }), items40);
  const items41 = [projectId];
  callback6 = obj2.useCallback(() => {
    const obj2 = {
      key: ConjureConnectToolSheet.CONJURE_CONNECT_TOOL_SHEET_KEY,
      content: closure_2_19(ConjureConnectToolSheetDefault, { projectId }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items41);
  closure_46 = obj2.useRef(false);
  _require = tmp46(function* (arg0) {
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
        const intl2 = closure_0(1113).intl;
        obj8.text = intl2.string(projectId(4381).qqlUiW);
        obj8.icon = closure_0(17256).UndoIcon;
        projectId(5953).open("CONJURE_VERSION_RESTORING", obj8);
        c5 = 2;
        projectId(5953);
        c6 = 4;
        c7 = 1;
        return { value: closure_0(19188).restoreSourceHistoryEntry(closure_1, closure_130_0.sha), done: false };
      }
    } else if (2 === tmp8) {
      c5 = 0;
      ref.current = false;
      throw closure_4;
    } else if (3 === tmp8) {
      const intl = closure_0(1113).intl;
      closure_0(5952).presentError(intl.string(projectId(4381)["PSdo+w"]));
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
          const intl3 = closure_0(1113).intl;
          const obj16 = { title: null };
          obj16.title = closure_0(19185).versionTitle(closure_130_0.subject).short;
          obj13.text = intl3.formatToPlainString(projectId(4381).Z4n6LX, obj16);
          obj13.icon = closure_0(17256).UndoIcon;
          projectId(5953).open("CONJURE_VERSION_RESTORED", obj13);
          closure_0(19185);
          projectId(5953);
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
          closure_0(5952).presentError(closure_130_2);
          closure_0(5952);
        }
      }
      c5 = 0;
      ref.current = false;
    }
    yield closure_0(19193).rewindDataAfterVersionRestore(closure_1, closure_130_1);
    closure_3 = tmp4;
    closure_130_0 = closure_0;
    let tmp57 = closure_1;
    if (closure_1 === undefined) {
      tmp57 = null;
    }
    closure_130_1 = tmp57;
    return "formatToPlainString";
  });
  const items42 = [projectId];
  callback7 = obj2.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items42);
  const items43 = [callback7, projectId];
  callback8 = obj2.useCallback(() => {
    const obj2 = {
      key: ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY,
      content: closure_2_19(ConjureHistorySheetDefault, { projectId, onRestoreVersion: callback7 }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items43);
  const intlResult20 = intl(504);
  conjureDebugPaneEnabled = intl(19231).useConjureDebugPaneEnabled();
  const intlResult21 = intl(19231);
  isConjureMcpUiEnabled = intl(19232).useIsConjureMcpUiEnabled("ConjureChatScene");
  const items44 = [navigation, projectId];
  callback9 = obj2.useCallback(
    () => _undefined.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, { projectId }),
    items44,
  );
  customId = undefined;
  if (frameLaunchParams != null) {
    customId = frameLaunchParams.customId;
  }
  const items45 = [frameSurface, customId];
  const memo6 = obj2.useMemo(
    () => conjurePreviewSurface.getConjurePreviewSurface(undefined, frameSurface, customId),
    items45,
  );
  const tmp127 = view(useFrameBySurfaceDefault(previewAppId, memo6));
  closure_53 = tmp127;
  const items46 = [previewAppId];
  callback10 = obj2.useCallback(() => {
    if (null != previewAppId) {
      restartFrames.restartAppFrames(tmp);
    }
  }, items46);
  const intlResult22 = intl(19232);
  intl(1507).useRoute().key;
  const intlResult23 = intl(1507);
  let tmp129;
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
    tmp129 = onExit;
  }
  onExit = tmp129;
  const items47 = [tmp129, navigation];
  callback11 = obj2.useCallback(() => {
    if (null != onExit) {
      tmp();
    } else {
      _undefined.goBack();
    }
  }, items47);
  const items48 = [callback11, projectId];
  callback12 = obj2.useCallback(() => {
    closure_2_11(c1);
    callback11();
  }, items48);
  intlResult24 = intl(1507);
  const items49 = [setFrameSurface];
  const items50 = [projectId];
  stateFromStores8 = intl(504).useStateFromStores(items49, () => ConjureProjectStore.isProjectDeleting(c1), items50);
  const items51 = [stateFromStores8, callback12, projectId, null != context, navigation];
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
      callback12();
    }
  }, items51);
  let obj8 = { projectId, home: null, isShowing: null, onBack: null, onClose: null };
  let tmp135 = null;
  const intlResult25 = intl(504);
  if (null == context) {
    tmp135 = guildId;
  }
  obj8.home = tmp135;
  obj8.isShowing = function isShowing() {
    let tmp3 = null;
    if (closure_3) {
      tmp3 = c2;
    }
    return isShowingProject(c1, tmp3);
  };
  obj8.onBack = callback11;
  obj8.onClose = callback12;
  useConjureProjectLeaveDefault(obj8);
  const obj9 = { projectId, refreshApplicationId: null };
  const modes2 = availability.modes;
  const tmp3Result = useConjureProjectLeaveDefault;
  let tmp138 = null;
  if (modes2.includes("widget")) {
    tmp138 = null;
    if ("available" === availability.profileState) {
      tmp138 = widgetApplicationId;
    }
  }
  obj9.refreshApplicationId = tmp138;
  const tmp3Result1Result = useConjurePreviewMenuDefault(obj9);
  preview = tmp3Result1Result;
  const tmp3Result7 = useConjurePreviewMenuDefault;
  conjureRemoveTarget = intl(12544).useConjureRemoveTarget(projectId);
  const intlResult26 = intl(12544);
  const conjureAdminUnpublishLookup = intl(19237).useConjureAdminUnpublishLookup(projectId);
  const effect4 = obj2.useEffect(
    () => () => projectId(5671).hideActionSheet(closure_1_0(19238).CONJURE_CHAT_MORE_SHEET_KEY),
    [],
  );
  const items52 = [
    stateFromStores7,
    canShare,
    conjureDebugPaneEnabled,
    tmp74,
    guildId,
    callback6,
    callback9,
    callback8,
    callback4,
    callback2,
    callback5,
    callback10,
    isConjureMcpUiEnabled,
    tmp127,
    tmp3Result1Result,
    stateFromStores,
    conjureRemoveTarget,
  ];
  if (projectName != null) {
    let tmp148 = null;
    if (null != tmp129) {
      const obj10 = { onExit: tmp129 };
      tmp148 = setView(memo1, obj10);
    }
    const items53 = [tmp148];
    const obj11 = { onBack: callback11, showBorder: null, title: null, actions: null };
    let tmp153 = !tmp68;
    if (tmp68) {
      tmp153 = !projectExists;
    }
    if (!tmp153) {
      tmp153 = stateFromStores7;
    }
    obj11.showBorder = tmp153;
    let tmp155 = null;
    const tmp3Result8 = tmp3(19247);
    if (projectExists) {
      tmp155 = null;
      if (!stateFromStores7) {
        tmp155 = stateFromStores;
      }
    }
    const obj12 = { project: tmp155, title: projectName, onPressIcon: callback2, draft: null };
    if (pendingChanges) {
      pendingChanges = null == tmp33;
    }
    obj12.draft = pendingChanges;
    obj11.title = setView(tmp3(19248), obj12);
    let tmp146Result = null;
    if (projectExists) {
      let tmp151Result = null;
      if (null != stateFromStores) {
        tmp151Result = null;
        if (tmp111) {
          if (null == tmp33) {
            tmp151Result = null;
            if (appChannel(stateFromStores)) {
              let obj13 = { IconComponent: intl(10821).PaperPlusIcon, onPress: callback3, accessibilityLabel: null };
              let intl3 = intl(1113).intl;
              obj13.accessibilityLabel = intl3.string(tmp3(4381).XWgAfc);
              tmp151Result = tmp151(tmp3(19249), obj13);
              const tmp3Result10 = tmp3(19249);
            }
          } else {
            tmp151Result = null;
          }
        }
      }
      const items54 = [tmp151Result, ,];
      let tmp151Result9 = null;
      if (null != publish) {
        tmp151Result9 = null;
        if (null == tmp33) {
          const obj14 = {
            IconComponent: intl(10140).UploadIcon,
            onPress() {
              return closure_35("header");
            },
            disabled: "publishing" === indicator,
            dimmed: null == indicator,
            accessibilityLabel: text,
            accessibilityHint: hint,
            badge: null,
            badgeSize: null,
          };
          let tmp151Result8;
          if (null != indicator) {
            const obj15 = { indicator };
            tmp151Result8 = tmp151(tmp3(19250), obj15);
          }
          obj14.badge = tmp151Result8;
          let result1;
          if (null != indicator) {
            result1 = intl(19250).conjurePublishBadgeSize(indicator);
            const intlResult28 = intl(19250);
          }
          obj14.badgeSize = result1;
          tmp151Result9 = tmp151(tmp3(19249), obj14);
          const tmp3Result11 = tmp3(19249);
        }
      }
      let obj16 = { children: null };
      items54[1] = tmp151Result9;
      const obj17 = { IconComponent: intl(7913).MoreHorizontalIcon, onPress: tmp143, accessibilityLabel: null };
      const intl4 = intl(1113).intl;
      obj17.accessibilityLabel = intl4.string(intl(1113).t["UKOtz+"]);
      items54[2] = tmp151(tmp3(19249), obj17);
      obj16.children = items54;
      tmp146Result = tmp146(tmp147, obj16);
      const tmp3Result12 = tmp3(19249);
    }
    const obj18 = { children: null };
    obj11.actions = tmp146Result;
    items53[1] = setView(tmp3Result8, obj11);
    obj18.children = items53;
    let tmp146Result4 = tmp146(tmp147, obj18);
    const tmp3Result9 = tmp3(19248);
    isFocused = intl(1507).useIsFocused();
    const intlResult29 = intl(1507);
    const items55 = [availability];
    stateFromStores9 = intl(504).useStateFromStores(items55, () => "active" === availability.getState(), []);
    const items56 = [stateFromStores9, isFocused, projectId];
    const effect5 = obj2.useEffect(() => {
      if (isFocused) {
        if (stateFromStores9) {
          return application_id(c1);
        }
      }
    }, items56);
    let routeFocused;
    if (context != null) {
      routeFocused = context.routeFocused;
    }
    closure_64 = tmp171;
    const items57 = [true === routeFocused && isFocused, projectId];
    const effect6 = obj2.useEffect(() => {
      if (closure_64) {
        const globalChatProject = ConjureActionCreators.selectGlobalChatProject(c1);
        return () => closure_0(c2[22]).clearGlobalChatProject(projectId);
      }
    }, items57);
    const items58 = [guildId, projectId, tmp5];
    const effect7 = obj2.useEffect(() => {
      if (!closure_3) {
        const result = ConjureActionCreators.setSelectedProjectForGuild(closure_0, c1);
        return () => closure_0(c2[22]).setSelectedProjectForGuild(closure_1_0, null);
      }
    }, items58);
    if (!projectExists) {
      if (tmp42 !== projectId) {
        if (!stateFromStores7) {
          const obj19 = { style: tmp151Result14.contentBare, children: null };
          const items59 = [tmp151(tmp3(10621), { absolute: true, mix: true }), tmp146Result4];
          const obj20 = { style: null, children: null };
          const items60 = [,];
          ({ content: arr62[0], centered: arr62[1] } = tmp151Result14);
          obj20.style = items60;
          if (tmp22) {
            let tmp151Result10 = tmp151(stateFromStores1, {});
          } else {
            const obj21 = { style: tmp151Result14.listError, children: null };
            const obj22 = { variant: "heading-lg/semibold", color: "text-default", children: null };
            const intl5 = intl(1113).intl;
            obj22.children = intl5.string(tmp3(4381).G1WwgK);
            const items61 = [tmp151(intl(5762).Text, obj22), ,];
            const obj23 = { variant: "body-md/normal", color: "text-muted", children: null };
            const intl6 = intl(1113).intl;
            obj23.children = intl6.string(tmp3(4381).fINulo);
            items61[1] = tmp151(intl(5762).Text, obj23);
            const obj24 = { variant: "secondary", size: "sm", text: null, onPress: null };
            const intl7 = intl(1113).intl;
            obj24.text = intl7.string(tmp3(4381)["WFJ/vb"]);
            obj24.onPress = function onPress() {
              const obj = ConjureActionCreators;
              if (closure_3) {
                let missingConjureProjectNow = obj.fetchMissingConjureProjectNow(c1);
              } else {
                missingConjureProjectNow = obj.listGuildProjects(closure_0);
              }
              return missingConjureProjectNow;
            };
            items61[2] = tmp151(intl(5776).Button, obj24);
            obj21.children = items61;
            tmp151Result10 = tmp146(tmp174, obj21);
          }
          obj20.children = tmp151Result10;
          items59[2] = tmp151(stateFromStores3, obj20);
          obj19.children = items59;
          return tmp146(stateFromStores3, obj19);
        }
      }
    }
    if (null != tmp33) {
      if (!stateFromStores7) {
        if (projectExists) {
          const obj25 = { style: tmp151Result14.contentBare, children: null };
          const items62 = [tmp151(tmp3(10621), { absolute: true, mix: true }), tmp146Result4];
          const obj26 = { style: null, children: null };
          const items63 = [,];
          ({ content: arr65[0], centered: arr65[1] } = tmp151Result14);
          obj26.style = items63;
          const obj27 = { style: tmp151Result14.externalAppPanel, children: null };
          const obj28 = { variant: "heading-lg/semibold", color: "text-default", children: tmp33.title };
          const items64 = [tmp151(intl(5762).Text, obj28)];
          const obj29 = { variant: "body-md/normal", color: "text-muted", children: tmp33.body };
          items64[1] = tmp151(intl(5762).Text, obj29);
          obj27.children = items64;
          obj26.children = tmp146(stateFromStores3, obj27);
          items62[2] = tmp151(stateFromStores3, obj26);
          obj25.children = items62;
          tmp146(stateFromStores3, obj25);
        }
      }
    }
    if (!stateFromStores7) {
      if (projectExists) {
        const obj30 = { style: null, children: null };
        const items65 = [tmp151Result14.contentBare, animatedStyle];
        obj30.style = items65;
        const items66 = [tmp151(tmp3(10621), { absolute: true, mix: true }), tmp146Result4, ,];
        let tmp151Result11 = null;
        if (tmp68) {
          const obj31 = { style: tmp151Result14.segments, children: null };
          const obj32 = { state: segmentedControlState, extras: memo4 };
          obj31.children = tmp151(tmp3(19251), obj32);
          tmp151Result11 = tmp151(stateFromStores3, obj31);
        }
        items66[2] = tmp151Result11;
        const obj33 = { style: tmp151Result14.panes, children: null };
        let tmp151Result12 = null;
        if (hasItem1) {
          tmp151Result12 = null;
          if (null != previewAppId) {
            const obj34 = {
              style: tmp74 ? tmp151Result14.pane : tmp151Result14.paneBackstage,
              pointerEvents: null,
              accessibilityElementsHidden: null,
              importantForAccessibility: null,
              children: null,
            };
            let str8 = "none";
            if (tmp74) {
              str8 = "auto";
            }
            obj34.pointerEvents = str8;
            obj34.accessibilityElementsHidden = !tmp74;
            let str9 = "no-hide-descendants";
            if (tmp74) {
              str9 = "auto";
            }
            obj34.importantForAccessibility = str9;
            const obj35 = {
              applicationId: previewAppId,
              projectId,
              frameSurface,
              launch: frameLaunchParams,
              visible: tmp74,
              moved: "settled" === conjureMoveSettlingState,
            };
            obj34.children = tmp151(intl(19252).PreviewFrame, obj35);
            tmp151Result12 = tmp151(tmp180, obj34);
          }
        }
        const items67 = [tmp151Result12, ,];
        let tmp151Result13 = null;
        if (tmp69) {
          tmp151Result13 = null;
          if (null != previewAppId) {
            tmp151Result13 = null;
            if (!tmp74) {
              const obj36 = { style: tmp151Result14.pane, children: null };
              const obj37 = {
                projectId,
                previewApplicationId: previewAppId,
                mode: activeMode,
                availability,
                frameSurface,
                frameLaunchParams,
                widgetApplicationId,
                frameHostAvailable: tmp44,
                botInstall: memo,
                waitingForPreviewBot: tmp72,
                moveSettling: conjureMoveSettlingState,
              };
              obj36.children = tmp151(tmp3(19252), obj37);
              tmp151Result13 = tmp151(tmp180, obj36);
            }
          }
        }
        items67[1] = tmp151Result13;
        const items68 = [tmp151Result14.chatPane, ,];
        let paneHidden = tmp69;
        if (tmp69) {
          paneHidden = tmp151Result14.paneHidden;
        }
        const obj38 = { style: null, children: null };
        items68[1] = paneHidden;
        items68[2] = animatedStyle1;
        obj38.style = items68;
        const obj39 = { value: publishOptions, children: null };
        const obj40 = { value: projectId, children: null };
        const obj41 = { projectId, transcriptTopInset: tmp10, onRestoreVersion: callback7, hidden: tmp69 };
        obj40.children = tmp151(tmp3(19275), obj41);
        obj39.children = tmp151(intl(19158).ConjureFileMentionProjectContext.Provider, obj40);
        obj38.children = tmp151(intl(10869).ConjurePublishActionContext.Provider, obj39);
        items67[2] = tmp151(tmp3(1659).View, obj38);
        obj33.children = items67;
        items66[3] = tmp146(stateFromStores3, obj33);
        obj30.children = items66;
        let tmp146Result6 = tmp146(tmp3(1659).View, obj30);
      }
    }
    const obj42 = { style: tmp151Result14.contentBare, children: null };
    const items69 = [setView(tmp3(10621), { absolute: true, mix: true }), tmp146Result4];
    const obj43 = { style: null, children: null };
    const items70 = [,];
    ({ content: arr72[0], centered: arr72[1] } = tmp151Result14);
    obj43.style = items70;
    const obj44 = { style: tmp151Result14.listError, children: null };
    const obj45 = { variant: "heading-lg/semibold", color: "text-default", children: null };
    intl = intl(1113).intl;
    stringResult1 = intl.string(tmp3(4381).Y2sGrh);
    obj45.children = stringResult1;
    tmp151Result14 = tmp151(intl(5762).Text, obj45);
    obj44.children = tmp151Result14;
    obj43.children = setView(stateFromStores3, obj44);
    tmp146Result4 = tmp151(stateFromStores3, obj43);
    items69[2] = tmp146Result4;
    obj42.children = items69;
    tmp146Result6 = tmp146(stateFromStores3, obj42);
    const intlResult30 = intl(504);
  } else {
    if (!projectExists) {
      if (!tmp22) {
        if (tmp42 !== projectId) {
          let uk6jhJ = tmp3(4381).G1WwgK;
        }
        tmp144(uk6jhJ);
      }
    }
    uk6jhJ = tmp3(4381).uk6jhJ;
  }
}
