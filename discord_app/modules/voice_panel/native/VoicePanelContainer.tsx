// === Module 20094: VoicePanelContainer ===

// Module 20094 (VoicePanelContainer)
import _mod5159 from "module_5159" /* 5159 */;
import native from "native" /* 5304 */;
import CallTransferDock from "CallTransferDock" /* 18818 */;
import VoicePanelControllerDefault from "VoicePanelController" /* 20095 */;
import VoicePanelUIDefault from "VoicePanelUI" /* 20117 */;
import noop from "module_19" /* 19 */;
import ChannelStore from "ChannelStore" /* 5093 */;
import VoicePanelStore from "VoicePanelStore" /* 8005 */;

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
  const tmp2 = VoicePanelStore((channels) => Array.from(channels.channels), _mod5159.shallow);
  return jsx(native.TransitionGroup, { items: VoicePanelStore((channels) => Array.from(channels.channels), _mod5159.shallow), getItemKey: getChannelKey, renderItem: renderVoicePanel });
});