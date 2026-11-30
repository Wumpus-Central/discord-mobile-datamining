// === Module 17891: FavoritesGuildHeaderActions ===

// Module 17891 (FavoritesGuildHeaderActions)
import util from "util" /* 1112 */;
import _modDef3858 from "module_3858" /* 3858 */;
import IconButton from "IconButton" /* 7945 */;
import _modDef13174 from "module_13174" /* 13174 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 17892 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const obj = { variant: "secondary", size: "sm", icon: _modDef13174, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(_modDef3858.G9fGlP);
  return jsx(IconButton.IconButton, { variant: "secondary", size: "sm", icon: _modDef13174, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 });
}