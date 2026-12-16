// === Module 18552: FavoritesGuildHeaderActions ===

// Module 18552 (FavoritesGuildHeaderActions)
import util from "util" /* 1114 */;
import _modDef4031 from "module_4031" /* 4031 */;
import IconButton from "IconButton" /* 8178 */;
import _modDef13335 from "module_13335" /* 13335 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18553 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const obj = { variant: "secondary", size: "sm", icon: _modDef13335, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(_modDef4031.G9fGlP);
  return jsx(IconButton.IconButton, { variant: "secondary", size: "sm", icon: _modDef13335, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 });
}