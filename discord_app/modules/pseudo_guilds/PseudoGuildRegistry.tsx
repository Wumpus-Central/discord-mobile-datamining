// === Module 21363: PseudoGuildRegistry ===

// Module 21363 (PseudoGuildRegistry)
import PseudoGuildLookup from "PseudoGuildLookup" /* 5199 */;
import FavoritesPseudoGuild from "FavoritesPseudoGuild" /* 21364 */;
import size from "module_2" /* 2 */;

function getPseudoGuildRegistry() {
  return closure_2;
}
const items = [FavoritesPseudoGuild.favoritesDescriptor];
let closure_2 = Object.freeze(items);
const result = size.fileFinishedImporting("modules/pseudo_guilds/PseudoGuildRegistry.tsx");

export { getPseudoGuildRegistry };
export function initPseudoGuildLookup() {
  PseudoGuildLookup.setPseudoGuildLoader(getPseudoGuildRegistry);
}