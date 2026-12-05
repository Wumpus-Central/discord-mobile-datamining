// === Module 14965: InAppReportsVoiceCallRemediations ===

// Module 14965 (InAppReportsVoiceCallRemediations)
import InAppReportsRemediationsElementDefault from "InAppReportsRemediationsElement" /* 14966 */;
import InAppReportsLeaveVoiceCallElementDefault from "InAppReportsLeaveVoiceCallElement" /* 14967 */;
import InAppReportsLeaveGuildElementDefault from "InAppReportsLeaveGuildElement" /* 14968 */;
import noop from "module_19" /* 19 */;
import GuildStore from "GuildStore" /* 5057 */;

const require = fn;
function runImmediately(fn) {
  fn();
}
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/in_app_reports/native/components/InAppReportsVoiceCallRemediations.tsx");

export default function VoiceCallRemediations(channel) {
  channel = channel.channel;
  ({ reportId, leaveCall, leaveGuild } = channel);
  items = [GuildStore];
  const stateFromStores = channel(504).useStateFromStores(items, () => GuildStore.getGuild(channel.guild_id));
  if (leaveCall) {
    if (leaveCall) {
      const obj2 = { channel, reportId };
      leaveCall = closure_4(InAppReportsLeaveVoiceCallElementDefault, obj2);
    }
    const items1 = [leaveCall, ];
    if (leaveGuild) {
      leaveGuild = null != stateFromStores;
    }
    if (leaveGuild) {
      const obj3 = { guild: stateFromStores, reportId, addCallback: runImmediately };
      leaveGuild = closure_4(InAppReportsLeaveGuildElementDefault, obj3);
    }
    const obj4 = { children: null };
    items1[1] = leaveGuild;
    obj4.children = items1;
    let tmp4Result = closure_5(InAppReportsRemediationsElementDefault, obj4);
  } else {
    tmp4Result = null;
  }
  return tmp4Result;
};