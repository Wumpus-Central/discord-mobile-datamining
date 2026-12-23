// discord_app/modules/premium/powerups/hooks/useGuildPowerupsNotifications.tsx
import dismissible_content from "../../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/dismissible_content.tsx";
import GuildBoostingUtils from "../../../../utils/GuildBoostingUtils.tsx";
import useGuildPowerupsBoostCountDefault from "useGuildPowerupsBoostCount.tsx";
import GuildPowerupsActionCreators from "../GuildPowerupsActionCreators.tsx";
import getExpiringGuildEntitlements from "../utils/getExpiringGuildEntitlements.tsx";
import GuildDismissibleContentUtils from "../../../guild_dismissible_content/GuildDismissibleContentUtils.tsx";
import GuildPowerupsNotification from "../constants/GuildPowerupsNotification.tsx";
import useGuildPowerupRollbackNotificationConfigDefault from "useGuildPowerupRollbackNotificationConfig.tsx";
import useGuildPowerupNewPerkMarketingVersionDefault from "useGuildPowerupNewPerkMarketingVersion.tsx";
import useBoostToUnlockFeaturedPowerupDefault from "useBoostToUnlockFeaturedPowerup.tsx";
import useCanPurchaseBoostsDefault from "useCanPurchaseBoosts.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import GameServerStore from "../../../game_server/GameServerStore.tsx";
import GuildStore from "../../../../stores/GuildStore.tsx";
import GuildPowerupsNotificationStore from "../GuildPowerupsNotificationStore.tsx";
import GuildPowerupsStore from "../GuildPowerupsStore.tsx";

const require = globalThis.__r;

require = fn;
function maybeGetPerkPurchaseablePopoutDCF(arg0, unlockedPowerups, available) {
  _require = arg0;
  closure_1 = unlockedPowerups;
  dependencyMap = available;
  const guild = GuildStore.getGuild(arg0);
  let premiumTier;
  if (guild != null) {
    premiumTier = guild.premiumTier;
  }
  if (premiumTier == null) {
    premiumTier = BoostedGuildTiers.NONE;
  }
  const arr = Array.from(closure_12.values());
  const found = Array.from(closure_12.values())
    .flatMap((arr) => {
      if (arr.length > 0) {
        if (
          !arr.some((item) => {
            if (null != unlockedPowerups.unlockedPowerups[item]) {
              return true;
            } else {
              let tmp3 = null != tmp2;
              if (tmp3) {
                tmp3 = premiumTier >= tmp2;
              }
              return tmp3;
            }
          })
        ) {
          const mapped = arr.map((item) => {
            if (item === closure_0(closure_2[12]).GUILD_POWERUP_GUILD_THEME_SKU_ID) {
              return null;
            } else {
              let tmp4 = null;
              if (null != unlockedPowerups.allPowerups[item]) {
                tmp4 = null;
                if (available >= tmp2.cost) {
                  const dependencies = tmp2.dependencies;
                  let tmp6 = null;
                  if (dependencies.every((item) => null != unlockedPowerups.unlockedPowerups[item])) {
                    tmp6 = tmp2;
                  }
                  tmp4 = tmp6;
                }
              }
              return tmp4;
            }
          });
        }
        return [];
      }
    })
    .filter(require("GlobalUtils").isNotNullish);
  if (0 !== found.length) {
    if (1 === found.length) {
      if (
        !tmp4Result.isContentDismissed(
          tmp4(5232).DismissibleGuildContent.GUILD_POWERUP_SINGLE_SKU_PURCHASE_COACHMARK,
          arg0,
        )
      ) {
        let obj = {
          type: tmp4(13933).GuildPowerupNotificationPopoutType.PERKS_PURCHASABLE,
          powerups: found,
          markAsDismissed(AUTO_DISMISS) {
            const result = GuildDismissibleContentUtils.markContentAsDismissed(
              dismissible_content.DismissibleGuildContent.GUILD_POWERUP_SINGLE_SKU_PURCHASE_COACHMARK,
              closure_0,
              true,
              AUTO_DISMISS,
            );
          },
        };
      }
      return obj;
    }
    let tmp6;
    if (found.length > 1) {
      if (
        !tmp4Result2.isContentDismissed(
          tmp4(5232).DismissibleGuildContent.GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK,
          arg0,
        )
      ) {
        const obj2 = {
          type: tmp4(13933).GuildPowerupNotificationPopoutType.PERKS_PURCHASABLE,
          powerups: found,
          markAsDismissed(AUTO_DISMISS) {
            const result = GuildDismissibleContentUtils.markContentAsDismissed(
              dismissible_content.DismissibleGuildContent.GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK,
              closure_0,
              true,
              AUTO_DISMISS,
            );
          },
        };
        tmp6 = obj2;
      }
      tmp4Result2 = tmp4(13932);
    }
    obj = tmp6;
  }
  const flatMapResult = Array.from(closure_12.values()).flatMap((arr) => {
    if (arr.length > 0) {
      if (
        !arr.some((item) => {
          if (null != unlockedPowerups.unlockedPowerups[item]) {
            return true;
          } else {
            let tmp3 = null != tmp2;
            if (tmp3) {
              tmp3 = premiumTier >= tmp2;
            }
            return tmp3;
          }
        })
      ) {
        const mapped = arr.map((item) => {
          if (item === closure_0(closure_2[12]).GUILD_POWERUP_GUILD_THEME_SKU_ID) {
            return null;
          } else {
            let tmp4 = null;
            if (null != unlockedPowerups.allPowerups[item]) {
              tmp4 = null;
              if (available >= tmp2.cost) {
                const dependencies = tmp2.dependencies;
                let tmp6 = null;
                if (dependencies.every((item) => null != unlockedPowerups.unlockedPowerups[item])) {
                  tmp6 = tmp2;
                }
                tmp4 = tmp6;
              }
            }
            return tmp4;
          }
        });
      }
      return [];
    }
  });
}
function useGuildPowerupsNotificationIndicator(guildId, stateFromStores1, lastBoostCount) {
  _require = guildId;
  importDefault = stateFromStores1;
  dependencyMap = lastBoostCount;
  const available = useGuildPowerupsBoostCountDefault(guildId).available;
  const tmp2 = useGuildPowerupRollbackNotificationConfigDefault(guildId, "useGuildPowerupsNotificationIndicator");
  let dismissibleContent = null;
  if (null != tmp2) {
    dismissibleContent = tmp2.dismissibleContent;
  }
  const tmp5 =
    null != tmp2 &&
    !require("DismissibleContentUtils").useIsSingleUseGuildDismissibleContentDismissed(dismissibleContent, guildId);
  noop = tmp5;
  let obj = require("DismissibleContentUtils");
  items = [stateFromStores];
  stateFromStores = require("useStateFromStores").useStateFromStores(items, () =>
    GameServerStore.getStateForGuild(closure_0),
  );
  const items1 = [available, , , , ,];
  lastBoostCount = undefined;
  if (lastBoostCount != null) {
    lastBoostCount = lastBoostCount.lastBoostCount;
  }
  items1[1] = lastBoostCount;
  let prop;
  if (lastBoostCount != null) {
    prop = lastBoostCount.lastSeenWarningNotification;
  }
  items1[2] = prop;
  items1[3] = stateFromStores1;
  items1[4] = tmp5;
  let entitlements;
  if (stateFromStores != null) {
    entitlements = stateFromStores.entitlements;
  }
  items1[5] = entitlements;
  return noop.useMemo(() => {
    if (null == closure_1) {
      return { indicator: "formatToPlainString", showUnread: true };
    } else {
      const _Object = Object;
      items = [];
      const arraySpreadResult = HermesBuiltin.arraySpread(Object.values(tmp.unlockedPowerups), 0);
      let entitlements;
      if (stateFromStores != null) {
        entitlements = stateFromStores.entitlements;
      }
      if (entitlements == null) {
        entitlements = {};
      }
      HermesBuiltin.arraySpread(Object.values(entitlements), arraySpreadResult);
      const expiringGuildEntitlements = getExpiringGuildEntitlements.getExpiringGuildEntitlements(items);
      let prop;
      if (lastBoostCount != null) {
        prop = lastBoostCount.lastSeenWarningNotification;
      }
      if (prop == null) {
        const _Date = Date;
        prop = Date.now();
      }
      let ends_at;
      if (expiringGuildEntitlements[expiringGuildEntitlements.length - 1] != null) {
        ends_at = tmp7.ends_at;
      }
      const date = new Date(ends_at);
      let num2;
      const time = date.getTime();
      if (lastBoostCount != null) {
        num2 = lastBoostCount.lastBoostCount;
      }
      if (num2 == null) {
        num2 = 0;
      }
      const diff = available - num2;
      if (!tmp14) {
        if (!closure_4) {
          if (tmp15 !== num2) {
            if (diff > 0) {
              const obj = { indicator: null, showUnread: true };
              const obj2 = {
                type: GuildPowerupsNotification.GuildPowerupNotificationIndicatorType.UNREAD,
                count: diff,
              };
              obj.indicator = obj2;
              let obj3 = obj;
            }
          }
          obj3 = { indicator: "formatToPlainString", showUnread: true };
        }
        return obj3;
      }
      const obj4 = { indicator: null, showUnread: true };
      const obj5 = { type: GuildPowerupsNotification.GuildPowerupNotificationIndicatorType.WARNING };
      obj4.indicator = obj5;
      obj3 = obj4;
      tmp14 = expiringGuildEntitlements.length > 0 && prop < time;
    }
  }, items1);
}
function useGuildPowerupsChannelListPopout(id, stateFromStores1) {
  _require = id;
  importDefault = stateFromStores1;
  let tmp4 = _slicedToArray(require("GuildPowerupsNotificationsDCF").usePerksCoachmarkDCF(null != stateFromStores1), 2);
  dependencyMap = tmp5;
  const tmp6 = tmp4[0] === require("dismissible_content").DismissibleContent.GUILD_POWERUP_PERKS_COACHMARK;
  _slicedToArray = tmp6;
  const available = useGuildPowerupsBoostCountDefault(id).available;
  let tmp8 = useGuildPowerupNewPerkMarketingVersionDefault(id, stateFromStores1);
  closure_5 = tmp8;
  let obj = require("GuildPowerupsNotificationsDCF");
  let tmp9 = null != stateFromStores1;
  if (tmp9) {
    tmp9 = !tmp6;
  }
  const tmp3Result = _slicedToArray(
    require("GuildPowerupsNotificationsDCF").useNewPerkAvailableCoachmarkDCF(tmp9, tmp8),
    2,
  );
  const markAsDismissed2 = tmp11;
  const tmp12 =
    tmp3Result[0] === require("dismissible_content").DismissibleContent.GUILD_POWERUP_NEW_PERK_AVAILABLE_COACHMARK;
  closure_7 = tmp12;
  let tmp13 = useBoostToUnlockFeaturedPowerupDefault(id);
  closure_8 = tmp13;
  let obj2 = require("GuildPowerupsNotificationsDCF");
  const tmp14 = useCanPurchaseBoostsDefault();
  let tmp15 = null != stateFromStores1;
  if (tmp15) {
    tmp15 = !tmp6;
  }
  if (tmp15) {
    tmp15 = !tmp12;
  }
  if (tmp15) {
    tmp15 = null != tmp13;
  }
  if (tmp15) {
    tmp15 = tmp14;
  }
  const tmp3Result3 = _slicedToArray(
    require("GuildPowerupsNotificationsDCF").useBoostToUnlockCoachmarkDCF(tmp15, id),
    2,
  );
  const markAsDismissed3 = tmp17;
  const tmp18 = tmp3Result3[0] === require("dismissible_content").DismissibleContent.BOOST_TO_UNLOCK_COACHMARK;
  closure_10 = tmp18;
  items = [id, stateFromStores1, tmp6, tmp12, tmp18, available];
  const memo = available.useMemo(() => {
    if (null != unlockedPowerups) {
      if (!closure_3) {
        if (!closure_7) {
          if (!closure_10) {
            unlockedPowerups = tmp;
            const ReverseOrderedTiers = GuildBoostingUtils.ReverseOrderedTiers;
            const found = ReverseOrderedTiers.find((item) => {
              let tmp2;
              if (null != closure_9[item]) {
                tmp2 = unlockedPowerups.unlockedPowerups[tmp];
              }
              let tmp4 = null != tmp2;
              if (tmp4) {
                tmp4 = tmp2.user_id !== memo;
              }
              return tmp4;
            });
            let tmp8;
            if (null != found) {
              closure_2 = tmp10;
              if (null != dependencyMap3[found]) {
                if (!tmp5Result.isContentDismissed(tmp10, closure_0)) {
                  let tmp13;
                  if (null != dependencyMap2[found]) {
                    tmp13 = tmp.allPowerups[tmp12];
                  }
                  if (null != tmp13) {
                    const obj = {
                      type: GuildPowerupsNotification.GuildPowerupNotificationPopoutType.LEVEL_REACHED,
                      powerup: tmp13,
                      markAsDismissed(AUTO_DISMISS) {
                        const result = closure_0(closure_2[10]).markContentAsDismissed(
                          closure_2,
                          closure_0,
                          true,
                          AUTO_DISMISS,
                        );
                      },
                    };
                    tmp8 = obj;
                  }
                }
                tmp5Result = GuildDismissibleContentUtils;
              }
            }
            if (null != tmp8) {
              return tmp8;
            } else {
              const tmp16 = maybeGetPerkPurchaseablePopoutDCF(closure_0, tmp, available);
              let tmp17;
              if (null != tmp16) {
                tmp17 = tmp16;
              }
              return tmp17;
            }
          }
        }
      }
    }
  }, items);
  const tmpResult = require("GuildPowerupsNotificationsDCF");
  const tmp3Result4 = _slicedToArray(
    require("GuildPowerupsNotificationsDCF").useGuildPowerupNotificationDCF(null != memo),
    2,
  );
  const first = tmp3Result4[0];
  closure_13 = tmp22;
  const items1 = [
    stateFromStores1,
    tmp6,
    tmp4[1],
    memo,
    first,
    tmp3Result4[1],
    tmp12,
    tmp3Result[1],
    tmp8,
    tmp18,
    tmp13,
    tmp3Result3[1],
  ];
  return available.useMemo(() => {
    if (null != closure_1) {
      if (closure_3) {
        const obj2 = {
          type: id(markAsDismissed[11]).GuildPowerupNotificationPopoutType.PERKS_AVAILABLE,
          markAsDismissed,
        };
        return obj2;
      } else if (closure_7) {
        id = closure_13[closure_5];
        const _Object = Object;
        const values = Object.values(tmp.allPowerups);
        const found = values.filter((skuId) => set.has(skuId.skuId));
        if (0 !== found.length) {
          const obj3 = {
            powerups: found,
            type: id(markAsDismissed[11]).GuildPowerupNotificationPopoutType.NEW_PERK_AVAILABLE,
            markAsDismissed: markAsDismissed2,
          };
          return obj3;
        }
      } else {
        if (closure_10) {
          if (null != closure_8) {
            const obj4 = {
              type: id(markAsDismissed[11]).GuildPowerupNotificationPopoutType.BOOST_TO_UNLOCK,
              powerup: tmp5,
              markAsDismissed: markAsDismissed3,
            };
            let tmp9 = obj4;
          }
          return tmp9;
        }
        if (first === id(markAsDismissed[14]).DismissibleContent.GUILD_POWERUP_NOTIFICATION) {
          if (null != memo) {
            const obj = {};
            const merged = Object.assign(memo);
            obj.markAsDismissed = function markAsDismissed(arg0) {
              closure_1_13(arg0);
              memo.markAsDismissed(arg0);
            };
            tmp9 = obj;
          }
        }
      }
    }
  }, items1);
}
const GuildPowerupsConstants = fn(8696);
({
  BOOSTING_TIER_TO_LEVEL_SKU_ID: closure_9,
  BOOSTING_TIER_TO_LEVEL_UNLOCKED_DC: closure_10,
  GUILD_POWERUP_MIGRATION_USER_ID: closure_11,
  GUILD_POWERUP_NEW_PERK_GROUPS: closure_12,
  NEW_PERK_MARKETING_VERSION_TO_POWERUP_SKU_ID_SET: map1,
  POWERUPS_INCLUDED_IN_LEVEL: closure_14,
} = GuildPowerupsConstants);
const BoostedGuildTiers = fn(1071).BoostedGuildTiers;
const ContentDismissActionType = fn(5243).ContentDismissActionType;
const size = fn(2);
let result = size.fileFinishedImporting("modules/premium/powerups/hooks/useGuildPowerupsNotifications.tsx");

export default function useGuildPowerupsNotifications(guildId) {
  _require = guildId;
  items = [GuildPowerupsNotificationStore];
  const items1 = [guildId];
  const stateFromStores = require("useStateFromStores").useStateFromStores(
    items,
    () => GuildPowerupsNotificationStore.getNotificationStateForGuild(closure_0),
    items1,
  );
  const obj = require("useStateFromStores");
  const items2 = [GuildPowerupsStore];
  const stateFromStores1 = require("useStateFromStores").useStateFromStores(items2, () =>
    GuildPowerupsStore.getStateForGuild(closure_0),
  );
  const obj2 = require("useStateFromStores");
  ({ indicator, showUnread } = useGuildPowerupsNotificationIndicator(guildId, stateFromStores1, stateFromStores));
  const tmp3Result = useGuildPowerupsNotificationIndicator(guildId, stateFromStores1, stateFromStores);
  if (null !== stateFromStores1) {
    const obj3 = { indicator, showUnread, popout: tmp6Result };
    return obj3;
  }
  tmp6Result = useGuildPowerupsChannelListPopout(guildId, stateFromStores1);
}
export function maybeGetLevelUnlockedPopoutDCF(arg0, arg1) {
  _require = arg0;
  closure_1 = arg1;
  const ReverseOrderedTiers = require("GuildBoostingUtils").ReverseOrderedTiers;
  const found = ReverseOrderedTiers.find((item) => {
    let tmp2;
    if (null != closure_9[item]) {
      tmp2 = unlockedPowerups.unlockedPowerups[tmp];
    }
    let tmp4 = null != tmp2;
    if (tmp4) {
      tmp4 = tmp2.user_id !== memo;
    }
    return tmp4;
  });
  if (null != found) {
    dependencyMap = tmp8;
    if (null != dependencyMap3[found]) {
      if (!tmpResult.isContentDismissed(tmp8, arg0)) {
        let tmp6;
        if (null != dependencyMap2[found]) {
          tmp6 = arg1.allPowerups[tmp5];
        }
        if (null != tmp6) {
          const obj = {
            type: tmp(13933).GuildPowerupNotificationPopoutType.LEVEL_REACHED,
            powerup: tmp6,
            markAsDismissed(AUTO_DISMISS) {
              const result = closure_0(closure_2[10]).markContentAsDismissed(closure_2, closure_0, true, AUTO_DISMISS);
            },
          };
          return obj;
        }
      }
      tmpResult = tmp(13932);
    }
  }
}
export { maybeGetPerkPurchaseablePopoutDCF };
export { useGuildPowerupsNotificationIndicator };
export { useGuildPowerupsChannelListPopout };
export function useAutoDismissGuildPowerupsNotifications(guildId) {
  _require = guildId;
  items = [GuildPowerupsStore];
  const stateFromStores = require("useStateFromStores").useStateFromStores(items, () =>
    GuildPowerupsStore.getStateForGuild(closure_0),
  );
  closure_129_0 = guildId;
  let obj = require("useStateFromStores");
  const tmp = _require;
  const tmp2 = obj4;
  const items1 = [GuildPowerupsNotificationStore];
  const items2 = [guildId];
  const stateFromStores1 = require("useStateFromStores").useStateFromStores(
    items1,
    () => GuildPowerupsNotificationStore.getNotificationStateForGuild(closure_0),
    items2,
  );
  const obj2 = require("useStateFromStores");
  const items3 = [GuildPowerupsStore];
  const stateFromStores2 = require("useStateFromStores").useStateFromStores(items3, () =>
    GuildPowerupsStore.getStateForGuild(closure_0),
  );
  const obj3 = require("useStateFromStores");
  ({ indicator, showUnread } = useGuildPowerupsNotificationIndicator(guildId, stateFromStores2, stateFromStores1));
  const tmp6Result = useGuildPowerupsNotificationIndicator(guildId, stateFromStores2, stateFromStores1);
  let tmp12;
  if (null !== stateFromStores2) {
    obj4 = { indicator, showUnread, popout: tmp9Result };
    tmp12 = obj4;
  }
  obj4 = tmp12;
  tmp9Result = useGuildPowerupsChannelListPopout(guildId, stateFromStores2);
  const autoDismissGuildPowerupsNewBadge = tmp(tmp2[24]).useAutoDismissGuildPowerupsNewBadge(guildId);
  const items4 = [guildId];
  const effect = noop.useEffect(() => {
    const result = GuildPowerupsActionCreators.guildPowerupsAckNotification(closure_0);
  }, items4);
  const items5 = [tmp12];
  const effect1 = noop.useEffect(() => {
    let type;
    if (obj4 != null) {
      const popout = obj4.popout;
      if (popout != null) {
        type = popout.type;
      }
    }
    if (type !== GuildPowerupsNotification.GuildPowerupNotificationPopoutType.BOOST_TO_UNLOCK) {
      if (obj4 != null) {
        const popout2 = obj4.popout;
        if (popout2 != null) {
          popout2.markAsDismissed(ContentDismissActionType.AUTO_DISMISS);
        }
      }
    }
  }, items5);
  const items6 = [guildId, stateFromStores];
  const effect2 = noop.useEffect(() => {
    if (null != stateFromStores) {
      const ReverseOrderedTiers = GuildBoostingUtils.ReverseOrderedTiers;
      const item = ReverseOrderedTiers.forEach((item) => {
        if (null != dependencyMap2[item]) {
          if (null != unlockedPowerups.unlockedPowerups[tmp]) {
            if (null != dependencyMap3[item]) {
              const obj = closure_0(obj4[10]);
              const result = obj.markContentAsDismissed(tmp4, guildId, false, constants.AUTO_DISMISS);
            }
          }
        }
      });
    }
  }, items6);
  const tmpResult = tmp(tmp2[24]);
}
