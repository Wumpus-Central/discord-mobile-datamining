// discord_app/modules/pseudo_guilds/PseudoGuildRegistry.tsx
import PseudoGuildLookup from "PseudoGuildLookup.tsx";
import FavoritesPseudoGuild from "../favorites/FavoritesPseudoGuild.tsx";
import CapGuildDescriptor from "../cap/entrypoints/CapGuildDescriptor.tsx";
import size from "../../../_runtime/metro/00002__.js";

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
