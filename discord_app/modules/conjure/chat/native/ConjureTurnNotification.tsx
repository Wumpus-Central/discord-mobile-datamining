// discord_app/modules/conjure/chat/native/ConjureTurnNotification.tsx
import openConjureHomeScreenDefault from "../../home/native/openConjureHomeScreen.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import SelectedChannelStore from "../../../../stores/SelectedChannelStore.tsx";
import SelectedGuildStore from "../../../../stores/SelectedGuildStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";

const require = fn;
const StaticChannelRoute = fn(5256).StaticChannelRoute;
const lineClamp = fn(11383).NOTIFICATION_PREVIEW_LINE_CLAMP;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureTurnNotification.tsx");

export default noop.memo(function ConjureTurnNotification(notification) {
  notification = notification.notification;
  let stateFromStores1;
  let ref;
  let callback;
  const projectId = notification.projectId;
  const title = notification.title;
  items = [ConjureProjectStore];
  const items1 = [projectId];
  const stateFromStores = projectId(stateFromStores1[7]).useStateFromStores(
    items,
    () => ConjureProjectStore.getProject(projectId),
    items1,
  );
  const obj = projectId(stateFromStores1[7]);
  const items2 = [ConjureProjectStore, callback, ref];
  const items3 = [projectId];
  stateFromStores1 = projectId(stateFromStores1[7]).useStateFromStores(
    items2,
    () => {
      if (ConjureProjectStore.getGlobalSelectedProjectId() === projectId) {
        return true;
      } else {
        const guildId = SelectedGuildStore.getGuildId();
        let tmp5 = null != guildId && ConjureProjectStore.getSelectedProjectId(guildId) === tmp;
        if (tmp5) {
          tmp5 = SelectedChannelStore.getChannelId() === StaticChannelRoute.CONJURE_PROJECT;
        }
        return tmp5;
      }
    },
    items3,
  );
  const obj2 = projectId(stateFromStores1[7]);
  const handleDismissNotification = projectId(stateFromStores1[8]).useInAppNotificationContext()
    .handleDismissNotification;
  ref = handleDismissNotification.useRef(false);
  const items4 = [handleDismissNotification];
  callback = handleDismissNotification.useCallback((arg0) => {
    if (!ref.current) {
      tmp.current = true;
      handleDismissNotification(arg0);
    }
  }, items4);
  const items5 = [callback, stateFromStores1];
  const effect = handleDismissNotification.useEffect(() => {
    if (stateFromStores1) {
      callback("project_opened");
    }
  }, items5);
  const items6 = [title];
  const memo = handleDismissNotification.useMemo(() => ({ type: "simple", text: title }), items6);
  if (null != stateFromStores) {
    const obj4 = { project: stateFromStores, size: "card" };
    let tmp8Result = jsx(title(tmp2[10]), { project: stateFromStores, size: "card" });
  } else {
    tmp8Result = jsx(tmp(tmp2[10]).ConjureNewProjectIcon, { size: "card" });
  }
  const obj5 = {
    icon: tmp8Result,
    header: memo,
    onPress() {
      callback("notification_clicked");
      openConjureHomeScreenDefault(projectId, { entryPoint: "deep_link" });
    },
    notification,
    children: null,
  };
  const obj6 = { variant: null, color: "text-subtle", lineClamp: null, children: null };
  const obj3 = projectId(stateFromStores1[8]);
  obj6.variant = projectId(stateFromStores1[13]).getMessagePreviewTextVariant();
  obj6.lineClamp = lineClamp;
  obj6.children = notification.body;
  obj5.children = jsx(projectId(stateFromStores1[12]).Text, {
    variant: null,
    color: "text-subtle",
    lineClamp: null,
    children: null,
  });
  return jsx(projectId(stateFromStores1[9]).NotificationPressable, {
    icon: tmp8Result,
    header: memo,
    onPress() {
      callback("notification_clicked");
      openConjureHomeScreenDefault(projectId, { entryPoint: "deep_link" });
    },
    notification,
    children: null,
  });
});
