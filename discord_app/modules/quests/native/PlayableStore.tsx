// discord_app/modules/quests/native/PlayableStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";
import ConstantsIOS from "../../../ConstantsIOS.tsx";
import AdCreativeType from "../../../../discord_common/js/shared/shared-constants/AdCreativeType.tsx";
import PlayableTypes from "../../ads/PlayableTypes.tsx";
import DiscordAppStateDefault from "../../app_state/DiscordAppState.native.tsx";
import PlayableAnalytics from "PlayableAnalytics.tsx";
import FramesStore from "../../frames/FramesStore.tsx";
import AppStateStore from "../../../stores/native/AppStateStore.tsx";

require = fn;
function pauseOrResumeTimer(startedAt) {
  startedAt = startedAt.startedAt;
  obj = DiscordAppStateDefault;
  state = obj.getState();
  let tmp3 = state === ConstantsIOS.AppStates.ACTIVE;
  if (tmp3) {
    tmp3 = 0 === startedAt.pauseReasons.size;
  }
  if (tmp3) {
    if (!tmp) {
      const obj2 = {};
      const merged = Object.assign(startedAt);
      const _Date = Date;
      obj2.startedAt = Date.now();
      obj = obj2;
      let flag = true;
    }
    return flag;
  }
  if (!tmp3) {
    tmp3 = !tmp;
  }
  let flag2 = !tmp3;
  if (!tmp3) {
    const _Date2 = Date;
    const obj3 = {};
    const diff = Date.now() - startedAt;
    const merged1 = Object.assign(startedAt);
    obj3.playedMsBeforeRun = startedAt.playedMsBeforeRun + diff;
    obj3.startedAt = null;
    obj = obj3;
    flag2 = true;
  }
  flag = flag2;
}
function markPageLoaded(pauseReasons) {
  pauseReasons = pauseReasons.pauseReasons;
  if (pauseReasons.has(PlayableTypes.PlayableTimerPauseReason.LOADING)) {
    if (!pauseReasons.hasLoaded) {
      obj = { event: AnalyticEvents.AD_PLAYABLE_PROGRESSED, properties: null };
      const obj2 = {
        progress: 0,
        threshold_met: pauseReasons.rewardReached,
        reward_timer_seconds: pauseReasons.playable.rewardTimerSeconds,
      };
      obj.properties = obj2;
      PlayableAnalytics.trackPlayableEvent(pauseReasons.playable.id, pauseReasons.impressionId, obj);
      const tmpResult = PlayableAnalytics;
    }
    const _Set = Set;
    set = new Set(pauseReasons.pauseReasons);
    set.delete(PlayableTypes.PlayableTimerPauseReason.LOADING);
    const obj3 = {};
    const merged = Object.assign(pauseReasons);
    obj3.pauseReasons = set;
    obj3.hasLoaded = true;
    obj = obj3;
    pauseOrResumeTimer(obj3);
    return true;
  } else {
    return false;
  }
}
const AnalyticEvents = fn(1071).AnalyticEvents;
const FramesConstants = fn(5580);
({ asLaunched: closure_10, makeFrameId: closure_11, MAIN_SURFACE: closure_12 } = FramesConstants);
let c13 = 30000;
let c3 = null;
let obj = null;
let c5 = null;
let set = new Set();
const Store = initializeDefault.Store;
class PlayableStore extends Store {}
const prototype = PlayableStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(FramesStore, AppStateStore);
};
prototype["isPendingLaunch"] = function isPendingLaunch(id) {
  let launchId;
  if (_null != null) {
    launchId = _null.launchId;
  }
  return launchId === id;
};
prototype["isAwaitingEngagement"] = function isAwaitingEngagement(frameId) {
  frameId = undefined;
  if (obj != null) {
    frameId = obj.frameId;
  }
  let tmp2 = frameId === frameId;
  if (tmp2) {
    tmp2 = !obj.hasEngaged;
  }
  return tmp2;
};
prototype["getPlayableForFrame"] = function getPlayableForFrame(frameId) {
  frameId = undefined;
  if (obj != null) {
    frameId = obj.frameId;
  }
  let playable = null;
  if (frameId === frameId) {
    playable = obj.playable;
  }
  return playable;
};
prototype["getLaunchedPlayableForFrame"] = function getLaunchedPlayableForFrame(frameId) {
  let playableForFrame = this.getPlayableForFrame(frameId);
  if (playableForFrame == null) {
    frameId = undefined;
    if (_null != null) {
      frameId = _null.frameId;
    }
    let playable = null;
    if (frameId === frameId) {
      playable = _null.playable;
    }
    playableForFrame = playable;
  }
  return playableForFrame;
};
prototype["getTimerState"] = function getTimerState(id) {
  id = undefined;
  if (obj != null) {
    id = obj.playable.id;
  }
  let tmp2 = null;
  if (id === id) {
    tmp2 = obj;
  }
  return tmp2;
};
prototype["getPlayingPlayableId"] = function getPlayingPlayableId() {
  let id;
  if (obj != null) {
    id = obj.playable.id;
  }
  if (id == null) {
    id = null;
  }
  return id;
};
prototype["isPlayableCompleted"] = function isPlayableCompleted(id) {
  return set.has(id);
};
prototype["isRunning"] = function isRunning(arg0) {
  let id;
  if (obj != null) {
    id = obj.playable.id;
  }
  let tmp2 = id === arg0;
  if (tmp2) {
    tmp2 = null != obj.startedAt;
  }
  return tmp2;
};
prototype["getRewardRemainingMs"] = function getRewardRemainingMs(playingPlayableId) {
  let bound = null;
  if (null != obj) {
    bound = null;
    if (obj.playable.id === playingPlayableId) {
      const self = this;
      const _Math = Math;
      const result = 1000 * obj.playable.rewardTimerSeconds;
      bound = Math.max(0, result - this.getPlayedMs(playingPlayableId));
    }
  }
  return bound;
};
prototype["getPlayedMs"] = function getPlayedMs(id) {
  let sum = null;
  if (null != obj) {
    sum = null;
    if (obj.playable.id === id) {
      let num = 0;
      if (null != obj.startedAt) {
        const _Date = Date;
        num = Date.now() - obj.startedAt;
      }
      sum = obj.playedMsBeforeRun + num;
    }
  }
  return sum;
};
prototype["getCompletionRemainingMs"] = function getCompletionRemainingMs(playingPlayableId) {
  const playedMs = this.getPlayedMs(playingPlayableId);
  let bound = null;
  if (null != playedMs) {
    const _Math = Math;
    bound = Math.max(0, c13 - playedMs);
  }
  return bound;
};
PlayableStore.displayName = "PlayableStore";
obj = {
  LOGOUT: function handleLogout() {
    c3 = null;
    c5 = null;
    set = new Set();
  },
  PLAYABLE_LAUNCH: function handlePlayableLaunch(playable) {
    c3 = { playable: playable.playable, launchId: playable.launchId, impressionId: playable.impressionId };
    return false;
  },
  PLAYABLE_LAUNCH_COMPLETE: function handlePlayableLaunchComplete(launchId) {
    launchId = undefined;
    if (_null != null) {
      launchId = _null.launchId;
    }
    if (launchId !== launchId.launchId) {
      return false;
    } else {
      const playable = _null.playable;
      if (launchId.success) {
        obj = FramesStore;
        const frame = FramesStore.getFrame(launchId.frameId);
        let applicationId;
        if (frame != null) {
          applicationId = frame.applicationId;
        }
        if (applicationId !== playable.applicationId) {
          _null = null;
          return false;
        } else {
          _null.frameId = frame.id;
          const tmp14 = refs(frame);
          let iframeId;
          if (tmp14 != null) {
            iframeId = tmp14.data.iframeId;
          }
          let tmp5;
          if (null != iframeId) {
            const id = frame.id;
            _null = null;
            let frameId;
            if (obj != null) {
              frameId = obj.frameId;
            }
            if (frameId !== id) {
              const obj2 = {
                playable,
                impressionId: tmp11,
                frameId: id,
                iframeId,
                hasLoaded: false,
                hasEngaged: false,
                playedMsBeforeRun: 0,
                pauseReasons: null,
                rewardReached: false,
                completionReached: false,
                startedAt: null,
              };
              const _Set = Set;
              items = [PlayableTypes.PlayableTimerPauseReason.LOADING];
              set = new Set(items);
              obj2.pauseReasons = set;
              obj = obj2;
              if (obj.isPageLoaded(id, iframeId)) {
                markPageLoaded(obj);
              }
            }
            tmp5 = flag2;
          }
          return tmp5;
        }
      } else {
        _null = null;
        return false;
      }
    }
  },
  FRAME_IFRAME_MOUNT: function handleFrameIframeMount(arg0) {
    ({ frameId, iframeId } = arg0);
    let frameId1;
    if (obj != null) {
      frameId1 = obj.frameId;
    }
    let tmp2 = null;
    if (frameId1 === frameId) {
      tmp2 = obj;
    }
    let playable1;
    if (tmp2 != null) {
      playable1 = tmp2.playable;
    }
    let impressionId1;
    if (tmp2 != null) {
      impressionId1 = tmp2.impressionId;
    }
    let impressionId = impressionId1;
    let playable = playable1;
    if (null != _null) {
      impressionId = impressionId1;
      playable = playable1;
      if (frameId === closure_1_11(_null.playable.applicationId, application_id)) {
        playable = _null.playable;
        impressionId = _null.impressionId;
      }
    }
    if (null != playable) {
      const obj2 = { iframeId, frameId, playableId: playable.id, impressionId, startedAt: null };
      const _Date = Date;
      obj2.startedAt = Date.now();
      c5 = obj2;
      const obj3 = { event: AnalyticEvents.AD_PLAYABLE_LOAD_STARTED, properties: null };
      const obj4 = { load_attempt_id: iframeId };
      obj3.properties = obj4;
      PlayableAnalytics.trackPlayableEvent(playable.id, impressionId, obj3);
    }
    let frameId2;
    if (obj != null) {
      frameId2 = obj.frameId;
    }
    if (frameId2 === frameId) {
      if (obj.iframeId !== iframeId) {
        obj = {};
        const merged = Object.assign(obj);
        obj.iframeId = iframeId;
        const LOADING = PlayableTypes.PlayableTimerPauseReason.LOADING;
        let frameId3;
        if (obj != null) {
          frameId3 = obj.frameId;
        }
        if (frameId3 === frameId) {
          const pauseReasons = obj.pauseReasons;
          if (!pauseReasons.has(LOADING)) {
            const _Set = Set;
            set = new Set(obj.pauseReasons);
            set.add(LOADING);
            const obj6 = {};
            const merged1 = Object.assign(obj);
            obj6.pauseReasons = set;
            obj = obj6;
            pauseOrResumeTimer(obj6);
          }
        }
      }
      return obj.iframeId !== iframeId;
    } else {
      const frame = FramesStore.getFrame(frameId);
      let playable2;
      if (_null != null) {
        playable2 = _null.playable;
      }
      let tmp12 = null != playable2;
      if (tmp12) {
        let applicationId;
        if (frame != null) {
          applicationId = frame.applicationId;
        }
        tmp12 = playable2.applicationId === applicationId;
      }
      if (tmp12) {
        let frameId4;
        if (_null != null) {
          frameId4 = _null.frameId;
        }
        let tmp15 = frameId4 === frameId;
        if (tmp15) {
          if (_null != null) {
            const impressionId2 = _null.impressionId;
          }
          _null = null;
          let frameId5;
          if (obj != null) {
            frameId5 = obj.frameId;
          }
          if (frameId5 !== frameId) {
            const obj7 = {
              playable: playable2,
              impressionId: impressionId2,
              frameId,
              iframeId,
              hasLoaded: false,
              hasEngaged: false,
              playedMsBeforeRun: 0,
              pauseReasons: null,
              rewardReached: false,
              completionReached: false,
              startedAt: null,
            };
            const _Set2 = Set;
            items = [PlayableTypes.PlayableTimerPauseReason.LOADING];
            const set1 = new Set(items);
            obj7.pauseReasons = set1;
            obj = obj7;
            if (FramesStore.isPageLoaded(frameId, iframeId)) {
              markPageLoaded(obj);
            }
          }
          tmp15 = flag;
        }
        tmp12 = tmp15;
      }
      return tmp12;
    }
  },
  FRAME_PAGE_LOADED: function handleFramePageLoaded(arg0) {
    ({ frameId, iframeId } = arg0);
    let iframeId1;
    if (_null2 != null) {
      iframeId1 = _null2.iframeId;
    }
    if (iframeId1 === iframeId) {
      _null2 = null;
      obj = PlayableAnalytics;
      const obj2 = { event: AnalyticEvents.AD_PLAYABLE_LOAD_ENDED, properties: null };
      const obj3 = {
        load_attempt_id: _null2.iframeId,
        result: PlayableTypes.PlayableLoadResult.LOADED,
        duration_ms: null,
      };
      const _Date = Date;
      ({ playableId, impressionId } = _null2);
      obj3.duration_ms = Date.now() - _null2.startedAt;
      obj2.properties = obj3;
      obj.trackPlayableEvent(playableId, impressionId, obj2);
    }
    let frameId1;
    if (obj != null) {
      frameId1 = obj.frameId;
    }
    let tmp3 = frameId1 === frameId;
    if (tmp3) {
      tmp3 = obj.iframeId === iframeId;
    }
    if (tmp3) {
      let isPageLoadedResult = FramesStore.isPageLoaded(frameId, iframeId);
      if (isPageLoadedResult) {
        isPageLoadedResult = markPageLoaded(obj);
      }
      tmp3 = isPageLoadedResult;
    }
    return tmp3;
  },
  FRAME_IFRAME_UNMOUNT: function handleFrameIframeUnmount(arg0) {
    ({ frameId, iframeId } = arg0);
    let iframeId1;
    if (_null2 != null) {
      iframeId1 = _null2.iframeId;
    }
    if (iframeId1 === iframeId) {
      _null2 = null;
    }
    let frameId1;
    if (obj != null) {
      frameId1 = obj.frameId;
    }
    let tmp3 = frameId1 === frameId;
    if (tmp3) {
      tmp3 = obj.iframeId === iframeId;
    }
    if (tmp3) {
      const LOADING = PlayableTypes.PlayableTimerPauseReason.LOADING;
      let frameId2;
      if (obj != null) {
        frameId2 = obj.frameId;
      }
      let flag = false;
      if (frameId2 === frameId) {
        const pauseReasons = obj.pauseReasons;
        flag = false;
        if (!pauseReasons.has(LOADING)) {
          const _Set = Set;
          set = new Set(obj.pauseReasons);
          set.add(LOADING);
          obj = {};
          const merged = Object.assign(obj);
          obj.pauseReasons = set;
          pauseOrResumeTimer(obj);
          flag = true;
        }
      }
      tmp3 = flag;
    }
    return tmp3;
  },
  FRAME_STOP: function handleFrameStop(arg0) {
    ({ frameId, applicationId } = arg0);
    let frameId1;
    if (_null2 != null) {
      frameId1 = _null2.frameId;
    }
    if (frameId1 === frameId) {
      _null2 = null;
      obj = PlayableAnalytics;
      const obj2 = { event: AnalyticEvents.AD_PLAYABLE_LOAD_ENDED, properties: null };
      const obj3 = {
        load_attempt_id: _null2.iframeId,
        result: PlayableTypes.PlayableLoadResult.CLOSED_BEFORE_LOAD,
        duration_ms: null,
      };
      const _Date = Date;
      ({ playableId, impressionId } = _null2);
      obj3.duration_ms = Date.now() - _null2.startedAt;
      obj2.properties = obj3;
      obj.trackPlayableEvent(playableId, impressionId, obj2);
    }
    let applicationId1;
    if (_null != null) {
      applicationId1 = _null.playable.applicationId;
    }
    let tmp3 = applicationId1 === applicationId;
    if (tmp3) {
      tmp3 = frameId === closure_1_11(applicationId, application_id);
    }
    if (tmp3) {
      _null = null;
    }
    if (null != obj) {
      if (obj.frameId === frameId) {
        const playedMs = playableStore.getPlayedMs(obj.playable.id);
        const obj5 = { event: AnalyticEvents.AD_PLAYABLE_CLOSED, properties: null };
        const obj6 = {
          elapsed_ms: playedMs,
          threshold_met: obj.rewardReached,
          reward_timer_seconds: obj.playable.rewardTimerSeconds,
        };
        obj5.properties = obj6;
        PlayableAnalytics.trackPlayableEvent(obj.playable.id, obj.impressionId, obj5);
        obj = null;
      }
    }
    return false;
  },
  PLAYABLE_REWARD_TIMER_COMPLETE: function handlePlayableRewardTimerComplete(playableId) {
    playableId = playableId.playableId;
    if (null != obj) {
      if (obj.playable.id === playableId) {
        if (!obj.rewardReached) {
          obj = {};
          const merged = Object.assign(obj);
          obj.rewardReached = true;
          const _Math = Math;
          const bound = Math.min(1, playableStore.getPlayedMs(playableId) / c13);
          const obj3 = { event: AnalyticEvents.AD_PLAYABLE_PROGRESSED, properties: null };
          const obj4 = {
            progress: bound,
            threshold_met: obj.rewardReached,
            reward_timer_seconds: obj.playable.rewardTimerSeconds,
          };
          obj3.properties = obj4;
          PlayableAnalytics.trackPlayableEvent(obj.playable.id, obj.impressionId, obj3);
        }
      }
    }
    return false;
  },
  PLAYABLE_ENGAGED: function handlePlayableEngaged(frameId) {
    frameId = undefined;
    if (obj != null) {
      frameId = obj.frameId;
    }
    if (frameId === frameId.frameId) {
      if (null != obj.startedAt) {
        if (!obj.hasEngaged) {
          obj = {};
          const merged = Object.assign(obj);
          obj.hasEngaged = true;
          const playedMs = playableStore.getPlayedMs(obj.playable.id);
          const obj3 = { event: AnalyticEvents.AD_PLAYABLE_ENGAGED, properties: null };
          const obj4 = { elapsed_ms: playedMs };
          obj3.properties = obj4;
          PlayableAnalytics.trackPlayableEvent(obj.playable.id, obj.impressionId, obj3);
        }
      }
    }
    return false;
  },
  PLAYABLE_COMPLETION_REACHED: function handlePlayableCompletionReached(arg0) {
    if (null != obj) {
      if (obj.playable.id === tmp) {
        if (!obj.completionReached) {
          obj = {};
          const merged = Object.assign(obj);
          obj.completionReached = true;
          const obj3 = { event: AnalyticEvents.AD_PLAYABLE_PROGRESSED, properties: null };
          const obj4 = {
            progress: 1,
            threshold_met: obj.rewardReached,
            reward_timer_seconds: obj.playable.rewardTimerSeconds,
          };
          obj3.properties = obj4;
          PlayableAnalytics.trackPlayableEvent(obj.playable.id, obj.impressionId, obj3);
        }
      }
    }
    return false;
  },
  PLAYABLE_REWARD_CLAIM_SUCCESS: function handleClaimPlayableRewardSuccess(playableId) {
    set = new Set(set);
    set.add(playableId.playableId);
  },
  QUESTS_FETCH_QUEST_TO_DELIVER_SUCCESS: function handleFetchQuestToDeliverSuccess(creative) {
    creative = creative.creative;
    let type;
    if (creative != null) {
      type = creative.type;
    }
    if (type === AdCreativeType.AdCreativeType.PLAYABLE) {
      if (set.has(creative.playable.id)) {
        const _Set = Set;
        set = new Set(set);
        set.delete(creative.playable.id);
      }
    }
    return false;
  },
  APP_STATE_UPDATE: function handleVisibilityChange() {
    let tmp = null != obj;
    if (tmp) {
      tmp = pauseOrResumeTimer(obj);
    }
    return tmp;
  },
  PLAYABLE_TIMER_PAUSE: function handleTimerPause(reason) {
    reason = reason.reason;
    let frameId;
    if (obj != null) {
      frameId = obj.frameId;
    }
    if (frameId === reason.frameId) {
      const pauseReasons = obj.pauseReasons;
      if (!pauseReasons.has(reason)) {
        const _Set = Set;
        set = new Set(obj.pauseReasons);
        set.add(reason);
        obj = {};
        const merged = Object.assign(obj);
        obj.pauseReasons = set;
        pauseOrResumeTimer(obj);
        return true;
      }
    }
    return false;
  },
  PLAYABLE_TIMER_RESUME: function handleTimerResume(reason) {
    reason = reason.reason;
    let frameId;
    if (obj != null) {
      frameId = obj.frameId;
    }
    if (frameId === reason.frameId) {
      const pauseReasons = obj.pauseReasons;
      if (pauseReasons.has(reason)) {
        const _Set = Set;
        set = new Set(obj.pauseReasons);
        set.delete(reason);
        obj = {};
        const merged = Object.assign(obj);
        obj.pauseReasons = set;
        pauseOrResumeTimer(obj);
        return true;
      }
    }
    return false;
  },
};
const playableStore = new PlayableStore(DispatcherDefault, obj);
const size = fn(2);
let result = size.fileFinishedImporting("modules/quests/native/PlayableStore.tsx");

export default playableStore;
export const PLAYABLE_COMPLETION_MS = 30000;
