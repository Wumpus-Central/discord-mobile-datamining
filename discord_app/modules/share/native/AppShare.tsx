// discord_app/modules/share/native/AppShare.tsx
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import PlatformUtils from "../../../utils/PlatformUtils.tsx";
import actions_AlertActionCreatorsDefault from "../../../actions/native/AlertActionCreators.tsx";
import useMountEffectDefault from "../../../hooks/useMountEffect.tsx";
import AuthenticationActionCreatorsDefault from "../../../actions/AuthenticationActionCreators.tsx";
import NativePermissionManagerModuleDefault from "../../../../discord_common/js/packages/rtn-codegen/js/NativePermissionManagerModule.tsx";
import NativeShareManagerModuleDefault from "../../../../discord_common/js/packages/rtn-codegen/js/NativeShareManagerModule.tsx";
import TTIAnalyticsUtils from "../../tti_analytics/native/TTIAnalyticsUtils.tsx";
import ShareScreenDefault from "ShareScreen.tsx";
import AccessibilityManagerDefault from "../../a11y/native/AccessibilityManager.tsx";
import AppContainerDefault from "../../../components_native/AppContainer.tsx";
import AppToastContainerDefault from "../../toast/native/AppToastContainer.tsx";
import ShareUnavailableScreenDefault from "ShareUnavailableScreen.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";

const require = globalThis.__r;

require = fn;
fn(17).BackHandler;
const AnalyticsTrackingStore = fn(6071);
const ShareStore = fn(16365);
const AnalyticEvents = fn(1071).AnalyticEvents;
let closure_8 = fn(13423).MultiAccountSwitchLocation;
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const share = "share";
const size = fn(2);
const result = size.fileFinishedImporting("modules/share/native/AppShare.tsx");

export default function AppShare(targetUserId) {
  _require = targetUserId;
  targetUserId = targetUserId.targetUserId;
  closure_129_0 = targetUserId;
  closure_129_2 = undefined;
  closure_129_3 = undefined;
  [first, closure_129_2] = noop.useState(false);
  closure_129_1 = first;
  let tmp4 = null == targetUserId;
  if (!tmp4) {
    tmp4 = AuthenticationStore.getId() === targetUserId;
  }
  let tmpResult = _slicedToArray(noop.useState(tmp4), 2);
  closure_129_3 = tmpResult[1];
  items = [first];
  const effect = noop.useEffect(() => {
    if (!closure_1_1) {
      AccessibilityManagerDefault.init();
      dependencyMap(true);
    }
  }, items);
  const items1 = [targetUserId];
  const effect1 = noop.useEffect(() => {
    let tmp2 = null != closure_0;
    if (tmp2) {
      tmp2 = AuthenticationStore.getId() !== tmp;
    }
    if (tmp2) {
      const _setTimeout = setTimeout;
      const timerId = setTimeout(() => {
        const obj = closure_0(13426);
        closure_0(13426)
          .switchAccount(targetUserId, false, constants.SHARE_EXTENSION)
          .then(() => {
            closure_1_3(true);
          });
      }, 18);
    }
  }, items1);
  if (first) {
    first = tmpResult[0];
  }
  const items2 = [AuthenticationStore];
  const stateFromStores = require("initialize").useStateFromStores(items2, () => authenticated.isAuthenticated());
  closure_130_0 = stateFromStores;
  const items3 = [stateFromStores];
  const effect2 = noop.useEffect(() => {
    if (closure_0) {
      AuthenticationActionCreatorsDefault.startSession(AuthenticationStore.getToken());
      if (obj2.isAndroid()) {
        const notificationAuthorization = NativePermissionManagerModuleDefault.requestNotificationAuthorization();
        const tmpResult = NativePermissionManagerModuleDefault;
      }
      obj2 = PlatformUtils;
    }
  }, items3);
  ({ text, attachments } = targetUserId);
  let obj2 = require("initialize");
  let tmp13 = null;
  if (obj3.isAndroid()) {
    tmp13 = null;
    if (first) {
      let str = "signed-out";
      if (stateFromStores) {
        if (null == text) {
          let tmp14 = "unreadable";
          str = tmp14;
        }
        tmp14 = null;
      }
      tmp13 = str;
    }
  }
  obj3 = require("PlatformUtils");
  if (tmp9Result.isMetaQuest()) {
    let exitApp = NativeShareManagerModuleDefault.close;
  } else {
    exitApp = BackHandler.exitApp;
  }
  const items4 = [targetUserId.attachments.length, targetUserId.text];
  const effect3 = noop.useEffect(() => {
    let tmp2 = null != targetUserId.text;
    if (tmp2) {
      tmp2 = targetUserId.text.length > 0;
    }
    AnalyticsUtilsDefault.track(AnalyticEvents.EXTERNAL_SHARE_OPENED, {
      has_content: tmp2,
      has_attachment: targetUserId.attachments.length > 0,
    });
    const obj2 = { has_content: tmp2, has_attachment: targetUserId.attachments.length > 0 };
  }, items4);
  useMountEffectDefault(() => {
    actions_AlertActionCreatorsDefault.closeAll();
    const attachments = targetUserId.attachments;
    const mapped = attachments.map((mimeType) => {
      let str = mimeType.mimeType;
      if (str == null) {
        str = "unknown";
      }
      return str;
    });
    TTIAnalyticsUtils.trackAppUIViewed("share", {
      share_num_attachments: targetUserId.attachments.length,
      share_attachment_mimetypes: mapped,
    });
  });
  const obj4 = { appEntryKey: share, children: null };
  tmp9Result = require("MetaQuestUtils");
  if (null != tmp13) {
    const obj5 = { reason: tmp13, onClose: exitApp };
    let tmp23Result = closure_9(ShareUnavailableScreenDefault, obj5);
    let tmp25 = closure_9;
  } else if (first) {
    const obj6 = { appEntryKey: share, sharedContent: targetUserId, onClose: exitApp };
    tmp23Result = closure_9(ShareScreenDefault, obj6);
    tmp25 = closure_9;
  } else {
    tmp23Result = closure_9(tmp9(7409).SceneLoadingIndicator, {});
    tmp25 = closure_9;
  }
  const items5 = [
    tmp23Result,
    tmp25(require("MainShared").ActionSheetContainer, { appEntryKey: share }),
    tmp25(AppToastContainerDefault, { appChrome: false }),
    tmp25(require("AlertModal").AlertModalContainer, {}),
  ];
  obj4.children = items5;
  return closure_10(AppContainerDefault, obj4);
}
