// discord_app/modules/quests/native/QuestJoinServer/useQuestJoinServerBarCopy.tsx
import util from "../../../../intl/index.native.tsx";
import QuestTaskUtils from "../../utils/QuestTaskUtils.tsx";
import QuestCopyHooks from "../../hooks/QuestCopyHooks.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/quests/native/QuestJoinServer/useQuestJoinServerBarCopy.tsx");

export function useQuestJoinServerBarCopy(quest) {
  const questBarTitle = QuestCopyHooks.useQuestBarTitle(quest);
  if (obj2.hasAchievementInPlatformTask(quest)) {
    const userStatus = quest.userStatus;
    let claimedAt;
    if (userStatus != null) {
      claimedAt = userStatus.claimedAt;
    }
    const userStatus2 = quest.userStatus;
    let completedAt;
    if (userStatus2 != null) {
      completedAt = userStatus2.completedAt;
    }
    let stringResult = questBarTitle;
    if (null != completedAt) {
      const intl = util.intl;
      stringResult = intl.string(util.t["ij5E/5"]);
    }
    if (null == completedAt) {
      if (!tmp5) {
        let IlqtL9 = util.t.CLq3uY;
      }
      if (tmp5) {
        const intl2 = util.intl;
        stringResult = intl2.string(util.t.B2FrZ9);
      }
      const obj3 = { title: stringResult, subtitle: tmp9(IlqtL9), progress: null };
      if (tmp7) {
        let num = 1;
      } else {
        num = 0;
      }
      obj3.progress = num;
      return obj3;
    }
    IlqtL9 = util.t.IlqtL9;
  } else {
    return null;
  }
  obj2 = QuestTaskUtils;
}
