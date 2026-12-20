// === Module 21324: PseudoGuildRegistry ===

// Module 21324 (PseudoGuildRegistry)
import PseudoGuildLookup from "PseudoGuildLookup" /* 5171 */;
import FavoritesPseudoGuild from "FavoritesPseudoGuild" /* 21325 */;
import CapGuildDescriptor from "CapGuildDescriptor" /* 21326 */;
import size from "module_2" /* 2 */;

function getPseudoGuildRegistry() {
  return closure_2;
}
const items = [FavoritesPseudoGuild.favoritesDescriptor, CapGuildDescriptor.capDescriptor];
let closure_2 = Object.freeze(items);
const result = size.fileFinishedImporting("modules/pseudo_guilds/PseudoGuildRegistry.tsx");

export { getPseudoGuildRegistry };
export function initPseudoGuildLookup() {
  PseudoGuildLookup.setPseudoGuildLoader(getPseudoGuildRegistry);
}