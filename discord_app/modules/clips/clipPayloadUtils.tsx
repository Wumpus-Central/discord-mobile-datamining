// discord_app/modules/clips/clipPayloadUtils.tsx
import AnalyticsUtilsDefault from "../../utils/AnalyticsUtils.tsx";
import ClipsSpeakerVolume from "ClipsSpeakerVolume.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";

const require = globalThis.__r;

require = fn;
function getClipAbsoluteTrimWindow(decision) {
  decision = decision.decision;
  let timestamp;
  if (decision != null) {
    timestamp = decision.timestamp;
  }
  if (null != timestamp) {
    const editMetadata = decision.editMetadata;
    let num;
    if (editMetadata != null) {
      num = editMetadata.start;
    }
    if (num == null) {
      num = 0;
    }
    const bound = Math.max(0, Math.min(decision.length, 1000 * num));
    const editMetadata2 = decision.editMetadata;
    let end;
    if (editMetadata2 != null) {
      end = editMetadata2.end;
    }
    if (end == null) {
      end = decision.length / 1000;
    }
    const diff = decision.decision.timestamp - decision.length;
    obj = { absoluteStart: diff + bound, absoluteEnd: diff + Math.max(bound, Math.min(decision.length, 1000 * end)) };
    return obj;
  }
}
function isVoiceSpeaking(speakingFlags) {
  return (speakingFlags & SpeakingFlags.VOICE) === SpeakingFlags.VOICE;
}
function getClipSpeakingEvents(editMetadata) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  items = [];
  const tmp = getClipAbsoluteTrimWindow(editMetadata);
  if (null != tmp) {
    editMetadata = editMetadata.editMetadata;
    let voiceAudio;
    if (editMetadata != null) {
      voiceAudio = editMetadata.voiceAudio;
    }
    if (false !== voiceAudio) {
      ({ absoluteStart, absoluteEnd } = tmp);
      const timeline = editMetadata.timeline;
      const sorted = timeline
        .flatMap((signal) => {
          signal = signal.signal;
          if (signal.type === constants.SPEAKING) {
            const userId = signal.userId;
            const editMetadata2 = editMetadata.editMetadata;
            let hasItem;
            if (editMetadata2 != null) {
              const mutedSpeakerIds = editMetadata2.mutedSpeakerIds;
              if (mutedSpeakerIds != null) {
                hasItem = mutedSpeakerIds.includes(userId);
              }
            }
            let tmp3 = true === hasItem;
            if (!tmp3) {
              editMetadata = editMetadata.editMetadata;
              let speakerVolumes;
              if (editMetadata != null) {
                speakerVolumes = editMetadata.speakerVolumes;
              }
              tmp3 = 0 === ClipsSpeakerVolume.sanitizeSpeakerVolumes(speakerVolumes)[userId];
            }
            if (!tmp3) {
              obj2 = { timestamp: tmp, signal };
              items = [obj2];
            }
            return items;
          }
          items = [];
        })
        .sort((timestamp, timestamp2) => timestamp.timestamp - timestamp2.timestamp);
      const _Map = Map;
      const map = new Map();
      let num3 = 0;
      if (0 < sorted.length) {
        let num2 = 0;
        num3 = 0;
        if (sorted[0].timestamp < absoluteStart) {
          let signal = sorted[num2].signal;
          const result = map.set(signal.userId, isVoiceSpeaking(signal.speakingFlags));
          const sum = num2 + 1;
          num3 = sum;
          while (sum < sorted.length) {
            num2 = sum;
            num3 = sum;
            if (sorted[sum].timestamp >= absoluteStart) {
              break;
            }
          }
        }
      }
      const tmp7 = map[Symbol.iterator]();
      while (tmp7 !== undefined) {
        let tmp12 = _slicedToArray(tmp9, 2);
        [tmp13, tmp14] = tmp12;
        let tmp15 = tmp14;
        if (!tmp14) {
          tmp14 = flag;
        }
        if (tmp14) {
          let speaking = { user_id: tmp13, speaking_flags: null };
          let num5 = 0;
          if (tmp15) {
            num5 = SpeakingFlags.VOICE;
          }
          obj2 = { timestamp_ms: 0, speaking: null };
          speaking.speaking_flags = num5;
          obj2.speaking = speaking;
          let arr = items.push(obj2);
        }
        continue;
      }
      if (num3 < sorted.length) {
        if (sorted[num3].timestamp <= absoluteEnd) {
          while (true) {
            let tmp20 = sorted[num3];
            let signal2 = tmp20.signal;
            let tmp22 = isVoiceSpeaking(signal2.speakingFlags);
            let flag3 = map.get(signal2.userId);
            if (flag3 == null) {
              flag3 = false;
            }
            if (flag3 !== tmp22) {
              let result1 = map.set(signal2.userId, tmp22);
              let obj3 = { timestamp_ms: null, speaking: null };
              let _Math = Math;
              obj3.timestamp_ms = Math.round(tmp20.timestamp - absoluteStart);
              let obj5 = { user_id: null, speaking_flags: null };
              ({ userId: obj4.user_id, speakingFlags: obj4.speaking_flags } = signal2);
              obj3.speaking = obj5;
              let arr2 = items.push(obj3);
            }
            let sum1 = num3 + 1;
            if (sum1 >= sorted.length) {
              break;
            } else {
              num3 = sum1;
              if (sorted[sum1].timestamp > absoluteEnd) {
                break;
              }
            }
          }
        }
      }
      return items;
    }
  }
  return items;
}
const ClipsConstants = fn(6574);
({
  CLIPS_MAX_PARTICIPANTS: closure_4,
  CLIPS_MAX_TIMELINE_EVENTS: hasOwnProperty,
  ClipSignalTypes: closure_6,
  GameEventType: metroImportDefault,
  CLIP_RUNTIME: closure_8,
} = ClipsConstants);
const AnalyticEvents = fn(1071).AnalyticEvents;
const SpeakingFlags = fn(5451).SpeakingFlags;
const ServerClipGameEventType = {
  UNKNOWN: 0,
  [0]: "UNKNOWN",
  KILL: 1,
  [1]: "KILL",
  MULTIKILL: 2,
  [2]: "MULTIKILL",
  DEATH: 3,
  [3]: "DEATH",
};
let obj2 = { UNKNOWN: 0, [0]: "UNKNOWN", LAUGHTER: 1, [1]: "LAUGHTER", SHOUTING: 2, [2]: "SHOUTING" };
const size = fn(2);
let result = size.fileFinishedImporting("modules/clips/clipPayloadUtils.tsx");

export function getClipTrimWindow(editMetadata) {
  editMetadata = editMetadata.editMetadata;
  let num;
  if (editMetadata != null) {
    num = editMetadata.start;
  }
  if (num == null) {
    num = 0;
  }
  const bound = Math.max(0, Math.min(editMetadata.length, 1000 * num));
  obj = { start: bound, end: null };
  const editMetadata2 = editMetadata.editMetadata;
  let end;
  if (editMetadata2 != null) {
    end = editMetadata2.end;
  }
  if (end == null) {
    end = editMetadata.length / 1000;
  }
  obj.end = Math.max(bound, Math.min(editMetadata.length, 1000 * end));
  return obj;
}
export { getClipAbsoluteTrimWindow };
export function getClipCreatedAt(createdAt) {
  return new Date(createdAt).toISOString();
}
export function getClipSyncTimestamp(clip) {
  if (null != clip.syncTimestamp) {
    const editMetadata = clip.editMetadata;
    let end;
    if (editMetadata != null) {
      end = editMetadata.end;
    }
    if (null != end) {
      let length = 1000 * clip.editMetadata.end;
    } else {
      length = clip.length;
    }
    const _Date = Date;
    const date = new Date(clip.syncTimestamp - (clip.length - length));
    return date.toISOString();
  }
}
export function getClipParticipantIds(clip) {
  _require = clip;
  const tmp = getClipAbsoluteTrimWindow(clip);
  let editMetadata = clip.editMetadata;
  let soundboardAudio;
  if (editMetadata != null) {
    soundboardAudio = editMetadata.soundboardAudio;
  }
  if (false !== soundboardAudio) {
    if (null != tmp) {
      const soundboardActivity = require("ClipsEventTracker").getSoundboardActivity(
        clip.timeline,
        tmp.absoluteStart,
        tmp.absoluteEnd,
      );
      let flatMapResult = soundboardActivity.flatMap((soundboardUserIds) => soundboardUserIds.soundboardUserIds);
      obj = require("ClipsEventTracker");
    }
    const users = clip.users;
    const found = users.filter((item) => {
      editMetadata = editMetadata.editMetadata;
      let hasItem;
      if (editMetadata != null) {
        const mutedSpeakerIds = editMetadata.mutedSpeakerIds;
        if (mutedSpeakerIds != null) {
          hasItem = mutedSpeakerIds.includes(item);
        }
      }
      let tmp3 = true === hasItem;
      if (!tmp3) {
        const editMetadata2 = editMetadata.editMetadata;
        let speakerVolumes;
        if (editMetadata2 != null) {
          speakerVolumes = editMetadata2.speakerVolumes;
        }
        tmp3 = 0 === ClipsSpeakerVolume.sanitizeSpeakerVolumes(speakerVolumes)[item];
      }
      let hasItem1 = !tmp3;
      if (tmp3) {
        hasItem1 = set.has(item);
      }
      return hasItem1;
    });
    return found.slice(0, closure_4);
  }
  flatMapResult = [];
}
export { ServerClipGameEventType };
export const ServerClipEmotionType = obj2;
export { isVoiceSpeaking };
export { getClipSpeakingEvents };
export function getClipEventsTimeline(clip) {
  _require = clip;
  const tmp = getClipAbsoluteTrimWindow(clip);
  if (null != tmp) {
    const timeline1 = clip.timeline;
    let num;
    if (timeline1 != null) {
      num = timeline1.length;
    }
    if (num == null) {
      num = 0;
    }
    if (0 === num) {
      const audioEvents = clip.audioEvents;
      let num3;
      if (audioEvents != null) {
        num3 = audioEvents.length;
      }
      if (num3 == null) {
        num3 = 0;
      }
    }
    ({ absoluteStart, absoluteEnd } = tmp);
    let editMetadata = clip.editMetadata;
    let voiceAudio;
    if (editMetadata != null) {
      voiceAudio = editMetadata.voiceAudio;
    }
    if (false !== voiceAudio) {
      let audioEvents1 = clip.audioEvents;
      if (audioEvents1 == null) {
        audioEvents1 = [];
      }
      items = audioEvents1;
    } else {
      items = [];
    }
    const arr5 = getClipSpeakingEvents(clip);
    let editMetadata2 = clip.editMetadata;
    let soundboardAudio;
    if (editMetadata2 != null) {
      soundboardAudio = editMetadata2.soundboardAudio;
    }
    if (false !== soundboardAudio) {
      const timeline2 = clip.timeline;
      const found = timeline2.filter((signal) => signal.signal.type === constants.SOUNDBOARD);
      if (found.length > 0) {
        const timeline3 = clip.timeline;
        const items1 = [];
        HermesBuiltin.arraySpread(
          found,
          HermesBuiltin.arraySpread(
            timeline3.filter((signal) => {
              editMetadata = editMetadata.editMetadata;
              let voiceAudio;
              if (editMetadata != null) {
                voiceAudio = editMetadata.voiceAudio;
              }
              let tmp3 = false !== voiceAudio;
              if (tmp3) {
                tmp3 = signal.signal.type === constants.SPEAKING;
              }
              if (tmp3) {
                const userId = signal.signal.userId;
                const editMetadata2 = tmp.editMetadata;
                let hasItem;
                if (editMetadata2 != null) {
                  const mutedSpeakerIds = editMetadata2.mutedSpeakerIds;
                  if (mutedSpeakerIds != null) {
                    hasItem = mutedSpeakerIds.includes(userId);
                  }
                }
                let tmp6 = true === hasItem;
                if (!tmp6) {
                  const editMetadata3 = tmp.editMetadata;
                  let speakerVolumes;
                  if (editMetadata3 != null) {
                    speakerVolumes = editMetadata3.speakerVolumes;
                  }
                  tmp6 = 0 === ClipsSpeakerVolume.sanitizeSpeakerVolumes(speakerVolumes)[userId];
                }
                tmp3 = !tmp6;
              }
              return tmp3;
            }),
            0,
          ),
        );
        arr5.length = 0;
        const _Set3 = Set;
        set = new Set();
        const soundboardActivity = require("ClipsEventTracker").getSoundboardActivity(
          items1,
          absoluteStart,
          absoluteEnd,
        );
        for (const item10033 of soundboardActivity) {
          ({ timestamp, soundboardUserIds } = item10033);
          let _Set = Set;
          let items2 = [];
          let arraySpreadResult3 = HermesBuiltin.arraySpread(
            soundboardUserIds,
            HermesBuiltin.arraySpread(item10033.speakingUserIds, 0),
          );
          let tmp10 = new.target;
          let tmp11 = new.target;
          let set1 = new Set(items2);
          let tmp14 = set1;
          obj = set1;
          let _Set2 = Set;
          let items3 = [];
          let arraySpreadResult4 = HermesBuiltin.arraySpread(set1, HermesBuiltin.arraySpread(set, 0));
          let tmp20 = new.target;
          let tmp21 = new.target;
          let set2 = new Set(items3);
          for (const item10068 of set2) {
            let hasItem = set.has(item10068);
            if (hasItem === obj.has(item10068)) {
              continue;
            } else {
              obj2 = { timestamp_ms: null, speaking: null };
              let _Math = Math;
              obj2.timestamp_ms = Math.round(timestamp - absoluteStart);
              let obj3 = { user_id: item10068, speaking_flags: null };
              if (obj.has(item10068)) {
                let NONE = SpeakingFlags.VOICE;
              } else {
                NONE = SpeakingFlags.NONE;
              }
              obj3.speaking_flags = NONE;
              obj2.speaking = obj3;
              obj2 = arr5.push(obj2);
            }
          }
          set = tmp14;
          continue;
        }
        const obj11 = require("ClipsEventTracker");
      }
    }
    const timeline = clip.timeline;
    const iter = timeline[Symbol.iterator]();
    const nextResult = iter.next();
    while (iter !== undefined) {
      let tmp39 = nextResult;
      if (nextResult.signal.type !== constants.GAME_EVENT) {
        continue;
      } else {
        if (tmp39.timestamp >= absoluteStart) {
          if (tmp39.timestamp <= absoluteEnd) {
            let arr = obj;
            let MULTIKILL = obj.UNKNOWN;
            let eventType = tmp39.signal.eventType;
            if (constants2.KILL === eventType) {
              MULTIKILL = arr.KILL;
              let obj4 = { timestamp_ms: null, game: null };
              let _Math2 = Math;
              obj4.timestamp_ms = Math.round(tmp39.timestamp - absoluteStart);
              let obj5 = { type: null, event_name: null };
              obj5.type = MULTIKILL;
              obj5.event_name = tmp39.signal.eventName;
              obj4.game = obj5;
              arr = arr5.push(obj4);
            } else if (constants2.MULTIKILL !== eventType) {
              if (constants2.DEATH === eventType) {
                MULTIKILL = arr.DEATH;
              }
            }
            MULTIKILL = arr.MULTIKILL;
          }
        }
        continue;
      }
      continue;
    }
    for (const item10126 of items) {
      let tmp47 = item10126.peakMs < absoluteStart;
      if (!tmp47) {
        tmp47 = item10126.peakMs >= absoluteEnd;
      }
      if (tmp47) {
        continue;
      } else {
        let obj6 = { timestamp_ms: null, emotion: null };
        let _Math3 = Math;
        obj6.timestamp_ms = Math.round(item10126.peakMs - absoluteStart);
        if (item10126.type === constants.LAUGHTER) {
          let SHOUTING = obj2.LAUGHTER;
        } else {
          SHOUTING = obj2.SHOUTING;
        }
        let obj7 = { type: SHOUTING };
        obj6.emotion = obj7;
        obj6 = arr5.push(obj6);
      }
    }
    const sorted = arr5.sort((timestamp_ms, timestamp_ms2) => timestamp_ms.timestamp_ms - timestamp_ms2.timestamp_ms);
    const substr = arr5.slice(0, closure_5);
    if (substr.length !== arr5.length) {
      const obj8 = { clip_uuid: clip.id, clip_event_timeline_size: arr5.length, clip_runtime };
      AnalyticsUtilsDefault.track(AnalyticEvents.CLIP_TIMELINE_TRIMMED, obj8);
    }
    let tmp60;
    if (substr.length > 0) {
      tmp60 = substr;
    }
    return tmp60;
  }
}
