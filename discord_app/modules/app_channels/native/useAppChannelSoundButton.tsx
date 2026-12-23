// === Module 15110: useAppChannelSoundButton ===

// Module 15110 (useAppChannelSoundButton)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5579 */;
import useFrameBySurfaceDefault from "useFrameBySurface" /* 15111 */;
import noop from "module_19" /* 19 */;
import FramesStore from "FramesStore" /* 5577 */;

const require = globalThis.__r;

require = fn;
const isLaunched = fn(5578).isLaunched;
const size = fn(2);
const result = size.fileFinishedImporting("modules/app_channels/native/useAppChannelSoundButton.tsx");

export default function useAppChannelSoundButton(application_id, arg1) {
  _require = application_id;
  items = [, ];
  ({ id: arr[0], guild_id: arr[1] } = application_id);
  const memo = noop.useMemo(() => ({ type: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL, channelId: application_id.id, guildId: application_id.guild_id }), items);
  let tmp4 = null;
  if (arg1) {
    application_id = application_id.application_id;
    if (application_id == null) {
      application_id = null;
    }
    tmp4 = application_id;
  }
  const tmp3Result = useFrameBySurfaceDefault(tmp4, memo);
  const items1 = [FramesStore];
  const stateFromStores = require("initialize").useStateFromStores(items1, () => deviceMuted.isDeviceMuted());
  let tmp9 = null;
  if (isLaunched(tmp3Result)) {
    tmp9 = null;
    if (tmp7Result.showsFrameSoundToggle(tmp3Result)) {
      const obj2 = { iconSize: "md" };
      const merged = Object.assign(tmp7(14271).getConjureAppSoundToggle(tmp3Result.id, tmp3Result.data.userMuted, stateFromStores));
      tmp9 = obj2;
      const tmp7Result2 = tmp7(14271);
    }
    tmp7Result = tmp7(15112);
  }
  return tmp9;
};