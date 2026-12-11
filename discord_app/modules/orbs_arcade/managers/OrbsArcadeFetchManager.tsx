// discord_app/modules/orbs_arcade/managers/OrbsArcadeFetchManager.tsx
import DurationsDefault from "../../../utils/Durations.tsx";
import OrbsArcadeRewardUtils from "../utils/OrbsArcadeRewardUtils.tsx";
import OrbsArcadeTypes from "../OrbsArcadeTypes.tsx";
import OrbsArcadeActionCreators from "../OrbsArcadeActionCreators.tsx";
import FramesStore from "../../frames/FramesStore.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import OrbsArcadeStore from "../OrbsArcadeStore.tsx";
import AutomaticLifecycleManager from "../../../lib/AutomaticLifecycleManager.tsx";

require = fn;
const FramesConstants = fn(5437);
({ getFrameLaunchParams: hasOwnProperty, MAIN_SURFACE: closure_6, makeFrameId: metroImportDefault } = FramesConstants);
const MINUTE = DurationsDefault.Millis.MINUTE;
let closure_9 = 5 * DurationsDefault.Millis.MINUTE;
let closure_10 = 5 * DurationsDefault.Millis.MINUTE;
const DAY = DurationsDefault.Millis.DAY;
class OrbsArcadeFetchManager extends tmp3 {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    applyArgumentsResult.reconnectRefetchTimerId = null;
    applyArgumentsResult.refetchTimerId = null;
    applyArgumentsResult.scheduledBoundaryAt = null;
    applyArgumentsResult.lastLocaleRefetchAt = 0;
    applyArgumentsResult.isRefetchOwed = false;
    applyArgumentsResult.isPlaying = false;
    applyArgumentsResult.handlePostConnectionOpen = function handlePostConnectionOpen() {
      window.clearTimeout(applyArgumentsResult.reconnectRefetchTimerId);
      if (applyArgumentsResult.hasFetched()) {
        const _window = window;
        const _Math = Math;
        const _Math2 = Math;
        applyArgumentsResult.reconnectRefetchTimerId = window.setTimeout(
          () => closure_1_0.refetch(),
          Math.floor(Math.random() * MINUTE),
        );
      }
    };
    applyArgumentsResult.handleUserSettingsProtoUpdate = function handleUserSettingsProtoUpdate(settings) {
      let wasSaved = !("localization" in settings.settings.proto);
      if (!wasSaved) {
        wasSaved = !settings.partial;
      }
      if (!wasSaved) {
        wasSaved = settings.wasSaved;
      }
      if (!wasSaved) {
        wasSaved = !applyArgumentsResult.hasFetched();
      }
      if (!wasSaved) {
        const _Date = Date;
        wasSaved = Date.now() - applyArgumentsResult.lastLocaleRefetchAt <= closure_9;
      }
      if (!wasSaved) {
        const _Date2 = Date;
        applyArgumentsResult.lastLocaleRefetchAt = Date.now();
        applyArgumentsResult.refetch();
      }
    };
    applyArgumentsResult.handleGameStateUpdate = function handleGameStateUpdate(arg0) {
      ({ game_id, game_state } = arg0);
      const result = OrbsArcadeTypes.orbsArcadeGameStateFromServer(game_state);
      const game = OrbsArcadeStore.getGame(game_id);
      let flag = false;
      if (null != game) {
        let tmp5 = null != game.endsAt;
        if (tmp5) {
          const _Date = Date;
          const _Date2 = Date;
          const parsed = Date.parse(game.endsAt);
          tmp5 = parsed <= Date.now();
        }
        let tmp8 = game.versionId !== result.gameVersionId;
        if (!tmp8) {
          let result1 = !tmp5;
          if (!tmp5) {
            result1 = OrbsArcadeRewardUtils.isOrbsArcadeEnrollmentOver(result);
            const tmpResult = OrbsArcadeRewardUtils;
          }
          tmp8 = result1;
        }
        flag = tmp8;
      }
      if (flag) {
        applyArgumentsResult.refetch();
      }
    };
    applyArgumentsResult.handleClaimRewardsSuccess = function handleClaimRewardsSuccess(gameState) {
      gameState = gameState.gameState;
      ({ userId, gameId } = gameState);
      let tmp = userId === AuthenticationStore.getId();
      if (tmp) {
        const game = OrbsArcadeStore.getGame(gameId);
        let flag = false;
        if (null != game) {
          let tmp5 = null != game.endsAt;
          if (tmp5) {
            const _Date = Date;
            const _Date2 = Date;
            const parsed = Date.parse(game.endsAt);
            tmp5 = parsed <= Date.now();
          }
          let tmp8 = game.versionId !== gameState.gameVersionId;
          if (!tmp8) {
            let result = !tmp5;
            if (!tmp5) {
              result = OrbsArcadeRewardUtils.isOrbsArcadeEnrollmentOver(gameState);
            }
            tmp8 = result;
          }
          flag = tmp8;
        }
        tmp = flag;
      }
      if (tmp) {
        applyArgumentsResult.refetch();
      }
    };
    applyArgumentsResult.handleFetchGamesSuccess = function handleFetchGamesSuccess(userId) {
      if (userId.userId === AuthenticationStore.getId()) {
        applyArgumentsResult.isRefetchOwed = false;
      }
    };
    applyArgumentsResult.handleFetchGamesFailure = function handleFetchGamesFailure(retryAt) {
      retryAt = retryAt.retryAt;
      let isRefetchOwed = retryAt.userId === AuthenticationStore.getId();
      if (isRefetchOwed) {
        isRefetchOwed = applyArgumentsResult.isRefetchOwed;
      }
      if (isRefetchOwed) {
        isRefetchOwed = null != retryAt;
      }
      if (isRefetchOwed) {
        const orbsArcadeGames = OrbsArcadeStore.orbsArcadeGames;
        isRefetchOwed = !orbsArcadeGames.some((applicationId) => {
          applicationId = applicationId.applicationId;
          if (null == applicationId) {
            return false;
          } else {
            frame = frame.getFrame(closure_1_7(applicationId, closure_1_6));
            let tmp6 = null != frame;
            if (tmp6) {
              const tmp8 = closure_1_5(frame);
              let customId;
              if (tmp8 != null) {
                customId = tmp8.customId;
              }
              tmp6 = customId === tmp;
            }
            return tmp6;
          }
        });
      }
      if (isRefetchOwed) {
        const _window = window;
        window.clearTimeout(applyArgumentsResult.refetchTimerId);
        const _window2 = window;
        const _Math = Math;
        const _Date = Date;
        applyArgumentsResult.refetchTimerId = window.setTimeout(
          () => closure_1_0.refetch(),
          Math.max(retryAt - Date.now(), 0),
        );
      }
    };
    applyArgumentsResult.handleFramesStoreChange = function handleFramesStoreChange() {
      let isPlaying = applyArgumentsResult.isPlaying;
      const orbsArcadeGames = OrbsArcadeStore.orbsArcadeGames;
      applyArgumentsResult.isPlaying = orbsArcadeGames.some((applicationId) => {
        applicationId = applicationId.applicationId;
        if (null == applicationId) {
          return false;
        } else {
          frame = frame.getFrame(closure_1_7(applicationId, closure_1_6));
          let tmp6 = null != frame;
          if (tmp6) {
            const tmp8 = closure_1_5(frame);
            let customId;
            if (tmp8 != null) {
              customId = tmp8.customId;
            }
            tmp6 = customId === tmp;
          }
          return tmp6;
        }
      });
      if (isPlaying) {
        isPlaying = !applyArgumentsResult.isPlaying;
      }
      if (isPlaying) {
        isPlaying = applyArgumentsResult.isRefetchOwed || applyArgumentsResult.hasPassedScheduledBoundary();
        const tmp = applyArgumentsResult.isRefetchOwed || applyArgumentsResult.hasPassedScheduledBoundary();
      }
      if (isPlaying) {
        applyArgumentsResult.refetch();
      }
    };
    applyArgumentsResult.handleLogout = function handleLogout() {
      applyArgumentsResult.clearTimers();
      applyArgumentsResult.lastLocaleRefetchAt = 0;
      applyArgumentsResult.isRefetchOwed = false;
      applyArgumentsResult.isPlaying = false;
    };
    applyArgumentsResult.handleStoreChange = function handleStoreChange() {
      if (!applyArgumentsResult.isRefetchOwed) {
        let tmp2 = null;
        if (applyArgumentsResult.hasFetched()) {
          let _Date = Date;
          closure_0 = Date.now();
          const orbsArcadeGames = OrbsArcadeStore.orbsArcadeGames;
          const flatMapResult = orbsArcadeGames.flatMap((id) => {
            items = [, ,];
            ({ startsAt: arr[0], endsAt: arr[1] } = id);
            gameStateForGame = gameStateForGame.getGameStateForGame(id.id);
            let expiresAt;
            if (gameStateForGame != null) {
              expiresAt = gameStateForGame.expiresAt;
            }
            items[2] = expiresAt;
            const found = items.filter((item) => null != item);
            const mapped = found.map((item) => Date.parse(item));
            const items1 = [...mapped.filter((item) => item > closure_1_0)];
            if (null != id.windowEndsAt) {
              const _Date = Date;
              const items2 = [Date.parse(id.windowEndsAt)];
              let items3 = items2;
            } else {
              items3 = [];
            }
            HermesBuiltin.arraySpread(items3, tmp3);
            return items1;
          });
          let applyResult = null;
          if (flatMapResult.length > 0) {
            const _Math = Math;
            items = [];
            HermesBuiltin.arraySpread(flatMapResult, 0);
            const _Math2 = Math;
            applyResult = HermesBuiltin.apply(items, Math);
          }
          tmp2 = applyResult;
        }
        if (tmp2 !== applyArgumentsResult.scheduledBoundaryAt) {
          if (!applyArgumentsResult.hasPassedScheduledBoundary()) {
            const _window = window;
            window.clearTimeout(applyArgumentsResult.refetchTimerId);
            applyArgumentsResult.refetchTimerId = null;
            applyArgumentsResult.scheduledBoundaryAt = tmp2;
            if (null != tmp2) {
              const _Math3 = Math;
              const _Math4 = Math;
              const _Date2 = Date;
              const _Math5 = Math;
              const _Math6 = Math;
              const bound = Math.max(tmp2 - Date.now(), 0);
              const _window2 = window;
              applyArgumentsResult.refetchTimerId = window.setTimeout(
                () => closure_0.refetch(),
                Math.min(bound + Math.floor(Math.random() * closure_10), DAY),
              );
            }
          }
        }
      }
    };
    applyArgumentsResult.actions = {
      POST_CONNECTION_OPEN: applyArgumentsResult.handlePostConnectionOpen,
      USER_SETTINGS_PROTO_UPDATE: applyArgumentsResult.handleUserSettingsProtoUpdate,
      ORBS_ARCADE_GAME_STATE_UPDATE: applyArgumentsResult.handleGameStateUpdate,
      ORBS_ARCADE_CLAIM_REWARDS_SUCCESS: applyArgumentsResult.handleClaimRewardsSuccess,
      ORBS_ARCADE_FETCH_GAMES_SUCCESS: applyArgumentsResult.handleFetchGamesSuccess,
      ORBS_ARCADE_FETCH_GAMES_FAILURE: applyArgumentsResult.handleFetchGamesFailure,
      LOGOUT: applyArgumentsResult.handleLogout,
    };
    map = new Map();
    result = map.set(closure_4, applyArgumentsResult.handleStoreChange);
    applyArgumentsResult.stores = result.set(closure_2, applyArgumentsResult.handleFramesStoreChange);
    return applyArgumentsResult;
  }
}
const prototype = OrbsArcadeFetchManager.prototype;
prototype["hasFetched"] = function hasFetched() {
  return null != OrbsArcadeStore.lastFetchedOrbsArcadeGamesAt;
};
prototype["refetch"] = function refetch() {
  const self = this;
  this.isRefetchOwed = true;
  const orbsArcadeGames = OrbsArcadeStore.orbsArcadeGames;
  if (
    !orbsArcadeGames.some((applicationId) => {
      applicationId = applicationId.applicationId;
      if (null == applicationId) {
        return false;
      } else {
        frame = frame.getFrame(closure_1_7(applicationId, closure_1_6));
        let tmp6 = null != frame;
        if (tmp6) {
          const tmp8 = closure_1_5(frame);
          let customId;
          if (tmp8 != null) {
            customId = tmp8.customId;
          }
          tmp6 = customId === tmp;
        }
        return tmp6;
      }
    })
  ) {
    const _window = window;
    window.clearTimeout(self.refetchTimerId);
    self.refetchTimerId = null;
    self.scheduledBoundaryAt = null;
    const orbsArcadeGames1 = OrbsArcadeActionCreators.fetchOrbsArcadeGames();
  }
};
prototype["hasPassedScheduledBoundary"] = function hasPassedScheduledBoundary() {
  let tmp = null != this.scheduledBoundaryAt;
  if (tmp) {
    const _Date = Date;
    tmp = this.scheduledBoundaryAt <= Date.now();
  }
  return tmp;
};
prototype["clearTimers"] = function clearTimers() {
  window.clearTimeout(this.reconnectRefetchTimerId);
  window.clearTimeout(this.refetchTimerId);
  this.reconnectRefetchTimerId = null;
  this.refetchTimerId = null;
  this.scheduledBoundaryAt = null;
};
const orbsArcadeFetchManager = new OrbsArcadeFetchManager();
const size = fn(2);
let result = size.fileFinishedImporting("modules/orbs_arcade/managers/OrbsArcadeFetchManager.tsx");

export default orbsArcadeFetchManager;
