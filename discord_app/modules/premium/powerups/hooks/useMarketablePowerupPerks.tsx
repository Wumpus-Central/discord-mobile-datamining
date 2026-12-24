// discord_app/modules/premium/powerups/hooks/useMarketablePowerupPerks.tsx
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildPowerupsStore from "../GuildPowerupsStore.tsx";

const require = globalThis.__r;

const require = fn;
const GuildPowerupsConstants = fn(8700);
const GuildPowerupType = GuildPowerupsConstants.GuildPowerupType;
let items = [
  ...Array.from(tmp2.GUILD_TAG_BADGE_PACKS_WAVE_ONE_SKU_ID_SET),
  ...Array.from(tmp2.GUILD_TAG_BADGE_PACKS_WAVE_TWO_SKU_ID_SET),
  fn(8619).VANITY_URL_POWERUP_SKU_ID,
  fn(8619).GUILD_POWERUP_GUILD_THEME_SKU_ID,
];
const set = new Set(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/premium/powerups/hooks/useMarketablePowerupPerks.tsx");

export default function useMarketablePowerupPerks(arg0) {
  _require = arg0;
  items = [GuildPowerupsStore];
  stateFromStores = require("initialize").useStateFromStores(items, () => {
    const stateForGuild = GuildPowerupsStore.getStateForGuild(closure_0);
    let tmp2;
    if (stateForGuild != null) {
      const powerupCatalog = stateForGuild.powerupCatalog;
      if (powerupCatalog != null) {
        tmp2 = powerupCatalog[GuildPowerupType.PERK];
      }
    }
    return tmp2;
  });
  const items1 = [stateFromStores];
  return noop.useMemo(() => {
    items = stateFromStores;
    if (stateFromStores == null) {
      items = [];
    }
    return items.filter((skuId) => !set.has(skuId.skuId));
  }, items1);
}
