// === Module 18761: FavoritesGuildHeaderActions ===

// Module 18761 (FavoritesGuildHeaderActions)
import util from "util" /* 1114 */;
import _modDef4012 from "module_4012" /* 4012 */;
import IconButton from "IconButton" /* 8173 */;
import _modDef13498 from "module_13498" /* 13498 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18762 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const obj = { variant: "secondary", size: "sm", icon: _modDef13498, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(_modDef4012.G9fGlP);
  return jsx(IconButton.IconButton, { variant: "secondary", size: "sm", icon: _modDef13498, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 });
}