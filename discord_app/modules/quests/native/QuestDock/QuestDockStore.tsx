// discord_app/modules/quests/native/QuestDock/QuestDockStore.tsx
import initializeDefault from "../../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../../Dispatcher.tsx";
import QuestDockUtils from "QuestDockUtils.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";

require = fn;
function initializeState() {
  COLLAPSED = QuestDockMode.COLLAPSED;
  closure_3 = {};
  isEligibleToBeVisible = false;
  isExpandedOnScreen = false;
}
const QuestDockMode = fn(6106).QuestDockMode;
let COLLAPSED = QuestDockMode.COLLAPSED;
let questDockSoftDismissedAt = {};
let isEligibleToBeVisible = false;
let isExpandedOnScreen = false;
const PersistedStore = initializeDefault.PersistedStore;
class QuestDockStore extends PersistedStore {}
const prototype = QuestDockStore.prototype;
prototype["initialize"] = function initialize(questDockSoftDismissedAt) {
  initializeState();
  let prop;
  if (questDockSoftDismissedAt != null) {
    prop = questDockSoftDismissedAt.questDockSoftDismissedAt;
  }
  if (null != prop) {
    if (typeof questDockSoftDismissedAt.questDockSoftDismissedAt === "object") {
      const _Array = Array;
      if (!Array.isArray(questDockSoftDismissedAt.questDockSoftDismissedAt)) {
        const _Object = Object;
        const entries = Object.entries(questDockSoftDismissedAt.questDockSoftDismissedAt);
        const tmp5 = entries[Symbol.iterator]();
        while (tmp5 !== undefined) {
          let tmp10 = _slicedToArray(tmp7, 2);
          [tmp11, tmp12] = tmp10;
          let isSoftDismissedResult = typeof tmp12 === "number";
          if (typeof tmp12 === "number") {
            let obj = QuestDockUtils;
            isSoftDismissedResult = obj.isSoftDismissed(tmp12);
          }
          if (isSoftDismissedResult) {
            closure_3[tmp11] = tmp12;
          }
          continue;
        }
      }
    }
  }
};
prototype["getState"] = function getState() {
  return { questDockSoftDismissedAt };
};
Object.defineProperty(prototype, "prevRestingQuestDockMode", {
  get: function prevRestingQuestDockMode() {
    return COLLAPSED;
  },
  set: undefined,
});
prototype["getPrevRestingQuestDockMode"] = function getPrevRestingQuestDockMode(c1) {
  if (obj.isSoftDismissed(this.getQuestDockSoftDismissedAt(c1))) {
    let SOFT_DISMISSED = QuestDockMode.SOFT_DISMISSED;
  } else {
    SOFT_DISMISSED = COLLAPSED === QuestDockMode.SOFT_DISMISSED ? QuestDockMode.COLLAPSED : COLLAPSED;
  }
  return SOFT_DISMISSED;
};
prototype["getQuestDockSoftDismissedAt"] = function getQuestDockSoftDismissedAt(creativeId) {
  let tmp = null;
  if (null != creativeId) {
    let tmp3 = questDockSoftDismissedAt[creativeId];
    if (tmp3 == null) {
      tmp3 = null;
    }
    tmp = tmp3;
  }
  return tmp;
};
Object.defineProperty(prototype, "isEligibleToBeVisible", {
  get: function isEligibleToBeVisible() {
    return isEligibleToBeVisible;
  },
  set: undefined,
});
Object.defineProperty(prototype, "isExpandedOnScreen", {
  get: function isExpandedOnScreen() {
    return isExpandedOnScreen;
  },
  set: undefined,
});
QuestDockStore.displayName = "QuestDockStore";
QuestDockStore.persistKey = "QuestDockStore";
const questDockStore = new QuestDockStore(DispatcherDefault, {
  QUESTS_PREV_RESTING_QUEST_DOCK_MODE_UPDATE: function handlePrevRestingQuestDockModeUpdate(mode) {
    let timestamp = mode;
    COLLAPSED = mode.mode;
    let tmp4 = null;
    if (null == mode.creativeId) {
      return mode.mode !== COLLAPSED || false;
    } else if (timestamp.mode === QuestDockMode.SOFT_DISMISSED) {
      let tmp11 = questDockSoftDismissedAt[timestamp.creativeId];
      if (tmp11 == tmp4) {
        tmp11 = null;
      }
      let flag2 = false;
      if (!obj.isSoftDismissed(tmp11)) {
        tmp4 = (function pruneExpiredSoftDismissals() {
          const entries = Object.entries(questDockSoftDismissedAt);
          while (tmp4 !== undefined) {
            let tmp7 = _slicedToArray(tmp5, 2);
            [tmp8, tmp9] = tmp7;
            let obj = QuestDockUtils;
            if (!obj.isSoftDismissed(tmp9)) {
              delete tmp2[tmp];
            }
            continue;
          }
          tmp4 = entries[Symbol.iterator]();
        })();
        const _Date = Date;
        timestamp = Date.now();
        questDockSoftDismissedAt[timestamp.creativeId] = timestamp;
        flag2 = true;
      }
      let flag = flag2;
      obj = QuestDockUtils;
    } else {
      flag = false;
      if (tmp4 != questDockSoftDismissedAt[timestamp.creativeId]) {
        const creativeId = timestamp.creativeId;
        delete tmp2[tmp];
        flag = true;
      }
    }
  },
  QUESTS_DOCK_RESET_SOFT_DISMISSAL: function handleResetSoftDismissal(creativeId) {
    if (null != creativeId.creativeId) {
      let flag2 = null != questDockSoftDismissedAt[creativeId.creativeId];
      if (flag2) {
        creativeId = creativeId.creativeId;
        delete tmp2[tmp];
        flag2 = true;
      }
      return flag2;
    } else {
      const _Object = Object;
      const tmp5 = Object.keys(questDockSoftDismissedAt).length > 0;
      let tmp9 = !tmp5;
      if (!tmp5) {
        tmp9 = !tmp8;
      }
      let flag = !tmp9;
      if (!tmp9) {
        questDockSoftDismissedAt = {};
        flag = true;
        if (tmp8) {
          COLLAPSED = QuestDockMode.COLLAPSED;
          flag = true;
        }
      }
      return flag;
    }
  },
  QUESTS_DOCK_VISIBILITY_ELIGIBILITY_UPDATE: function handleQuestDockEligibilityUpdate(isEligibleToBeVisible) {
    isEligibleToBeVisible = isEligibleToBeVisible.isEligibleToBeVisible;
    if (!isEligibleToBeVisible) {
      isExpandedOnScreen = false;
    }
  },
  QUESTS_DOCK_EXPANDED_ON_SCREEN_UPDATE: function handleQuestDockExpandedOnScreenUpdate(isExpandedOnScreen) {
    if (isExpandedOnScreen.isExpandedOnScreen === isExpandedOnScreen) {
      return false;
    } else {
      isExpandedOnScreen = isExpandedOnScreen.isExpandedOnScreen;
    }
  },
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestDock/QuestDockStore.tsx");

export default questDockStore;
