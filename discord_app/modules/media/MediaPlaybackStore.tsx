// discord_app/modules/media/MediaPlaybackStore.tsx
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import privDefault from "../../../_runtime/01457_priv.js";
import _objectWithoutProperties from "../../../_runtime/metro/00109__objectWithoutProperties.js";

let closure_0 = ["positions"];
let MediaPlaybackType = { VOICE_MESSAGE: "voice_message" };
let obj2 = { rates: { [MediaPlaybackType.VOICE_MESSAGE]: 1 }, positions: new privDefault({ max: 25 }) };
let merged = Object.assign(obj2);
MediaPlaybackType = {};
const DeviceSettingsStore = initializeDefault.DeviceSettingsStore;
class MediaPlaybackStore extends DeviceSettingsStore {}
const prototype = MediaPlaybackStore.prototype;
prototype["initialize"] = function initialize(arg0) {
  let obj = arg0;
  if (arg0 == null) {
    obj = {};
  }
  const positions = obj.positions;
  obj2 = {};
  const merged = Object.assign(obj2);
  const merged1 = Object.assign(_objectWithoutProperties(obj, closure_0));
  obj = obj2;
  if (null != positions) {
    const positions2 = obj.positions;
    positions2.load(positions);
  }
};
prototype["getUserAgnosticState"] = function getUserAgnosticState() {
  obj = { rates: obj.rates, positions: null };
  const positions = obj.positions;
  obj.positions = positions.dump();
  return obj;
};
prototype["getPlaybackRate"] = function getPlaybackRate(arg0) {
  let num = obj.rates[arg0];
  if (num == null) {
    num = 1;
  }
  return num;
};
prototype["getPlaybackPosition"] = function getPlaybackPosition(arg0) {
  const positions = obj.positions;
  let num = positions.get(arg0);
  if (num == null) {
    num = 0;
  }
  return num;
};
MediaPlaybackStore.displayName = "MediaPlaybackStore";
MediaPlaybackStore.persistKey = "MediaPlaybackStore";
const mediaPlaybackStore = new MediaPlaybackStore(DispatcherDefault, {
  MEDIA_PLAYBACK_RATE_UPDATE: function handlePlaybackRateUpdate(arg0) {
    const obj = {};
    ({ rate, playbackType } = arg0);
    const merged = Object.assign(obj);
    obj2 = {};
    const merged1 = Object.assign(obj.rates);
    obj2[playbackType] = rate;
    obj.rates = obj2;
  },
  MEDIA_PLAYBACK_POSITION_UPDATE: function handlePlaybackPositionUpdate(arg0) {
    ({ cacheKey, position } = arg0);
    if (position > 0.5) {
      if (position < 0.95 * tmp) {
        const positions2 = obj.positions;
        const result = positions2.set(cacheKey, position);
      }
    }
    const positions = obj.positions;
    positions.del(cacheKey);
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/media/MediaPlaybackStore.tsx");

export default mediaPlaybackStore;
export { MediaPlaybackType };
export function getPlaybackCacheKey(arg0, arg1) {
  return "" + arg0 + "-" + arg1;
}
