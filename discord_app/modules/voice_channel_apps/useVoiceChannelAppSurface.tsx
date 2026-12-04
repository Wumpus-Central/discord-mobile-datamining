// === Module 20123: useVoiceChannelAppSurface ===

// Module 20123 (useVoiceChannelAppSurface)
import voiceChannelAppSession from "voiceChannelAppSession" /* 12092 */;
import useChannelAppFrameTeardownDefault from "useChannelAppFrameTeardown" /* 19560 */;
import useVoiceChannelApp from "useVoiceChannelApp" /* 19787 */;
import FramesStore from "FramesStore" /* 5413 */;
import VoiceChannelAppStore from "VoiceChannelAppStore" /* 16228 */;

const require = globalThis.__r;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/voice_channel_apps/useVoiceChannelAppSurface.tsx");

export function useVoiceChannelAppAvailable(channel, inCall) {
  let tmp = inCall;
  useVoiceChannelApp;
  if (inCall) {
    tmp = null != tmp3;
  }
  return tmp;
}
export function useVoiceChannelAppOpen(channel, inCall) {
  _require = channel;
  let stateFromStores = inCall;
  const voiceChannelApplicationId = require("useVoiceChannelApp").useVoiceChannelApplicationId(channel);
  let obj = require("useVoiceChannelApp");
  items = [FramesStore];
  const items1 = [channel.id, voiceChannelApplicationId];
  if (inCall) {
    stateFromStores = obj2.useStateFromStores(items, () => {
      const obj = voiceChannelAppSession;
      return obj.hasVoiceChannelAppSession(FramesStore.getFramesForSurface(voiceChannelAppSession.voiceChannelAppSurface(id.id)), voiceChannelApplicationId);
    }, items1);
  }
  return stateFromStores;
}
export function useVoiceChannelAppVisible(channel) {
  _require = channel;
  const voiceChannelApplicationId = require("useVoiceChannelApp").useVoiceChannelApplicationId(channel);
  const obj = require("useVoiceChannelApp");
  items = [VoiceChannelAppStore];
  const items1 = [channel.id, voiceChannelApplicationId];
  return require("initialize").useStateFromStores(items, () => VoiceChannelAppStore.isAppVisible(id.id, null != voiceChannelApplicationId), items1);
}
export function useCurrentVoiceChannelApplicationId(channel, arg1) {
  let voiceChannelApplicationId = null;
  if (arg1) {
    voiceChannelApplicationId = obj.useVoiceChannelApplicationId(channel);
  }
  useChannelAppFrameTeardownDefault(channel);
  return voiceChannelApplicationId;
}