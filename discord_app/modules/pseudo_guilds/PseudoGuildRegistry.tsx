// discord_app/modules/pseudo_guilds/PseudoGuildRegistry.tsx
import FavoritesPseudoGuild from "../favorites/FavoritesPseudoGuild.tsx";
import size from "../../../_runtime/metro/00002__.js";

const items = [FavoritesPseudoGuild.favoritesDescriptor];
const map = new Map();
const iter = items[Symbol.iterator]();
const nextResult = iter.next();
while (iter !== undefined) {
  let tmp3 = nextResult;
  let result = map.set(nextResult.id, nextResult);
  let aliases = nextResult.aliases;
  if (aliases == null) {
    aliases = [];
  }
  for (const item10034 of aliases) {
    let result1 = map.set(item10034, tmp3);
    continue;
  }
  continue;
}
function getPseudoGuild(guildId) {
  if (null != guildId) {
    return map.get(guildId);
  }
}
const result2 = size.fileFinishedImporting("modules/pseudo_guilds/PseudoGuildRegistry.tsx");

export { getPseudoGuild };
export function isPseudoGuildViewId(guildId) {
  value = undefined;
  if (null != guildId) {
    value = map.get(guildId);
  }
  return null != value;
}
export function getPseudoGuilds() {
  return items;
}
export function getPseudoGuildStores() {
  return Array.from(new Set(items.flatMap((stores) => stores.stores)));
}
