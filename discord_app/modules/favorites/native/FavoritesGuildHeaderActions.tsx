// === Module 18701: FavoritesGuildHeaderActions ===

// Module 18701 (FavoritesGuildHeaderActions)
import util from "util" /* 1114 */;
import _modDef4042 from "module_4042" /* 4042 */;
import IconButton from "IconButton" /* 8201 */;
import _modDef13426 from "module_13426" /* 13426 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18702 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const obj = { variant: "secondary", size: "sm", icon: _modDef13426, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(_modDef4042.G9fGlP);
  return jsx(IconButton.IconButton, { variant: "secondary", size: "sm", icon: _modDef13426, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 });
}