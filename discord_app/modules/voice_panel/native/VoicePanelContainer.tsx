// === Module 20047: VoicePanelContainer ===

// Module 20047 (VoicePanelContainer)
import _mod5157 from "module_5157" /* 5157 */;
import native from "native" /* 5302 */;
import CallTransferDock from "CallTransferDock" /* 18778 */;
import VoicePanelControllerDefault from "VoicePanelController" /* 20048 */;
import VoicePanelUIDefault from "VoicePanelUI" /* 20070 */;
import noop from "module_19" /* 19 */;
import ChannelStore from "ChannelStore" /* 5091 */;
import VoicePanelStore from "VoicePanelStore" /* 8000 */;

require = fn;
function VoicePanel(arg0) {
  _require = arg0;
  items = [ChannelStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => {
    const channel = ChannelStore.getChannel(channelId.channelId);
    let guild_id;
    if (channel != null) {
      guild_id = channel.guild_id;
    }
    return guild_id;
  });
  const obj2 = {};
  const obj = require("initialize");
  const merged = Object.assign(arg0);
  obj2.guildId = stateFromStores;
  obj2.children = noop.useMemo(() => jsx(VoicePanelUIDefault, {}), []);
  return jsx(VoicePanelControllerDefault, {});
}
function getChannelKey(arg0) {
  return arg0;
}
function renderVoicePanel(arg0, channelId, transitionState, transitionCleanUp) {
  return <VoicePanel key={channelId} channelId={channelId} transitionState={transitionState} transitionCleanUp={transitionCleanUp} />;
}
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_panel/native/VoicePanelContainer.tsx");

export default noop.memo(function VoicePanelContainer() {
  const callTransferPanel = CallTransferDock.useCallTransferPanel();
  const tmp2 = VoicePanelStore((channels) => Array.from(channels.channels), _mod5157.shallow);
  return jsx(native.TransitionGroup, { items: VoicePanelStore((channels) => Array.from(channels.channels), _mod5157.shallow), getItemKey: getChannelKey, renderItem: renderVoicePanel });
});