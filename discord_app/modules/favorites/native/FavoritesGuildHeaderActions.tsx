// === Module 18537: FavoritesGuildHeaderActions ===

// Module 18537 (FavoritesGuildHeaderActions)
import util from "util" /* 1113 */;
import _modDef4023 from "module_4023" /* 4023 */;
import IconButton from "IconButton" /* 8172 */;
import _modDef13278 from "module_13278" /* 13278 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18538 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const obj = { variant: "secondary", size: "sm", icon: _modDef13278, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(_modDef4023.G9fGlP);
  return jsx(IconButton.IconButton, { variant: "secondary", size: "sm", icon: _modDef13278, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 });
}