// discord_app/modules/conjure/builder/native/ConjureStandaloneScreen.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import Link from "../../../../../_runtime/01510_Link.js";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import ConjureActivity from "../../projects/ConjureActivity.tsx";
import NavigatorHeader from "../../../../design/components/Navigator/native/NavigatorHeader.native.tsx";
import ConjureActionCreators from "../../projects/ConjureActionCreators.tsx";
import PressableNavigatorBackIcon from "../../../main_tabs_v2/native/shared_components/navigator/PressableNavigatorBackIcon.tsx";
import conjureStandaloneScenes from "conjureStandaloneScenes.tsx";
import ConjureChatSceneDefault from "ConjureChatScene.tsx";
import ConjureHomeLandingDefault from "../../home/native/ConjureHomeLanding.tsx";
import ConjureProjectListDefault from "../../projects/native/ConjureProjectList.tsx";
import ConjureAddToServerSceneDefault from "../../publish/native/ConjureAddToServerScene.tsx";
import ConjureDebugSceneDefault from "../../debug/native/ConjureDebugScene.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildMemberStore from "../../../../stores/GuildMemberStore.tsx";
import GuildStore from "../../../../stores/GuildStore.tsx";
import PermissionStore from "../../../../stores/PermissionStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";

require = fn;
function ServerBackButton(onPress) {
  return closure_1_11(View, {
    style: closure_14().serverBack,
    children: closure_1_11(PressableNavigatorBackIcon.PressableNavigatorBackIcon, { onPress: onPress.onPress }),
  });
}
function GlobalChatScene(projectId) {
  projectId = projectId.projectId;
  const fallbackGuildId = projectId.fallbackGuildId;
  ({ entryPoint, onExit } = projectId);
  items = [ConjureProjectStore];
  const items1 = [projectId, fallbackGuildId];
  const guildId = projectId(504).useStateFromStores(
    items,
    () => {
      const project = ConjureProjectStore.getProject(projectId);
      let result = null;
      if (null != project) {
        result = ConjureActivity.conjureProjectGuildId(project);
      }
      if (result == null) {
        result = fallbackGuildId;
      }
      return result;
    },
    items1,
  );
  return closure_11(fallbackGuildId(19648), { guildId, projectId, entryPoint, onExit });
}
function RoutedProjectOpener(request) {
  request = request.request;
  const sceneProjectId = request.sceneProjectId;
  const handledKeyRef = request.handledKeyRef;
  const navigation = request(handledKeyRef[15]).useNavigation();
  items = [request, sceneProjectId, handledKeyRef, navigation];
  const effect = noop.useEffect(() => {
    if (null != request) {
      if (request.key !== handledKeyRef.current) {
        if (navigation.isFocused()) {
          tmp21.current = request.key;
          if (request.projectId !== sceneProjectId) {
            if (null != request.projectId) {
              const routes1 = navigation.getState().routes;
              let name;
              if (routes1[routes1.length - 1] != null) {
                name = tmp9.name;
              }
              if (name === conjureStandaloneScenes.ConjureScreenScenes.CHAT) {
                ({ projectId: obj2.projectId, entryPoint: obj2.entryPoint } = request);
                navigation.dispatch(
                  Link.StackActions.replace(conjureStandaloneScenes.ConjureScreenScenes.CHAT, {
                    projectId: null,
                    entryPoint: null,
                  }),
                );
                const obj3 = { projectId: null, entryPoint: null };
              } else {
                const obj = { projectId: null, entryPoint: null };
                ({ projectId: obj.projectId, entryPoint: obj.entryPoint } = request);
                navigation.push(conjureStandaloneScenes.ConjureScreenScenes.CHAT, obj);
              }
            } else {
              const routes = navigation.getState().routes;
              if (routes.some((name) => name.name === request(handledKeyRef[16]).ConjureScreenScenes.PROJECTS)) {
                navigation.popTo(conjureStandaloneScenes.ConjureScreenScenes.PROJECTS);
              } else {
                navigation.push(conjureStandaloneScenes.ConjureScreenScenes.PROJECTS);
              }
            }
          }
        }
      }
    }
  }, items);
  return null;
}
const View = fn(17).View;
const Permissions = fn(1071).Permissions;
const jsxProd = fn(21);
({ jsx: closure_11, Fragment: closure_12, jsxs: map1 } = jsxProd);
let createStyles = fn(5398);
let obj2 = { serverBack: { marginLeft: -nativeDefault.space.PX_16 } };
let closure_14 = createStyles.createStyles(obj2);
createStyles = fn(5398);
let closure_15 = createStyles.createStyles((height) => {
  const obj = { serverHeader: { height }, framedHeaderRight: { marginEnd: 0 } };
  return obj;
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureStandaloneScreen.tsx");

export default function ConjureStandaloneScreen(guildId) {
  guildId = guildId.guildId;
  ({ projectId, onClose, inline } = guildId);
  if (inline === undefined) {
    inline = false;
  }
  const onBack = guildId.onBack;
  let focusRequest = guildId.focusRequest;
  if (focusRequest === undefined) {
    focusRequest = null;
  }
  onClose = undefined;
  closure_5 = undefined;
  projectId = undefined;
  let stateFromStores;
  let isConjureMobileEnabled;
  let requestId;
  let entryPoint;
  let memo;
  let handledKeyRef;
  const navigation = guildId(focusRequest[15]).useNavigation();
  items = [navigation];
  if (onClose == null) {
    onClose = onClose.useCallback(() => navigation.goBack(), items);
  }
  const context = obj2.useContext(onBack(tmp3[18]));
  closure_5 = tmp7;
  if (null != context) {
    projectId = context.projectId;
  }
  let isDuoResult = inline;
  let obj = guildId(focusRequest[15]);
  if (!inline) {
    isDuoResult = tmp2(tmp3[20]).isDuo();
    const tmp2Result = tmp2(tmp3[20]);
  }
  const tmp5ResultResult = onBack(focusRequest[19])({ enabled: isDuoResult });
  const tmp11 = closure_15(tmp5ResultResult.insets.top + guildId(focusRequest[21]).CONJURE_EDITOR_HEADER_HEIGHT);
  const tmp5Result = onBack(focusRequest[19]);
  let items1 = [stateFromStores];
  const items2 = [guildId];
  stateFromStores = guildId(focusRequest[12]).useStateFromStores(items1, () => GuildStore.getGuild(guildId), items2);
  const tmp2Result7 = guildId(focusRequest[12]);
  const isConjureGuildEnabled = guildId(focusRequest[22]).useIsConjureGuildEnabled({
    guildId,
    location: "ConjureStandaloneScreen",
  });
  const tmp2Result8 = guildId(focusRequest[22]);
  isConjureMobileEnabled = guildId(focusRequest[23]).useIsConjureMobileEnabled(
    isConjureGuildEnabled,
    "ConjureStandaloneScreen",
  );
  const tmp2Result9 = guildId(focusRequest[23]);
  const items3 = [projectId];
  const items4 = [guildId];
  const stateFromStoresArray = guildId(focusRequest[12]).useStateFromStoresArray(
    items3,
    () => {
      const selfMember = GuildMemberStore.getSelfMember(guildId);
      let roles;
      if (selfMember != null) {
        roles = selfMember.roles;
      }
      if (roles == null) {
        roles = [];
      }
      return roles;
    },
    items4,
  );
  const tmp2Result10 = guildId(focusRequest[12]);
  const items5 = [stateFromStores, isConjureMobileEnabled];
  const items6 = [guildId];
  const items7 = [
    isConjureMobileEnabled,
    null != context,
    guildId,
    stateFromStoresArray,
    guildId(focusRequest[12]).useStateFromStores(
      items5,
      () => {
        const guild = GuildStore.getGuild(guildId);
        let canResult = null != guild;
        if (canResult) {
          canResult = PermissionStore.can(Permissions.MANAGE_GUILD, guild);
        }
        return canResult;
      },
      items6,
    ),
  ];
  const effect = obj2.useEffect(() => {
    if (isConjureMobileEnabled) {
      const obj = ConjureActionCreators;
      if (closure_5) {
        obj.listMyProjects();
      } else {
        obj.listGuildProjects(guildId);
      }
    }
  }, items7);
  const items8 = [stateFromStores, isConjureMobileEnabled, onClose];
  const effect1 = obj2.useEffect(() => {
    if (!tmp) {
      onClose();
    }
    tmp = null == stateFromStores || isConjureMobileEnabled;
  }, items8);
  requestId = undefined;
  if (context != null) {
    requestId = context.requestId;
  }
  entryPoint = undefined;
  if (context != null) {
    entryPoint = context.entryPoint;
  }
  const items9 = [null != context, requestId, entryPoint, projectId];
  memo = obj2.useMemo(() => {
    let tmp;
    if (closure_5) {
      let num = requestId;
      if (requestId == null) {
        num = 0;
      }
      const obj = { key: num, projectId, entryPoint };
      tmp = obj;
    }
    return tmp;
  }, items9);
  let key;
  if (memo != null) {
    key = memo.key;
  }
  handledKeyRef = obj2.useRef(key);
  let obj3 = {
    ignoreKeyboard: true,
    fullscreen: null == context,
    headerStyle: null,
    headerLeft: null,
    headerTitle: null,
    render: null,
  };
  let serverHeader;
  if (null == context) {
    serverHeader = tmp11.serverHeader;
  }
  obj3.headerStyle = serverHeader;
  if (null != context) {
    let fn = tmp2(tmp3[25]).getHeaderBackButton(onClose, true);
    const tmp2Result12 = tmp2(tmp3[25]);
  } else if (null != onBack) {
    fn = () => closure_2_11(ServerBackButton, { onPress: onBack });
  }
  obj3.headerLeft = fn;
  obj3.headerTitle = function headerTitle() {
    let tmp = null;
    if (closure_5) {
      const obj = { title: null };
      const intl = util.intl;
      obj.title = intl.string(_modDef4499.uk6jhJ);
      tmp = closure_2_11(NavigatorHeader.NavigatorHeader, obj);
    }
    return tmp;
  };
  obj3.render = function render() {
    let tmp4 = null;
    if (closure_5) {
      const obj = { request: memo, sceneProjectId: "t", handledKeyRef };
      tmp4 = closure_2_11(RoutedProjectOpener, obj);
    }
    const children = [tmp4];
    if (closure_5) {
      const obj2 = { focusRequest };
      let tmp9Result = closure_2_11(ConjureHomeLandingDefault, obj2);
    } else {
      const obj3 = { guildId };
      tmp9Result = closure_2_11(ConjureProjectListDefault, obj3);
    }
    children[1] = tmp9Result;
    return state(application_id, { children });
  };
  const obj7 = { value: inline, children: null };
  const obj8 = {
    screens: {
      [guildId(focusRequest[16]).ConjureScreenScenes.PROJECTS]: obj3,
      [guildId(focusRequest[16]).ConjureScreenScenes.CHAT]: {
        ignoreKeyboard: true,
        headerShown: false,
        render(arg0) {
          ({ projectId, entryPoint } = arg0);
          let tmp4 = null;
          if (closure_5) {
            const obj = { request: memo, sceneProjectId: projectId, handledKeyRef };
            tmp4 = closure_2_11(RoutedProjectOpener, obj);
          }
          const children = [tmp4];
          if (closure_5) {
            const obj2 = { projectId, entryPoint, fallbackGuildId: guildId, onExit: onClose };
            let tmp9Result = closure_2_11(GlobalChatScene, obj2);
          } else {
            const obj3 = { guildId, projectId, entryPoint, onExit: onBack };
            tmp9Result = closure_2_11(ConjureChatSceneDefault, obj3);
          }
          children[1] = tmp9Result;
          return state(application_id, { children });
        },
      },
      [guildId(focusRequest[16]).ConjureScreenScenes.ADD_TO_SERVER]: {
        ignoreKeyboard: true,
        headerShown: false,
        render(arg0) {
          let tmp4 = null;
          if (closure_5) {
            const obj = { request: memo, sceneProjectId: tmp3, handledKeyRef };
            tmp4 = closure_2_11(RoutedProjectOpener, obj);
          }
          const obj2 = { children: null };
          items = [tmp4];
          const merged = Object.assign(arg0);
          items[1] = closure_2_11(ConjureAddToServerSceneDefault, {});
          obj2.children = items;
          return state(application_id, obj2);
        },
      },
      [guildId(focusRequest[16]).ConjureScreenScenes.DEBUG]: {
        headerTitle() {
          const obj = { title: null };
          const intl = guildId(focusRequest[26]).intl;
          obj.title = intl.string(onBack(focusRequest[27])["Q4FN+H"]);
          return memo(guildId(focusRequest[25]).NavigatorHeader, obj);
        },
        render(projectId) {
          projectId = projectId.projectId;
          let tmp3 = null;
          if (closure_5) {
            const obj = { request: memo, sceneProjectId: projectId, handledKeyRef };
            tmp3 = closure_2_11(RoutedProjectOpener, obj);
          }
          const obj2 = { children: null };
          items = [tmp3, closure_2_11(ConjureDebugSceneDefault, { projectId })];
          obj2.children = items;
          return state(application_id, obj2);
        },
      },
    },
    initialRouteStack: navigation(
      onClose.useState(() => {
        if (null == projectId) {
          const obj2 = { name: conjureStandaloneScenes.ConjureScreenScenes.PROJECTS };
          items = [obj2];
          return items;
        } else {
          if (closure_5) {
            entryPoint = undefined;
            if (memo != null) {
              entryPoint = memo.entryPoint;
            }
            let result = entryPoint;
          } else {
            result = conjureStandaloneScenes.takeServerProjectEntryPoint(guildId, projectId);
          }
          const obj3 = { name: conjureStandaloneScenes.ConjureScreenScenes.CHAT, params: null };
          const obj4 = { projectId, entryPoint: result };
          obj3.params = obj4;
          const items1 = [obj3];
          return items1;
        }
      }),
      1,
    )[0],
    headerRightContainerStyle: null,
    headerBackTitle: null,
  };
  let framedHeaderRight;
  if (tmp5ResultResult.hasFrame) {
    framedHeaderRight = tmp11.framedHeaderRight;
  }
  obj8.headerRightContainerStyle = framedHeaderRight;
  let intl = tmp2(tmp3[26]).intl;
  obj8.headerBackTitle = intl.string(onBack(focusRequest[27]).uk6jhJ);
  obj7.children = memo(guildId(focusRequest[33]).Navigator, obj8);
  return memo(guildId(focusRequest[32]).ConjureBuilderInlineContext.Provider, obj7);
}
