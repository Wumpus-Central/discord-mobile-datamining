// === Module 18896: FavoritesGuildHeaderActions ===

// Module 18896 (FavoritesGuildHeaderActions)
import util from "util" /* 1114 */;
import _modDef4077 from "module_4077" /* 4077 */;
import IconButton from "IconButton" /* 8275 */;
import _modDef13670 from "module_13670" /* 13670 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18897 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const obj = { variant: "secondary", size: "sm", icon: _modDef13670, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(_modDef4077.G9fGlP);
  return jsx(IconButton.IconButton, { variant: "secondary", size: "sm", icon: _modDef13670, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 });
}