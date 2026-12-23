// discord_app/modules/channel/ChannelMuteUtils.tsx
import _modDef2178 from "../../../_runtime/metro/02178__.js";
import size from "../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/channel/ChannelMuteUtils.tsx");

export function getMuteSettings(selected_time_window) {
  const mute_config = { selected_time_window, end_time: null };
  let toISOStringResult = null;
  if (selected_time_window > 0) {
    const obj2 = _modDef2178();
    toISOStringResult = _modDef2178().add(selected_time_window, "second").toISOString();
    const addResult = _modDef2178().add(selected_time_window, "second");
  }
  mute_config.end_time = toISOStringResult;
  return { muted: true, mute_config };
}
