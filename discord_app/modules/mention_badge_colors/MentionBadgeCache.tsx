// discord_app/modules/mention_badge_colors/MentionBadgeCache.tsx
import _slicedToArray from "../../../_runtime/metro/00032__.js";

const size = fn(2);
let result = size.fileFinishedImporting("modules/mention_badge_colors/MentionBadgeCache.tsx");
class MentionBadgeCache {
  constructor() {
    merged = Object.assign({ channels: null, recentByChannel: null });
    map = new Map();
    merged[0] = map;
    map1 = new Map();
    merged[1] = map1;
    return merged;
  }
}
const prototype = MentionBadgeCache.prototype;
prototype["recentFor"] = function recentFor(arg0, mentions) {
  let self = this;
  if (mentions !== this.recent) {
    const _Map2 = Map;
    const map = new Map();
    items = mentions;
    if (mentions == null) {
      items = [];
    }
    for (const item10009 of items) {
      let items1 = map.get(item10009.channel_id);
      if (items1 == null) {
        items1 = [];
      }
      let arr = items1.push(item10009);
      let result = map.set(item10009.channel_id, items1);
      continue;
    }
    const _Map = Map;
    const map1 = new Map(map);
    function _loop() {
      const recentByChannel = self.recentByChannel;
      value = recentByChannel.get(closure_1_2);
      self = value;
      length = undefined;
      if (value != null) {
        length = value.length;
      }
      if (tmp3) {
        const result = map1.set(closure_1_2, value);
      }
      tmp3 = length === length.length && length.every((item, index) => item === value[index]);
    }
    const tmp13 = map[Symbol.iterator]();
    while (tmp13 !== undefined) {
      let tmp18 = _slicedToArray(tmp15, 2);
      [closure_2, closure_3] = tmp18;
      let _loopResult = _loop();
      continue;
    }
    self.recent = mentions;
    self.recentByChannel = map1;
  }
  let recentByChannel = self.recentByChannel;
  return recentByChannel.get(arg0);
};
prototype["get"] = function get(arg0, inputs, fn) {
  const channels = this.channels;
  const iter = channels.get(arg0);
  let length;
  if (iter != null) {
    length = iter.inputs.length;
  }
  if (length === inputs.length) {
    if (inputs.every((item, index) => Object.is(item, iter.inputs[index]))) {
      return iter.value;
    }
  }
  const tmp2 = fn();
  const channels2 = this.channels;
  const result = channels2.set(arg0, { inputs, value: tmp2 });
  return tmp2;
};
prototype["delete"] = function delete(arg0) {
  const channels = this.channels;
  channels.delete(arg0);
};
prototype["clear"] = function clear() {
  const channels = this.channels;
  channels.clear();
  this.recent = undefined;
  const recentByChannel = this.recentByChannel;
  recentByChannel.clear();
};

export { MentionBadgeCache };