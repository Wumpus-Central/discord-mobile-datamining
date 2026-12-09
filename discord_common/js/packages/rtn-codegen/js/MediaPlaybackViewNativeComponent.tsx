// discord_common/js/packages/rtn-codegen/js/MediaPlaybackViewNativeComponent.tsx
import renderElement from "../../../../../_runtime/00114_renderElement.js";
import get_ActivityIndicator from "../../../../../_runtime/metro/00017__.js";
import weakSet from "../../../../../_runtime/00106_weakSet.js";
import 00065__ from "../../../../../_runtime/metro/00065__.js";
import size from "../../../../../_runtime/metro/00002__.js";

({ codegenNativeCommands, codegenNativeComponent } = get_ActivityIndicator);
const __INTERNAL_VIEW_CONFIG = { uiViewClassName: "DCDMediaPlaybackView", directEventTypes: { topPlaybackEvent: { registrationName: "onPlaybackEvent" } }, validAttributes: null };
const merged = Object.assign(weakSet.ConditionallyIgnoredEventHandlers({ onPlaybackEvent: true }));
__INTERNAL_VIEW_CONFIG.validAttributes = { sourceId: true, sourceUri: true, sourceHeaders: true, resizeMode: true, disableFocus: true, disableTextTracks: true, httpEngine: true, bufferConfig: true, paused: true, muted: true, volume: true, rate: true, repeat: true, controls: true, audioPolicy: true, playInBackground: true, playWhenInactive: true, pictureInPicture: true, preventsDisplaySleepDuringVideoPlayback: true, automaticallyWaitsToMinimizeStalling: true, maxBitRate: true, preferredForwardBufferDuration: true };
const value = module_65.get("DCDMediaPlaybackView", () => obj);
const result = size.fileFinishedImporting("../discord_common/js/packages/rtn-codegen/js/MediaPlaybackViewNativeComponent.tsx");

export default value;
export { __INTERNAL_VIEW_CONFIG };
export const Commands = {
  seek(nodeFromPublicInstance, arg1, arg2) {
    items = [arg1, arg2];
    renderElement.dispatchCommand(nodeFromPublicInstance, "seek", items);
  },
  reset(nodeFromPublicInstance) {
    renderElement.dispatchCommand(nodeFromPublicInstance, "reset", []);
  }
};