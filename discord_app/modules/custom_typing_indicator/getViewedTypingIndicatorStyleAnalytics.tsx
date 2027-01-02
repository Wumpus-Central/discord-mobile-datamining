// === Module 13670: getViewedTypingIndicatorStyleAnalytics ===

// Module 13670 (getViewedTypingIndicatorStyleAnalytics)
import PremiumPerkGates from "PremiumPerkGates" /* 12878 */;
import CustomTypingIndicatorAnalytics from "CustomTypingIndicatorAnalytics" /* 13671 */;
import UserStore from "UserStore" /* 1392 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/custom_typing_indicator/getViewedTypingIndicatorStyleAnalytics.tsx");

export default function getViewedTypingIndicatorStyleAnalytics(channel_id, style_owner_user_id, emojis) {
  const obj = { channel_id: channel_id.id, channel_type: channel_id.type, style_owner_user_id };
  const merged = Object.assign(CustomTypingIndicatorAnalytics.getTypingIndicatorStyleAnalytics(emojis));
  obj.viewer_can_use_perk = PremiumPerkGates.canUseCustomTypingIndicator(UserStore.getCurrentUser());
  return obj;
};