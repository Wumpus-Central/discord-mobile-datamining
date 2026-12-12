// === Module 16524: VoiceMessagesPlaybackManager ===

// Module 16524 (VoiceMessagesPlaybackManager)
import _mod17 from "module_17" /* 17 */;
import _modDef38 from "module_38" /* 38 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import PlatformUtils from "PlatformUtils" /* 1381 */;
import IntlLoaderStore from "IntlLoaderStore" /* 2197 */;
import NativeDeviceAccessibilityModuleDefault from "NativeDeviceAccessibilityModule" /* 5686 */;
import TextVariants from "TextVariants" /* 5763 */;
import VoiceMessagePlaybackSpeed from "VoiceMessagePlaybackSpeed" /* 11933 */;
import NativeAudioPlayerModuleDefault from "NativeAudioPlayerModule" /* 11934 */;
import VoiceMessageConstants from "VoiceMessageConstants" /* 12983 */;
import MediaPlaybackStore2 from "MediaPlaybackStore" /* 16525 */;
import AccessibilityStore from "AccessibilityStore" /* 5245 */;
import ClientThemesBackgroundStore from "ClientThemesBackgroundStore" /* 5268 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1248 */;
import ThemeStore from "ThemeStore" /* 1193 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5147 */;
import createStyles from "createStyles" /* 5244 */;
import LifecycleManager from "LifecycleManager" /* 2127 */;
import size from "module_2" /* 2 */;

const MediaPlaybackStore = MediaPlaybackStore2;

const AppState = _mod17.AppState;
let closure_4 = IntlLoaderStore.subscribeToIntlLoadingSuccess;
const MediaPlaybackType = MediaPlaybackStore2.MediaPlaybackType;
const PLAYBACK_RATES = VoiceMessageConstants.PLAYBACK_RATES;
const TextVariantsFlat = TextVariants.TextVariantsFlat;
let closure_13 = TextVariantsFlat.find((name) => "body-xs/semibold" === name.name);
let closure_14 = createStyles.createNativeStyleProperties({ idleBackground: nativeDefault.colors.BACKGROUND_MOD_SUBTLE, idleText: nativeDefault.colors.INTERACTIVE_TEXT_DEFAULT, pressedBackground: nativeDefault.colors.INTERACTIVE_BACKGROUND_HOVER, pressedText: nativeDefault.colors.INTERACTIVE_TEXT_ACTIVE, playingBackground: nativeDefault.colors.INTERACTIVE_BACKGROUND_ACTIVE, playingText: nativeDefault.unsafe_rawColors.BRAND_200, playingPressedText: nativeDefault.unsafe_rawColors.WHITE });
class VoiceMessagesPlaybackManager extends tmp2 {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult.appState = AppState.currentState;
    applyArgumentsResult.handlePlaybackRateChangeRequested = function handlePlaybackRateChangeRequested() {
      playbackRate = playbackRate.getPlaybackRate(constants.VOICE_MESSAGE);
      let num = 1;
      if (PLAYBACK_RATES.includes(playbackRate)) {
        num = playbackRate;
      }
      const result = (PLAYBACK_RATES.indexOf(num) + 1) % PLAYBACK_RATES.length;
      applyArgumentsResult(16526).setMediaPlaybackRate(PLAYBACK_RATES[result], constants.VOICE_MESSAGE);
      const obj = applyArgumentsResult(16526);
    };
    applyArgumentsResult.syncPlaybackRate = function syncPlaybackRate() {
      _modDef38(null != closure_13, "Playback speed typography must exist");
      const isVoiceMessagePlaybackSpeedEnabled = VoiceMessagePlaybackSpeed.getIsVoiceMessagePlaybackSpeedEnabled("VoiceMessagesPlaybackManager");
      let num = 1;
      let num2 = 1;
      if (isVoiceMessagePlaybackSpeedEnabled) {
        playbackRate = MediaPlaybackStore.getPlaybackRate(MediaPlaybackType.VOICE_MESSAGE);
        if (PLAYBACK_RATES.includes(playbackRate)) {
          num = playbackRate;
        }
        num2 = num;
      }
      const obj3 = { rate: num2, label: null, rateAccessibilityLabel: null, fontSize: null, lineHeight: null, enabled: null, colors: null };
      obj3.label = "" + num2.toString().replace(/^0/, "") + "X";
      let str2 = "";
      if (isVoiceMessagePlaybackSpeedEnabled) {
        const intl = util.intl;
        const obj5 = { playbackRate: num2 };
        str2 = intl.formatToPlainString(util.t.LgCPMt, obj5);
      }
      obj3.rateAccessibilityLabel = str2;
      ({ size: obj2.fontSize, lineHeight: obj2.lineHeight } = closure_13);
      obj3.enabled = isVoiceMessagePlaybackSpeedEnabled;
      obj3.colors = closure_14(ThemeStore.theme);
      const json = JSON.stringify(obj3);
      if (json !== applyArgumentsResult.playbackRateConfiguration) {
        applyArgumentsResult.playbackRateConfiguration = json;
        const configurePlaybackRate = NativeAudioPlayerModuleDefault.configurePlaybackRate;
        if (configurePlaybackRate != null) {
          const result = configurePlaybackRate(obj3);
        }
        const tmpResult = NativeAudioPlayerModuleDefault;
      }
      const str = num2.toString();
    };
    applyArgumentsResult.handleSetPrefersReducedMotion = function handleSetPrefersReducedMotion(prefersReducedMotion) {
      const result = NativeDeviceAccessibilityModuleDefault.handleSetPrefersReducedMotion(prefersReducedMotion.prefersReducedMotion);
    };
    applyArgumentsResult.handleMessageDelete = function handleMessageDelete(arg0) {
      ({ id, channelId } = arg0);
      if (channelId === currentlySelectedChannelId.getCurrentlySelectedChannelId()) {
        const result = NativeAudioPlayerModuleDefault.handleVoiceMessageDeleted(id);
      }
    };
    applyArgumentsResult.handleLogout = function handleLogout() {
      NativeAudioPlayerModuleDefault.pauseCurrentPlayer(false);
    };
    applyArgumentsResult.handleAppStateChanged = function handleAppStateChanged(state) {
      state = state.state;
      if (obj.isAndroid()) {
        const appState = applyArgumentsResult.appState;
        applyArgumentsResult.appState = state;
        if ("active" === state) {
          if ("active" !== appState) {
            const result = NativeAudioPlayerModuleDefault.maybePlayCurrentPlayer();
          }
        }
        if (tmp3) {
          NativeAudioPlayerModuleDefault.pauseCurrentPlayer(true);
        }
        tmp3 = "active" !== state && "active" === appState;
      }
      obj = PlatformUtils;
    };
    return applyArgumentsResult;
  }
}
const prototype = VoiceMessagesPlaybackManager.prototype;
prototype["_terminate"] = function _terminate() {
  const self = this;
  const playbackRateSubscription = this.playbackRateSubscription;
  if (playbackRateSubscription != null) {
    playbackRateSubscription.remove();
  }
  ApexExperimentStore.removeChangeListener(self.syncPlaybackRate);
  ThemeStore.removeChangeListener(self.syncPlaybackRate);
  ClientThemesBackgroundStore.removeChangeListener(self.syncPlaybackRate);
  const unsubscribeIntl = self.unsubscribeIntl;
  if (unsubscribeIntl != null) {
    unsubscribeIntl();
  }
  MediaPlaybackStore.removeChangeListener(self.syncPlaybackRate);
  DispatcherDefault.unsubscribe("LOGOUT", self.handleLogout);
  DispatcherDefault.unsubscribe("POST_CONNECTION_OPEN", self.syncPlaybackRate);
  DispatcherDefault.unsubscribe("MESSAGE_DELETE", self.handleMessageDelete);
  DispatcherDefault.unsubscribe("APP_STATE_UPDATE", self.handleAppStateChanged);
  DispatcherDefault.unsubscribe("ACCESSIBILITY_SET_PREFERS_REDUCED_MOTION", self.handleSetPrefersReducedMotion);
};
prototype["_initialize"] = function _initialize() {
  const self = this;
  ApexExperimentStore.addChangeListener(this.syncPlaybackRate);
  ThemeStore.addChangeListener(this.syncPlaybackRate);
  ClientThemesBackgroundStore.addChangeListener(this.syncPlaybackRate);
  MediaPlaybackStore.addChangeListener(this.syncPlaybackRate);
  this.unsubscribeIntl = closure_4(this.syncPlaybackRate);
  const onPlaybackRateChangeRequested = NativeAudioPlayerModuleDefault.onPlaybackRateChangeRequested;
  let result;
  if (onPlaybackRateChangeRequested != null) {
    result = onPlaybackRateChangeRequested(self.handlePlaybackRateChangeRequested);
  }
  self.playbackRateSubscription = result;
  self.syncPlaybackRate();
  const subscription = DispatcherDefault.subscribe("LOGOUT", self.handleLogout);
  const tmp5Result = DispatcherDefault;
  const subscription1 = DispatcherDefault.subscribe("POST_CONNECTION_OPEN", self.syncPlaybackRate);
  const tmp5Result5 = DispatcherDefault;
  const subscription2 = DispatcherDefault.subscribe("MESSAGE_DELETE", self.handleMessageDelete);
  const tmp5Result6 = DispatcherDefault;
  const subscription3 = DispatcherDefault.subscribe("APP_STATE_UPDATE", self.handleAppStateChanged);
  const tmp5Result7 = DispatcherDefault;
  const subscription4 = DispatcherDefault.subscribe("ACCESSIBILITY_SET_PREFERS_REDUCED_MOTION", self.handleSetPrefersReducedMotion);
  const result1 = self.handleSetPrefersReducedMotion({ type: "ACCESSIBILITY_SET_PREFERS_REDUCED_MOTION", prefersReducedMotion: AccessibilityStore.rawPrefersReducedMotion });
  const obj = { type: "ACCESSIBILITY_SET_PREFERS_REDUCED_MOTION", prefersReducedMotion: AccessibilityStore.rawPrefersReducedMotion };
  const tmp5Result8 = DispatcherDefault;
};
const voiceMessagesPlaybackManager = new VoiceMessagesPlaybackManager();
let result = size.fileFinishedImporting("modules/voice_messages/native/VoiceMessagesPlaybackManager.tsx");

export default voiceMessagesPlaybackManager;
export function pauseCurrentAudioPlayer(arg0) {
  NativeAudioPlayerModuleDefault.pauseCurrentPlayer(arg0);
}
export function playCurrentAudioPlayer() {
  const result = NativeAudioPlayerModuleDefault.maybePlayCurrentPlayer();
}
export function handleVoiceMessageDeleted(id) {
  const result = NativeAudioPlayerModuleDefault.handleVoiceMessageDeleted(id);
}