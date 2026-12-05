// discord_app/modules/conjure/builder/native/ConjureChatScene.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import useWindowDimensionsDefault from "../../../screen/useWindowDimensions.native.tsx";
import useSafeAreaInsetsDefault from "../../../safe_area/useSafeAreaInsets.native.tsx";
import _modDef4338 from "../../intl/ConjureUntranslated.messages.js";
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
import conjureStandaloneScenes from "conjureStandaloneScenes.tsx";
import useConjurePreviewBotDefault from "../../preview/useConjurePreviewBot.tsx";
import conjurePreviewTargets from "../../preview/conjurePreviewTargets.tsx";
import useConjureNativePublishButtonDefault from "../../publish/native/useConjureNativePublishButton.tsx";
import ConjureSettingsSheet from "../../settings/native/ConjureSettingsSheet.tsx";
import showConjureMoveProjectSheetDefault from "../../server_share/native/showConjureMoveProjectSheet.tsx";
import ConjureConnectToolSheet from "../../external_connections/native/ConjureConnectToolSheet.tsx";
import ConjureHistorySheet from "../../history/native/ConjureHistorySheet.tsx";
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
const ConjureConnectToolSheetDefault = ConjureConnectToolSheet;
const ConjureHistorySheetDefault = ConjureHistorySheet;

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
let ConjureConnectionStore = fn(7799);
({ closeConnection: closure_11, openConjureBuilder: closure_12 } = ConjureConnectionStore);
let ConjureConnectionStore = ConjureConnectionStore_mod;
const canRemixProject = fn(5370).canRemixProject;
const isLaunched = fn(5382).isLaunched;
const jsxProd = fn(21);
({ jsx: closure_19, Fragment: closure_20, jsxs: closure_21 } = jsxProd);
const createStyles = fn(5186);
let closure_22 = createStyles.createStyles((paddingBottom) => {
  const obj = {
    content: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, paddingBottom },
    contentBare: null,
    centered: null,
    listError: null,
    segments: null,
    addBotBanner: null,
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
  obj.segments = {
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingTop: nativeDefault.space.PX_4,
    paddingBottom: nativeDefault.space.PX_8,
    borderBottomWidth: 1,
    borderBottomColor: nativeDefault.colors.STANDALONE_CHANNEL_HEADER_BORDER,
  };
  const obj6 = {
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingTop: nativeDefault.space.PX_4,
    paddingBottom: nativeDefault.space.PX_8,
    borderBottomWidth: 1,
    borderBottomColor: nativeDefault.colors.STANDALONE_CHANNEL_HEADER_BORDER,
  };
  obj.addBotBanner = { paddingHorizontal: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8 };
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
  c19 = undefined;
  let callback;
  c21 = undefined;
  let conjurePreviewAddBotPrompt;
  closure_23 = undefined;
  closure_24 = undefined;
  let canAnnotate;
  c26 = undefined;
  let flag;
  let callback1;
  let memo1;
  let memo2;
  c31 = undefined;
  closure_32 = undefined;
  let num2;
  let activeIndex;
  let setActiveIndex;
  closure_36 = undefined;
  let canShare;
  let stateFromStores5;
  let stateFromStores6;
  projectGuildId = undefined;
  let callback3;
  let memo5;
  let callback4;
  let callback5;
  let callback6;
  let callback7;
  closure_47 = undefined;
  let callback8;
  let callback9;
  let conjureDebugPaneEnabled;
  let isConjureMcpUiEnabled;
  let callback10;
  let customId;
  closure_54 = undefined;
  let callback11;
  onExit = undefined;
  let callback12;
  let callback13;
  let stateFromStores7;
  let preview;
  let conjureRemoveTarget;
  let isFocused;
  let stateFromStores8;
  closure_65 = undefined;
  let intl = _require;
  let stringResult1 = dependencyMap;
  ({ entryPoint, onExit } = guildId);
  const navigation = require("useNavigation").useNavigation();
  const context = previewAppId.useContext(ConjureGlobalScreenContextDefault);
  asyncGeneratorStep = tmp5;
  const bottom = useSafeAreaInsetsDefault().bottom;
  let tmp152Result16 = conjurePreviewAddBotPrompt(bottom);
  const tmp7 = useAnimatedKeyboardHeightDefault();
  let obj = require("useNavigation");
  [tmp10, tmp11] = stateFromStores(previewAppId.useState(0), 2);
  const tmp9 = stateFromStores(previewAppId.useState(0), 2);
  items = [closure_24, require("../../../../../_runtime/metro/01711__.js").scheduleOnRN, tmp11, bottom];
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
  const items3 = [appChannel];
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
  const trackConjureBuilderOpened = intl(18852).useTrackConjureBuilderOpened(projectId, entryPoint);
  const intlResult1 = intl(18852);
  const items5 = [appChannel];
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
  const items7 = [appChannel];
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
  const items9 = [appChannel];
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
  const items11 = [appChannel, setFrameSurface];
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
  const intlResult6 = intl(7610);
  const tmp27 = previewAppId;
  const items13 = [view];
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
  const tmp28 = view;
  const items15 = [tmp28];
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
  const conjurePreviewMode = intl(18853).useConjurePreviewMode(obj5);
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
  const intlResult9 = intl(18853);
  const conjurePreviewModeRequests = intl(15035).useConjurePreviewModeRequests(projectId, (arg0) => {
    const modes = availability.modes;
    if (modes.includes(arg0)) {
      setMode(arg0);
    }
  });
  const intlResult10 = intl(15035);
  const conjureTraceRequests = intl(18855).useConjureTraceRequests(projectId, () =>
    _undefined.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, { projectId }),
  );
  const intlResult11 = intl(18855);
  [tmp40, c19] = stateFromStores(previewAppId.useState(null), 2);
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
        () => closure_1_19(projectId),
        () => {},
      );
    }
  }, items17);
  const tmp42 = null != previewAppId && null != getURLForApplicationDefault(previewAppId);
  const items18 = [projectId, guildId];
  callback = obj2.useCallback(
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
              const obj5 = { value: tmp4(18857).retryConjurePreviewBot(v1, tmp4), done: false };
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
              obj7.text = intl.string(v1(4338).ThLkCA);
              v1(5898).open("CONJURE_PREVIEW_BOT_INSTALL_FAILED", obj7);
              const obj = v1(5898);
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
    items18,
  );
  const tmp8Result = stateFromStores(previewAppId.useState(null), 2);
  [tmp47, tmp48] = stateFromStores(previewAppId.useState(true), 2);
  c21 = tmp48;
  const tmp8Result6 = stateFromStores(previewAppId.useState(true), 2);
  [tmp50, tmp51] = stateFromStores(previewAppId.useState(false), 2);
  let tmp52 = null;
  if (null != stateFromStores2) {
    tmp52 = tmp43;
  }
  const tmp8Result7 = stateFromStores(previewAppId.useState(false), 2);
  [tmp54, tmp55] = stateFromStores(previewAppId.useState(tmp52), 2);
  const tmp8Result8 = stateFromStores(previewAppId.useState(tmp52), 2);
  [tmp57, tmp58] = stateFromStores(previewAppId.useState(null), 2);
  const tmp8Result10 = stateFromStores(previewAppId.useState(projectId), 2);
  if (tmp8Result10[0] !== projectId) {
    tmp8Result10[1](projectId);
    tmp48(true);
    tmp51(false);
    tmp55(null);
    tmp58(null);
  }
  let tmp65 = tmp43;
  if (true === preview_ready) {
    tmp65 = null != previewAppId;
  }
  if (tmp65) {
    tmp65 = !isResolving;
  }
  if (tmp65) {
    tmp65 = availability.modes.length > 0;
  }
  const tmp8Result9 = stateFromStores(previewAppId.useState(null), 2);
  conjurePreviewAddBotPrompt = intl(18858).useConjurePreviewAddBotPrompt(projectId, guildId);
  if (tmp67) {
    tmp58(conjurePreviewAddBotPrompt.prompt.id);
    tmp48(false);
  }
  let tmp70 = tmp65;
  if (tmp65) {
    tmp70 = !tmp47;
  }
  closure_23 = tmp70;
  const intlResult12 = intl(18858);
  tmp67 = null != conjurePreviewAddBotPrompt && tmp65 && conjurePreviewAddBotPrompt.prompt.id !== tmp57;
  const conjureAgentNeedsPreview = intl(18860).useConjureAgentNeedsPreview(projectId);
  const intlResult13 = intl(18860);
  const conjureMoveSettlingState = intl(10723).useConjureMoveSettlingState(projectId);
  const tmp73 = useConjurePreviewBotDefault(stateFromStores, stateFromStores2, activeMode);
  closure_24 = tmp73;
  let hasItem = tmp65;
  if (tmp65) {
    hasItem = tmp42;
  }
  if (hasItem) {
    let modes = availability.modes;
    hasItem = modes.includes("frame");
  }
  if (hasItem) {
    hasItem = "settling" !== conjureMoveSettlingState;
  }
  if (hasItem) {
    hasItem = !tmp73;
  }
  let tmp75 = hasItem;
  if (hasItem) {
    tmp75 = tmp70;
  }
  if (tmp75) {
    tmp75 = "frame" === activeMode;
  }
  canAnnotate = tmp75;
  if (hasItem) {
    let tmp76 = tmp50;
    if (!tmp50) {
      tmp76 = tmp75;
    }
    if (!tmp76) {
      tmp76 = conjureAgentNeedsPreview;
    }
    hasItem = tmp76;
  }
  let tmp77 = hasItem;
  if (hasItem) {
    tmp77 = !tmp50;
  }
  if (tmp77) {
    tmp51(true);
  }
  const intlResult14 = intl(10723);
  let obj6 = { installScope: install_scope, previewReady: true === preview_ready, integrationInstalled: null };
  let prop3;
  if (stateFromStores2 != null) {
    prop3 = stateFromStores2.integration_installed;
  }
  if (prop3 == null) {
    prop3 = null;
  }
  obj6.integrationInstalled = prop3;
  let result = intl(10729).previewBotInstallBlocksMode(activeMode, obj6);
  c26 = result;
  flag = undefined;
  if (conjurePreviewAddBotPrompt != null) {
    flag = conjurePreviewAddBotPrompt.adding;
  }
  if (flag == null) {
    flag = false;
  }
  if (!flag) {
    flag = intlResult6.useApplication(tmp27).isLoading;
  }
  const items19 = [conjurePreviewAddBotPrompt];
  callback1 = obj2.useCallback(
    tmp44(function* () {
      if (conjurePreviewAddBotPrompt != null) {
        const onAddBotResult = conjurePreviewAddBotPrompt.onAddBot();
      }
      yield onAddBotResult;
      if (1 === tmp7) {
        dependencyMap = 0;
        const obj7 = { text: null, variant: "critical" };
        const intl = tmp3(1113).intl;
        obj7.text = intl.string(v2(4338)["Cf+Xxg"]);
        v2(5898).open("CONJURE_BOT_PERMISSIONS_ALLOW_FAILED", obj7);
        c3 = 3;
        v2(5898);
      } else if (arg0 === 1) {
        c3 = 3;
        throw value;
      } else if (arg0 !== 2) {
        dependencyMap = 0;
      }
      return value;
    }),
    items19,
  );
  const items20 = [flag, conjurePreviewAddBotPrompt, tmp73, result, callback, callback1];
  const memo = obj2.useMemo(() => {
    let tmp = null;
    if (c26) {
      const obj = { onAddBot: null != conjurePreviewAddBotPrompt ? callback1 : callback, loading: null };
      let tmp3 = flag;
      if (!flag) {
        tmp3 = closure_24;
      }
      obj.loading = tmp3;
      tmp = obj;
    }
    return tmp;
  }, items20);
  const intlResult15 = intl(10729);
  const items21 = [canAnnotate, tmp70, , ,];
  let tmp83 = tmp70;
  if (tmp70) {
    tmp83 = "bot" === activeMode;
  }
  items21[2] = tmp83;
  items21[3] = tmp7;
  items21[4] = bottom;
  [tmp84, tmp85, tmp86, tmp87, tmp88] = items21;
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
  const items22 = [tmp85, tmp86, tmp87, tmp88];
  ConjureChatSceneTsx2.__closure = items22;
  ConjureChatSceneTsx2.__workletHash = 8818171941973;
  ConjureChatSceneTsx2.__initData = tmp84;
  const animatedStyle = intl(1658).useAnimatedStyle(ConjureChatSceneTsx2);
  const intlResult16 = intl(1658);
  const items23 = [c26, tmp70, tmp7, bottom];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  [tmp90, tmp91, tmp92, tmp93] = items23;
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
  const items24 = [tmp91, tmp92, tmp93];
  ConjureChatSceneTsx3.__closure = items24;
  ConjureChatSceneTsx3.__workletHash = 6849996535358;
  ConjureChatSceneTsx3.__initData = tmp90;
  const items25 = [availability.modes, frameSurfaceOptions, stateFromStores3, stateFromStores4];
  const animatedStyle1 = intl(1658).useAnimatedStyle(ConjureChatSceneTsx3);
  memo1 = obj2.useMemo(
    () =>
      conjurePreviewTargets.previewTargets(availability.modes, frameSurfaceOptions, stateFromStores3, stateFromStores4),
    items25,
  );
  const items26 = [activeMode, frameSurface, appChannel, view];
  memo2 = obj2.useMemo(
    () => conjurePreviewTargets.activePreviewTarget(activeMode, frameSurface, appChannel, view),
    items26,
  );
  let intl2 = intl(1113).intl;
  const stringResult = intl2.string(_modDef4338["N+VA1J"]);
  c31 = stringResult;
  const items27 = [memo2, availability.modes.length, stringResult, tmp70];
  const memo3 = obj2.useMemo(() => {
    const obj = { id: "chat", label: null, page: null };
    let obj2 = require;
    let obj3 = dependencyMap;
    const intl = util.intl;
    let string = intl.string;
    obj.label = string(_modDef4338["1HH2p9"]);
    items = [obj];
    if (availability.modes.length > 0) {
      if (!closure_23) {
        let previewTargetLabel = c31;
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
  }, items27);
  let tmp99 = null != memo2;
  const callback2 = obj2.useCallback((arg0) => {
    metroImportDefault.dismiss();
    _undefined2(0 === arg0);
  }, []);
  if (tmp99) {
    tmp99 = memo1.length > 1;
  }
  closure_32 = tmp99;
  const items28 = [memo2, tmp99, stringResult, tmp70, setAppChannel, setFrameSurface, setMode, setView, memo1];
  let first = availability.modes[0];
  let tmp102 = null != stateFromStores2;
  const memo4 = obj2.useMemo(() => {
    let tmp;
    if (null != memo2) {
      let tmp3;
      if (closure_23) {
        tmp3 = c31;
      }
      const obj = { prefix: tmp3, renderTrailingIcon: null, menuLabel: null, onShowMenu: null };
      let fn;
      if (closure_23) {
        if (closure_32) {
          fn = (color) => closure_1_19(closure_1_0(12798).ChevronSmallDownIcon, { size: "xs", color });
        }
      }
      obj.renderTrailingIcon = fn;
      const intl = util.intl;
      obj.menuLabel = intl.string(_modDef4338.I2ucou);
      let fn2;
      if (closure_32) {
        fn2 = () =>
          c1(18863)({
            targets,
            target,
            onChange(mode) {
              const previewTarget = closure_2_0(18861).selectPreviewTarget(
                mode,
                closure_1_11,
                closure_1_14,
                closure_1_16,
                closure_1_18,
              );
              closure_1_21(false);
            },
          });
      }
      const obj2 = { preview: null };
      obj.onShowMenu = fn2;
      obj2.preview = obj;
      tmp = obj2;
    }
    return tmp;
  }, items28);
  if (tmp102) {
    tmp102 = tmp43 !== tmp54;
  }
  if (tmp102) {
    if (tmp103) {
      setMode(first);
      tmp48(false);
    }
    tmp55(tmp43);
    tmp103 = false === tmp54 && tmp43 && null != first;
  }
  const intlResult17 = intl(1658);
  const intlResult18 = intl(9209);
  const segmentedControlState = intlResult18.useSegmentedControlState({
    items: memo3,
    pageWidth: useWindowDimensionsDefault().width - 2 * closure_23,
    onSetActiveIndex: callback2,
  });
  if (tmp47) {
    num2 = 0;
  } else {
    num2 = 1;
  }
  activeIndex = segmentedControlState.activeIndex;
  setActiveIndex = segmentedControlState.setActiveIndex;
  const items29 = [num2, activeIndex, setActiveIndex];
  const effect1 = obj2.useEffect(() => {
    if (activeIndex.get() !== num2) {
      setActiveIndex(tmp, false);
    }
  }, items29);
  const items30 = [previewAppId];
  const layoutEffect = obj2.useLayoutEffect(() => {
    if (null != previewAppId) {
      const result = ConjurePreviewActionCreators.setBuilderPreviewApplicationId(tmp);
      return () => closure_1_0(_undefined[44]).setBuilderPreviewApplicationId(null);
    }
  }, items30);
  const items31 = [previewAppId];
  const effect2 = obj2.useEffect(() => (null != previewAppId ? () => c1(c2[45])(previewAppId) : undefined), items31);
  let obj7 = {
    items: memo3,
    pageWidth: useWindowDimensionsDefault().width - 2 * closure_23,
    onSetActiveIndex: callback2,
  };
  ({ publishOptions, publish, indicator, hint, text, pendingChanges } = useConjureNativePublishButtonDefault(
    projectId,
    guildId,
  ));
  closure_36 = tmp3(18869)(projectId, publish, publishOptions);
  const tmp111 = useConjureNativePublishButtonDefault(projectId, guildId);
  canShare = tmp3(18896)(projectId).canShare;
  const tmp112 = useIsConjureProjectLiveDefault(stateFromStores);
  const items32 = [availability];
  stateFromStores5 = intl(504).useStateFromStores(items32, () => {
    const currentUser = availability.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const intlResult19 = intl(504);
  const items33 = [frameSurfaceOptions];
  const items34 = [projectId, stateFromStores5];
  stateFromStores6 = intl(504).useStateFromStores(
    items33,
    () => ConjureConnectionStore.isAccessRefused(c1, stateFromStores5),
    items34,
  );
  if (projectGuildId == null) {
    projectGuildId = guildId;
  }
  const items35 = [projectId, projectGuildId];
  callback3 = obj2.useCallback(() => {
    const obj2 = {
      content: closure_2_19(ConjureSettingsSheetDefault, { projectId, guildId: projectGuildId, isPreview: true }),
      key: ConjureSettingsSheet.CONJURE_SETTINGS_SHEET_KEY,
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items35);
  const items36 = [guildId, navigation, null != context];
  memo5 = obj2.useMemo(() => {
    if (closure_3) {
      function openHere(projectId) {
        _undefined.push(closure_0(dependencyMap[28]).ConjureScreenScenes.CHAT, { projectId, entryPoint: "remix" });
      }
    } else {
      openHere = conjureStandaloneScenes.projectOpener(closure_0, (arg0) =>
        closure_0(dependencyMap[28]).pushServerProjectScreen(closure_1_0, arg0, "remix"),
      );
    }
    return openHere;
  }, items36);
  const items37 = [guildId, memo5, stateFromStores];
  callback4 = obj2.useCallback(() => {
    if (null != stateFromStores) {
      const obj2 = { key: ConjureRemixSheet.CONJURE_REMIX_SHEET_KEY, content: null };
      const obj3 = { project: tmp, currentGuildId, onRemixed: memo5 };
      obj2.content = closure_2_19(ConjureRemixSheetDefault, obj3);
      ActionSheetActionCreators.showActionSheet(obj2);
    }
  }, items37);
  const items38 = [callback4, projectId];
  callback5 = obj2.useCallback(() => showConjureMoveProjectSheetDefault({ projectId, onMakeCopy: callback4 }), items38);
  const items39 = [projectId];
  callback6 = obj2.useCallback(() => openConjureShareSheetDefault({ projectId }), items39);
  const items40 = [projectId];
  callback7 = obj2.useCallback(() => {
    const obj2 = {
      key: ConjureConnectToolSheet.CONJURE_CONNECT_TOOL_SHEET_KEY,
      content: closure_2_19(ConjureConnectToolSheetDefault, { projectId }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items40);
  closure_47 = obj2.useRef(false);
  _require = tmp44(function* (arg0) {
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
        obj8.text = intl2.string(projectId(4338).qqlUiW);
        obj8.icon = closure_0(17079).UndoIcon;
        projectId(5898).open("CONJURE_VERSION_RESTORING", obj8);
        c5 = 2;
        projectId(5898);
        c6 = 4;
        c7 = 1;
        return { value: closure_0(18966).restoreSourceHistoryEntry(closure_1, closure_130_0.sha), done: false };
      }
    } else if (2 === tmp8) {
      c5 = 0;
      ref.current = false;
      throw closure_4;
    } else if (3 === tmp8) {
      const intl = closure_0(1113).intl;
      closure_0(5897).presentError(intl.string(projectId(4338)["PSdo+w"]));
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
          obj16.title = closure_0(18968).versionTitle(closure_130_0.subject).short;
          obj13.text = intl3.formatToPlainString(projectId(4338).Z4n6LX, obj16);
          obj13.icon = closure_0(17079).UndoIcon;
          projectId(5898).open("CONJURE_VERSION_RESTORED", obj13);
          closure_0(18968);
          projectId(5898);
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
          closure_0(5897).presentError(closure_130_2);
          closure_0(5897);
        }
      }
      c5 = 0;
      ref.current = false;
    }
    yield closure_0(18969).rewindDataAfterVersionRestore(closure_1, closure_130_1);
    closure_3 = tmp4;
    closure_130_0 = closure_0;
    let tmp57 = closure_1;
    if (closure_1 === undefined) {
      tmp57 = null;
    }
    closure_130_1 = tmp57;
    return "formatToPlainString";
  });
  const items41 = [projectId];
  callback8 = obj2.useCallback(function () {
    const self = this;
    const apply = closure_0.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }, items41);
  const items42 = [callback8, projectId];
  callback9 = obj2.useCallback(() => {
    const obj2 = {
      key: ConjureHistorySheet.CONJURE_HISTORY_SHEET_KEY,
      content: closure_2_19(ConjureHistorySheetDefault, { projectId, onRestoreVersion: callback8 }),
    };
    ActionSheetActionCreators.showActionSheet(obj2);
  }, items42);
  const intlResult20 = intl(504);
  conjureDebugPaneEnabled = intl(18985).useConjureDebugPaneEnabled();
  const intlResult21 = intl(18985);
  isConjureMcpUiEnabled = intl(18986).useIsConjureMcpUiEnabled("ConjureChatScene");
  const items43 = [navigation, projectId];
  callback10 = obj2.useCallback(
    () => _undefined.push(conjureStandaloneScenes.ConjureScreenScenes.DEBUG, { projectId }),
    items43,
  );
  customId = undefined;
  if (frameLaunchParams != null) {
    customId = frameLaunchParams.customId;
  }
  const items44 = [frameSurface, customId];
  const memo6 = obj2.useMemo(
    () => conjurePreviewSurface.getConjurePreviewSurface(undefined, frameSurface, customId),
    items44,
  );
  const tmp128 = setView(useFrameBySurfaceDefault(previewAppId, memo6));
  closure_54 = tmp128;
  const items45 = [previewAppId];
  callback11 = obj2.useCallback(() => {
    if (null != previewAppId) {
      restartFrames.restartAppFrames(tmp);
    }
  }, items45);
  const intlResult22 = intl(18986);
  intl(1506).useRoute().key;
  const intlResult23 = intl(1506);
  let tmp130;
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
    tmp130 = onExit;
  }
  onExit = tmp130;
  const items46 = [tmp130, navigation];
  callback12 = obj2.useCallback(() => {
    if (null != onExit) {
      tmp();
    } else {
      _undefined.goBack();
    }
  }, items46);
  const items47 = [callback12, projectId];
  callback13 = obj2.useCallback(() => {
    closure_2_11(c1);
    callback12();
  }, items47);
  intlResult24 = intl(1506);
  const items48 = [appChannel];
  const items49 = [projectId];
  stateFromStores7 = intl(504).useStateFromStores(items48, () => ConjureProjectStore.isProjectDeleting(c1), items49);
  const items50 = [stateFromStores7, callback13, projectId, null != context, navigation];
  const effect3 = obj2.useEffect(() => {
    let tmp = stateFromStores7;
    if (stateFromStores7) {
      let tmp5 = null;
      if (closure_3) {
        tmp5 = c2;
      }
      tmp = isShowingProject(c1, tmp5);
    }
    if (tmp) {
      callback13();
    }
  }, items50);
  let obj8 = { projectId, home: null, isShowing: null, onBack: null, onClose: null };
  let tmp136 = null;
  const intlResult25 = intl(504);
  if (null == context) {
    tmp136 = guildId;
  }
  obj8.home = tmp136;
  obj8.isShowing = function isShowing() {
    let tmp3 = null;
    if (closure_3) {
      tmp3 = c2;
    }
    return isShowingProject(c1, tmp3);
  };
  obj8.onBack = callback12;
  obj8.onClose = callback13;
  useConjureProjectLeaveDefault(obj8);
  const obj9 = { projectId, refreshApplicationId: null };
  const modes2 = availability.modes;
  const tmp3Result = useConjureProjectLeaveDefault;
  let tmp139 = null;
  if (modes2.includes("widget")) {
    tmp139 = null;
    if ("available" === availability.profileState) {
      tmp139 = widgetApplicationId;
    }
  }
  obj9.refreshApplicationId = tmp139;
  const tmp3Result1Result = useConjurePreviewMenuDefault(obj9);
  preview = tmp3Result1Result;
  const tmp3Result7 = useConjurePreviewMenuDefault;
  conjureRemoveTarget = intl(12377).useConjureRemoveTarget(projectId);
  const intlResult26 = intl(12377);
  const conjureAdminUnpublishLookup = intl(18991).useConjureAdminUnpublishLookup(projectId);
  const effect4 = obj2.useEffect(
    () => () => projectId(5616).hideActionSheet(closure_1_0(18992).CONJURE_CHAT_MORE_SHEET_KEY),
    [],
  );
  const items51 = [
    stateFromStores6,
    canShare,
    conjureDebugPaneEnabled,
    tmp75,
    guildId,
    callback7,
    callback10,
    callback9,
    callback5,
    callback3,
    callback6,
    callback11,
    isConjureMcpUiEnabled,
    tmp128,
    tmp3Result1Result,
    stateFromStores,
    conjureRemoveTarget,
  ];
  if (projectName != null) {
    let tmp149 = null;
    if (null != tmp130) {
      const obj10 = { onExit: tmp130 };
      tmp149 = c19(callback1, obj10);
    }
    const items52 = [tmp149];
    const obj11 = { onBack: callback12, showBorder: null, title: null, actions: null };
    let tmp154 = !tmp65;
    if (tmp65) {
      tmp154 = !projectExists;
    }
    if (!tmp154) {
      tmp154 = stateFromStores6;
    }
    obj11.showBorder = tmp154;
    let tmp156 = null;
    const tmp3Result8 = tmp3(19001);
    if (projectExists) {
      tmp156 = null;
      if (!stateFromStores6) {
        tmp156 = stateFromStores;
      }
    }
    const obj12 = { project: tmp156, title: projectName, onPressIcon: callback3, draft: pendingChanges };
    obj11.title = c19(tmp3(19002), obj12);
    let tmp147Result = null;
    if (projectExists) {
      let tmp152Result = null;
      if (null != stateFromStores) {
        tmp152Result = null;
        if (tmp112) {
          tmp152Result = null;
          if (setAppChannel(stateFromStores)) {
            let obj13 = { IconComponent: intl(10708).PaperPlusIcon, onPress: callback4, accessibilityLabel: null };
            let intl3 = intl(1113).intl;
            obj13.accessibilityLabel = intl3.string(tmp3(4338).XWgAfc);
            tmp152Result = tmp152(tmp3(19003), obj13);
            const tmp3Result10 = tmp3(19003);
          }
        }
      }
      const items53 = [tmp152Result, ,];
      let tmp152Result10 = null;
      if (null != publish) {
        const obj14 = {
          IconComponent: intl(10063).UploadIcon,
          onPress() {
            return closure_36("header");
          },
          disabled: "publishing" === indicator,
          dimmed: null == indicator,
          accessibilityLabel: text,
          accessibilityHint: hint,
          badge: null,
          badgeSize: null,
        };
        let tmp152Result9;
        if (null != indicator) {
          const obj15 = { indicator };
          tmp152Result9 = tmp152(tmp3(19004), obj15);
        }
        obj14.badge = tmp152Result9;
        let result1;
        if (null != indicator) {
          result1 = intl(19004).conjurePublishBadgeSize(indicator);
          const intlResult28 = intl(19004);
        }
        obj14.badgeSize = result1;
        tmp152Result10 = tmp152(tmp3(19003), obj14);
        const tmp3Result11 = tmp3(19003);
      }
      let obj16 = { children: null };
      items53[1] = tmp152Result10;
      const obj17 = { IconComponent: intl(7848).MoreHorizontalIcon, onPress: tmp144, accessibilityLabel: null };
      const intl4 = intl(1113).intl;
      obj17.accessibilityLabel = intl4.string(intl(1113).t["UKOtz+"]);
      items53[2] = tmp152(tmp3(19003), obj17);
      obj16.children = items53;
      tmp147Result = tmp147(tmp148, obj16);
      const tmp3Result12 = tmp3(19003);
    }
    const obj18 = { children: null };
    obj11.actions = tmp147Result;
    items52[1] = c19(tmp3Result8, obj11);
    obj18.children = items52;
    let tmp147Result3 = tmp147(tmp148, obj18);
    const tmp3Result9 = tmp3(19002);
    isFocused = intl(1506).useIsFocused();
    const intlResult29 = intl(1506);
    const items54 = [activeMode];
    stateFromStores8 = intl(504).useStateFromStores(items54, () => "active" === activeMode.getState(), []);
    const items55 = [stateFromStores8, isFocused, projectId];
    const effect5 = obj2.useEffect(() => {
      if (isFocused) {
        if (stateFromStores8) {
          return application_id(c1);
        }
      }
    }, items55);
    let routeFocused;
    if (context != null) {
      routeFocused = context.routeFocused;
    }
    closure_65 = tmp172;
    const items56 = [true === routeFocused && isFocused, projectId];
    const effect6 = obj2.useEffect(() => {
      if (closure_65) {
        const globalChatProject = ConjureActionCreators.selectGlobalChatProject(c1);
        return () => closure_0(c2[22]).clearGlobalChatProject(projectId);
      }
    }, items56);
    const items57 = [guildId, projectId, tmp5];
    const effect7 = obj2.useEffect(() => {
      if (!closure_3) {
        const result = ConjureActionCreators.setSelectedProjectForGuild(closure_0, c1);
        return () => closure_0(c2[22]).setSelectedProjectForGuild(closure_1_0, null);
      }
    }, items57);
    if (!projectExists) {
      if (tmp40 !== projectId) {
        if (!stateFromStores6) {
          const obj19 = { style: tmp152Result16.contentBare, children: null };
          const items58 = [tmp152(tmp3(10509), { absolute: true, mix: true }), tmp147Result3];
          const obj20 = { style: null, children: null };
          const items59 = [,];
          ({ content: arr61[0], centered: arr61[1] } = tmp152Result16);
          obj20.style = items59;
          if (tmp22) {
            let tmp152Result11 = tmp152(stateFromStores1, {});
          } else {
            const obj21 = { style: tmp152Result16.listError, children: null };
            const obj22 = { variant: "heading-lg/semibold", color: "text-default", children: null };
            const intl5 = intl(1113).intl;
            obj22.children = intl5.string(tmp3(4338).G1WwgK);
            const items60 = [tmp152(intl(5707).Text, obj22), ,];
            const obj23 = { variant: "body-md/normal", color: "text-muted", children: null };
            const intl6 = intl(1113).intl;
            obj23.children = intl6.string(tmp3(4338).fINulo);
            items60[1] = tmp152(intl(5707).Text, obj23);
            const obj24 = { variant: "secondary", size: "sm", text: null, onPress: null };
            const intl7 = intl(1113).intl;
            obj24.text = intl7.string(tmp3(4338)["WFJ/vb"]);
            obj24.onPress = function onPress() {
              const obj = ConjureActionCreators;
              if (closure_3) {
                let missingConjureProjectNow = obj.fetchMissingConjureProjectNow(c1);
              } else {
                missingConjureProjectNow = obj.listGuildProjects(closure_0);
              }
              return missingConjureProjectNow;
            };
            items60[2] = tmp152(intl(5721).Button, obj24);
            obj21.children = items60;
            tmp152Result11 = tmp147(tmp175, obj21);
          }
          obj20.children = tmp152Result11;
          items58[2] = tmp152(stateFromStores4, obj20);
          obj19.children = items58;
          return tmp147(stateFromStores4, obj19);
        }
      }
    }
    if (!stateFromStores6) {
      if (projectExists) {
        const obj25 = { style: null, children: null };
        const items61 = [tmp152Result16.contentBare, animatedStyle];
        obj25.style = items61;
        const items62 = [tmp152(tmp3(10509), { absolute: true, mix: true }), tmp147Result3, , ,];
        let tmp152Result12 = null;
        if (tmp65) {
          const obj26 = { style: tmp152Result16.segments, children: null };
          const obj27 = { state: segmentedControlState, extras: memo4 };
          obj26.children = tmp152(tmp3(19005), obj27);
          tmp152Result12 = tmp152(stateFromStores4, obj26);
        }
        items62[2] = tmp152Result12;
        let tmp152Result13 = null;
        if (null != conjurePreviewAddBotPrompt) {
          tmp152Result13 = null;
          if (tmp70) {
            const obj28 = { style: tmp152Result16.addBotBanner, children: null };
            const obj29 = {
              reason: conjurePreviewAddBotPrompt.prompt.reason,
              permissions: conjurePreviewAddBotPrompt.permissions,
              loading: flag,
              onAddBot: callback1,
              onDismiss: conjurePreviewAddBotPrompt.onDismiss,
            };
            obj28.children = tmp152(tmp3(19006), obj29);
            tmp152Result13 = tmp152(stateFromStores4, obj28);
          }
        }
        items62[3] = tmp152Result13;
        const obj30 = { style: tmp152Result16.panes, children: null };
        let tmp152Result14 = null;
        if (hasItem) {
          tmp152Result14 = null;
          if (null != previewAppId) {
            const obj31 = {
              style: tmp75 ? tmp152Result16.pane : tmp152Result16.paneBackstage,
              pointerEvents: null,
              accessibilityElementsHidden: null,
              importantForAccessibility: null,
              children: null,
            };
            let str7 = "none";
            if (tmp75) {
              str7 = "auto";
            }
            obj31.pointerEvents = str7;
            obj31.accessibilityElementsHidden = !tmp75;
            let str8 = "no-hide-descendants";
            if (tmp75) {
              str8 = "auto";
            }
            obj31.importantForAccessibility = str8;
            const obj32 = {
              applicationId: previewAppId,
              projectId,
              frameSurface,
              launch: frameLaunchParams,
              visible: tmp75,
              moved: "settled" === conjureMoveSettlingState,
            };
            obj31.children = tmp152(intl(19007).PreviewFrame, obj32);
            tmp152Result14 = tmp152(tmp182, obj31);
          }
        }
        const items63 = [tmp152Result14, ,];
        let tmp152Result15 = null;
        if (tmp70) {
          tmp152Result15 = null;
          if (null != previewAppId) {
            tmp152Result15 = null;
            if (!tmp75) {
              const obj33 = { style: tmp152Result16.pane, children: null };
              const obj34 = {
                projectId,
                previewApplicationId: previewAppId,
                mode: activeMode,
                availability,
                frameSurface,
                frameLaunchParams,
                widgetApplicationId,
                frameHostAvailable: tmp42,
                botInstall: memo,
                waitingForPreviewBot: tmp73,
                moveSettling: conjureMoveSettlingState,
              };
              obj33.children = tmp152(tmp3(19007), obj34);
              tmp152Result15 = tmp152(tmp182, obj33);
            }
          }
        }
        items63[1] = tmp152Result15;
        const items64 = [tmp152Result16.chatPane, ,];
        let paneHidden = tmp70;
        if (tmp70) {
          paneHidden = tmp152Result16.paneHidden;
        }
        const obj35 = { style: null, children: null };
        items64[1] = paneHidden;
        items64[2] = animatedStyle1;
        obj35.style = items64;
        const obj36 = { value: publishOptions, children: null };
        const obj37 = { value: projectId, children: null };
        const obj38 = { projectId, transcriptTopInset: tmp10, onRestoreVersion: callback8, hidden: tmp70 };
        obj37.children = tmp152(tmp3(19027), obj38);
        obj36.children = tmp152(intl(18918).ConjureFileMentionProjectContext.Provider, obj37);
        obj35.children = tmp152(intl(10731).ConjurePublishActionContext.Provider, obj36);
        items63[2] = tmp152(tmp3(1658).View, obj35);
        obj30.children = items63;
        items62[4] = tmp147(stateFromStores4, obj30);
        obj25.children = items62;
        let tmp147Result4 = tmp147(tmp3(1658).View, obj25);
      }
    }
    const obj39 = { style: tmp152Result16.contentBare, children: null };
    const items65 = [c19(tmp3(10509), { absolute: true, mix: true }), tmp147Result3];
    const obj40 = { style: null, children: null };
    const items66 = [,];
    ({ content: arr68[0], centered: arr68[1] } = tmp152Result16);
    obj40.style = items66;
    const obj41 = { style: tmp152Result16.listError, children: null };
    const obj42 = { variant: "heading-lg/semibold", color: "text-default", children: null };
    intl = intl(1113).intl;
    stringResult1 = intl.string(tmp3(4338).Y2sGrh);
    obj42.children = stringResult1;
    tmp152Result16 = tmp152(intl(5707).Text, obj42);
    obj41.children = tmp152Result16;
    obj40.children = c19(stateFromStores4, obj41);
    tmp147Result3 = tmp152(stateFromStores4, obj40);
    items65[2] = tmp147Result3;
    obj39.children = items65;
    tmp147Result4 = tmp147(stateFromStores4, obj39);
    const intlResult30 = intl(504);
  } else {
    if (!projectExists) {
      if (!tmp22) {
        if (tmp40 !== projectId) {
          let uk6jhJ = tmp3(4338).G1WwgK;
        }
        tmp145(uk6jhJ);
      }
    }
    uk6jhJ = tmp3(4338).uk6jhJ;
  }
}
