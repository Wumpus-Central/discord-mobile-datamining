// discord_app/modules/multi_account/native/MultiAccountManagerNative.tsx
import LoggerDefault from "../../debug/Logger.tsx";
import DurationsDefault from "../../../utils/Durations.tsx";
import ModalActionCreatorsDefault from "../../../actions/ModalActionCreators.tsx";
import ToastActionCreatorsDefault from "../../toast/native/ToastActionCreators.tsx";
import Constants2 from "../Constants.tsx";
import Constants from "../../../Constants.tsx";
import MultiAccountManager from "../MultiAccountManager.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const SWITCH_ACCOUNTS_MODAL_KEY = Constants2.SWITCH_ACCOUNTS_MODAL_KEY;
({ ComponentActions: closure_4, ME: hasOwnProperty } = Constants);
const logger = new LoggerDefault("MultiAccountManagerNative");
let c7 = "switch-accounts-spinner-modal";
let closure_8 = 15 * DurationsDefault.Millis.SECOND;
let c9 = null;
let obj = Object.create(
  function MultiAccountModalManagerImpl() {
    obj = Object.create(new.target.prototype);
    obj.cancelled = false;
    obj.push = function push() {
      obj = ModalActionCreatorsDefault;
      obj.pushLazy(obj(2125)(20398, dependencyMap.paths), {}, c7);
      if (obj.cancelled) {
        ModalActionCreatorsDefault.popWithKey(c7);
        const tmpResult = ModalActionCreatorsDefault;
      }
    };
    obj.enqueue = function enqueue() {
      obj.cancelled = false;
      obj = obj(5418);
      const rootNavigationRef = obj.getRootNavigationRef();
      if (null != rootNavigationRef) {
        if (rootNavigationRef.isReady()) {
          arr.push();
        }
      }
      const ComponentDispatch = obj(1108).ComponentDispatch;
      ComponentDispatch.subscribeOnce(constants.NAVIGATOR_READY, () => {
        if (!cancelled.cancelled) {
          cancelled.push();
        }
      });
      arr = obj;
    };
    obj.pop = function pop() {
      obj.cancelled = true;
      obj = ModalActionCreatorsDefault;
      obj.popWithKey(c7);
    };
    return obj;
  }.prototype.prototype,
);
obj.cancelled = false;
obj.push = function push() {
  obj = ModalActionCreatorsDefault;
  obj.pushLazy(obj(2125)(20398, dependencyMap.paths), {}, c7);
  if (obj.cancelled) {
    ModalActionCreatorsDefault.popWithKey(c7);
    const tmpResult = ModalActionCreatorsDefault;
  }
};
obj.enqueue = function enqueue() {
  obj.cancelled = false;
  obj = obj(5418);
  const rootNavigationRef = obj.getRootNavigationRef();
  if (null != rootNavigationRef) {
    if (rootNavigationRef.isReady()) {
      arr.push();
    }
  }
  const ComponentDispatch = obj(1108).ComponentDispatch;
  ComponentDispatch.subscribeOnce(constants.NAVIGATOR_READY, () => {
    if (!cancelled.cancelled) {
      cancelled.push();
    }
  });
  arr = obj;
};
obj.pop = function pop() {
  obj.cancelled = true;
  obj = ModalActionCreatorsDefault;
  obj.popWithKey(c7);
};
class MultiAccountManagerNative extends tmp5 {}
const prototype = MultiAccountManagerNative.prototype;
prototype["onSwitchStart"] = function onSwitchStart() {
  obj = ModalActionCreatorsDefault;
  obj.popWithKey(SWITCH_ACCOUNTS_MODAL_KEY);
  logger.info("Closing fast-connect socket because of account switch logout");
  let result = obj(15).closeFastConnectSocket();
  obj.enqueue();
  if (null !== timeout) {
    const _clearTimeout = clearTimeout;
    clearTimeout(timeout);
  }
  timeout = setTimeout(() => {
    closure_1_10.pop();
    const result = closure_1_0(dependencyMap[11]).reportAccountSwitchTimeout();
  }, closure_8);
};
prototype["onSwitchSuccess"] = function onSwitchSuccess(currentUser, navigateHome) {
  const user = currentUser;
  if (navigateHome) {
    const self = this;
    if (!this.transitionToLastChannel(currentUser.id)) {
      user(9007).transitionToGuild(closure_5);
      obj = user(9007);
    }
    const MobileHomeDrawerExperiment = user(15975).MobileHomeDrawerExperiment;
    if (MobileHomeDrawerExperiment.getConfig({ location: "multi-account" }).enableHome) {
      tmp5(5417).setHomeDrawerState(false);
      const tmp5Result = tmp5(5417);
    }
    tmp5 = user;
  }
  const timerId = setTimeout(() => {
    obj = ToastActionCreatorsDefault;
    const obj2 = { text: null, icon: null };
    const intl = obj(1113).intl;
    obj2.text = intl.formatToPlainString(obj(1113).t.wx7O3L, { username: user.username });
    obj2.icon = obj(20400).ArrowsLeftRightIcon;
    obj.open("SWITCH_ACCOUNTS_TOAST_LOGIN_SUCCESS", obj2);
  }, 100);
};
prototype["onSwitchError"] = function onSwitchError() {
  obj = ToastActionCreatorsDefault;
  const obj2 = { text: null, icon: null };
  const intl = obj(1113).intl;
  obj2.text = intl.string(obj(1113).t.pqvKWA);
  obj2.icon = obj(20400).ArrowsLeftRightIcon;
  obj.open("SWITCH_ACCOUNTS_TOAST_LOGIN_ERROR", obj2);
};
prototype["onSwitchComplete"] = function onSwitchComplete() {
  obj = ModalActionCreatorsDefault;
  obj.popWithKey(SWITCH_ACCOUNTS_MODAL_KEY);
  obj.pop();
  if (null !== c9) {
    const _clearTimeout = clearTimeout;
    clearTimeout(c9);
    c9 = null;
  }
};
const multiAccountManagerNative = new MultiAccountManagerNative();
let result = size.fileFinishedImporting("modules/multi_account/native/MultiAccountManagerNative.tsx");

export default multiAccountManagerNative;
