// === Module 8372: getForumChannelLayout ===

// Module 8372 (getForumChannelLayout)
import ForumLayout2 from "ForumLayout" /* 5176 */;
import GameInvitesListViewExperiment from "GameInvitesListViewExperiment" /* 8373 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/forums/getForumChannelLayout.tsx");

export default function getForumChannelLayout(isGameInvitesChannel, arg1) {
  if (isGameInvitesChannel.isGameInvitesChannel()) {
    let ForumLayout = dependencyMap;
    if (obj.getGameInvitesListViewEnabled()) {
      if (arg1 != null) {
        let GRID = arg1;
      } else if (isGameInvitesChannel.defaultForumLayout === ForumLayout2.ForumLayout.LIST) {
        ForumLayout = ForumLayout2.ForumLayout;
        let GRID2 = ForumLayout.LIST;
      } else {
        GRID2 = ForumLayout2.ForumLayout.GRID;
      }
    } else {
      GRID = ForumLayout2.ForumLayout.GRID;
    }
    obj = GameInvitesListViewExperiment;
  } else {
    let defaultLayout = arg1;
    if (arg1 == null) {
      defaultLayout = isGameInvitesChannel.getDefaultLayout();
    }
    return defaultLayout;
  }
};