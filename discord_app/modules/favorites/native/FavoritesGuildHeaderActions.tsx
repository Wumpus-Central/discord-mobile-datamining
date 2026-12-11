// === Module 18384: FavoritesGuildHeaderActions ===

// Module 18384 (FavoritesGuildHeaderActions)
import util from "util" /* 1113 */;
import _modDef3959 from "module_3959" /* 3959 */;
import IconButton from "IconButton" /* 8095 */;
import _modDef13168 from "module_13168" /* 13168 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18385 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const obj = { variant: "secondary", size: "sm", icon: _modDef13168, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(_modDef3959.G9fGlP);
  return jsx(IconButton.IconButton, { variant: "secondary", size: "sm", icon: _modDef13168, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 });
}