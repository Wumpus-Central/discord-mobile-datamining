// discord_app/modules/quests/hooks/QuestHooks.tsx
import initialize from "../../../../discord_common/js/packages/flux/index.tsx";
import DurationsDefault from "../../../utils/Durations.tsx";
import util from "../../../intl/index.native.tsx";
import MurmurHashV3Default from "../../../../_runtime/01253_MurmurHashV3.js";
import GlobalUtils from "../../../utils/GlobalUtils.tsx";
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import PlatformUtils from "../../../utils/PlatformUtils.tsx";
import PremiumUtils from "../../../utils/PremiumUtils.tsx";
import HelpdeskUtilsDefault from "../../../utils/HelpdeskUtils.tsx";
import shared from "../../../design/shared.tsx";
import _mod5960 from "module_5960" /* 5960 */;
import QuestTypes from "../QuestTypes.tsx";
import FirstPartyQuestTaskTypes from "../../../../discord_common/js/shared/shared-constants/FirstPartyQuestTaskTypes.tsx";
import useGetOrFetchApplicationsDefault from "../../applications/useGetOrFetchApplications.tsx";
import QualtricsActionCreators from "../../qualtrics/QualtricsActionCreators.tsx";
import SurveyActionTypes from "../../../../discord_common/js/shared/shared-constants/SurveyActionTypes.tsx";
import QuestExpirationUtils from "../utils/QuestExpirationUtils.tsx";
import QuestActionCreators from "../QuestActionCreators.tsx";
import AnalyticsActions from "../lib/analytics/AnalyticsActions.tsx";
import QuestDataUtils from "../utils/QuestDataUtils.tsx";
import utils_QuestUtils from "../utils/QuestUtils.tsx";
import QuestTaskUtils from "../utils/QuestTaskUtils.tsx";
import QuestType from "../../../../discord_common/js/shared/shared-constants/QuestType.tsx";
import AnalyticsTypes from "../lib/analytics/AnalyticsTypes.tsx";
import AssetUtils from "../lib/AssetUtils.tsx";
import QuestRewardUtils from "../utils/QuestRewardUtils.tsx";
import DiscordAppStateDefault from "../../app_state/DiscordAppState.native.tsx";
import QuestPlatformUtils from "../utils/QuestPlatformUtils.tsx";
import VideoQuestUtils from "../utils/VideoQuestUtils.tsx";
import QuestMatchingUtils from "../utils/QuestMatchingUtils.tsx";
import QuestConsoleStartError from "../../../../discord_common/js/shared/shared-constants/QuestConsoleStartError.tsx";
import useRefocusOrLaunchActivityDefault from "../../activities/utils/useRefocusOrLaunchActivity.tsx";
import QuestHomeBountiesSharedAdRefreshExperiment2 from "../experiments/QuestHomeBountiesSharedAdRefreshExperiment.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import AdDeliveryStore from "../../ads/AdDeliveryStore.tsx";
import LocaleStore from "../../user_settings/LocaleStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import ConnectedAccountsStore from "../../../stores/ConnectedAccountsStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import BountyStore from "../BountyStore.tsx";
import QuestStore from "../QuestStore.tsx";

const require = globalThis.__r;

require = fn;
function useQuests(arg0) {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = { fetchPolicy: "cache-only", callerSource: "unknown" };
  }
  let lastFetchedCurrentQuests;
  let isEligibleForQuests;
  const tmp = lastFetchedCurrentQuests(isEligibleForQuests.useState(false), 2);
  const hasFetched = tmp[0];
  dependencyMap = tmp[1];
  items = [QuestStore];
  let quests = obj(504).useStateFromStoresArray(items, () => {
    const quests = QuestStore.quests;
    items = [...quests.values()];
    return items;
  });
  obj2 = obj(504);
  const items1 = [QuestStore];
  let excludedQuests = obj(504).useStateFromStoresArray(items1, () => {
    const excludedQuests = QuestStore.excludedQuests;
    items = [...excludedQuests.values()];
    return items;
  });
  let obj3 = obj(504);
  const items2 = [QuestStore];
  const stateFromStoresObject = obj(504).useStateFromStoresObject(items2, () => ({
    isFetchingCurrentQuests: QuestStore.isFetchingCurrentQuests,
    lastFetchedCurrentQuests: QuestStore.lastFetchedCurrentQuests,
  }));
  const isFetchingCurrentQuests = stateFromStoresObject.isFetchingCurrentQuests;
  lastFetchedCurrentQuests = stateFromStoresObject.lastFetchedCurrentQuests;
  const obj4 = obj(504);
  isEligibleForQuests = obj(9650).getIsEligibleForQuests();
  const items3 = [
    obj.fetchPolicy,
    isEligibleForQuests,
    hasFetched,
    isFetchingCurrentQuests,
    lastFetchedCurrentQuests,
    obj.callerSource,
  ];
  const effect = isEligibleForQuests.useEffect(() => {
    const fetchPolicy = obj.fetchPolicy;
    if ("cache-only" !== fetchPolicy) {
      if ("cache-or-network" === fetchPolicy) {
        let flag = 0 === lastFetchedCurrentQuests;
      } else {
        flag = true;
        if ("cache-and-network" !== fetchPolicy) {
          const fetchPolicy2 = tmp.fetchPolicy;
        }
      }
      if (flag) {
        flag = isEligibleForQuests;
      }
      if (flag) {
        flag = !hasFetched;
      }
      if (flag) {
        flag = !isFetchingCurrentQuests;
      }
      if (flag) {
        closure_2(true);
        obj = QuestActionCreators;
        const currentQuests = obj.fetchCurrentQuests();
        if (obj2.isMac()) {
          state = DiscordAppStateDefault.getState();
        }
        obj2 = PlatformUtils;
      }
    }
  }, items3);
  return { quests, excludedQuests, isFetchingCurrentQuests, hasFetched };
}
function defaultSortFn(id, id2, questHomeHero, get) {
  let tmp2 = id.id === nativeID2;
  if (tmp2) {
    const userStatus = id.userStatus;
    let completedAt;
    if (userStatus != null) {
      completedAt = userStatus.completedAt;
    }
    tmp2 = null == completedAt;
  }
  let tmp5 = id2.id === nativeID2;
  if (tmp5) {
    const userStatus2 = id2.userStatus;
    let completedAt1;
    if (userStatus2 != null) {
      completedAt1 = userStatus2.completedAt;
    }
    tmp5 = null == completedAt1;
  }
  if (tmp2 !== tmp5) {
    let num18 = 1;
    if (tmp2) {
      num18 = c29;
    }
    return num18;
  } else {
    const isQuestExpiredResult = QuestExpirationUtils.isQuestExpired(id);
    const userStatus12 = id.userStatus;
    let claimedAt;
    if (userStatus12 != null) {
      claimedAt = userStatus12.claimedAt;
    }
    const userStatus3 = id2.userStatus;
    let claimedAt1;
    if (userStatus3 != null) {
      claimedAt1 = userStatus3.claimedAt;
    }
    const userStatus4 = id.userStatus;
    let enrolledAt;
    if (userStatus4 != null) {
      enrolledAt = userStatus4.enrolledAt;
    }
    const userStatus5 = id2.userStatus;
    let enrolledAt1;
    if (userStatus5 != null) {
      enrolledAt1 = userStatus5.enrolledAt;
    }
    const result = 30 * DurationsDefault.Millis.MINUTE;
    const userStatus6 = id.userStatus;
    let completedAt2;
    if (userStatus6 != null) {
      completedAt2 = userStatus6.completedAt;
    }
    const userStatus7 = id.userStatus;
    let enrolledAt2;
    if (userStatus7 != null) {
      enrolledAt2 = userStatus7.enrolledAt;
    }
    let tmp21 = null != enrolledAt2 && null == completedAt2;
    if (tmp21) {
      const _Date = Date;
      const userStatus8 = id.userStatus;
      let enrolledAt3;
      const timestamp = Date.now();
      if (userStatus8 != null) {
        enrolledAt3 = userStatus8.enrolledAt;
      }
      const date = new Date(enrolledAt3);
      tmp21 = timestamp - date.getTime() > result;
    }
    const userStatus9 = id2.userStatus;
    let completedAt3;
    if (userStatus9 != null) {
      completedAt3 = userStatus9.completedAt;
    }
    const userStatus10 = id2.userStatus;
    let enrolledAt4;
    if (userStatus10 != null) {
      enrolledAt4 = userStatus10.enrolledAt;
    }
    let tmp32 = null != enrolledAt4 && null == completedAt3;
    if (tmp32) {
      const _Date2 = Date;
      const userStatus11 = id2.userStatus;
      let enrolledAt5;
      const timestamp1 = Date.now();
      if (userStatus11 != null) {
        enrolledAt5 = userStatus11.enrolledAt;
      }
      const date1 = new Date(enrolledAt5);
      tmp32 = timestamp1 - date1.getTime() > result;
    }
    if (isQuestExpiredResult) {
      if (tmp9 !== tmp11) {
        let num17 = 1;
        if (tmp9) {
          num17 = c29;
        }
        let result1 = num17;
      } else if (tmp13 !== tmp15) {
        let num16 = 1;
        if (tmp13) {
          num16 = c29;
        }
        result1 = num16;
      } else {
        const expiresAt2 = id.config.expiresAt;
        let num15 = 1;
        if (constants9.DESC === constants9.DESC) {
          num15 = c29;
        }
        result1 = expiresAt2.localeCompare(id2.config.expiresAt) * num15;
      }
      return result1;
    } else {
      questHomeHero = questHomeHero.questHomeHero;
      if (null != questHomeHero) {
        if (!questHomeHero.isQuestHomeHeroShelfEnabled) {
          const result2 = utils_QuestUtils.isQuestFeaturedByHero(questHomeHero, id.id);
          utils_QuestUtils;
          let num2 = 1;
          if (result2) {
            num2 = c29;
          }
          return num2;
        }
      }
      const tmp51Result12 = utils_QuestUtils;
      if (questHomeHero.isMobileQuestHomeSortPriorityEnabled) {
        const hasVariantResult = tmp51Result12.hasVariant(id, constants6.MOBILE_ACTIVITY_QUEST);
        if (hasVariantResult !== tmp51Result13.hasVariant(id2, constants6.MOBILE_ACTIVITY_QUEST)) {
          let num14 = 1;
          if (hasVariantResult) {
            num14 = c29;
          }
          return num14;
        } else {
          const result3 = QuestTaskUtils.isVideoQuestForMobilePlatformOnly(id);
          const tmp51Result14 = QuestTaskUtils;
          if (result3 !== tmp51Result15.isVideoQuestForMobilePlatformOnly(id2)) {
            let num13 = 1;
            if (result3) {
              num13 = c29;
            }
            return num13;
          } else {
            const result4 = QuestTaskUtils.hasWatchVideoOnMobileTasks(id);
            const tmp51Result16 = QuestTaskUtils;
            if (result4 !== tmp51Result17.hasWatchVideoOnMobileTasks(id2)) {
              let num12 = 1;
              if (result4) {
                num12 = c29;
              }
              return num12;
            }
            tmp51Result17 = QuestTaskUtils;
          }
          tmp51Result15 = QuestTaskUtils;
        }
        tmp51Result13 = utils_QuestUtils;
      } else {
        const questType = tmp51Result12.getQuestType(id.config);
        const questType1 = utils_QuestUtils.getQuestType(id2.config);
        const tmp51Result18 = utils_QuestUtils;
        const result5 = QuestTaskUtils.hasWatchVideoOnMobileTasks(id);
        const tmp51Result19 = QuestTaskUtils;
        const result6 = QuestTaskUtils.hasWatchVideoOnMobileTasks(id2);
        if (result5 !== result6) {
          let num4 = 1;
          if (result5) {
            num4 = c29;
          }
          return num4;
        }
        if (questType !== questType1) {
          let num3 = 1;
          if (questType === QuestType.QuestType.VIDEO) {
            num3 = c29;
          }
          return num3;
        }
        const tmp51Result20 = QuestTaskUtils;
      }
      if (tmp21 !== tmp32) {
        if (!tmp21) {
          return num6;
        }
        let num11 = 1;
        if (!tmp21) {
          num11 = c29;
        }
        num6 = num11;
      }
      if (tmp9 !== tmp11) {
        let num10 = 1;
        if (!tmp9) {
          num10 = c29;
        }
        num6 = num10;
      } else if (tmp13 !== tmp15) {
        let num9 = 1;
        if (tmp13) {
          num9 = c29;
        }
        num6 = num9;
      } else {
        value = get.get(id.id);
        const value2 = get.get(id2.id);
        if (null != value) {
          if (null != value2) {
            if (value !== value2) {
              const num7 = value - value2;
            } else if (id.id !== id2.id) {
            }
          }
        }
        if (null != value) {
          num6 = c29;
        } else {
          let num5 = 1;
          num6 = 1;
          if (null == value2) {
            const expiresAt = id.config.expiresAt;
            if (constants9.ASC === constants9.DESC) {
              num5 = c29;
            }
            num6 = expiresAt.localeCompare(id2.config.expiresAt) * num5;
          }
        }
      }
    }
    const tmp19 = null != completedAt2;
    const tmp30 = null != completedAt3;
  }
}
function recentSortFn(config, config2) {
  const startsAt = config.config.startsAt;
  let num = 1;
  if (constants9.DESC === constants9.DESC) {
    num = c29;
  }
  return startsAt.localeCompare(config2.config.startsAt) * num;
}
function recentlyEnrolledSortFn(userStatus, userStatus2) {
  userStatus = userStatus.userStatus;
  let enrolledAt1;
  if (userStatus != null) {
    enrolledAt1 = userStatus.enrolledAt;
  }
  userStatus2 = userStatus2.userStatus;
  if (userStatus2 != null) {
    const enrolledAt = userStatus2.enrolledAt;
  }
  if (null == enrolledAt1) {
    if (null == enrolledAt) {
      const expiresAt = userStatus.config.expiresAt;
      let num3 = 1;
      if (constants9.DESC === constants9.DESC) {
        num3 = c29;
      }
      let num = expiresAt.localeCompare(userStatus2.config.expiresAt) * num3;
    }
    return num;
  }
  if (null != enrolledAt1) {
    if (null == enrolledAt) {
      num = c29;
    }
  }
  if (null != enrolledAt1) {
    let num2 = 1;
    if (constants9.DESC === constants9.DESC) {
      num2 = c29;
    }
    num = enrolledAt1.localeCompare(enrolledAt) * num2;
  } else {
    num = 1;
  }
}
function expiringSoonSortFn(config, config2) {
  const expiresAt = config.config.expiresAt;
  let num = 1;
  if (constants9.ASC === constants9.DESC) {
    num = c29;
  }
  return expiresAt.localeCompare(config2.config.expiresAt) * num;
}
function doesQuestPassTaskFilter(quest, arg1) {
  if (constants4.VIDEO === arg1) {
    return QuestTaskUtils.hasWatchVideoTasks(quest);
  } else if (tmp.PLAY === arg1) {
    obj2 = { quest };
    let hasPlayOnDesktopTaskResult = QuestTaskUtils.hasPlayOnDesktopTask(obj2);
    if (!hasPlayOnDesktopTaskResult) {
      const obj3 = { quest };
      hasPlayOnDesktopTaskResult = QuestTaskUtils.hasStreamOnDesktopTask(obj3);
      const tmp2Result = QuestTaskUtils;
    }
    if (!hasPlayOnDesktopTaskResult) {
      hasPlayOnDesktopTaskResult = QuestTaskUtils.hasPlayActivityTask(quest);
      const tmp2Result4 = QuestTaskUtils;
    }
    if (!hasPlayOnDesktopTaskResult) {
      hasPlayOnDesktopTaskResult = QuestTaskUtils.isConsoleQuest(quest);
      const tmp2Result5 = QuestTaskUtils;
    }
    if (!hasPlayOnDesktopTaskResult) {
      hasPlayOnDesktopTaskResult = QuestTaskUtils.isInGameQuest(quest);
      const tmp2Result6 = QuestTaskUtils;
    }
    return hasPlayOnDesktopTaskResult;
  } else {
    return false;
  }
}
function doesQuestPassRewardFilter(config, arg1) {
  if (constants5.VIRTUAL_CURRENCY === arg1) {
    return QuestRewardUtils.hasVirtualCurrencyReward(config.config);
  } else if (constants5.COLLECTIBLE === arg1) {
    return QuestRewardUtils.hasCollectiblesQuestReward(config.config);
  } else if (constants5.IN_GAME === arg1) {
    let hasInGameQuestRewardResult = QuestRewardUtils.hasInGameQuestReward(config.config);
    if (!hasInGameQuestRewardResult) {
      hasInGameQuestRewardResult = QuestRewardUtils.hasQuestRewardCode(config.config);
      const tmp2Result = QuestRewardUtils;
    }
    return hasInGameQuestRewardResult;
  } else {
    return false;
  }
}
function sortQuests(arr) {
  let tmp = isQuestHomeHeroShelfEnabled;
  if (isQuestHomeHeroShelfEnabled === undefined) {
    tmp = closure_37;
  }
  let tmp2 = memo;
  if (memo === undefined) {
    tmp2 = closure_38;
  }
  ({ sortMethod, filters } = tmp);
  let obj = arr;
  if (null != filters) {
    obj = arr;
    if (0 !== filters.length) {
      let found = arr;
      if (0 !== filters.length) {
        _require = require("apply").groupBy(filters, "group");
        found = arr.filter((item) => {
          closure_0 = item;
          const entries = Object.entries(closure_0);
          return entries.every((item) => {
            [tmp, arr] = item;
            if ("task" === tmp) {
              let tmp2 = doesQuestPassTaskFilter;
            } else if ("reward" === tmp) {
              tmp2 = doesQuestPassRewardFilter;
            }
            closure_1 = tmp2;
            return 0 === arr.length || arr.some((item) => closure_1(closure_0, item.filter));
          });
        });
        obj2 = require("apply");
      }
      obj = found;
    }
  }
  if (constants3.MOST_RECENT === sortMethod) {
    let tmp8 = recentSortFn;
  } else if (constants3.RECENTLY_ENROLLED === sortMethod) {
    tmp8 = recentlyEnrolledSortFn;
  } else if (constants3.EXPIRING_SOON === sortMethod) {
    tmp8 = expiringSoonSortFn;
  } else {
    const SUGGESTED = constants3.SUGGESTED;
    tmp8 = defaultSortFn;
  }
  closure_129_0 = tmp8;
  closure_129_1 = tmp2;
  closure_129_2 = (function computeRenewableQuestSortKeys(found, currentUserId, isRenewableEndDateSortEnabled) {
    const map = new Map();
    if (isRenewableEndDateSortEnabled) {
      if (null != currentUserId) {
        const iter = found[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let tmp8 = nextResult;
          obj2 = closure_0(dependencyMap[21]);
          if (obj2.hasVariant(nextResult, constants.RENEWABLE_END_DATE)) {
            let result = map.set(tmp8.id, seededQuestSortKey(currentUserId, tmp8.id));
          }
          continue;
        }
        return map;
      }
    }
    return map;
  })(obj, tmp2.currentUserId, tmp2.isRenewableEndDateSortEnabled);
  return obj.sort((value4, value4) => {
    const isQuestExpiredResult = QuestExpirationUtils.isQuestExpired(value4);
    const tmp2 = !isQuestExpiredResult;
    if (tmp2 !== !obj2.isQuestExpired(value4)) {
      let num = 1;
      if (!isQuestExpiredResult) {
        num = c29;
      }
      let tmp8 = num;
    } else {
      tmp8 = closure_0(value4, value4, importDefault, dependencyMap);
    }
    return tmp8;
  });
}
function seededQuestSortKey(currentUserId, id) {
  return MurmurHashV3Default.v3("" + currentUserId + ":" + id) >>> 0;
}
function useAllQuests(quests, sortMethod) {
  _require = quests;
  importDefault = sortMethod;
  items = [ref2];
  const stateFromStores = require("initialize").useStateFromStores(items, () => null);
  closure_129_0 = stateFromStores;
  closure_130_1 = undefined;
  closure_130_2 = undefined;
  const obj = require("initialize");
  const items1 = [QuestStore];
  const stateFromStores1 = require("initialize").useStateFromStores(items1, () => quests.quests);
  closure_130_0 = stateFromStores1;
  let questIds;
  if (stateFromStores != null) {
    questIds = stateFromStores.questIds;
  }
  closure_130_1 = questIds;
  obj2 = require("initialize");
  const shouldShowHexagonCampaignIntroCard =
    require("HexagonCampaignExperiment").useShouldShowHexagonCampaignIntroCard(stateFromStores);
  closure_130_2 = shouldShowHexagonCampaignIntroCard;
  const items2 = [stateFromStores1, questIds, shouldShowHexagonCampaignIntroCard];
  const isShelfEnabled = noop.useMemo(() => {
    if (null == questIds) {
      obj2 = { shelfQuests: [], isShelfEnabled: shouldShowHexagonCampaignIntroCard };
      return obj2;
    } else {
      const mapped = questIds.map((item) => stateFromStores.get(item));
      const found = mapped.filter(GlobalUtils.isNotNullish);
      const found1 = found.filter(
        (item) => !stateFromStores(shouldShowHexagonCampaignIntroCard[19]).isQuestExpired(item),
      );
      if (found1.length <= 1) {
        if (!shouldShowHexagonCampaignIntroCard) {
          let obj = { shelfQuests: [], isShelfEnabled: false };
        }
        return obj;
      }
      const obj3 = { shelfQuests: found1, isShelfEnabled: true };
      obj = obj3;
    }
  }, items2).isShelfEnabled;
  closure_129_1 = isShelfEnabled;
  const tmpResult = require("HexagonCampaignExperiment");
  const items3 = [UserStore];
  const stateFromStores2 = require("initialize").useStateFromStores(items3, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (id == null) {
      id = null;
    }
    return id;
  });
  closure_129_2 = stateFromStores2;
  const tmpResult2 = require("initialize");
  const enabled = require("RenewableEndDateSortExperiment").useConfig({
    location: constants2.QUEST_HOME_MOBILE,
  }).enabled;
  closure_129_3 = enabled;
  const MobileQuestHomeSortPriorityExperiment = tmp(tmp2[28]).MobileQuestHomeSortPriorityExperiment;
  const enabled2 = MobileQuestHomeSortPriorityExperiment.useConfig({ location: constants2.QUEST_HOME_MOBILE }).enabled;
  closure_129_4 = enabled2;
  const items4 = [stateFromStores, isShelfEnabled, stateFromStores2, enabled, enabled2];
  memo = noop.useMemo(
    () => ({
      questHomeHero,
      isQuestHomeHeroShelfEnabled,
      currentUserId: memo,
      isRenewableEndDateSortEnabled,
      isMobileQuestHomeSortPriorityEnabled,
    }),
    items4,
  );
  const isRenewableEndDateSortEnabled = noop.useRef([]);
  const isMobileQuestHomeSortPriorityEnabled = noop.useRef(sortMethod.sortMethod);
  noop = noop.useRef(sortMethod.filters);
  const obj3 = { location: constants2.QUEST_HOME_MOBILE };
  const obj4 = { location: constants2.QUEST_HOME_MOBILE };
  const obj5 = require("RenewableEndDateSortExperiment");
  noop.useRef(memo);
  const items5 = [quests, sortMethod, memo];
  return noop.useMemo(() => {
    if (0 === questHomeHero.length) {
      return [];
    } else {
      if (isRenewableEndDateSortEnabled.current.length > 0) {
        if (ref2.current === questHomeHero.length) {
          if (isMobileQuestHomeSortPriorityEnabled.current === isQuestHomeHeroShelfEnabled.sortMethod) {
            if (ref.current === tmp3.filters) {
              if (ref3.current === memo) {
                return isRenewableEndDateSortEnabled.current;
              }
            }
          }
        }
      }
      const mapped = sortQuests(questHomeHero, isQuestHomeHeroShelfEnabled, memo).map((id) => id.id);
      isRenewableEndDateSortEnabled.current = mapped;
      isMobileQuestHomeSortPriorityEnabled.current = isQuestHomeHeroShelfEnabled.sortMethod;
      ref.current = isQuestHomeHeroShelfEnabled.filters;
      ref2.current = questHomeHero.length;
      ref3.current = memo;
      return mapped;
    }
  }, items5);
}
function isQuestHiddenFromQuestHome(userStatus) {
  let isQuestExpiredResult = QuestExpirationUtils.isQuestExpired(userStatus);
  if (isQuestExpiredResult) {
    isQuestExpiredResult = !QuestDataUtils.hasUnclaimedReward(userStatus.userStatus);
    const tmpResult = QuestDataUtils;
  }
  return isQuestExpiredResult;
}
function useIsQuestProgressing(quest) {
  _require = quest;
  items = [QuestStore];
  let stateFromStores = require("initialize").useStateFromStores(items, () =>
    QuestStore.isProgressingOnDesktop(quest.id),
  );
  closure_129_0 = quest;
  const items1 = [quest];
  closure_130_0 = quest;
  const memo = noop.useMemo(() => QuestTaskUtils.isQuestProgressingOnConsole(closure_0), items1);
  const obj = require("initialize");
  const items2 = [QuestStore];
  const items3 = [
    quest,
    require("initialize").useStateFromStores(items2, () =>
      QuestStore.getOptimisticProgress(quest.id, FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.WATCH_VIDEO),
    ),
  ];
  const memo1 = noop.useMemo(() => VideoQuestUtils.isVideoQuestProgressing(closure_0), items3);
  if (!stateFromStores) {
    stateFromStores = memo;
  }
  if (!stateFromStores) {
    stateFromStores = memo1;
  }
  return stateFromStores;
}
function useTaskPlatformScreen(quest, questTaskDetails) {
  _require = quest;
  closure_1 = questTaskDetails;
  const id = quest.id;
  closure_129_0 = id;
  items = [QuestStore];
  const items1 = [require("initialize").useStateFromStores(items, () => QuestStore.selectedTaskPlatform(closure_0))];
  const items2 = [id];
  items1[1] = memo2.useCallback((platform) => QuestActionCreators.selectTaskPlatform(closure_0, platform), items2);
  const tmp = hasItem1(items1, 2);
  selectedPlatform = tmp[0];
  const items3 = [quest];
  const memo = memo2.useMemo(() => QuestPlatformUtils.supportedTaskPlatforms(closure_0), items3);
  const hasItem = memo.includes(constants.DESKTOP);
  hasItem1 = memo.includes(constants.CONSOLE);
  closure_130_0 = quest;
  let obj = require("initialize");
  obj2 = memo2;
  const items4 = [QuestStore];
  closure_131_0 = quest;
  const items5 = [quest];
  const stateFromStores = require("initialize").useStateFromStores(items4, () =>
    QuestStore.isProgressingOnDesktop(quest.id),
  );
  const items6 = [questTaskDetails];
  const memo1 = memo2.useMemo(() => QuestTaskUtils.isQuestProgressingOnConsole(closure_0), items5);
  memo2 = memo2.useMemo(() => {
    const match = _mod5960.match(closure_1);
    const withResult = match.with({ percentComplete: 0 }, () => null);
    const obj = { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP };
    const withResult1 = withResult.with(
      { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_DESKTOP },
      () => constants.DESKTOP,
    );
    obj2 = { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ACTIVITY };
    const withResult2 = withResult1.with(
      { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ACTIVITY },
      () => constants.DESKTOP,
    );
    const obj3 = { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.WATCH_VIDEO };
    const withResult3 = withResult2.with(
      { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.WATCH_VIDEO },
      () => constants.DESKTOP,
    );
    const obj4 = { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.WATCH_VIDEO_ON_MOBILE };
    const withResult4 = withResult3.with(
      { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.WATCH_VIDEO_ON_MOBILE },
      () => constants.DESKTOP,
    );
    const obj5 = { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP };
    const withResult5 = withResult4.with(
      { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP },
      () => constants.DESKTOP,
    );
    const obj6 = { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_XBOX };
    const withResult6 = withResult5.with(
      { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_XBOX },
      () => constants.CONSOLE,
    );
    const obj7 = { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_PLAYSTATION };
    const withResult7 = withResult6.with(
      { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.PLAY_ON_PLAYSTATION },
      () => constants.CONSOLE,
    );
    const obj8 = { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_GAME };
    const withResult8 = withResult7.with(
      { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_GAME },
      () => constants.DESKTOP,
    );
    const obj9 = { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_ACTIVITY };
    const withResult9 = withResult8.with(
      { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_ACTIVITY },
      () => constants.DESKTOP,
    );
    const obj10 = { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_PLATFORM };
    return withResult9
      .with(
        { taskType: FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.ACHIEVEMENT_IN_PLATFORM },
        () => constants.DESKTOP,
      )
      .exhaustive();
  }, items6);
  if (stateFromStores) {
    let DESKTOP = constants.DESKTOP;
  } else {
    DESKTOP = null;
    if (memo1) {
      DESKTOP = constants.CONSOLE;
    }
  }
  const items7 = [hasItem1, hasItem, memo2, DESKTOP, selectedPlatform];
  const items8 = [
    obj2.useMemo(() => {
      const match = _mod5960.match({
        lastPlatformProgress: memo2,
        currentProgressingPlatform: DESKTOP,
        selectedPlatform,
      });
      const obj = { lastPlatformProgress: memo2, currentProgressingPlatform: DESKTOP, selectedPlatform };
      obj2 = { currentProgressingPlatform: constants.CONSOLE };
      const obj3 = { currentProgressingPlatform: constants.DESKTOP };
      const withResult = match.with(
        { currentProgressingPlatform: constants.CONSOLE },
        () => quest(6054).TaskPlatformScreen.CONSOLE,
      );
      const obj4 = { currentProgressingPlatform: null, lastPlatformProgress: constants.CONSOLE };
      const withResult1 = match
        .with({ currentProgressingPlatform: constants.CONSOLE }, () => quest(6054).TaskPlatformScreen.CONSOLE)
        .with({ currentProgressingPlatform: constants.DESKTOP }, () => quest(6054).TaskPlatformScreen.DESKTOP);
      const obj5 = { currentProgressingPlatform: null, lastPlatformProgress: constants.DESKTOP };
      const withResult2 = match
        .with({ currentProgressingPlatform: constants.CONSOLE }, () => quest(6054).TaskPlatformScreen.CONSOLE)
        .with({ currentProgressingPlatform: constants.DESKTOP }, () => quest(6054).TaskPlatformScreen.DESKTOP)
        .with(
          { currentProgressingPlatform: null, lastPlatformProgress: constants.CONSOLE },
          () => quest(6054).TaskPlatformScreen.CONSOLE,
        );
      const obj6 = {
        currentProgressingPlatform: null,
        lastPlatformProgress: null,
        selectedPlatform: constants.CONSOLE,
      };
      const withResult3 = match
        .with({ currentProgressingPlatform: constants.CONSOLE }, () => quest(6054).TaskPlatformScreen.CONSOLE)
        .with({ currentProgressingPlatform: constants.DESKTOP }, () => quest(6054).TaskPlatformScreen.DESKTOP)
        .with(
          { currentProgressingPlatform: null, lastPlatformProgress: constants.CONSOLE },
          () => quest(6054).TaskPlatformScreen.CONSOLE,
        )
        .with(
          { currentProgressingPlatform: null, lastPlatformProgress: constants.DESKTOP },
          () => quest(6054).TaskPlatformScreen.DESKTOP,
        );
      const obj7 = {
        currentProgressingPlatform: null,
        lastPlatformProgress: null,
        selectedPlatform: constants.DESKTOP,
      };
      const withResult4 = match
        .with({ currentProgressingPlatform: constants.CONSOLE }, () => quest(6054).TaskPlatformScreen.CONSOLE)
        .with({ currentProgressingPlatform: constants.DESKTOP }, () => quest(6054).TaskPlatformScreen.DESKTOP)
        .with(
          { currentProgressingPlatform: null, lastPlatformProgress: constants.CONSOLE },
          () => quest(6054).TaskPlatformScreen.CONSOLE,
        )
        .with(
          { currentProgressingPlatform: null, lastPlatformProgress: constants.DESKTOP },
          () => quest(6054).TaskPlatformScreen.DESKTOP,
        )
        .with(
          { currentProgressingPlatform: null, lastPlatformProgress: null, selectedPlatform: constants.CONSOLE },
          () => quest(6054).TaskPlatformScreen.CONSOLE,
        );
      const withResult5 = match
        .with({ currentProgressingPlatform: constants.CONSOLE }, () => quest(6054).TaskPlatformScreen.CONSOLE)
        .with({ currentProgressingPlatform: constants.DESKTOP }, () => quest(6054).TaskPlatformScreen.DESKTOP)
        .with(
          { currentProgressingPlatform: null, lastPlatformProgress: constants.CONSOLE },
          () => quest(6054).TaskPlatformScreen.CONSOLE,
        )
        .with(
          { currentProgressingPlatform: null, lastPlatformProgress: constants.DESKTOP },
          () => quest(6054).TaskPlatformScreen.DESKTOP,
        )
        .with(
          { currentProgressingPlatform: null, lastPlatformProgress: null, selectedPlatform: constants.CONSOLE },
          () => quest(6054).TaskPlatformScreen.CONSOLE,
        )
        .with(
          { currentProgressingPlatform: null, lastPlatformProgress: null, selectedPlatform: constants.DESKTOP },
          () => quest(6054).TaskPlatformScreen.DESKTOP,
        );
      return match
        .with({ currentProgressingPlatform: constants.CONSOLE }, () => quest(6054).TaskPlatformScreen.CONSOLE)
        .with({ currentProgressingPlatform: constants.DESKTOP }, () => quest(6054).TaskPlatformScreen.DESKTOP)
        .with(
          { currentProgressingPlatform: null, lastPlatformProgress: constants.CONSOLE },
          () => quest(6054).TaskPlatformScreen.CONSOLE,
        )
        .with(
          { currentProgressingPlatform: null, lastPlatformProgress: constants.DESKTOP },
          () => quest(6054).TaskPlatformScreen.DESKTOP,
        )
        .with(
          { currentProgressingPlatform: null, lastPlatformProgress: null, selectedPlatform: constants.CONSOLE },
          () => quest(6054).TaskPlatformScreen.CONSOLE,
        )
        .with(
          { currentProgressingPlatform: null, lastPlatformProgress: null, selectedPlatform: constants.DESKTOP },
          () => quest(6054).TaskPlatformScreen.DESKTOP,
        )
        .with({ currentProgressingPlatform: null, lastPlatformProgress: null, selectedPlatform: null }, () => {
          if (hasItem1) {
            if (hasItem) {
              let SELECT = closure_0(first[44]).TaskPlatformScreen.SELECT;
            }
            return SELECT;
          }
          const TaskPlatformScreen = closure_0(first[44]).TaskPlatformScreen;
          SELECT = hasItem1 ? TaskPlatformScreen.CONSOLE : TaskPlatformScreen.DESKTOP;
        })
        .exhaustive();
    }, items7),
    memo,
    tmp[1],
  ];
  return items8;
}
function useQuestHomeBountiesData(enabled) {
  _require = enabled;
  if (flag === undefined) {
    flag = false;
  }
  let stateFromStores;
  first = undefined;
  _slicedToArray = undefined;
  items = [AdDeliveryStore];
  stateFromStores = require("initialize").useStateFromStores(items, () =>
    adDecisionsForPlacement.getAdDecisionsForPlacement(enabled(stateFromStores[44]).AdPlacement.VIDEO_MODAL_MOBILE),
  );
  [first, _slicedToArray] = noop.useState(Date.now);
  let items1 = [enabled, flag];
  const effect = noop.useEffect(() => {
    if (interval) {
      if (!flag) {
        const _setInterval = setInterval;
        interval = setInterval(() => closure_1_4(Date.now()), 30000);
        return () => clearInterval(closure_0);
      }
    }
  }, items1);
  const obj = require("initialize");
  const items2 = [BountyStore, QuestStore];
  const items3 = [enabled, flag, stateFromStores, first];
  return require("initialize").useStateFromStoresArray(
    items2,
    () => {
      if (closure_0) {
        let flatMapResult = stateFromStores.flatMap((creative) => {
          creative = creative.creative;
          let type;
          if (creative != null) {
            type = creative.type;
          }
          if (type !== closure_0(stateFromStores[39]).AdCreativeType.BOUNTY) {
            items = [];
          } else {
            if (!flag) {
              closure_0(stateFromStores[60]);
            }
            const items1 = [creative.creative.bounty];
            items = items1;
          }
          return items;
        });
      } else {
        flatMapResult = BountyStore.questHomeBounties;
      }
      return flatMapResult.filter((id) => !adContentDismissed.isAdContentDismissed(id.id));
    },
    items3,
  );
}
const useConsoleQuestUIStore = fn(9626).useConsoleQuestUIStore;
const QuestConstants = fn(6051);
({
  QuestTaskPlatform: closure_14,
  QuestsExperimentLocations: closure_15,
  MEMBER_LIST_SOCIAL_ENTRY_POINT_ALLOWED_TASK_TYPES: closure_16,
  QuestHomeSortMethods: closure_17,
  SORTED_QUEST_HOME_FILTER_GROUPS: closure_18,
  TaskFilterTypes: closure_19,
  RewardFilterTypes: closure_20,
  MOBILE_ORBS_INTRO_QUEST_ID: closure_21,
  ORBS_INTRO_QUEST_ID: closure_22,
  QuestVariants: closure_23,
} = QuestConstants);
const Constants = fn(1071);
({
  HelpdeskArticles: closure_24,
  PlatformTypes: closure_25,
  ThemeTypes: closure_26,
  AnalyticEvents: closure_27,
} = Constants);
const PremiumTypes = fn(1391).PremiumTypes;
let c29 = -1;
let closure_37 = {};
let closure_38 = {
  questHomeHero: null,
  isQuestHomeHeroShelfEnabled: false,
  currentUserId: null,
  isRenewableEndDateSortEnabled: false,
  isMobileQuestHomeSortPriorityEnabled: false,
};
const constants9 = { DESC: 0, [0]: "DESC", ASC: 1, [1]: "ASC" };
const QuestTabs = { ALL: "all", CLAIMED: "claimed", PREVIEW_TOOL: "preview_tool" };
function useQuestTaskDetails(quest) {
  closure_0 = quest;
  items = [quest];
  const callback = noop.useCallback(() => QuestTaskUtils.getQuestTaskDetails(closure_0), items);
  const tmp2 = _slicedToArray(noop.useState(callback()), 2);
  closure_2 = tmp2[1];
  const items1 = [callback];
  const callback1 = noop.useCallback(() => dependencyMap(importDefault()), items1);
  const tmp4 = useIsQuestProgressing(quest);
  _slicedToArray = tmp4;
  const items2 = [quest, tmp4, callback1];
  const effect = noop.useEffect(() => {
    userStatus = userStatus.userStatus;
    let enrolledAt;
    if (userStatus != null) {
      enrolledAt = userStatus.enrolledAt;
    }
    if (null != enrolledAt) {
      const userStatus2 = tmp.userStatus;
      let completedAt;
      if (userStatus2 != null) {
        completedAt = userStatus2.completedAt;
      }
      if (null == completedAt) {
        const userStatus3 = tmp.userStatus;
        let claimedAt;
        if (userStatus3 != null) {
          claimedAt = userStatus3.claimedAt;
        }
        if (null == claimedAt) {
          if (closure_4) {
            const _window = window;
            userStatus = window.setInterval(() => {
              closure_1_3();
            }, DurationsDefault.Millis.SECOND);
            return () => {
              clearInterval(closure_0);
              asyncGeneratorStep();
            };
          }
        }
      }
    }
    closure_3();
  }, items2);
  return tmp2[0];
}
let obj2 = {
  UNACCEPTED: 0,
  [0]: "UNACCEPTED",
  ACCEPTED: 1,
  [1]: "ACCEPTED",
  IN_PROGRESS: 2,
  [2]: "IN_PROGRESS",
  COMPLETED: 3,
  [3]: "COMPLETED",
  CLAIMED: 4,
  [4]: "CLAIMED",
};
let closure_49 = 6 * DurationsDefault.Millis.HOUR;
const MINUTE = DurationsDefault.Millis.MINUTE;
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/hooks/QuestHooks.tsx");

export { useQuests };
export { sortQuests };
export { QuestTabs };
export const QuestQueryParams = {
  TAB: "tab",
  QUEST_ID: "quest_id",
  SORT: "sort",
  FILTER: "filter",
  AD_CREATIVE_IDS: "ad_creative_ids",
};
export function useFilteredQuests(ALL) {
  let tmp = quests;
  if (quests === undefined) {
    tmp = closure_37;
  }
  let tmp2 = useQuests({ fetchPolicy: "cache-and-network", callerSource: "use_filtered_quests" });
  quests = tmp2.quests;
  ({ excludedQuests, isFetchingCurrentQuests, hasFetched } = tmp2);
  const map = new Map(
    quests.map((id) => {
      items = [id.id, id];
      return items;
    }),
  );
  const tmp4 = (function useCompletedAndClaimedQuests(quests) {
    items = [quests];
    const memo = React.useMemo(
      () =>
        quests.filter((userStatus) => {
          userStatus = userStatus.userStatus;
          let completedAt;
          if (userStatus != null) {
            completedAt = userStatus.completedAt;
          }
          let tmp2 = null != completedAt;
          const userStatus2 = userStatus.userStatus;
          if (userStatus2 != null) {
            const claimedAt = userStatus2.claimedAt;
          }
          if (tmp2) {
            tmp2 = null != claimedAt;
          }
          return tmp2;
        }),
      items,
    );
    React.useRef([]);
    const items1 = [memo];
    return React.useMemo(() => {
      if (0 === memo.length) {
        return [];
      } else {
        if (ref.current.length > 0) {
          if (ref.current.length === memo.length) {
            return ref.current;
          }
        }
        const sorted = memo.sort((userStatus, userStatus2) => {
          userStatus = userStatus.userStatus;
          let claimedAt;
          if (userStatus != null) {
            claimedAt = userStatus.claimedAt;
          }
          userStatus2 = userStatus2.userStatus;
          let claimedAt1;
          if (userStatus2 != null) {
            claimedAt1 = userStatus2.claimedAt;
          }
          if ((null == claimedAt) !== (null == claimedAt1)) {
            let num2 = 1;
            if (tmp2) {
              num2 = closure_1_29;
            }
            let result = num2;
          } else {
            const rewardsExpireAt = userStatus.config.rewardsConfig.rewardsExpireAt;
            let num = 1;
            if (constants.DESC === constants.DESC) {
              num = closure_1_29;
            }
            result = rewardsExpireAt.localeCompare(userStatus2.config.rewardsConfig.rewardsExpireAt) * num;
          }
          return result;
        });
        const mapped = sorted.map((id) => id.id);
        ref.current = mapped;
        return mapped;
      }
    }, items1);
  })(quests);
  const quests1 = [];
  const tmp3 = useAllQuests(quests, tmp);
  while (tmp5 !== undefined) {
    value = map.get(tmp6);
    let tmp8 = value;
    let removeExpiredQuests = null != value;
    if (removeExpiredQuests) {
      removeExpiredQuests = ALL === obj.ALL;
    }
    if (removeExpiredQuests) {
      removeExpiredQuests = tmp.removeExpiredQuests;
    }
    if (removeExpiredQuests) {
      removeExpiredQuests = isQuestHiddenFromQuestHome(tmp8);
    }
    let tmp14 = null == tmp8 || removeExpiredQuests;
    if (!tmp14) {
      let arr = quests1.push(tmp8);
    }
    continue;
  }
  return { quests: quests1, excludedQuests, isFetchingCurrentQuests, hasFetched };
}
export function useClaimedQuests() {
  _require = noop.useRef(false);
  items = [QuestStore];
  let claimedQuests = require("initialize").useStateFromStoresArray(items, () => {
    const claimedQuests = QuestStore.claimedQuests;
    return Array.from(claimedQuests.values());
  });
  let obj = require("initialize");
  const items1 = [QuestStore];
  const isFetchingClaimedQuests = require("initialize").useStateFromStores(
    items1,
    () => QuestStore.isFetchingClaimedQuests,
  );
  const items2 = [isFetchingClaimedQuests];
  const effect = noop.useEffect(() => {
    let current = isFetchingClaimedQuests;
    if (!isFetchingClaimedQuests) {
      current = ref.current;
    }
    if (!current) {
      ref.current = true;
      const claimedQuests = QuestActionCreators.fetchClaimedQuests();
    }
  }, items2);
  return { claimedQuests, isFetchingClaimedQuests };
}
export function useShouldShowBonusOrbsUX(quest, questOrbMultiplierEligibility) {
  _require = quest;
  items = [QuestStore];
  const items1 = [quest];
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      let isQuestExpiredResult = null != c0;
      if (isQuestExpiredResult) {
        isQuestExpiredResult = QuestStore.isQuestExpired(tmp.id);
      }
      return isQuestExpiredResult;
    },
    items1,
  );
  const obj = require("initialize");
  const result = require("QuestRewardUtils").hasVirtualCurrencyReward(quest.config);
  obj2 = require("QuestRewardUtils");
  const result1 = require("QuestRewardUtils").hasPremiumOrbQuantity(quest.config);
  let tmp4 = !stateFromStores;
  if (!stateFromStores) {
    tmp4 = result;
  }
  if (tmp4) {
    tmp4 = result1;
  }
  if (tmp4) {
    tmp4 =
      questOrbMultiplierEligibility !== require("QuestOrbMultiplierUtils").QuestOrbMultiplierEligibilityType.INELIGIBLE;
  }
  return tmp4;
}
export function useQuestOrbRewardMultiplier(questId, arg1) {
  _require = questId;
  closure_1 = arg1;
  items = [QuestStore];
  const items1 = [questId, arg1];
  return require("initialize").useStateFromStores(
    items,
    () => {
      let tmp = closure_1;
      if (closure_1 == null) {
        const quest = QuestStore.getQuest(closure_0);
        let config;
        if (quest != null) {
          config = quest.config;
        }
        tmp = config;
      }
      let questOrbMultiplier = null;
      if (null != tmp) {
        questOrbMultiplier = QuestRewardUtils.getQuestOrbMultiplier(tmp);
      }
      return questOrbMultiplier;
    },
    items1,
  );
}
export function useIsQuestExpired(questDockQuest) {
  _require = questDockQuest;
  items = [QuestStore];
  const items1 = [questDockQuest];
  return require("initialize").useStateFromStores(
    items,
    () => {
      let isQuestExpiredResult = null != c0;
      if (isQuestExpiredResult) {
        isQuestExpiredResult = QuestStore.isQuestExpired(tmp.id);
      }
      return isQuestExpiredResult;
    },
    items1,
  );
}
export function useIsQuestAccessSuspended() {
  items = [QuestStore];
  return initialize.useStateFromStores(items, () => QuestStore.isQuestAccessSuspended, []);
}
export function useIsQuestEligibleForMembersListPopout(userStatus, arg1, arg2) {
  _require = userStatus;
  let channelId = arg1;
  items = [ChannelStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => {
    channelId = undefined;
    if (channelId != null) {
      channelId = channelId.channelId;
    }
    let channel = ChannelStore.getChannel(channelId);
    if (channel == null) {
      channel = null;
    }
    return channel;
  });
  const obj = require("initialize");
  const items1 = [QuestStore];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items1,
    () => null != QuestStore.questEnrollmentBlockedUntil,
    [],
  );
  obj2 = require("initialize");
  const items2 = [UserStore];
  const stateFromStores2 = require("initialize").useStateFromStores(items2, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const obj3 = require("initialize");
  const items3 = [QuestStore];
  const items4 = [userStatus];
  if (null != userStatus) {
    if (!stateFromStores1) {
      if (
        !obj4.useStateFromStores(
          items3,
          () => {
            let isQuestExpiredResult = null != closure_0;
            if (isQuestExpiredResult) {
              isQuestExpiredResult = QuestStore.isQuestExpired(tmp.id);
            }
            return isQuestExpiredResult;
          },
          items4,
        )
      ) {
        if (stateFromStores2 !== arg2) {
          userStatus = userStatus.userStatus;
          let claimedAt;
          if (userStatus != null) {
            claimedAt = userStatus.claimedAt;
          }
          let tmp8 = null != claimedAt;
          if (tmp8) {
            tmp8 = !tmpResult.isStreamingAndCanWatch(arg1, stateFromStores);
          }
          return !tmp8;
        }
      }
    }
  }
  return false;
}
export function useQuestFormattedDate(rewardsExpireAt, arg1) {
  _require = rewardsExpireAt;
  let obj = arg1;
  if (arg1 === undefined) {
    obj = { dateStyle: "short" };
  }
  let stateFromStores;
  items = [LocaleStore];
  stateFromStores = require("initialize").useStateFromStores(items, () => locale.locale);
  const items1 = [rewardsExpireAt, obj, stateFromStores];
  return noop.useMemo(() => {
    let str = "";
    if (null != closure_0) {
      const _Date = Date;
      const date = new Date(closure_0);
      str = date.toLocaleDateString(stateFromStores, obj);
    }
    return str;
  }, items1);
}
export function useOnOpenGameClick(quest) {
  quest = quest.quest;
  const content = quest.content;
  const ctaContent = quest.ctaContent;
  const sourceQuestContent = quest.sourceQuestContent;
  const getQuestImpressionId = quest(ctaContent[31]).useGetQuestImpressionId();
  items = [quest, content, ctaContent, getQuestImpressionId, sourceQuestContent];
  return noop.useCallback(() => {
    if (quest.id !== experimental_accessibilityOrder) {
      const obj3 = { content, ctaContent, impressionId: getQuestImpressionId(), sourceQuestContent };
      QuestPlatformUtils.openGameLinkDirectly(tmp, obj3);
    } else {
      const _window = window;
      window.open(HelpdeskUtilsDefault.getArticleURL(constants7.VIRTUAL_CURRENCY_LEARN_MORE));
    }
  }, items);
}
export function useIsQuestProgressingOnDesktop(arg0) {
  _require = arg0;
  items = [QuestStore];
  return require("initialize").useStateFromStores(items, () => QuestStore.isProgressingOnDesktop(quest.id));
}
export function useIsQuestProgressingOnConsole(arg0) {
  closure_0 = arg0;
  items = [arg0];
  return noop.useMemo(() => QuestTaskUtils.isQuestProgressingOnConsole(closure_0), items);
}
export function useIsQuestProgressingVideoQuest(arg0) {
  _require = arg0;
  items = [QuestStore];
  const items1 = [
    arg0,
    require("initialize").useStateFromStores(items, () =>
      QuestStore.getOptimisticProgress(quest.id, FirstPartyQuestTaskTypes.FirstPartyQuestTaskTypes.WATCH_VIDEO),
    ),
  ];
  return noop.useMemo(() => VideoQuestUtils.isVideoQuestProgressing(closure_0), items1);
}
export { useIsQuestProgressing };
export { useQuestTaskDetails };
export function useThirdPartyTaskDetails(quest) {
  closure_0 = quest;
  items = [quest];
  return noop.useMemo(() => QuestTaskUtils.getThirdPartyTaskDetails(closure_0), items);
}
export function useConnectedConsoleLinkOnClick(quest) {
  quest = quest.quest;
  ({ questContent: importDefault, sourceQuestContent: dependencyMap } = quest);
  c3 = undefined;
  closure_4 = undefined;
  items = [ConnectedAccountsStore];
  const stateFromStoresObject = quest(504).useStateFromStoresObject(items, () => ({
    fetching: ConnectedAccountsStore.isFetching(),
    accounts: ConnectedAccountsStore.getAccounts(),
  }));
  ({ fetching, accounts } = stateFromStoresObject);
  closure_129_0 = accounts;
  const items1 = [accounts];
  const memo = noop.useMemo(() => {
    const found = accounts.filter((revoked) => false === revoked.revoked);
    const found1 = found.filter((type) => type.type === constants.XBOX);
    const found2 = found.filter((type) => type.type === constants.PLAYSTATION);
    return { xboxAccounts: found1, playstationAccounts: found2, xboxAndPlaystationAccounts: found1.concat(found2) };
  }, items1);
  ({ xboxAccounts, playstationAccounts } = memo);
  let obj = quest(504);
  const tmp = quest;
  const tmp5 = useIsQuestProgressing(quest);
  let isConsoleQuestResult = quest(9673).isConsoleQuest(quest);
  if (isConsoleQuestResult) {
    isConsoleQuestResult = 0 === memo.xboxAndPlaystationAccounts.length;
  }
  if (isConsoleQuestResult) {
    isConsoleQuestResult = !tmp5;
  }
  c3 = isConsoleQuestResult;
  obj2 = quest(9673);
  closure_4 = tmp(9800).useGetQuestImpressionId();
  return () => {
    const obj = QuestPlatformUtils;
    if (c3) {
      obj2 = { quest };
      const obj3 = {
        content,
        ctaContent: AnalyticsTypes.QuestContentCTA.CONNECT_CONSOLE_LINK,
        impressionId: closure_4(),
        sourceQuestContent,
      };
      const result = obj.openAddConsoleConnectionModal(obj2, obj3);
    } else {
      const obj4 = { quest };
      const obj5 = {
        content,
        ctaContent: AnalyticsTypes.QuestContentCTA.VIEW_CONSOLE_CONNECTIONS_LINK,
        impressionId: closure_4(),
        sourceQuestContent,
      };
      const result1 = obj.openConsoleConnectionSettings(obj4, obj5);
    }
  };
}
export function useGetOrFetchApplicationForConsoleQuests(arg0) {
  closure_0 = arg0;
  items = [arg0];
  const memo = noop.useMemo(() => {
    set = new Set();
    while (tmp2 !== undefined) {
      obj2 = QuestTaskUtils;
      let consoleApplicationId = obj2.getConsoleApplicationId(tmp3);
      if (null != consoleApplicationId) {
        let addResult = set.add(tmp7);
      }
      continue;
    }
    return Array.from(set);
  }, items);
  return useGetOrFetchApplicationsDefault(memo);
}
export function useQuestForMemberListSocialEntryPoint(arg0) {
  _require = arg0;
  items = [QuestStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => quests.quests);
  const arr = Array.from(stateFromStores.values());
  closure_129_0 = arr;
  const items1 = [arr];
  const memo = noop.useMemo(() => {
    set = new Set();
    while (tmp2 !== undefined) {
      obj2 = QuestTaskUtils;
      let consoleApplicationId = obj2.getConsoleApplicationId(tmp3);
      if (null != consoleApplicationId) {
        let addResult = set.add(tmp7);
      }
      continue;
    }
    return Array.from(set);
  }, items1);
  const items2 = [arg0, stateFromStores, stateFromStores(7615)(memo)];
  const memo1 = noop.useMemo(() => {
    const result = utils_QuestUtils.filterQuestsForSocialEntrypoints(stateFromStores, closure_2_16);
    return QuestMatchingUtils.getQuestsFromActivities(result, closure_0);
  }, items2);
  closure_130_0 = memo1;
  let obj = require("initialize");
  const items3 = [QuestStore];
  const items4 = [memo1];
  let tmp4 = null;
  if (
    !obj3.useStateFromStores(
      items3,
      () => {
        let isQuestExpiredResult = null != c0;
        if (isQuestExpiredResult) {
          isQuestExpiredResult = QuestStore.isQuestExpired(tmp.id);
        }
        return isQuestExpiredResult;
      },
      items4,
    )
  ) {
    tmp4 = memo1;
  }
  return tmp4;
}
export function useQuestPreviewActions(id) {
  closure_0 = id;
  items = [id];
  return noop.useMemo(
    () => ({
      handleComplete() {
        return closure_0(9661).completeQuestPreview(id);
      },
      handleProgress(random) {
        return closure_0(9661).completeQuestPreview(id, random);
      },
      handleResetStatusClick() {
        return closure_0(9661).resetQuestPreviewStatus(id);
      },
      handleResetDismissibilityClick() {
        return closure_0(9661).resetQuestDismissibilityStatus(id);
      },
      handleOverridePreviewClick(ContextMenu) {
        return closure_0(9661).overrideQuestForPlacement(ContextMenu, id);
      },
      handleResetHasBeenSeenClick() {
        items = [id];
        return closure_0(9661).markAdContentUnseen(closure_0(6058).AdCreativeType.QUEST, items);
      },
    }),
    items,
  );
}
export function useConnectedAccounts() {
  items = [ConnectedAccountsStore];
  const stateFromStoresObject = accounts(504).useStateFromStoresObject(items, () => ({
    fetching: ConnectedAccountsStore.isFetching(),
    accounts: ConnectedAccountsStore.getAccounts(),
  }));
  accounts = stateFromStoresObject.accounts;
  const items1 = [accounts];
  const memo = noop.useMemo(() => {
    const found = accounts.filter((revoked) => false === revoked.revoked);
    const found1 = found.filter((type) => type.type === constants.XBOX);
    const found2 = found.filter((type) => type.type === constants.PLAYSTATION);
    return { xboxAccounts: found1, playstationAccounts: found2, xboxAndPlaystationAccounts: found1.concat(found2) };
  }, items1);
  return {
    fetching: stateFromStoresObject.fetching,
    xboxAccounts: memo.xboxAccounts,
    playstationAccounts: memo.playstationAccounts,
    xboxAndPlaystationAccounts: memo.xboxAndPlaystationAccounts,
  };
}
export function useManuallyStartConsoleQuest(questId) {
  questId = questId.questId;
  const preview = questId.preview;
  const beforeRequest = questId.beforeRequest;
  const afterRequest = questId.afterRequest;
  let startingConsoleQuest;
  noop = undefined;
  const tmp = startingConsoleQuest(noop.useState(false), 2);
  startingConsoleQuest = tmp[0];
  noop = tmp[1];
  items = [ConnectedAccountsStore];
  const stateFromStores = questId(beforeRequest[14]).useStateFromStores(items, () => accounts.getAccounts());
  const tmp4 = useConsoleQuestUIStore((clearErrorHintsByType) => clearErrorHintsByType.clearErrorHintsByType);
  closure_6 = tmp4;
  const items1 = [questId];
  const callback = noop.useCallback((arg0) => {
    state = useConsoleQuestUIStore.getState();
    return state.setErrorHints(questId, arg0);
  }, items1);
  const items2 = [stateFromStores, tmp4, questId];
  const effect = noop.useEffect(() => {
    closure_6(questId, QuestConsoleStartError.QuestConsoleStartError.EXPIRED_CREDENTIAL);
  }, items2);
  obj2 = { startConsoleQuest: null, startingConsoleQuest };
  const items3 = [startingConsoleQuest, beforeRequest, afterRequest, preview, questId, callback];
  obj2.startConsoleQuest = noop.useCallback(
    afterRequest(function* () {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "JSON", done: "JSON" };
        }
      } else {
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              closure_1 = tmp3;
              questId = tmp7;
              closure_128_0 = undefined;
              if (first) {
                c5 = 3;
              } else {
                if (beforeRequest != null) {
                  beforeRequest();
                }
                v3(true);
                closure_128_0 = null;
                c3 = 1;
                c4 = 2;
                c5 = 1;
                const obj5 = { value: questId(tmp33[16]).manuallyStartConsoleQuest(questId, preview), done: false };
                return obj5;
              }
            }
          } else if (1 === tmp7) {
            c3 = 0;
            closure_129_5(false);
            if (closure_129_3 != null) {
              closure_129_3();
            }
            throw tmp33;
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_128_0 = value;
            closure_129_7(closure_128_0.errorHints);
            c3 = 0;
            closure_129_5(false);
            if (closure_129_3 != null) {
              closure_129_3();
            }
          }
          c3 = 0;
          closure_129_5(false);
          if (closure_129_3 != null) {
            closure_129_3();
          }
          c5 = 3;
          const obj = { value, done: true };
          return obj;
        } catch (tmp33) {
          if (tmp4 === c3) {
            c5 = tmp2;
            throw tmp33;
          } else {
            c4 = tmp;
          }
        }
      }
    }),
    items3,
  );
  return obj2;
}
export function useWaitingForConsoleConnection(quest) {
  quest = quest.quest;
  accounts = undefined;
  items = [ConnectedAccountsStore];
  const stateFromStoresObject = accounts(504).useStateFromStoresObject(items, () => ({
    fetching: ConnectedAccountsStore.isFetching(),
    accounts: ConnectedAccountsStore.getAccounts(),
  }));
  ({ fetching, accounts } = stateFromStoresObject);
  const items1 = [accounts];
  const memo = noop.useMemo(() => {
    const found = accounts.filter((revoked) => false === revoked.revoked);
    const found1 = found.filter((type) => type.type === constants.XBOX);
    const found2 = found.filter((type) => type.type === constants.PLAYSTATION);
    return { xboxAccounts: found1, playstationAccounts: found2, xboxAndPlaystationAccounts: found1.concat(found2) };
  }, items1);
  ({ xboxAccounts, playstationAccounts } = memo);
  const obj = accounts(504);
  const tmp3 = useIsQuestProgressing(quest);
  let isConsoleQuestResult = accounts(9673).isConsoleQuest(quest);
  if (isConsoleQuestResult) {
    isConsoleQuestResult = 0 === memo.xboxAndPlaystationAccounts.length;
  }
  if (isConsoleQuestResult) {
    isConsoleQuestResult = !tmp3;
  }
  return isConsoleQuestResult;
}
export function useQuestHowToHelpArticle() {
  items = [ConnectedAccountsStore];
  const stateFromStoresObject = accounts(504).useStateFromStoresObject(items, () => ({
    fetching: ConnectedAccountsStore.isFetching(),
    accounts: ConnectedAccountsStore.getAccounts(),
  }));
  ({ fetching, accounts } = stateFromStoresObject);
  const items1 = [accounts];
  const memo = noop.useMemo(() => {
    const found = accounts.filter((revoked) => false === revoked.revoked);
    const found1 = found.filter((type) => type.type === constants.XBOX);
    const found2 = found.filter((type) => type.type === constants.PLAYSTATION);
    return { xboxAccounts: found1, playstationAccounts: found2, xboxAndPlaystationAccounts: found1.concat(found2) };
  }, items1);
  const obj = accounts(504);
  const articleURL = HelpdeskUtilsDefault.getArticleURL(constants7.QUEST_HOW_TO_PLAYSTATION);
  const articleURL1 = HelpdeskUtilsDefault.getArticleURL(constants7.QUEST_HOW_TO_XBOX);
  const intl = accounts(1113).intl;
  const formatResult = intl.format(accounts(1113).t.beN4DG, {
    psHelpdeskArticle: articleURL,
    xboxHelpdeskArticle: articleURL1,
  });
  const intl2 = accounts(1113).intl;
  let tmp8 = articleURL1;
  if (memo.playstationAccounts.length > 0) {
    tmp8 = articleURL;
  }
  if (memo.xboxAccounts.length <= 0) {
    let tmp10 = formatResult;
    if (!tmp3) {
      tmp10 = formatResult;
    }
    const obj4 = { message: tmp10, xboxURL: articleURL1, playstationURL: articleURL };
    return obj4;
  }
  tmp10 = intl2.format(accounts(1113).t.HVS7nh, { helpdeskArticle: tmp8 });
}
export const QuestProgressState = obj2;
export function useProgressState(quest) {
  const userStatus = quest.userStatus;
  let enrolledAt;
  if (userStatus != null) {
    enrolledAt = userStatus.enrolledAt;
  }
  const userStatus2 = quest.userStatus;
  let completedAt;
  if (userStatus2 != null) {
    completedAt = userStatus2.completedAt;
  }
  const userStatus3 = quest.userStatus;
  if (userStatus3 != null) {
    const claimedAt = userStatus3.claimedAt;
  }
  if (typeof useQuestTaskDetails === "function") {
    closure_0 = quest;
    items = [quest];
    const callback = noop.useCallback(() => QuestTaskUtils.getQuestTaskDetails(closure_0), items);
    [first, closure_2] = noop.useState(callback());
    const items1 = [callback];
    const callback1 = noop.useCallback(() => dependencyMap(importDefault()), items1);
    const tmp13 = useIsQuestProgressing(quest);
    _slicedToArray = tmp13;
    const items2 = [quest, tmp13, callback1];
    const effect = noop.useEffect(() => {
      userStatus = userStatus.userStatus;
      let enrolledAt;
      if (userStatus != null) {
        enrolledAt = userStatus.enrolledAt;
      }
      if (null != enrolledAt) {
        const userStatus2 = tmp.userStatus;
        let completedAt;
        if (userStatus2 != null) {
          completedAt = userStatus2.completedAt;
        }
        if (null == completedAt) {
          const userStatus3 = tmp.userStatus;
          let claimedAt;
          if (userStatus3 != null) {
            claimedAt = userStatus3.claimedAt;
          }
          if (null == claimedAt) {
            if (closure_4) {
              const _window = window;
              userStatus = window.setInterval(() => {
                closure_1_3();
              }, DurationsDefault.Millis.SECOND);
              return () => {
                clearInterval(closure_0);
                asyncGeneratorStep();
              };
            }
          }
        }
      }
      closure_3();
    }, items2);
    if (tmp5) {
      let IN_PROGRESS = obj2.CLAIMED;
    } else if (tmp4) {
      IN_PROGRESS = obj2.COMPLETED;
    } else {
      if (tmp15) {
        if (tmp2) {
          IN_PROGRESS = obj2.IN_PROGRESS;
        }
      }
      IN_PROGRESS = tmp2 ? obj2.ACCEPTED : obj2.UNACCEPTED;
    }
    return IN_PROGRESS;
  } else {
    throw new TypeError("Trying to call a non-function");
  }
  tmp4 = null != completedAt;
}
export function useQuestCompletionDetails(quest) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  require("initialize");
  [][0] = LocaleStore;
  if (typeof useQuestTaskDetails === "function") {
    _require = quest;
    items = [quest];
    const callback = noop.useCallback(() => QuestTaskUtils.getQuestTaskDetails(closure_0), items);
    const tmp9 = _slicedToArray(noop.useState(callback()), 2);
    dependencyMap = tmp9[1];
    const items1 = [callback];
    const callback1 = noop.useCallback(() => dependencyMap(importDefault()), items1);
    const tmp12 = useIsQuestProgressing(quest);
    _slicedToArray = tmp12;
    const items2 = [quest, tmp12, callback1];
    const effect = noop.useEffect(() => {
      userStatus = userStatus.userStatus;
      let enrolledAt;
      if (userStatus != null) {
        enrolledAt = userStatus.enrolledAt;
      }
      if (null != enrolledAt) {
        const userStatus2 = tmp.userStatus;
        let completedAt;
        if (userStatus2 != null) {
          completedAt = userStatus2.completedAt;
        }
        if (null == completedAt) {
          const userStatus3 = tmp.userStatus;
          let claimedAt;
          if (userStatus3 != null) {
            claimedAt = userStatus3.claimedAt;
          }
          if (null == claimedAt) {
            if (closure_4) {
              const _window = window;
              userStatus = window.setInterval(() => {
                closure_1_3();
              }, DurationsDefault.Millis.SECOND);
              return () => {
                clearInterval(closure_0);
                asyncGeneratorStep();
              };
            }
          }
        }
      }
      closure_3();
    }, items2);
    let percentComplete = tmp9[0].percentComplete;
    closure_129_0 = quest;
    const items3 = [quest];
    const memo = noop.useMemo(() => QuestTaskUtils.getThirdPartyTaskDetails(closure_0), items3);
    if (null != memo) {
      percentComplete = memo.percentComplete;
    }
    const obj = {
      completedRatio: percentComplete,
      percentComplete: 100 * percentComplete,
      completedRatioDisplay: null,
    };
    if (null != memo) {
      if (!flag) {
        let progress;
        if (memo != null) {
          progress = memo.progress;
        }
        let target;
        if (memo != null) {
          target = memo.target;
        }
        const _HermesInternal = HermesInternal;
        let combined = "" + progress + "/" + target;
      }
      obj.completedRatioDisplay = combined;
      return obj;
    }
    combined = tmp(2030).formatPercent(tmp4, percentComplete, { roundingMode: "floor" });
    const tmpResult = tmp(2030);
  } else {
    throw new TypeError("Trying to call a non-function");
  }
  tmp = _require;
}
export function useSelectedTaskPlatform(arg0) {
  _require = arg0;
  items = [QuestStore];
  const items1 = [require("initialize").useStateFromStores(items, () => QuestStore.selectedTaskPlatform(closure_0))];
  const items2 = [arg0];
  items1[1] = noop.useCallback((platform) => QuestActionCreators.selectTaskPlatform(closure_0, platform), items2);
  return items1;
}
export { useTaskPlatformScreen };
export function useQuestWarningTips(userStatus) {
  _require = userStatus;
  [][0] = userStatus;
  if (typeof useQuestTaskDetails === "function") {
    closure_129_0 = userStatus;
    items = [userStatus];
    const callback = noop.useCallback(() => QuestTaskUtils.getQuestTaskDetails(closure_0), items);
    closure_129_1 = callback;
    [tmp5, closure_129_2] = noop.useState(callback());
    const items1 = [callback];
    const callback1 = noop.useCallback(() => dependencyMap(importDefault()), items1);
    closure_129_3 = callback1;
    const tmp8 = useIsQuestProgressing(userStatus);
    closure_129_4 = tmp8;
    const items2 = [userStatus, tmp8, callback1];
    const effect = noop.useEffect(() => {
      userStatus = userStatus.userStatus;
      let enrolledAt;
      if (userStatus != null) {
        enrolledAt = userStatus.enrolledAt;
      }
      if (null != enrolledAt) {
        const userStatus2 = tmp.userStatus;
        let completedAt;
        if (userStatus2 != null) {
          completedAt = userStatus2.completedAt;
        }
        if (null == completedAt) {
          const userStatus3 = tmp.userStatus;
          let claimedAt;
          if (userStatus3 != null) {
            claimedAt = userStatus3.claimedAt;
          }
          if (null == claimedAt) {
            if (closure_4) {
              const _window = window;
              userStatus = window.setInterval(() => {
                closure_1_3();
              }, DurationsDefault.Millis.SECOND);
              return () => {
                clearInterval(closure_0);
                asyncGeneratorStep();
              };
            }
          }
        }
      }
      closure_3();
    }, items2);
    closure_130_0 = userStatus;
    const tmp4 = _slicedToArray(noop.useState(callback()), 2);
    const items3 = [QuestStore];
    const items4 = [userStatus];
    userStatus = userStatus.userStatus;
    let enrolledAt;
    const stateFromStores = require("initialize").useStateFromStores(
      items3,
      () => {
        let isQuestExpiredResult = null != c0;
        if (isQuestExpiredResult) {
          isQuestExpiredResult = QuestStore.isQuestExpired(tmp.id);
        }
        return isQuestExpiredResult;
      },
      items4,
    );
    if (userStatus != null) {
      enrolledAt = userStatus.enrolledAt;
    }
    let tmp17 = null != enrolledAt;
    let userStatus2 = userStatus.userStatus;
    let completedAt;
    if (userStatus2 != null) {
      completedAt = userStatus2.completedAt;
    }
    const DESKTOP = tmp11(6059).FirstPartyQuestTaskTypesSets.DESKTOP;
    let hasItem = DESKTOP.has(tmp5.taskType);
    if (hasItem) {
      hasItem = tmp5.percentComplete > 0;
    }
    if (tmp17) {
      tmp17 = !tmp19;
    }
    if (tmp17) {
      tmp17 = !stateFromStores;
    }
    if (tmp17) {
      tmp17 = null == tmp;
    }
    if (tmp17) {
      if (!hasItem) {
        hasItem =
          0 === tmp5.percentComplete &&
          _slicedToArray(useTaskPlatformScreen(userStatus, tmp5), 1)[0] === tmp11(6054).TaskPlatformScreen.DESKTOP;
        const tmp21 =
          0 === tmp5.percentComplete &&
          _slicedToArray(useTaskPlatformScreen(userStatus, tmp5), 1)[0] === tmp11(6054).TaskPlatformScreen.DESKTOP;
      }
      tmp17 = hasItem;
    }
    obj2 = require("initialize");
    tmp19 = null != completedAt;
    let tmp22 = require("PlatformUtils").isWeb() && tmp17;
    if (tmp22) {
      tmp22 = !tmp11(9802).isQuestSupportedOnWeb(userStatus);
      const tmp11Result3 = tmp11(9802);
    }
    const tmp11Result = require("PlatformUtils");
    let isMacResult = require("PlatformUtils").isMac();
    if (isMacResult) {
      isMacResult = tmp5.taskType === tmp11(6059).FirstPartyQuestTaskTypes.STREAM_ON_DESKTOP;
    }
    if (isMacResult) {
      isMacResult = tmp17;
    }
    const items5 = [];
    if (isMacResult) {
      const intl = tmp11(1113).intl;
      items5.push(intl.string(tmp11(1113).t.MFGxFM));
    }
    if (tmp22) {
      const intl2 = tmp11(1113).intl;
      items5.push(intl2.string(tmp11(1113).t.BV6xDm));
    }
    return items5;
  } else {
    throw new TypeError("Trying to call a non-function");
  }
}
export function useQuest(arg0) {
  items = [QuestStore];
  const stateFromStores = initialize.useStateFromStores(items, () => quests.quests);
  value = stateFromStores.get(arg0);
  if (value == null) {
    value = null;
  }
  return value;
}
export function useRewardModalQuest(id, id2) {
  items = [QuestStore];
  const stateFromStores = id(504).useStateFromStores(items, () => quests.quests);
  value = stateFromStores.get(id.id);
  if (value == null) {
    value = null;
  }
  id = undefined;
  if (id2 != null) {
    id = id2.id;
  }
  const obj = id(504);
  const items1 = [AdDeliveryStore];
  let stateFromStores1 = id(504).useStateFromStores(items1, () => {
    const questHomeHero = AdDeliveryStore.getQuestHomeHero();
    let tmp3;
    if (null != id) {
      id = undefined;
      if (questHomeHero != null) {
        id = questHomeHero.id;
      }
      if (id === tmp2) {
        const questSeries = questHomeHero.questSeries;
        let rewardQuest;
        if (questSeries != null) {
          rewardQuest = questSeries.rewardQuest;
        }
        tmp3 = rewardQuest;
      }
    }
    return tmp3;
  });
  if (stateFromStores1 == null) {
    stateFromStores1 = value;
  }
  if (stateFromStores1 == null) {
    stateFromStores1 = id;
  }
  return stateFromStores1;
}
export function useNonNullableQuest(questId, callback) {
  _require = questId;
  closure_1 = callback;
  items = [QuestStore];
  const items1 = [questId];
  stateFromStores = require("initialize").useStateFromStores(items, () => QuestStore.getQuest(closure_0), items1);
  if (stateFromStores == null) {
    stateFromStores = null;
  }
  const items2 = [stateFromStores, questId, callback];
  const effect = noop.useEffect(() => {
    if (null == stateFromStores) {
      const quests = QuestStore.quests;
      items = [];
      HermesBuiltin.arraySpread(quests.keys(), 0);
      const _Error = Error;
      const _HermesInternal = HermesInternal;
      const error = new Error("Quest unexpectedly missing from store: " + questId);
      obj2 = { tags: { source: "useNonNullableQuest" }, extra: null };
      const obj5 = {
        questId,
        storeQuestIds: items,
        storeSize: items.length,
        isFetchingCurrentQuests: null,
        lastFetchedCurrentQuests: null,
      };
      ({
        isFetchingCurrentQuests: obj3.isFetchingCurrentQuests,
        lastFetchedCurrentQuests: obj3.lastFetchedCurrentQuests,
      } = QuestStore);
      obj2.extra = obj5;
      const result = QuestDataUtils.captureQuestsException(error, obj2);
      if (closure_1 != null) {
        closure_1();
      }
    }
  }, items2);
  return stateFromStores;
}
export function useQuestBarOrDockModeChangeTracking(mode) {
  mode = mode.mode;
  const questContent = mode.questContent;
  const sourceQuestContent = mode.sourceQuestContent;
  if ("questId" in mode) {
    const questId = mode.questId;
    let tmp3 = questId;
  } else {
    const adContentId = mode.adContentId;
    const adCreativeType = mode.adCreativeType;
  }
  items = [questContent, sourceQuestContent, tmp3, tmp, tmp2];
  const callback = sourceQuestContent.useCallback((mode, prevMode) => {
    if (null != questId) {
      obj2 = { mode, prevMode, questContent, questId: tmp, sourceQuestContent };
      const result = AnalyticsActions.trackQuestContentQuestBarOrDockModeChange(obj2);
    } else {
      let tmp3 = null != adContentId;
      if (tmp3) {
        tmp3 = null != adCreativeType;
      }
      if (tmp3) {
        const obj4 = { adContentId, adCreativeType, mode, prevMode, questContent, sourceQuestContent };
        const result1 = AnalyticsActions.trackAdContentQuestBarOrDockModeChange(obj4);
      }
    }
  }, items);
  if (tmp3 == null) {
    tmp3 = tmp;
  }
  LocaleStore = tmp3;
  sourceQuestContent.useRef(null);
  const items1 = [mode, tmp3, callback];
  const effect = obj.useEffect(() => {
    let tmp = null != closure_7;
    if (tmp) {
      tmp = ref.current !== mode;
    }
    if (tmp) {
      callback(mode, ref.current);
      ref.current = mode;
    }
  }, items1);
  const items2 = [tmp3, callback];
  const effect1 = obj.useEffect(
    () =>
      null != closure_7
        ? () => {
            callback(null, ref.current);
          }
        : undefined,
    items2,
  );
}
export function useCosponsoredLogotypeAsset(arg0, arg1) {
  _require = arg0;
  importDefault = arg1;
  items = [QuestStore];
  const items1 = [arg0];
  stateFromStores = require("initialize").useStateFromStores(items, () => QuestStore.getQuest(closure_0), items1);
  const tmp2 = require("useTheme")();
  closure_3 = tmp2;
  const items2 = [tmp2, arg1, stateFromStores];
  return noop.useMemo(() => {
    if (null == stateFromStores) {
      return null;
    } else if (closure_1 != null) {
      return AssetUtils.getQuestAsset(tmp, AssetUtils.QuestAssetType.COSPONSOR_LOGO_TYPE, tmp11);
    } else {
      shared.isThemeDark(closure_3) ? constants.DARK : constants.LIGHT;
    }
  }, items2);
}
export function useClaimedCollectibleRewardMessage(config) {
  items = [UserStore];
  const stateFromStores = initialize.useStateFromStores(items, () => currentUser.getCurrentUser());
  const defaultRewardName = QuestRewardUtils.getDefaultRewardName(config, stateFromStores);
  const collectibleQuestRewardDuration = QuestRewardUtils.getCollectibleQuestRewardDuration(config);
  const collectibleQuestRewardExtendableExpirationDate =
    QuestRewardUtils.getCollectibleQuestRewardExtendableExpirationDate(config);
  const result = QuestRewardUtils.isCollectibleQuestRewardPermanentWithPremiumSubscription(config);
  const result1 = QuestRewardUtils.isCollectibleQuestRewardPremiumExtendable(config);
  const isPremiumResult = PremiumUtils.isPremium(stateFromStores, PremiumTypes.TIER_2);
  if (null == collectibleQuestRewardDuration) {
    const intl2 = util.intl;
    const obj8 = { decorationName: defaultRewardName };
    return intl2.formatToPlainString(util.t.l9uXL8, obj8);
  } else {
    const intl3 = util.intl;
    const obj9 = { rewardName: defaultRewardName };
    const intl4 = util.intl;
    const obj10 = { rewardName: defaultRewardName, expirationDate: collectibleQuestRewardExtendableExpirationDate };
    const formatToPlainStringResult = intl3.formatToPlainString(util.t.o97tNn, obj9);
    const intl5 = util.intl;
    const obj11 = { rewardName: defaultRewardName, duration: collectibleQuestRewardDuration };
    let formatToPlainStringResult2 = intl5.formatToPlainString(util.t.ie4YK0, obj11);
    const intl6 = util.intl;
    const obj12 = { duration: collectibleQuestRewardDuration, rewardName: defaultRewardName };
    let formatToPlainStringResult3 = intl6.formatToPlainString(util.t.yCpc0U, obj12);
    if (result1) {
      if (result) {
        if (isPremiumResult) {
          formatToPlainStringResult2 = formatToPlainStringResult;
        }
        formatToPlainStringResult3 = formatToPlainStringResult2;
      } else if (isPremiumResult) {
        formatToPlainStringResult3 = formatToPlainStringResult1;
      }
    } else {
      const intl = util.intl;
      const obj13 = { duration: collectibleQuestRewardDuration, decorationName: defaultRewardName };
      return intl.formatToPlainString(util.t.tTlItm, obj13);
    }
    formatToPlainStringResult1 = intl4.formatToPlainString(util.t.PkyRZo, obj10);
  }
}
export function useLaunchInGameActivityQuest(quest) {
  obj2 = { launchInGameActivity: null };
  const activityApplicationId = QuestTaskUtils.getActivityApplicationId(quest);
  obj2.launchInGameActivity = useRefocusOrLaunchActivityDefault({ applicationId: activityApplicationId });
  return obj2;
}
export function useIsPreviewerOnAnyQuest() {
  items = [QuestStore];
  const stateFromStoresArray = initialize.useStateFromStoresArray(items, () => {
    quests = quests.quests;
    items = [...quests.values()];
    return items;
  });
  return stateFromStoresArray.some((preview) => preview.preview);
}
export function useShouldShowPreviewToolTab() {
  items = [QuestStore];
  const stateFromStoresArray = initialize.useStateFromStoresArray(items, () => {
    quests = quests.quests;
    items = [...quests.values()];
    return items;
  });
  return stateFromStoresArray.some((preview) => preview.preview);
}
export function useShouldShowQuestsActivityPanelItem(userStatus) {
  let userStatus1;
  if (userStatus != null) {
    userStatus1 = userStatus.userStatus;
  }
  let isDismissedResult = null != userStatus1;
  if (isDismissedResult) {
    isDismissedResult = require("QuestDataUtils").isDismissed(
      userStatus.userStatus,
      require("QuestTypes").QuestContent.ACTIVITY_PANEL,
    );
    const obj = require("QuestDataUtils");
  }
  let tmp5 = userStatus;
  if (userStatus == null) {
    tmp5 = null;
  }
  _require = tmp5;
  items = [QuestStore];
  const items1 = [tmp5];
  let claimedAt;
  const stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      let isQuestExpiredResult = null != c0;
      if (isQuestExpiredResult) {
        isQuestExpiredResult = QuestStore.isQuestExpired(tmp.id);
      }
      return isQuestExpiredResult;
    },
    items1,
  );
  if (userStatus != null) {
    userStatus = userStatus.userStatus;
    if (userStatus != null) {
      claimedAt = userStatus.claimedAt;
    }
  }
  obj2 = require("initialize");
  const tmp11 = null != claimedAt;
  const items2 = [QuestStore];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => null != QuestStore.questEnrollmentBlockedUntil,
    [],
  );
  if (!isDismissedResult) {
    isDismissedResult = stateFromStores;
  }
  if (!isDismissedResult) {
    isDismissedResult = tmp11;
  }
  if (!isDismissedResult) {
    isDismissedResult = stateFromStores1;
  }
  return !isDismissedResult;
}
export function useQuestsWithPreviewAccess() {
  items = [QuestStore];
  stateFromStoresArray = stateFromStoresArray(504).useStateFromStoresArray(items, () => {
    quests = quests.quests;
    items = [...quests.values()];
    return items;
  });
  const items1 = [stateFromStoresArray];
  return noop.useMemo(() => stateFromStoresArray.filter((preview) => preview.preview), items1);
}
export function useQuestHomeFilterOptions() {
  closure_0 = closure_18;
  items = [closure_18];
  return noop.useMemo(
    () =>
      closure_0.map((item) => {
        [tmp, tmp2] = item;
        const obj = { heading: closure_1_0(closure_1_2[51]).getFilterGroupHeadingText(tmp), options: tmp2 };
        return obj;
      }),
    items,
  );
}
export function useQuestHomeSortOptions() {
  return noop.useMemo(() => {
    const keys = Object.keys(constants3);
    return keys.map((item) => {
      const obj = {
        label: closure_1_0(closure_1_2[51]).getSortMethodText(dependencyMap[item]),
        value: dependencyMap[item],
      };
      return obj;
    });
  }, []);
}
export function useQuestHomeSortingFilteringAnalytics(selectedSortMethod) {
  selectedSortMethod = selectedSortMethod.selectedSortMethod;
  const selectedFilters = selectedSortMethod.selectedFilters;
  const numQuestsVisible = selectedSortMethod.numQuestsVisible;
  noop.useRef(null);
  noop.useRef(null);
  items = [selectedSortMethod];
  const effect = noop.useEffect(() => {
    AnalyticsUtilsDefault.track(constants8.QUEST_HOME_SORT_METHOD_CHANGED, {
      sort_method: selectedSortMethod,
      previous_sort_method: ref.current,
    });
    ref.current = selectedSortMethod;
  }, items);
  const items1 = [selectedFilters, numQuestsVisible];
  const effect1 = noop.useEffect(() => {
    const mapped = selectedFilters.map((item) => item.filter);
    obj2 = { filters: mapped, previous_filters: null, num_quests_visible: null };
    let current = ref2.current;
    if (current == null) {
      current = [];
    }
    obj2.previous_filters = current;
    obj2.num_quests_visible = numQuestsVisible;
    AnalyticsUtilsDefault.track(constants8.QUEST_HOME_FILTERS_CHANGED, obj2);
    ref2.current = mapped;
  }, items1);
}
export function useShouldShowQuestPreviewOverrides(quest) {
  let preview = noop.useMemo(() => {
    currentUser = currentUser.getCurrentUser();
    let isStaffResult;
    if (currentUser != null) {
      isStaffResult = currentUser.isStaff();
    }
    return true === isStaffResult;
  }, []);
  if (!preview) {
    preview = quest.preview;
  }
  return preview;
}
export function useQuestHomeHeroShelf(questIds) {
  items = [QuestStore];
  stateFromStores = stateFromStores(shouldShowHexagonCampaignIntroCard[14]).useStateFromStores(
    items,
    () => quests.quests,
  );
  questIds = undefined;
  if (questIds != null) {
    questIds = questIds.questIds;
  }
  let obj = stateFromStores(shouldShowHexagonCampaignIntroCard[14]);
  shouldShowHexagonCampaignIntroCard = stateFromStores(
    shouldShowHexagonCampaignIntroCard[53],
  ).useShouldShowHexagonCampaignIntroCard(questIds);
  const items1 = [stateFromStores, questIds, shouldShowHexagonCampaignIntroCard];
  return noop.useMemo(() => {
    if (null == questIds) {
      obj2 = { shelfQuests: [], isShelfEnabled: shouldShowHexagonCampaignIntroCard };
      return obj2;
    } else {
      const mapped = questIds.map((item) => stateFromStores.get(item));
      const found = mapped.filter(GlobalUtils.isNotNullish);
      const found1 = found.filter(
        (item) => !stateFromStores(shouldShowHexagonCampaignIntroCard[19]).isQuestExpired(item),
      );
      if (found1.length <= 1) {
        if (!shouldShowHexagonCampaignIntroCard) {
          let obj = { shelfQuests: [], isShelfEnabled: false };
        }
        return obj;
      }
      const obj3 = { shelfQuests: found1, isShelfEnabled: true };
      obj = obj3;
    }
  }, items1);
}
export function useQuestSeries(id) {
  items = [QuestStore];
  stateFromStores = stateFromStores(stateFromStores1[14]).useStateFromStores(items, () => quests.quests);
  id = undefined;
  if (id != null) {
    id = id.id;
  }
  let obj = stateFromStores(stateFromStores1[14]);
  const items1 = [AdDeliveryStore];
  stateFromStores1 = stateFromStores(stateFromStores1[14]).useStateFromStores(items1, () => {
    let result = null != id;
    if (result) {
      result = AdDeliveryStore.isClaimingQuestSeriesReward(tmp);
    }
    return result;
  });
  let questIds;
  if (id != null) {
    questIds = id.questIds;
  }
  let questSeries;
  if (id != null) {
    questSeries = id.questSeries;
  }
  let flag;
  if (id != null) {
    const features = id.features;
    flag = features.includes(tmp(tmp2[55]).QuestHomeHeroFeatures.REWARDED_QUEST_SERIES);
  }
  if (flag == null) {
    flag = false;
  }
  const items2 = [flag, questSeries, questIds, stateFromStores, stateFromStores1];
  return flag.useMemo(() => {
    if (flag) {
      if (null != questSeries) {
        if (null != questIds) {
          if (0 !== questIds.length) {
            const mapped = questIds.map((item) => stateFromStores.get(item));
            if (mapped.every(GlobalUtils.isNotNullish)) {
              const rewardQuest = tmp.rewardQuest;
              let userStatus = rewardQuest.userStatus;
              const _Set = Set;
              const found = mapped.filter((userStatus) => {
                userStatus = userStatus.userStatus;
                let completedAt;
                if (userStatus != null) {
                  completedAt = userStatus.completedAt;
                }
                return null != completedAt;
              });
              set = new Set(found.map((id) => id.id));
              const obj = {
                quests: mapped,
                completedQuestIds: set,
                completedCount: set.size,
                totalCount: mapped.length,
                isAllCompleted: set.size === mapped.length,
                isClaimed: null,
                isClaiming: null,
                rewardsConfig: null,
                rewardQuest: null,
                rewardUserStatus: null,
              };
              let claimedAt;
              if (userStatus != null) {
                claimedAt = userStatus.claimedAt;
              }
              obj.isClaimed = null != claimedAt;
              obj.isClaiming = stateFromStores1;
              obj.rewardsConfig = rewardQuest.config.rewardsConfig;
              obj.rewardQuest = rewardQuest;
              obj.rewardUserStatus = userStatus;
              return obj;
            } else {
              return null;
            }
          }
        }
      }
    }
    return null;
  }, items2);
}
export function useFetchQuestHomeBounties(arg0) {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  const previewAdCreativeIds = obj.previewAdCreativeIds;
  let enabled2;
  asyncGeneratorStep = undefined;
  _slicedToArray = undefined;
  let adDecisionsForPlacement;
  AdDeliveryStore = undefined;
  const QuestHomeBountiesFeatureGateExperiment = previewAdCreativeIds(
    enabled2[56],
  ).QuestHomeBountiesFeatureGateExperiment;
  const enabled = QuestHomeBountiesFeatureGateExperiment.useConfig({ location: constants2.QUEST_HOME_MOBILE }).enabled;
  let tmp4 = null != previewAdCreativeIds;
  if (tmp4) {
    tmp4 = previewAdCreativeIds.length > 0;
  }
  const QuestHomeBountiesSharedAdRefreshExperiment = tmp(tmp2[57]).QuestHomeBountiesSharedAdRefreshExperiment;
  let tmp5 = enabled;
  if (enabled) {
    tmp5 = !tmp4;
  }
  enabled2 = QuestHomeBountiesSharedAdRefreshExperiment.useConfig(
    { location: constants2.QUEST_HOME_MOBILE },
    { autoTrackExposure: tmp5 },
  ).enabled;
  let tmp6 = enabled2;
  if (enabled2) {
    tmp6 = enabled;
  }
  if (tmp6) {
    tmp6 = !tmp4;
  }
  asyncGeneratorStep = tmp6;
  [tmp8, c4] = adDecisionsForPlacement.useState(enabled);
  obj2 = { location: constants2.QUEST_HOME_MOBILE };
  let obj3 = { location: constants2.QUEST_HOME_MOBILE };
  let obj4 = adDecisionsForPlacement;
  const tmp7 = _slicedToArray(adDecisionsForPlacement.useState(enabled), 2);
  const tmp9 = useQuestHomeBountiesData(enabled2);
  items = [BountyStore, AdDeliveryStore];
  const items1 = [tmp6];
  let stateFromStores = previewAdCreativeIds(enabled2[14]).useStateFromStores(
    items,
    () => {
      if (closure_3) {
        let isFetchingQuestHomeBounties = AdDeliveryStore.isFetchingAdToDeliverByPlacement(
          QuestTypes.AdPlacement.VIDEO_MODAL_MOBILE,
        );
      } else {
        isFetchingQuestHomeBounties = BountyStore.isFetchingQuestHomeBounties;
      }
      return isFetchingQuestHomeBounties;
    },
    items1,
  );
  adDecisionsForPlacement = AdDeliveryStore.getAdDecisionsForPlacement(tmp(tmp2[44]).AdPlacement.VIDEO_MODAL_MOBILE);
  const tmp11 = _slicedToArray(adDecisionsForPlacement.useState(false), 2);
  AdDeliveryStore = tmp11[1];
  const items2 = [tmp6, adDecisionsForPlacement];
  const effect = adDecisionsForPlacement.useEffect(() => {
    let tmp = closure_3;
    if (closure_3) {
      tmp = 0 === adDecisionsForPlacement.length;
    }
    if (tmp) {
      closure_6(false);
    }
  }, items2);
  const callback = adDecisionsForPlacement.useCallback(
    asyncGeneratorStep(async () => {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "JSON", done: "JSON" };
        }
      } else {
        try {
          c4 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              c3 = 1;
              c1 = 2;
              c4 = 1;
              const obj5 = {
                value: tmp3(tmp21[58]).fetchQuestHomeBounties(tmp3(tmp21[44]).AdPlacement.VIDEO_MODAL_MOBILE, true),
                done: false,
              };
              return obj5;
            }
          } else if (1 === tmp7) {
            c3 = 0;
            closure_128_6(true);
            throw tmp21;
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_128_6(true);
            c4 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            c3 = 0;
            closure_128_6(true);
            c4 = 3;
            return { value: "JSON", done: "JSON" };
          }
        } catch (tmp21) {
          if (tmp4 === c3) {
            c4 = tmp2;
            throw tmp21;
          } else {
            c1 = tmp;
          }
        }
      }
    }),
    [],
  );
  const tmpResult = previewAdCreativeIds(enabled2[14]);
  let VIDEO_MODAL_MOBILE = null;
  if (tmp6) {
    VIDEO_MODAL_MOBILE = tmp(tmp2[44]).AdPlacement.VIDEO_MODAL_MOBILE;
  }
  const adRefreshLoop = previewAdCreativeIds(enabled2[59]).useAdRefreshLoop(VIDEO_MODAL_MOBILE, {
    fetch: callback,
    callerSource: "questHomeBounties",
    refetchOnFocus: true,
  });
  const items3 = [enabled, previewAdCreativeIds, enabled2, tmp6];
  const effect1 = obj4.useEffect(() => {
    function loadBounties() {
      const self = this;
      const apply = closure_4.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }
    closure_4 = async function _loadBounties() {
      if (v3 === 2) {
        v3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: "JSON" };
        }
      } else {
        try {
          v3 = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              v3 = 3;
              throw value;
            } else if (arg0 === 2) {
              v3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_0 = tmp3;
              const _Date = Date;
              closure_1 = Date.now();
              c3 = 1;
              if (null != closure_0) {
                if (arr.length > 0) {
                  const fetchBountyPreview = previewAdCreativeIds(14444).fetchBountyPreview;
                  const VIDEO_MODAL_MOBILE = previewAdCreativeIds(6054).AdPlacement.VIDEO_MODAL_MOBILE;
                  if (closure_2) {
                    c1 = 4;
                    v3 = 1;
                    const obj5 = { value: fetchBountyPreview(arr, VIDEO_MODAL_MOBILE, true), done: false };
                    return obj5;
                  } else {
                    c1 = 3;
                    v3 = 1;
                    const obj6 = { value: fetchBountyPreview(arr, VIDEO_MODAL_MOBILE), done: false };
                    return obj6;
                  }
                  const tmp35 = previewAdCreativeIds(14444);
                }
              }
              c1 = 2;
              v3 = 1;
              const obj7 = {
                value: previewAdCreativeIds(14444).fetchQuestHomeBounties(
                  previewAdCreativeIds(6054).AdPlacement.VIDEO_MODAL_MOBILE,
                ),
                done: false,
              };
              return obj7;
            }
          } else if (1 === tmp7) {
            c3 = 0;
            if (!closure_128_0) {
              v3(false);
            }
            throw closure_2;
          } else {
            if (2 === tmp7) {
              if (arg0 === 1) {
                v3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                if (!closure_128_0) {
                  v3(false);
                }
                v3 = 3;
                const obj8 = { value, done: true };
                return obj8;
              }
            } else if (3 === tmp7) {
              if (arg0 === 1) {
                v3 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                if (!closure_128_0) {
                  v3(false);
                }
                v3 = 3;
                const obj9 = { value, done: true };
                return obj9;
              }
            } else if (arg0 === 1) {
              v3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 0;
              if (!closure_128_0) {
                v3(false);
              }
              v3 = 3;
              const obj = { value, done: true };
              return obj;
            }
            c3 = 0;
            if (!closure_128_0) {
              v3(false);
            }
            v3 = 3;
            return { value: "JSON", done: "JSON" };
          }
        } catch (tmp38) {
          closure_2 = tmp38;
          if (tmp4 === c3) {
            v3 = tmp2;
            throw tmp38;
          } else {
            c1 = tmp;
          }
        }
      }
    };
    if (c1) {
      if (!loadBounties) {
        c0 = false;
        c1 = 0;
        const bounties = loadBounties();
        if (interval) {
          return () => {
            c0 = true;
          };
        } else {
          const _window = window;
          interval = window.setInterval(() => {
            if (Date.now() - c1 > closure_49) {
              loadBounties();
            }
          }, MINUTE);
          return () => {
            c0 = true;
            window.clearInterval(closure_2);
          };
        }
      }
    }
  }, items3);
  if (enabled) {
    let obj5 = { questHomeBounties: tmp9, isLoading: null };
    if (tmp6) {
      if (stateFromStores) {
        adDecisionsForPlacement = adDecisionsForPlacement.length;
        stateFromStores = 0 === adDecisionsForPlacement;
      }
      if (stateFromStores) {
        stateFromStores = !tmp11[0];
      }
      tmp8 = stateFromStores;
    } else if (!tmp8) {
      tmp8 = stateFromStores;
    }
    obj5.isLoading = tmp8;
  } else {
    let obj6 = { questHomeBounties: [], isLoading: false };
    return obj6;
  }
  const tmpResult2 = previewAdCreativeIds(enabled2[59]);
}
export function useQuestHomeBounties(arg0) {
  let obj = arg0;
  if (arg0 === undefined) {
    obj = {};
  }
  let flag = obj.includeExpired;
  if (flag === undefined) {
    flag = false;
  }
  obj2 = { questHomeBounties: null, isFetching: null };
  const QuestHomeBountiesSharedAdRefreshExperiment =
    QuestHomeBountiesSharedAdRefreshExperiment2.QuestHomeBountiesSharedAdRefreshExperiment;
  obj2.questHomeBounties = useQuestHomeBountiesData(
    QuestHomeBountiesSharedAdRefreshExperiment.useConfig(
      { location: constants2.QUEST_HOME_MOBILE },
      { autoTrackExposure: false },
    ).enabled,
    flag,
  );
  items = [BountyStore];
  obj2.isFetching = initialize.useStateFromStores(items, () => BountyStore.isFetchingQuestHomeBounties);
  return obj2;
}
export function useQuestBarImpressionSurvey(quest) {
  _require = quest;
  const DropsOptedOut = require("UserSettings").DropsOptedOut;
  const setting = DropsOptedOut.useSetting();
  const userStatus = quest.userStatus;
  let enrolledAt;
  if (userStatus != null) {
    enrolledAt = userStatus.enrolledAt;
  }
  dependencyMap = tmp3;
  items = [setting, null != enrolledAt, quest.id];
  return noop.useCallback(() => {
    if (!closure_2) {
      const fireSurveyAction = QualtricsActionCreators.fireSurveyAction;
      const obj = { quest_id: quest.id };
      fireSurveyAction(
        setting ? fireSurveyAction.AD_IMPRESSION_QUEST_BAR_OPT_OUT : fireSurveyAction.AD_IMPRESSION_QUEST_BAR_OPT_IN,
        obj,
      );
      const tmp4 = setting
        ? fireSurveyAction.AD_IMPRESSION_QUEST_BAR_OPT_OUT
        : fireSurveyAction.AD_IMPRESSION_QUEST_BAR_OPT_IN;
    }
  }, items);
}
