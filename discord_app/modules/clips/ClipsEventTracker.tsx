// discord_app/modules/clips/ClipsEventTracker.tsx
import Constants from "../../../discord_common/js/packages/media-engine/Constants.tsx";
import ClipsConstants from "ClipsConstants.tsx";
import size from "../../../_runtime/metro/00002__.js";

const ClipSignalTypes = ClipsConstants.ClipSignalTypes;
const SpeakingFlags = Constants.SpeakingFlags;
let closure_2 = { speakingUserIds: [], activeSoundboards: [] };
let EventTracker;
class EventTracker {
  constructor(arg0) {
    obj = Object.create(new.target.prototype);
    obj.timeline = [];
    map = new Map();
    obj.userSpeakingStates = map;
    map1 = new Map();
    obj.activeSoundboards = map1;
    map2 = new Map();
    obj.soundboardPlayCounts = map2;
    items = [...global];
    sorted = items.sort((timestamp, timestamp2) => timestamp.timestamp - timestamp2.timestamp);
    set = new Set();
    set1 = new Set();
    iter = sorted[Symbol.iterator]();
    while (iter !== undefined) {
      signal = iter.next().signal;
      tmp5 = signal;
      if (signal.type === ClipSignalTypes.SPEAKING) {
        tmp15 = signal;
        if (!set.has(tmp5.userId)) {
          tmp16 = signal;
          addResult = set.add(tmp5.userId);
          if (0 === tmp5.speakingFlags) {
            userSpeakingStates = obj.userSpeakingStates;
            tmp18 = signal;
            result = userSpeakingStates.set(tmp5.userId, true);
          }
        }
      } else {
        tmp33 = signal;
        tmp34 = tmp6;
        if (tmp5.type === tmp7.SOUNDBOARD) {
          tmp35 = signal;
          soundboardKey = obj.getSoundboardKey(tmp5.soundboardId, tmp5.userId);
          tmp37 = soundboardKey;
          if (!set1.has(soundboardKey)) {
            tmp8 = soundboardKey;
            addResult1 = set1.add(tmp37);
            tmp10 = signal;
            if (!tmp5.playing) {
              soundboardPlayCounts = obj.soundboardPlayCounts;
              tmp11 = soundboardKey;
              result1 = soundboardPlayCounts.set(tmp37, 1);
              activeSoundboards = obj.activeSoundboards;
              tmp13 = signal;
              result2 = activeSoundboards.set(tmp37, obj.soundboardFromSignal(tmp5));
            }
          }
        }
      }
      continue;
    }
    tmp20 = obj.userSpeakingStates.size > 0 || obj.activeSoundboards.size > 0;
    if (tmp20) {
      appendSnapshotResult = obj.appendSnapshot(0);
    }
    for (const item10096 of sorted) {
      tmp22 = item10096;
      if (item10096.signal.type === ClipSignalTypes.SPEAKING) {
        tmp29 = item10096;
        processSpeakingEventResult = obj.processSpeakingEvent(tmp22.signal);
      } else {
        tmp25 = item10096;
        tmp26 = tmp23;
        if (tmp22.signal.type !== tmp24.SOUNDBOARD) {
        } else {
          tmp27 = item10096;
          result3 = obj.processSoundboardEvent(tmp22.signal);
        }
      }
      tmp31 = item10096;
      appendSnapshotResult1 = obj.appendSnapshot(tmp22.timestamp);
      continue;
    }
    return obj;
  }
}
const prototype = EventTracker.prototype;
EventTracker["fromAttachmentTimeline"] = function fromAttachmentTimeline(arr) {
  const found = arr.filter((speaking) => null != speaking.speaking);
  return new EventTracker(
    found.map((timestamp) => {
      const obj = {
        timestamp: timestamp.timestamp_ms,
        signal: {
          type: constants.SPEAKING,
          userId: timestamp.speaking.user_id,
          speakingFlags: timestamp.speaking.speaking_flags,
        },
      };
      return obj;
    }),
  );
};
prototype["appendSnapshot"] = function appendSnapshot(timestamp) {
  const timeline = this.timeline;
  timeline.push({ timestamp, snapshot: this.getCurrentSnapshot() });
};
prototype["getSoundboardKey"] = function getSoundboardKey(soundboardId, userId) {
  return "" + soundboardId + ":" + userId;
};
prototype["soundboardFromSignal"] = function soundboardFromSignal(soundboardId) {
  return {
    soundboardId: soundboardId.soundboardId,
    name: soundboardId.name,
    userId: soundboardId.userId,
    emojiId: soundboardId.emojiId,
    emojiName: soundboardId.emojiName,
    emojiAnimated: soundboardId.emojiAnimated,
  };
};
prototype["processSpeakingEvent"] = function processSpeakingEvent(signal) {
  const userSpeakingStates = this.userSpeakingStates;
  const result = userSpeakingStates.set(
    signal.userId,
    (signal.speakingFlags & SpeakingFlags.VOICE) === SpeakingFlags.VOICE,
  );
};
prototype["processSoundboardEvent"] = function processSoundboardEvent(signal) {
  const self = this;
  const soundboardKey = this.getSoundboardKey(signal.soundboardId, signal.userId);
  const soundboardPlayCounts = this.soundboardPlayCounts;
  let num = soundboardPlayCounts.get(soundboardKey);
  if (num == null) {
    num = 0;
  }
  if (signal.playing) {
    const soundboardPlayCounts3 = self.soundboardPlayCounts;
    const result = soundboardPlayCounts3.set(soundboardKey, num + 1);
    const activeSoundboards2 = self.activeSoundboards;
    const result1 = activeSoundboards2.set(soundboardKey, self.soundboardFromSignal(signal));
  } else {
    const _Math = Math;
    const bound = Math.max(0, num - 1);
    const soundboardPlayCounts2 = self.soundboardPlayCounts;
    const result2 = soundboardPlayCounts2.set(soundboardKey, bound);
    if (0 === bound) {
      const activeSoundboards = self.activeSoundboards;
      activeSoundboards.delete(soundboardKey);
    }
  }
};
prototype["getCurrentSnapshot"] = function getCurrentSnapshot() {
  const obj = { speakingUserIds: null, activeSoundboards: null };
  const userSpeakingStates = this.userSpeakingStates;
  const found = Array.from(userSpeakingStates.entries()).filter((item) => {
    [, tmp] = item;
    return tmp;
  });
  obj.speakingUserIds = found.map((item) => {
    [tmp] = item;
    return tmp;
  });
  const activeSoundboards = this.activeSoundboards;
  obj.activeSoundboards = Array.from(activeSoundboards.values());
  return obj;
};
prototype["getEventsAtTimestamp"] = function getEventsAtTimestamp(timestamp) {
  let diff1;
  let sum;
  const self = this;
  let diff = this.timeline.length - 1;
  let num = -1;
  let num2 = -1;
  let num3 = 0;
  if (0 <= diff) {
    do {
      let _Math = Math;
      let rounded = Math.floor((num3 + diff) / 2);
      let tmp3 = num;
      sum = num3;
      if (self.timeline[rounded].timestamp <= timestamp) {
        sum = rounded + 1;
        tmp3 = rounded;
        diff1 = diff;
      } else {
        diff1 = rounded - 1;
      }
      num = tmp3;
      diff = diff1;
      num3 = sum;
      num2 = tmp3;
    } while (sum <= diff1);
  }
  if (-1 === num2) {
    let snapshot = closure_2;
  } else {
    snapshot = self.timeline[num2].snapshot;
  }
  return snapshot;
};
let result = size.fileFinishedImporting("modules/clips/ClipsEventTracker.tsx");

export { EventTracker };
export function getSoundboardActivity(items1, absoluteStart, absoluteEnd) {
  closure_0 = absoluteStart;
  closure_1 = absoluteEnd;
  let eventsAtTimestamp = new EventTracker(items1);
  items = [absoluteStart, ...items1.map((timestamp) => timestamp.timestamp)];
  items1 = [...new Set(items)];
  const found = items1.filter((item) => {
    let tmp = item >= closure_0;
    if (tmp) {
      tmp = item < closure_1;
    }
    return tmp;
  });
  const sorted = found.sort((arg0, arg1) => arg0 - arg1);
  return sorted.map((timestamp) => {
    eventsAtTimestamp = eventsAtTimestamp.getEventsAtTimestamp(timestamp);
    const obj = { timestamp, speakingUserIds: eventsAtTimestamp.speakingUserIds, soundboardUserIds: null };
    const activeSoundboards = eventsAtTimestamp.activeSoundboards;
    obj.soundboardUserIds = activeSoundboards.flatMap((userId) => {
      userId = userId.userId;
      if (null != userId) {
        items = [userId];
        let items1 = items;
      } else {
        items1 = [];
      }
      return items1;
    });
    return obj;
  });
}
