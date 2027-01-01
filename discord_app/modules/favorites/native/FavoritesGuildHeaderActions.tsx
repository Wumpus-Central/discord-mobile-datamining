// === Module 19006: FavoritesGuildHeaderActions ===

// Module 19006 (FavoritesGuildHeaderActions)
import util from "util" /* 1114 */;
import _modDef4077 from "module_4077" /* 4077 */;
import IconButton from "IconButton" /* 8274 */;
import _modDef13864 from "module_13864" /* 13864 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 19007 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const obj = { variant: "secondary", size: "sm", icon: _modDef13864, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(_modDef4077.G9fGlP);
  return jsx(IconButton.IconButton, { variant: "secondary", size: "sm", icon: _modDef13864, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 });
}