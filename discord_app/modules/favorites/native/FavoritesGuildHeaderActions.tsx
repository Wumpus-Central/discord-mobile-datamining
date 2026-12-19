// === Module 18758: FavoritesGuildHeaderActions ===

// Module 18758 (FavoritesGuildHeaderActions)
import util from "util" /* 1114 */;
import _modDef4012 from "module_4012" /* 4012 */;
import IconButton from "IconButton" /* 8173 */;
import _modDef13497 from "module_13497" /* 13497 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18759 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const obj = { variant: "secondary", size: "sm", icon: _modDef13497, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(_modDef4012.G9fGlP);
  return jsx(IconButton.IconButton, { variant: "secondary", size: "sm", icon: _modDef13497, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 });
}