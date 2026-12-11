// discord_app/modules/in_app_reports/native/components/InAppReportsLeaveVoiceCallElement.tsx
import AppAnalyticsUtilsDefault from "../../../app_analytics/AppAnalyticsUtils.tsx";
import SelectedChannelActionCreatorsDefault from "../../../../actions/SelectedChannelActionCreators.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import SelectedChannelStore from "../../../../stores/SelectedChannelStore.tsx";

const require = fn;
const AnalyticEvents = fn(1071).AnalyticEvents;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/in_app_reports/native/components/InAppReportsLeaveVoiceCallElement.tsx",
);

export default function LeaveVoiceCallElement(channel) {
  channel = channel.channel;
  const reportId = channel.reportId;
  dependencyMap = undefined;
  _slicedToArray = undefined;
  const tmp2 = reportId(5855)(channel);
  [tmp4, c2] = noop.useState(false);
  const tmp3 = _slicedToArray(noop.useState(false), 2);
  items = [SelectedChannelStore];
  if (!tmp4) {
    tmp4 = !obj.useStateFromStores(items, () => SelectedChannelStore.getVoiceChannelId() === channel.id);
  }
  _slicedToArray = tmp4;
  let obj2 = { label: null, subLabel: null, icon: null, variant: "danger", disabled: null, onPress: null };
  const intl = tmp5(1113).intl;
  obj2.label = intl.string(channel(1113).t["UHz/AS"]);
  const obj3 = { variant: "body-xs/medium", color: "text-subtle", children: null };
  const intl2 = tmp5(1113).intl;
  obj3.children = intl2.formatToPlainString(channel(1113).t["TUtm8/"], { channelName: tmp2 });
  obj2.subLabel = jsx(channel(5759).Text, { variant: "body-xs/medium", color: "text-subtle", children: null });
  obj2.icon = jsx(channel(9101).PhoneHangUpIcon, { color: "text-feedback-critical" });
  obj2.disabled = tmp4;
  obj2.onPress = function leaveCall() {
    let tmp = closure_3;
    if (!closure_3) {
      tmp = SelectedChannelStore.getVoiceChannelId() !== channel.id;
    }
    if (!tmp) {
      SelectedChannelActionCreatorsDefault.disconnect();
      const obj4 = { report_id: reportId, guild_id: null, channel_id: null };
      ({ guild_id: obj3.guild_id, id: obj3.channel_id } = channel);
      AppAnalyticsUtilsDefault.trackWithMetadata(AnalyticEvents.IAR_LEAVE_VOICE_CALL_BUTTON_CLICKED, obj4);
      _undefined(true);
    }
  };
  return jsx(channel(6851).TableRow, {
    label: null,
    subLabel: null,
    icon: null,
    variant: "danger",
    disabled: null,
    onPress: null,
  });
}
