// === Module 18555: useNotificationPermissionPrompt ===

// Module 18555 (useNotificationPermissionPrompt)
import NotificationUtilsDefault from "NotificationUtils" /* 13151 */;
import noop from "module_19" /* 19 */;
import LoginRequiredActionStore from "LoginRequiredActionStore" /* 4993 */;
import GatewayConnectionStore from "GatewayConnectionStore" /* 5724 */;
import UserRequiredActionStore from "UserRequiredActionStore" /* 4994 */;
import PushNotificationPermissionStore from "PushNotificationPermissionStore" /* 13138 */;

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/nuf/native/useNotificationPermissionPrompt.tsx");

export default function useNotificationPermissionPrompt() {
  items = [GatewayConnectionStore];
  stateFromStores = stateFromStores(504).useStateFromStores(items, () => connected.isConnected());
  const obj = stateFromStores(504);
  const items1 = [UserRequiredActionStore, LoginRequiredActionStore];
  const stateFromStores1 = stateFromStores(504).useStateFromStores(items1, () => stateFromStores1(dependencyMap[6])(LoginRequiredActionStore, UserRequiredActionStore));
  const items2 = [stateFromStores, stateFromStores1];
  const effect = noop.useEffect(() => {
    if (stateFromStores) {
      if (!stateFromStores1) {
        if (tmp5) {
          const permission = NotificationUtilsDefault.requestPermission();
          NotificationUtilsDefault.shouldRequestNotification = false;
          const tmp3Result = NotificationUtilsDefault;
        }
        tmp5 = NotificationUtilsDefault.shouldRequestNotification && !PushNotificationPermissionStore.promptSeen;
      }
    }
  }, items2);
  const obj2 = stateFromStores(504);
  const guildOpenNudge = stateFromStores(18556).useGuildOpenNudge();
  const obj3 = stateFromStores(18556);
  const postCallDisconnectNudge = stateFromStores(18558).usePostCallDisconnectNudge();
};