// discord_app/modules/in_app_reports/VoiceCallReportStore.tsx
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import RTCConnectionStore from "../../stores/RTCConnectionStore.tsx";

function isFresh(reportedAt) {
  return Date.now() - reportedAt.reportedAt < 86400000;
}
let closure_3 = { reports: {} };
const PersistedStore = initializeDefault.PersistedStore;
class VoiceCallReportStore extends PersistedStore {}
const prototype = VoiceCallReportStore.prototype;
prototype["initialize"] = function initialize(reports) {
  this.waitFor(RTCConnectionStore);
  reports = undefined;
  if (reports != null) {
    reports = reports.reports;
  }
  if (null != reports) {
    closure_3.reports = reports.reports;
  }
};
prototype["getState"] = function getState() {
  return closure_3;
};
prototype["getReportId"] = function getReportId(arg0) {
  let tmp;
  if (null != arg0) {
    tmp = closure_3.reports[arg0];
  }
  let reportId;
  if (null != tmp) {
    const _Date = Date;
    if (Date.now() - tmp.reportedAt < 86400000) {
      reportId = tmp.reportId;
    }
  }
  return reportId;
};
VoiceCallReportStore.displayName = "VoiceCallReportStore";
VoiceCallReportStore.persistKey = "VoiceCallReportStore";
const voiceCallReportStore = new VoiceCallReportStore(DispatcherDefault, {
  VOICE_CALL_REPORT_SUCCESS: function handleReportSuccess(arg0) {
    ({ mediaSessionId, reportId } = arg0);
    const entries = Object.entries(closure_3.reports);
    closure_3.reports = Object.fromEntries(
      entries.filter((item) => {
        [, tmp] = item;
        return isFresh(tmp);
      }),
    );
    closure_3.reports[mediaSessionId] = { reportId, reportedAt: Date.now() };
  },
  LOGOUT: function handleLogout() {
    closure_3.reports = {};
  },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/in_app_reports/VoiceCallReportStore.tsx");

export default voiceCallReportStore;
export function getVoiceCallMediaSessionId(arg0) {
  let tmp;
  if (RTCConnectionStore.getChannelId() === arg0) {
    const mediaSessionId = RTCConnectionStore.getMediaSessionId();
    tmp = mediaSessionId;
  }
  return tmp;
}
export function markVoiceCallReported(mediaSessionId, reportId) {
  if (null != mediaSessionId) {
    const obj2 = { type: "VOICE_CALL_REPORT_SUCCESS", mediaSessionId, reportId };
    DispatcherDefault.dispatch(obj2);
  }
}
