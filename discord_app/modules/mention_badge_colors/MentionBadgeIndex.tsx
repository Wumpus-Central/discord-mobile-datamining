// === Module 15698: MentionBadgeIndex ===

// Module 15698 (MentionBadgeIndex)
import MentionBadgeKind from "MentionBadgeKind" /* 15699 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/mention_badge_colors/MentionBadgeIndex.tsx");
class MentionBadgeIndex {
  constructor() {
    merged = Object.assign({ channels: null, guilds: null });
    map = new Map();
    merged[0] = map;
    map1 = new Map();
    merged[1] = map1;
    return merged;
  }
}
const prototype = MentionBadgeIndex.prototype;
prototype["set"] = function set(arg0, guildId) {
  const self = this;
  const channels = this.channels;
  value = channels.get(arg0);
  guildId = undefined;
  if (value != null) {
    guildId = value.guildId;
  }
  if (guildId === guildId.guildId) {
    if (value.kind === guildId.kind) {
      return false;
    }
  }
  self.delete(arg0);
  const channels2 = self.channels;
  const result = channels2.set(arg0, guildId);
  if (null != guildId.guildId) {
    const guilds = self.guilds;
    let value2 = guilds.get(guildId.guildId);
    if (value2 == null) {
      const _Map = Map;
      value2 = new Map();
    }
    const result1 = value2.set(arg0, guildId.kind);
    const guilds2 = self.guilds;
    const result2 = guilds2.set(guildId.guildId, value2);
  }
  return true;
};
prototype["delete"] = function delete(arg0) {
  const self = this;
  const channels = this.channels;
  value = channels.get(arg0);
  if (null == value) {
    return false;
  } else {
    const channels2 = self.channels;
    channels2.delete(arg0);
    if (null != value.guildId) {
      const guilds = self.guilds;
      const value2 = guilds.get(value.guildId);
      if (value2 != null) {
        value2.delete(arg0);
      }
      let size;
      if (value2 != null) {
        size = value2.size;
      }
      if (0 === size) {
        const guilds2 = self.guilds;
        guilds2.delete(value.guildId);
      }
    }
    return true;
  }
};
prototype["clear"] = function clear() {
  const channels = this.channels;
  channels.clear();
  const guilds = this.guilds;
  guilds.clear();
  return this.channels.size > 0;
};
prototype["keys"] = function keys() {
  const channels = this.channels;
  return channels.keys();
};
prototype["getChannel"] = function getChannel(arg0) {
  const channels = this.channels;
  value = channels.get(arg0);
  let kind;
  if (value != null) {
    kind = value.kind;
  }
  if (kind == null) {
    kind = MentionBadgeKind.MentionBadgeKind.UNKNOWN;
  }
  return kind;
};
prototype["getGuilds"] = function getGuilds(arr) {
  const self = this;
  return MentionBadgeKind.combineMentionBadgeKinds(arr.flatMap((item) => {
    const guilds = self.guilds;
    value = guilds.get(item);
    let items1;
    if (value != null) {
      items1 = value.values();
    }
    if (items1 == null) {
      items1 = [];
    }
    items = [...items1];
    return items;
  }));
};

export { MentionBadgeIndex };