// === Module 21317: PseudoGuildRegistry ===

// Module 21317 (PseudoGuildRegistry)
import PseudoGuildLookup from "PseudoGuildLookup" /* 5187 */;
import FavoritesPseudoGuild from "FavoritesPseudoGuild" /* 21318 */;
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