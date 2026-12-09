// === Module 18339: FavoritesGuildHeaderActions ===

// Module 18339 (FavoritesGuildHeaderActions)
import util from "util" /* 1113 */;
import _modDef3925 from "module_3925" /* 3925 */;
import IconButton from "IconButton" /* 8059 */;
import _modDef13125 from "module_13125" /* 13125 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18340 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const obj = { variant: "secondary", size: "sm", icon: _modDef13125, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(_modDef3925.G9fGlP);
  return jsx(IconButton.IconButton, { variant: "secondary", size: "sm", icon: _modDef13125, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 });
}