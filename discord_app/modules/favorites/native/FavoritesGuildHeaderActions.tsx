// === Module 18059: FavoritesGuildHeaderActions ===

// Module 18059 (FavoritesGuildHeaderActions)
import util from "util" /* 1112 */;
import _modDef3935 from "module_3935" /* 3935 */;
import IconButton from "IconButton" /* 7999 */;
import _modDef12927 from "module_12927" /* 12927 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18060 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const obj = { variant: "secondary", size: "sm", icon: _modDef12927, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(_modDef3935.G9fGlP);
  return jsx(IconButton.IconButton, { variant: "secondary", size: "sm", icon: _modDef12927, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 });
}