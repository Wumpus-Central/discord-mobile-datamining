// === Module 18918: FavoritesGuildHeaderActions ===

// Module 18918 (FavoritesGuildHeaderActions)
import util from "util" /* 1114 */;
import _modDef4077 from "module_4077" /* 4077 */;
import IconButton from "IconButton" /* 8276 */;
import _modDef13740 from "module_13740" /* 13740 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18919 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const obj = { variant: "secondary", size: "sm", icon: _modDef13740, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(_modDef4077.G9fGlP);
  return jsx(IconButton.IconButton, { variant: "secondary", size: "sm", icon: _modDef13740, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 });
}