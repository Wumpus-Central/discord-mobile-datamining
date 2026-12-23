// === Module 21451: PseudoGuildRegistry ===

// Module 21451 (PseudoGuildRegistry)
import PseudoGuildLookup from "PseudoGuildLookup" /* 5268 */;
import FavoritesPseudoGuild from "FavoritesPseudoGuild" /* 21452 */;
import CapGuildDescriptor from "CapGuildDescriptor" /* 21453 */;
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