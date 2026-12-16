// === Module 14570: trackSoundPlayed ===

// Module 14570 (trackSoundPlayed)
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import SoundboardTypes from "SoundboardTypes" /* 6817 */;
import isKnownNitroPremiumSoundDefault from "isKnownNitroPremiumSound" /* 14571 */;
import RunningGameStore from "RunningGameStore" /* 2146 */;
import ChannelStore from "ChannelStore" /* 5162 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5515 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5214 */;

require = fn;
const DEFAULT_SOUND_GUILD_ID = fn(6815).DEFAULT_SOUND_GUILD_ID;
const AnalyticEvents = fn(1071).AnalyticEvents;
const PremiumConstants = fn(1392);
({ AnalyticsPremiumFeatureNames: closure_9, AnalyticsPremiumFeatureTiers: closure_10 } = PremiumConstants);
const size = fn(2);
const result = size.fileFinishedImporting("modules/soundboard/trackSoundPlayed.tsx");

export default function trackSoundPlayed(location_stack, in_overlay, guildId, sound_type, arg4) {
  const channel = ChannelStore.getChannel(SelectedChannelStore.getVoiceChannelId());
  guildId = undefined;
  if (channel != null) {
    guildId = channel.getGuildId();
  }
  const mediaSessionId = RTCConnectionStore.getMediaSessionId();
  const rTCConnectionId = RTCConnectionStore.getRTCConnectionId();
  const currentGameForAnalytics = RunningGameStore.getCurrentGameForAnalytics();
  let name;
  if (currentGameForAnalytics != null) {
    name = currentGameForAnalytics.name;
  }
  let tmp9 = guildId !== guildId.guildId;
  if (tmp9) {
    tmp9 = guildId.guildId !== DEFAULT_SOUND_GUILD_ID;
  }
  let str = "default";
  if (guildId.guildId !== DEFAULT_SOUND_GUILD_ID) {
    let str2 = "custom";
    if (tmp9) {
      str2 = "custom-external";
    }
    str = str2;
  }
  if (tmp9) {
    tmp9 = sound_type !== SoundboardTypes.AnalyticsSoundType.ECHO;
  }
  const tmp8 = isKnownNitroPremiumSoundDefault(guildId);
  const obj = { feature_name: constants.SOUNDBOARD_PLAY, feature_tier: tmp9 ? refs.PREMIUM_STANDARD : refs.FREE, guild_id: guildId, home_guild_id: guildId.guildId, location_stack, rtc_connection_id: rTCConnectionId, media_session_id: mediaSessionId, in_overlay, application_name: name, emoji_count: null, feature_selection: null, feature_selection_id: null, sound_type: null, sequence_number: null, is_premium_default: null };
  if (null != guildId.emojiId) {
    let num = 1;
  } else {
    num = 0;
  }
  obj.emoji_count = num;
  obj.feature_selection = str;
  obj.feature_selection_id = guildId.soundId;
  obj.sound_type = sound_type;
  let sum = null;
  if (null != arg4) {
    sum = arg4 + 1;
  }
  obj.sequence_number = sum;
  obj.is_premium_default = tmp8;
  AnalyticsUtilsDefault.track(AnalyticEvents.PREMIUM_FEATURE_USAGE, obj);
  const tmp6Result = AnalyticsUtilsDefault;
};