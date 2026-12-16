// === Module 21273: PseudoGuildRegistry ===

// Module 21273 (PseudoGuildRegistry)
import PseudoGuildLookup from "PseudoGuildLookup" /* 5182 */;
import FavoritesPseudoGuild from "FavoritesPseudoGuild" /* 21274 */;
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