// === Module 18315: FavoritesGuildHeaderActions ===

// Module 18315 (FavoritesGuildHeaderActions)
import util from "util" /* 1113 */;
import _modDef3922 from "module_3922" /* 3922 */;
import IconButton from "IconButton" /* 8045 */;
import _modDef13100 from "module_13100" /* 13100 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18316 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const obj = { variant: "secondary", size: "sm", icon: _modDef13100, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(_modDef3922.G9fGlP);
  return jsx(IconButton.IconButton, { variant: "secondary", size: "sm", icon: _modDef13100, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 });
}