// === Module 20305: qualtrics/NPSTriggerManager ===

// Module 20305 (qualtrics/NPSTriggerManager)
import QualtricsActionCreators from "QualtricsActionCreators" /* 7965 */;
import SurveyActionTypes from "SurveyActionTypes" /* 7972 */;
import NewUserStore from "NewUserStore" /* 5764 */;
import DraftStore from "DraftStore" /* 8219 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5092 */;
import SurveyStore from "SurveyStore" /* 7966 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7566 */;

require = fn;
const DraftType = fn(8219).DraftType;
class NPSTriggerManager extends tmp2 {
  constructor(arg0) {
    flag = global.enabled;
    if (flag === undefined) {
      flag = true;
    }
    tmp2 = new NPSTriggerManager(tmp, new.target, new.target, flag);
    closure_0 = tmp2;
    tmp2.timer = null;
    tmp2.fired = false;
    tmp2.actions = {
      POST_CONNECTION_OPEN() {
            return navigation.schedule(60000);
          },
      LOGOUT() {
            return navigation.reset();
          }
    };
    tmp2.enabled = flag;
    tmp2.isPlatformBusy = global.isPlatformBusy;
    return tmp2;
  }
}
const prototype = NPSTriggerManager.prototype;
prototype["_initialize"] = function _initialize() {
  this.schedule(60000);
};
prototype["_terminate"] = function _terminate() {
  this.reset();
};
prototype["schedule"] = function schedule(arg0) {
  const self = this;
  let tmp = this.enabled && !self.fired;
  if (tmp) {
    tmp = null == self.timer;
  }
  if (tmp) {
    const _setTimeout = setTimeout;
    self.timer = setTimeout(() => {
      self.timer = null;
      self.fireIfQuiet();
    }, arg0);
  }
};
prototype["reset"] = function reset() {
  const self = this;
  if (null != this.timer) {
    const _clearTimeout = clearTimeout;
    clearTimeout(self.timer);
  }
  self.timer = null;
  self.fired = false;
};
prototype["isUserBusy"] = function isUserBusy() {
  const channelId = SelectedChannelStore.getChannelId();
  let isPlatformBusyResult = null != SelectedChannelStore.getVoiceChannelId();
  if (!isPlatformBusyResult) {
    let tmp3 = null != channelId;
    if (tmp3) {
      tmp3 = "" !== DraftStore.getDraft(channelId, DraftType.ChannelMessage);
    }
    isPlatformBusyResult = tmp3;
  }
  if (!isPlatformBusyResult) {
    isPlatformBusyResult = null != NewUserStore.getType();
  }
  if (!isPlatformBusyResult) {
    isPlatformBusyResult = null != SurveyStore.getCurrentSurvey();
  }
  if (!isPlatformBusyResult) {
    const self = this;
    isPlatformBusyResult = this.isPlatformBusy();
  }
  return isPlatformBusyResult;
};
prototype["fireIfQuiet"] = function fireIfQuiet() {
  const self = this;
  if (this.isUserBusy()) {
    self.schedule(30000);
  } else {
    self.fired = true;
    QualtricsActionCreators.fireSurveyAction(SurveyActionTypes.SurveyActionTypes.NPS_TRIGGER);
  }
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/qualtrics/NPSTriggerManager.tsx");

export default NPSTriggerManager;