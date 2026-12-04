// === Module 18178: FavoritesGuildHeaderActions ===

// Module 18178 (FavoritesGuildHeaderActions)
import util from "util" /* 1113 */;
import _modDef3952 from "module_3952" /* 3952 */;
import IconButton from "IconButton" /* 8069 */;
import _modDef12988 from "module_12988" /* 12988 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18179 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const obj = { variant: "secondary", size: "sm", icon: _modDef12988, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(_modDef3952.G9fGlP);
  return jsx(IconButton.IconButton, { variant: "secondary", size: "sm", icon: _modDef12988, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 });
}