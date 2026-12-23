// === Module 18881: FavoritesGuildHeaderActions ===

// Module 18881 (FavoritesGuildHeaderActions)
import util from "util" /* 1114 */;
import _modDef4075 from "module_4075" /* 4075 */;
import IconButton from "IconButton" /* 8271 */;
import _modDef13660 from "module_13660" /* 13660 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18882 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const obj = { variant: "secondary", size: "sm", icon: _modDef13660, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(_modDef4075.G9fGlP);
  return jsx(IconButton.IconButton, { variant: "secondary", size: "sm", icon: _modDef13660, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 });
}