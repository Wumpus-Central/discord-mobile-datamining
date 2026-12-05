// === Module 9331: GameProfileActionCreators ===

// Module 9331 (GameProfileActionCreators)
import _modDef38 from "module_38" /* 38 */;
import DispatcherDefault from "Dispatcher" /* 572 */;
import asyncRequireImpl from "asyncRequireImpl" /* 2124 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5616 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/game_profile/GameProfileActionCreators.native.tsx");

export default {
  openGameProfileModal(arg0) {
    ({ presentation, gameId, gameProfileModalChecks, stackingBehavior } = arg0);
    ({ source, sourceUserId } = arg0);
    _modDef38(gameProfileModalChecks.shouldOpenGameProfile, "Passed a false value for [gameProfileModalChecks]. Are you using the useShouldOpenGameProfile hook correctly?");
    _modDef38(gameProfileModalChecks.gameId === gameId, "Passed an unexpected [gameId]. Are you passing a different one than you passed to useShouldOpenGameProfileModal?");
    const obj = ActionSheetActionCreatorsDefault;
    const combined = "game-profile-" + gameId;
    const obj2 = { gameId, source, sourceUserId, hideClaim: null, hideLinks: null };
    let hideClaim;
    if (presentation != null) {
      hideClaim = presentation.hideClaim;
    }
    obj2.hideClaim = hideClaim;
    let hideLinks;
    if (presentation != null) {
      hideLinks = presentation.hideLinks;
    }
    obj2.hideLinks = hideLinks;
    obj.openLazy(asyncRequireImpl(9332, dependencyMap.paths), combined, obj2, stackingBehavior);
  },
  returnToGameProfile(gameId) {
    gameId = gameId.gameId;
    ({ source, initialScrollOffset, initialTab } = gameId);
    const obj = ActionSheetActionCreatorsDefault;
    obj.openLazy(asyncRequireImpl(9332, dependencyMap.paths), "game-profile-" + gameId, { gameId, source, initialScrollOffset, initialTab });
  },
  setGameProfilePendingReturn(arg0) {
    ({ gameId, channelId, initialScrollOffset, tab, source } = arg0);
    DispatcherDefault.dispatch({ type: "GAME_PROFILE_SET_PENDING_RETURN", gameId, channelId, initialScrollOffset, tab, source });
  },
  clearGameProfilePendingReturn(c1) {
    DispatcherDefault.dispatch({ type: "GAME_PROFILE_CLEAR_PENDING_RETURN", gameId: importDefault });
  }
};