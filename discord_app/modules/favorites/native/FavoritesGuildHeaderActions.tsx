// === Module 18301: FavoritesGuildHeaderActions ===

// Module 18301 (FavoritesGuildHeaderActions)
import util from "util" /* 1113 */;
import _modDef3920 from "module_3920" /* 3920 */;
import IconButton from "IconButton" /* 8039 */;
import _modDef13090 from "module_13090" /* 13090 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18302 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const obj = { variant: "secondary", size: "sm", icon: _modDef13090, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(_modDef3920.G9fGlP);
  return jsx(IconButton.IconButton, { variant: "secondary", size: "sm", icon: _modDef13090, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 });
}