// === Module 8263: VoiceCallReportSession ===

// Module 8263 (VoiceCallReportSession)
import SelectedChannelStore_mod from "SelectedChannelStore" /* 5092 */;

let SelectedChannelStore = SelectedChannelStore_mod;
SelectedChannelStore.addChangeListener(function updateSession() {
  const voiceChannelId = SelectedChannelStore.getVoiceChannelId();
  let channelId;
  if (obj != null) {
    channelId = obj.channelId;
  }
  if (voiceChannelId !== channelId) {
    let tmp3;
    if (null != voiceChannelId) {
      obj = { channelId: voiceChannelId };
      tmp3 = obj;
    }
    obj = tmp3;
  }
});
SelectedChannelStore = SelectedChannelStore.getVoiceChannelId();
let channelId;
if (obj != null) {
  channelId = obj.channelId;
}
if (SelectedChannelStore !== channelId) {
  let tmp5;
  if (null != SelectedChannelStore) {
    obj = { channelId: SelectedChannelStore };
    tmp5 = obj;
  }
  obj = tmp5;
}
const size = fn(2);
const result = size.fileFinishedImporting("modules/in_app_reports/VoiceCallReportSession.tsx");

export function getVoiceCallReportSession(id) {
  let channelId;
  if (obj != null) {
    channelId = obj.channelId;
  }
  let tmp2;
  if (channelId === id) {
    tmp2 = obj;
  }
  return tmp2;
}
export function markVoiceCallReported(c3, reportId) {
  let tmp = null != c3;
  if (tmp) {
    tmp = c3 === obj;
  }
  if (tmp) {
    c3.reportId = reportId;
  }
}