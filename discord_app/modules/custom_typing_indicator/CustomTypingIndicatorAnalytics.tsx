// === Module 13455: CustomTypingIndicatorAnalytics ===

// Module 13455 (CustomTypingIndicatorAnalytics)
import user from "user" /* 1405 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/custom_typing_indicator/CustomTypingIndicatorAnalytics.tsx");

export function getTypingIndicatorStyleAnalytics(emojis) {
  const obj = { emoji_names: null, animation_name: user.TypingIndicatorAnimation[emojis.animation], typing_suggestion: user.TypingSuggestion[emojis.typingSuggestion], custom_emoji_count: null };
  emojis = emojis.emojis;
  obj.emoji_names = emojis.map((name) => name.name);
  const emojis1 = emojis.emojis;
  obj.custom_emoji_count = emojis1.filter((id) => null != id.id).length;
  return obj;
}