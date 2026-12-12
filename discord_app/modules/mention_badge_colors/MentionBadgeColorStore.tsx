// discord_app/modules/mention_badge_colors/MentionBadgeColorStore.tsx
import initializeDefault from "../../../discord_common/js/packages/flux/index.tsx";
import DispatcherDefault from "../../Dispatcher.tsx";
import UserSettings from "../user_settings/UserSettings.tsx";
import MentionBadgeColorsExperiment from "MentionBadgeColorsExperiment.tsx";
import RecentMentionsStore from "../inbox/RecentMentionsStore.tsx";
import ChannelStore from "../../stores/ChannelStore.tsx";
import GuildMemberStore from "../../stores/GuildMemberStore.tsx";
import GuildReadStateStore from "../../stores/GuildReadStateStore.tsx";
import MessageStore from "../../stores/MessageStore.tsx";
import ReadStateStore from "../../stores/ReadStateStore.tsx";
import RelationshipStore from "../../stores/RelationshipStore.tsx";
import UserGuildSettingsStore from "../../stores/UserGuildSettingsStore.tsx";
import UserStore from "../../stores/UserStore.tsx";

require = fn;
function updateChannel(arg0) {
  if (0 === ReadStateStore.getMentionCount(arg0)) {
    mentionBadgeCache.delete(arg0);
    let deleteResult1 = mentionBadgeIndex.delete(arg0);
  } else {
    const channel = ChannelStore.getChannel(arg0);
    let guildId;
    if (channel != null) {
      guildId = channel.getGuildId();
    }
    if (guildId == null) {
      guildId = null;
    }
    let obj2 = { guildId, kind: null };
    _require = arg0;
    const isMentionLowImportance = obj.getIsMentionLowImportance(arg0);
    const currentUser = UserStore.getCurrentUser();
    if (null == currentUser) {
      const MentionBadgeKind = require("MentionBadgeKind").MentionBadgeKind;
    } else {
      const channel1 = obj3.getChannel(arg0);
      let guildId1;
      if (channel1 != null) {
        guildId1 = channel1.getGuildId();
      }
      let tmp6;
      if (null != guildId1) {
        const selfMember = result1.getSelfMember(guildId1);
        let roles;
        if (selfMember != null) {
          roles = selfMember.roles;
        }
        tmp6 = roles;
      }
      roles = tmp6;
      const result = UserGuildSettingsStore.isSuppressEveryoneEnabled(guildId1);
      ChannelStore = result;
      result1 = UserGuildSettingsStore.isSuppressRolesEnabled(guildId1);
      const ackMessageIdResult = obj.ackMessageId(arg0);
      GuildReadStateStore = ackMessageIdResult;
      messages = messages.getMessages(arg0);
      const recentForResult = mentionBadgeCache.recentFor(arg0, roles.getMentions());
      ReadStateStore = recentForResult;
      items = [
        messages,
        recentForResult,
        obj.getMentionCount(arg0),
        ackMessageIdResult,
        tmp6,
        obj3.getChannel(arg0),
        isMentionLowImportance,
        result,
        result1,
      ];
      obj2.kind = mentionBadgeCache.get(arg0, items, () => {
        items = [...messages.toArray()];
        let items1 = closure_8;
        if (closure_8 == null) {
          items1 = [];
        }
        HermesBuiltin.arraySpread(items1, tmp2);
        const found = items.filter((channel_id) => {
          let tmp = channel_id.channel_id === set;
          if (tmp) {
            tmp = channel_id.author.id !== id.id;
          }
          if (tmp) {
            let tmp5 = null == closure_1_6;
            if (!tmp5) {
              tmp5 = isMentionLowImportance(currentUser[12]).compare(channel_id.id, tmp3) > 0;
              const obj = isMentionLowImportance(currentUser[12]);
            }
            tmp = tmp5;
          }
          if (tmp) {
            tmp = shouldBadgeMessage(channel_id, id);
          }
          return tmp;
        });
        const map = new Map(
          found.map((id) => {
            items = [id.id, id];
            return items;
          }),
        );
        let num = 0;
        if (isMentionLowImportance) {
          num = 1;
        }
        let obj = {
          lowImportance: num,
          unknown: Math.max(0, recentForResult.getMentionCount(new Set(roles)) - map.size),
        };
        const values = map.values();
        const iter = values[Symbol.iterator]();
        const nextResult = iter.next();
        while (iter !== undefined) {
          let tmp6 = nextResult;
          let obj3 = closure_0(currentUser[11]);
          let mentions = nextResult.mentions;
          let num2 = 0;
          if (mentions.includes(currentUser.id)) {
            num2 = 1;
          }
          let obj2 = { direct: num2, everyone: null, role: null };
          let num3 = 0;
          if (tmp6.mentionEveryone) {
            num3 = 0;
            if (!closure_4) {
              num3 = 1;
            }
          }
          obj2.everyone = num3;
          let num4 = 0;
          if (!result1) {
            let mentionRoles = tmp6.mentionRoles;
            num4 = 0;
            if (mentionRoles.some((item) => set.has(item))) {
              num4 = 1;
            }
          }
          obj2.role = num4;
          let mentionBadgeKind = obj3.getMentionBadgeKind(obj2);
          let num5 = obj[mentionBadgeKind];
          if (num5 == null) {
            num5 = 0;
          }
          obj[mentionBadgeKind] = num5 + 1;
          continue;
        }
        set = new Set(roles);
        return closure_0(currentUser[11]).getMentionBadgeKind(obj);
      });
      deleteResult1 = mentionBadgeIndex.set(arg0, obj2);
    }
  }
  return deleteResult1;
}
function scan() {
  const storeChangeSentinel = GuildReadStateStore.getStoreChangeSentinel();
  const mentions = RecentMentionsStore.getMentions();
  let flag = false;
  items = [...mentionBadgeIndex.keys(), ...ReadStateStore.getMentionChannelIds()];
  for (const item10031 of set) {
    let tmp3 = updateChannel(item10031);
    if (!tmp3) {
      tmp3 = flag;
    }
    flag = tmp3;
    continue;
  }
  return flag;
}
function reset() {
  c15 = false;
  c16 = null;
  c17 = null;
  mentionBadgeIndex.clear();
  mentionBadgeCache.clear();
  return c15;
}
function rebuild() {
  let tmp = c15;
  if (tmp) {
    let tmp4 = c16 !== GuildReadStateStore.getStoreChangeSentinel();
    if (!tmp4) {
      tmp4 = c17 !== RecentMentionsStore.getMentions();
    }
    if (!tmp4) {
      tmp = tmp4;
    } else {
      const EnableContextualMentionBadgeColors = UserSettings.EnableContextualMentionBadgeColors;
      let enabled = EnableContextualMentionBadgeColors.getSetting();
      if (enabled) {
        enabled = MentionBadgeColorsExperiment.getMentionBadgeColorsConfig("mention_badge_color_store").enabled;
        const tmp7Result = MentionBadgeColorsExperiment;
      }
      if (enabled) {
        let flag = scan();
      } else {
        flag = false;
        c15 = false;
        c16 = null;
        c17 = null;
        mentionBadgeIndex.clear();
        mentionBadgeCache.clear();
      }
    }
  }
  return tmp;
}
const shouldBadgeMessage = fn(5432).shouldBadgeMessage;
const mentionBadgeIndex = new fn(15698).MentionBadgeIndex();
const mentionBadgeCache = new fn(15700).MentionBadgeCache();
let c15 = false;
let c16 = null;
let c17 = null;
const Store = initializeDefault.Store;
class MentionBadgeColorStore extends Store {}
const prototype = MentionBadgeColorStore.prototype;
prototype["initialize"] = function initialize() {
  this.waitFor(
    ChannelStore,
    GuildMemberStore,
    GuildReadStateStore,
    MessageStore,
    ReadStateStore,
    RecentMentionsStore,
    RelationshipStore,
    UserGuildSettingsStore,
    UserStore,
  );
  items = [GuildReadStateStore, ReadStateStore, RecentMentionsStore];
  this.syncWith(items, rebuild);
};
prototype["getChannelKind"] = function getChannelKind(arg0) {
  if (!c15) {
    c15 = true;
    scan();
  }
  return mentionBadgeIndex.getChannel(arg0);
};
prototype["getGuildsKind"] = function getGuildsKind(arg0) {
  if (!c15) {
    c15 = true;
    scan();
  }
  return mentionBadgeIndex.getGuilds(arg0);
};
MentionBadgeColorStore.displayName = "MentionBadgeColorStore";
const mentionBadgeColorStore = new MentionBadgeColorStore(DispatcherDefault, { CONNECTION_OPEN: reset, LOGOUT: reset });
const size = fn(2);
let result = size.fileFinishedImporting("modules/mention_badge_colors/MentionBadgeColorStore.tsx");

export default mentionBadgeColorStore;
