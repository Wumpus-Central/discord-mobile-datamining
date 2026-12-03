// === Module 18113: FavoritesGuildHeaderActions ===

// Module 18113 (FavoritesGuildHeaderActions)
import util from "util" /* 1112 */;
import _modDef3938 from "module_3938" /* 3938 */;
import IconButton from "IconButton" /* 8003 */;
import _modDef12920 from "module_12920" /* 12920 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18114 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const obj = { variant: "secondary", size: "sm", icon: _modDef12920, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(_modDef3938.G9fGlP);
  return jsx(IconButton.IconButton, { variant: "secondary", size: "sm", icon: _modDef12920, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 });
}