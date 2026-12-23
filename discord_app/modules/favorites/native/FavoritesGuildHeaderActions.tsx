// === Module 18883: FavoritesGuildHeaderActions ===

// Module 18883 (FavoritesGuildHeaderActions)
import util from "util" /* 1114 */;
import _modDef4077 from "module_4077" /* 4077 */;
import IconButton from "IconButton" /* 8273 */;
import _modDef13662 from "module_13662" /* 13662 */;
import FavoritesGuildAddActionSheet from "FavoritesGuildAddActionSheet" /* 18884 */;
import noop from "module_19" /* 19 */;

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/favorites/native/FavoritesGuildHeaderActions.tsx");

export function FavoritesGuildHeaderActionButton() {
  const obj = { variant: "secondary", size: "sm", icon: _modDef13662, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 };
  const intl = util.intl;
  obj.accessibilityLabel = intl.string(_modDef4077.G9fGlP);
  return jsx(IconButton.IconButton, { variant: "secondary", size: "sm", icon: _modDef13662, onPress: FavoritesGuildAddActionSheet.openFavoritesGuildAddActionSheet, accessibilityLabel: null, maxFontSizeMultiplier: 1 });
}