// === Module 11543: useEmojiColorPalette ===

// Module 11543 (useEmojiColorPalette)
import initialize from "initialize" /* 504 */;
import shared from "shared" /* 5249 */;
import EmojiColorUtils from "EmojiColorUtils" /* 8463 */;
import AccessibilityStore from "AccessibilityStore" /* 5243 */;
import ThemeStore from "ThemeStore" /* 1193 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/emojis/hooks/useEmojiColorPalette.tsx");

export function useEmojiColorPalette(burst_colors) {
  items = [AccessibilityStore];
  const stateFromStores = initialize.useStateFromStores(items, () => saturation.saturation);
  const items1 = [ThemeStore];
  const stateFromStores1 = initialize.useStateFromStores(items1, () => shared.isThemeDark(theme.theme));
  return EmojiColorUtils.buildEmojiColorPalette(burst_colors, stateFromStores, stateFromStores1);
}