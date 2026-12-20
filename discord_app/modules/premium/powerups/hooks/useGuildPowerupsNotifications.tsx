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
function maybeGetPerkPurchaseablePopoutDCF(guildId, unlockedPowerups, available) {
  _require = guildId;
  closure_1 = unlockedPowerups;
  dependencyMap = available;
  const guild = GuildStore.getGuild(guildId);
  let premiumTier;
  if (guild != null) {
    premiumTier = guild.premiumTier;
  }
  if (premiumTier == null) {
    premiumTier = constants.NONE;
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
          tmp4(5135).DismissibleGuildContent.GUILD_POWERUP_SINGLE_SKU_PURCHASE_COACHMARK,
          guildId,
        )
      ) {
        let obj = {
          type: tmp4(13771).GuildPowerupNotificationPopoutType.PERKS_PURCHASABLE,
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
          tmp4(5135).DismissibleGuildContent.GUILD_POWERUP_CHOICE_SKU_PURCHASE_COACHMARK,
          guildId,
        )
      ) {
        const obj2 = {
          type: tmp4(13771).GuildPowerupNotificationPopoutType.PERKS_PURCHASABLE,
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
      tmp4Result2 = tmp4(13770);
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
function useGuildPowerupsChannelListPopout(guildId, stateFromStores1) {
  _require = guildId;
  importDefault = stateFromStores1;
  let tmp4 = _slicedToArray(require("GuildPowerupsNotificationsDCF").usePerksCoachmarkDCF(null != stateFromStores1), 2);
  dependencyMap = tmp5;
  const tmp6 = tmp4[0] === require("dismissible_content").DismissibleContent.GUILD_POWERUP_PERKS_COACHMARK;
  _slicedToArray = tmp6;
  const available = useGuildPowerupsBoostCountDefault(guildId).available;
  let obj = require("GuildPowerupsNotificationsDCF");
  items = [stateFromStores1];
  const stateFromStores = require("useStateFromStores").useStateFromStores(items, () => {
    const guild = GuildStore.getGuild(closure_0);
    let flag;
    if (guild != null) {
      const features = guild.features;
      flag = features.has(constants2.GAME_SERVERS);
    }
    if (flag == null) {
      flag = false;
    }
    return flag;
  });
  let obj2 = require("useStateFromStores");
  const items1 = [stateFromStores];
  stateFromStores1 = require("useStateFromStores").useStateFromStores(items1, () =>
    GameServerStore.getLowestGameCostForGuild(closure_0),
  );
  let tmp10 = useGuildPowerupNewPerkMarketingVersionDefault(guildId, stateFromStores1);
  closure_7 = tmp10;
  let obj3 = require("useStateFromStores");
  let tmp11 = null != stateFromStores1;
  if (tmp11) {
    tmp11 = !tmp6;
  }
  const tmp3Result = _slicedToArray(
    require("GuildPowerupsNotificationsDCF").useNewPerkAvailableCoachmarkDCF(tmp11, tmp10),
    2,
  );
  const markAsDismissed2 = tmp13;
  let tmp14 =
    tmp3Result[0] === require("dismissible_content").DismissibleContent.GUILD_POWERUP_NEW_PERK_AVAILABLE_COACHMARK;
  closure_9 = tmp14;
  let tmp15 = useBoostToUnlockFeaturedPowerupDefault(guildId);
  closure_10 = tmp15;
  let obj4 = require("GuildPowerupsNotificationsDCF");
  let tmp16 = useCanPurchaseBoostsDefault();
  let tmp17 = null != stateFromStores1;
  if (tmp17) {
    tmp17 = !tmp6;
  }
  if (tmp17) {
    tmp17 = !tmp14;
  }
  if (tmp17) {
    tmp17 = null != tmp15;
  }
  if (tmp17) {
    tmp17 = tmp16;
  }
  const tmp3Result4 = _slicedToArray(
    require("GuildPowerupsNotificationsDCF").useBoostToUnlockCoachmarkDCF(tmp17, guildId),
    2,
  );
  const markAsDismissed3 = tmp19;
  let tmp20 = tmp3Result4[0] === require("dismissible_content").DismissibleContent.BOOST_TO_UNLOCK_COACHMARK;
  closure_12 = tmp20;
  const tmpResult = require("GuildPowerupsNotificationsDCF");
  const gameServerEnabled = require("GameServerExperiment").getGameServerEnabled(
    guildId,
    "useGuildPowerupsChannelListPopout",
  );
  const tmpResult4 = require("GameServerExperiment");
  let tmp22 = null != stateFromStores1;
  if (tmp22) {
    tmp22 = gameServerEnabled;
  }
  const tmp3Result5 = _slicedToArray(require("GuildPowerupsNotificationsDCF").useNewGamesCoachmarkDC(tmp22), 2);
  const markAsDismissed4 = tmp24;
  const tmp25 = tmp3Result5[0] === require("dismissible_content").DismissibleContent.GAME_SERVER_NEW_GAMES_COACHMARK;
  closure_14 = tmp25;
  const items2 = [guildId, stateFromStores1, tmp6, tmp14, tmp25, tmp20, available, stateFromStores, stateFromStores1];
  const memo = available.useMemo(() => {
    if (null != unlockedPowerups) {
      if (!closure_3) {
        if (!closure_9) {
          if (!closure_14) {
            if (!closure_12) {
              unlockedPowerups = tmp;
              const ReverseOrderedTiers = GuildBoostingUtils.ReverseOrderedTiers;
              const found = ReverseOrderedTiers.find((item) => {
                let tmp2;
                if (null != closure_9[item]) {
                  tmp2 = unlockedPowerups.unlockedPowerups[tmp];
                }
                let tmp4 = null != tmp2;
                if (tmp4) {
                  tmp4 = tmp2.user_id !== closure_11;
                }
                return tmp4;
              });
              let tmp9;
              if (null != found) {
                dependencyMap = tmp11;
                if (null != dependencyMap3[found]) {
                  if (!tmp6Result.isContentDismissed(tmp11, tmp5)) {
                    let tmp14;
                    if (null != dependencyMap2[found]) {
                      tmp14 = tmp.allPowerups[tmp13];
                    }
                    if (null != tmp14) {
                      const obj = {
                        type: GuildPowerupsNotification.GuildPowerupNotificationPopoutType.LEVEL_REACHED,
                        powerup: tmp14,
                        markAsDismissed(AUTO_DISMISS) {
                          const result = closure_0(13770).markContentAsDismissed(
                            dependencyMap,
                            closure_0,
                            true,
                            AUTO_DISMISS,
                          );
                        },
                      };
                      tmp9 = obj;
                    }
                  }
                  tmp6Result = GuildDismissibleContentUtils;
                }
              }
              if (null != tmp9) {
                return tmp9;
              } else {
                const tmp20 = maybeGetPerkPurchaseablePopoutDCF(tmp5, tmp, available);
                if (null != tmp20) {
                  return tmp20;
                } else {
                  closure_0 = tmp5;
                  let tmp15;
                  if (tmp6Result3.getGameServerEnabled(tmp5, "maybeGetGameServerHostingGuildEligiblePopoutDCF")) {
                    if (!stateFromStores) {
                      if (null != stateFromStores1) {
                        if (available >= stateFromStores1) {
                          if (
                            !tmp6Result4.isContentDismissed(
                              dismissible_content.DismissibleGuildContent.GAME_SERVER_HOSTING_GUILD_ELIGIBLE_COACHMARK,
                              tmp5,
                            )
                          ) {
                            const obj2 = {
                              type: GuildPowerupsNotification.GuildPowerupNotificationPopoutType
                                .GAME_SERVER_HOSTING_GUILD_ELIGIBLE,
                              markAsDismissed(AUTO_DISMISS) {
                                const result = closure_0(13770).markContentAsDismissed(
                                  closure_0(5135).DismissibleGuildContent.GAME_SERVER_HOSTING_GUILD_ELIGIBLE_COACHMARK,
                                  closure_0,
                                  true,
                                  AUTO_DISMISS,
                                );
                              },
                            };
                            tmp15 = obj2;
                          }
                          tmp6Result4 = GuildDismissibleContentUtils;
                        }
                      }
                    }
                  }
                  let tmp16;
                  if (null != tmp15) {
                    tmp16 = tmp15;
                  }
                  return tmp16;
                }
              }
            }
          }
        }
      }
    }
  }, items2);
  const tmpResult5 = require("GuildPowerupsNotificationsDCF");
  const tmp3Result6 = _slicedToArray(
    require("GuildPowerupsNotificationsDCF").useGuildPowerupNotificationDCF(null != memo),
    2,
  );
  const first = tmp3Result6[0];
  closure_17 = tmp29;
  const items3 = [
    stateFromStores1,
    tmp6,
    tmp4[1],
    memo,
    first,
    tmp3Result6[1],
    tmp14,
    tmp3Result[1],
    tmp10,
    tmp20,
    tmp15,
    tmp3Result4[1],
    tmp25,
    tmp3Result5[1],
  ];
  return available.useMemo(() => {
    if (null != closure_1) {
      if (closure_3) {
        const obj2 = {
          type: guildId(markAsDismissed[11]).GuildPowerupNotificationPopoutType.PERKS_AVAILABLE,
          markAsDismissed,
        };
        return obj2;
      } else if (closure_9) {
        if (closure_7 === markAsDismissed4.GAME_SERVER_HOSTING) {
          const obj3 = {
            type: guildId(markAsDismissed[11]).GuildPowerupNotificationPopoutType.GAME_SERVER_HOSTING_AVAILABLE,
            markAsDismissed: markAsDismissed2,
          };
          return obj3;
        } else {
          guildId = closure_14[tmp21];
          const _Object = Object;
          const values = Object.values(tmp.allPowerups);
          const found = values.filter((skuId) => set.has(skuId.skuId));
          if (0 !== found.length) {
            const obj4 = {
              powerups: found,
              type: guildId(markAsDismissed[11]).GuildPowerupNotificationPopoutType.NEW_PERK_AVAILABLE,
              markAsDismissed: markAsDismissed2,
            };
            return obj4;
          }
        }
      } else {
        if (closure_12) {
          if (null != closure_10) {
            const obj5 = {
              type: guildId(markAsDismissed[11]).GuildPowerupNotificationPopoutType.BOOST_TO_UNLOCK,
              powerup: tmp5,
              markAsDismissed: markAsDismissed3,
            };
            let tmp10 = obj5;
          }
          return tmp10;
        }
        if (closure_14) {
          const obj6 = {
            type: guildId(markAsDismissed[11]).GuildPowerupNotificationPopoutType.GAME_SERVER_NEW_GAMES,
            markAsDismissed: markAsDismissed4,
          };
          tmp10 = obj6;
        } else if (first === guildId(markAsDismissed[14]).DismissibleContent.GUILD_POWERUP_NOTIFICATION) {
          if (null != memo) {
            const obj = {};
            const merged = Object.assign(memo);
            obj.markAsDismissed = function markAsDismissed(arg0) {
              closure_1_17(arg0);
              memo.markAsDismissed(arg0);
            };
            tmp10 = obj;
          }
        }
      }
    }
  }, items3);
}
const GuildPowerupsConstants = fn(8598);
({
  BOOSTING_TIER_TO_LEVEL_SKU_ID: closure_9,
  BOOSTING_TIER_TO_LEVEL_UNLOCKED_DC: closure_10,
  GUILD_POWERUP_MIGRATION_USER_ID: closure_11,
  GUILD_POWERUP_NEW_PERK_GROUPS: closure_12,
  GuildPowerupNewPerkMarketingVersion: map1,
  NEW_PERK_MARKETING_VERSION_TO_POWERUP_SKU_ID_SET: closure_14,
  POWERUPS_INCLUDED_IN_LEVEL: closure_15,
} = GuildPowerupsConstants);
const Constants = fn(1071);
({ BoostedGuildTiers: closure_16, GuildFeatures: closure_17 } = Constants);
const ContentDismissActionType = fn(5146).ContentDismissActionType;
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
export function maybeGetLevelUnlockedPopoutDCF(guildId, arg1) {
  _require = guildId;
  closure_1 = arg1;
  const ReverseOrderedTiers = require("GuildBoostingUtils").ReverseOrderedTiers;
  const found = ReverseOrderedTiers.find((item) => {
    let tmp2;
    if (null != closure_9[item]) {
      tmp2 = unlockedPowerups.unlockedPowerups[tmp];
    }
    let tmp4 = null != tmp2;
    if (tmp4) {
      tmp4 = tmp2.user_id !== closure_11;
    }
    return tmp4;
  });
  if (null != found) {
    dependencyMap = tmp8;
    if (null != dependencyMap3[found]) {
      if (!tmpResult.isContentDismissed(tmp8, guildId)) {
        let tmp6;
        if (null != dependencyMap2[found]) {
          tmp6 = arg1.allPowerups[tmp5];
        }
        if (null != tmp6) {
          const obj = {
            type: tmp(13771).GuildPowerupNotificationPopoutType.LEVEL_REACHED,
            powerup: tmp6,
            markAsDismissed(AUTO_DISMISS) {
              const result = closure_0(13770).markContentAsDismissed(dependencyMap, closure_0, true, AUTO_DISMISS);
            },
          };
          return obj;
        }
      }
      tmpResult = tmp(13770);
    }
  }
}
export { maybeGetPerkPurchaseablePopoutDCF };
export function maybeGetGameServerHostingGuildEligiblePopoutDCF(guildId, arg1, arg2, arg3) {
  _require = guildId;
  if (obj.getGameServerEnabled(guildId, "maybeGetGameServerHostingGuildEligiblePopoutDCF")) {
    if (!arg1) {
      if (null != arg3) {
        if (arg2 >= arg3) {
          if (
            !tmpResult.isContentDismissed(
              tmp(5135).DismissibleGuildContent.GAME_SERVER_HOSTING_GUILD_ELIGIBLE_COACHMARK,
              guildId,
            )
          ) {
            const obj2 = {
              type: tmp(13771).GuildPowerupNotificationPopoutType.GAME_SERVER_HOSTING_GUILD_ELIGIBLE,
              markAsDismissed(AUTO_DISMISS) {
                const result = closure_0(13770).markContentAsDismissed(
                  closure_0(5135).DismissibleGuildContent.GAME_SERVER_HOSTING_GUILD_ELIGIBLE_COACHMARK,
                  closure_0,
                  true,
                  AUTO_DISMISS,
                );
              },
            };
            return obj2;
          }
          tmpResult = tmp(13770);
        }
      }
    }
  }
  obj = require("GameServerExperiment");
}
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
  const autoDismissGuildPowerupsNewBadge = tmp(tmp2[25]).useAutoDismissGuildPowerupsNewBadge(guildId);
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
  const tmpResult = tmp(tmp2[25]);
}
