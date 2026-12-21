// discord_app/modules/messages/MessageParser.tsx
import util from "../../intl/index.native.tsx";
import UserSettings from "../user_settings/UserSettings.tsx";
import UnicodeEmojisDefault from "../emojis/UnicodeEmojis.tsx";
import EmojiUtilsDefault from "../../utils/EmojiUtils.tsx";
import UserUtilsDefault from "../../utils/UserUtils.tsx";
import NicknameUtilsDefault from "../../utils/NicknameUtils.tsx";
import useChannelName from "../channel/useChannelName.tsx";
import MarkupRulesDefault from "../markup/MarkupRules.tsx";
import MarkupTextRule2 from "../markup/MarkupTextRule.tsx";
import AutocompleteBoundaryUtils from "../channel_autocomplete/AutocompleteBoundaryUtils.tsx";
import parseContentForSuppressNotifications from "../suppress_notifications/parseContentForSuppressNotifications.tsx";
import getGuildOrPackEmojiByNameDefault from "../emojis/utils/getGuildOrPackEmojiByName.tsx";
import EmojiStore from "../emojis/EmojiStore.tsx";
import ActiveJoinedThreadsStore from "../threads/ActiveJoinedThreadsStore.tsx";
import ChannelStore from "../../stores/ChannelStore.tsx";
import GuildChannelStore from "../../stores/GuildChannelStore.tsx";
import GuildMemberStore from "../../stores/GuildMemberStore.tsx";
import GuildRoleStore from "../../stores/GuildRoleStore.tsx";
import GuildStore from "../../stores/GuildStore.tsx";
import PermissionStore from "../../stores/PermissionStore.tsx";
import RelationshipStore from "../../stores/RelationshipStore.tsx";
import StreamerModeStore from "../../stores/StreamerModeStore.tsx";
import UserStore from "../../stores/UserStore.tsx";
import t_mod from "../../../_runtime/metro/02076__.js";
import apply from "../../../_runtime/00012_apply.js";

const require = globalThis.__r;
const MarkupTextRuleDefault = MarkupTextRule2;

require = fn;
function matchPrefix(arg0, str, arr, arg3) {
  if (str[0] === arg0) {
    str = str.substring(arg0.length);
    let tmp3 = (function getPrefixLookup(arr) {
      value = weakMap.get(arr);
      if (null != value) {
        return value;
      } else {
        const obj2 = { children: null, entries: null };
        let _Map = Map;
        let map = new Map();
        obj2.children = map;
        obj2.entries = [];
        const item = arr.forEach((text) => {
          let tmp = obj2;
          const formatted = text.text.toLowerCase();
          const iter = formatted[Symbol.iterator]();
          const nextResult = iter.next();
          while (iter !== undefined) {
            let children = tmp.children;
            let tmp4 = nextResult;
            value = children.get(nextResult);
            let tmp7 = value;
            if (null == value) {
              let obj = { children: null, entries: null };
              let _Map = Map;
              let tmp8 = new.target;
              let tmp9 = new.target;
              let map = new Map();
              obj.children = map;
              obj.entries = [];
              tmp7 = obj;
              let children2 = tmp.children;
              let result = children2.set(tmp4, obj);
            }
            tmp = tmp7;
            continue;
          }
          const entries = tmp.entries;
          entries.push(text);
        });
        let result = weakMap.set(arr, obj2);
        return obj2;
      }
    })(arr);
    let formatted = str.toLowerCase();
    let obj = formatted[Symbol.iterator]();
    while (obj !== undefined) {
      let children = tmp3.children;
      value = children.get(tmp8);
      tmp3 = value;
      if (null == value) {
        obj.return();
        break;
      } else {
        let entries = tmp3.entries;
        for (const item10027 of entries) {
          let tmp15 = null == item10027;
          if (!tmp15) {
            let tmp17 = item10027.text === str;
            if (tmp17) {
              tmp17 = item10027.text !== str;
            }
            tmp15 = tmp17;
          }
          if (!tmp15) {
            let tmp20 = item10027.text !== str;
            if (tmp20) {
              tmp20 = item10027.text.length > item10027.text.length;
            }
            tmp15 = tmp20;
          }
          continue;
        }
        continue;
      }
      let tmp25;
      if (null != item10027) {
        items = [arg0 + item10027.text, item10027.id, arg3];
        tmp25 = items;
      }
      return tmp25;
    }
  }
}
function rebuild(arr, arg1, arg2, arg3) {
  closure_0 = arg1;
  closure_1 = arg2;
  closure_2 = arg3;
  content = "";
  items = [];
  const item = arr.forEach((content) => {
    (function handleEmoji(emojiContext, type, f130871) {
      if (null != f130871) {
        if ("customEmoticon" === type.type) {
          f130871(type.emoji, false);
        }
        if ("emoticon" === type.type) {
          const result = closure_1_1(5245).translateSurrogatesToInlineEmoji(type.content);
          let match = regex.exec(result);
          if (null !== match) {
            while (true) {
              if (null != match[1]) {
                if ("" !== match[1]) {
                  let byId;
                  if (emojiContext.emojiContext) {
                    emojiContext = emojiContext.emojiContext;
                    byId = emojiContext.getById(match[1]);
                  }
                  if (byId) {
                    let tmp11 = type.isShortcut || false;
                    let tmp12 = f130871(byId, tmp11);
                  }
                  match = regex.exec(result);
                  if (null === match) {
                    break;
                  }
                }
              }
              let obj2 = closure_1_1(5245);
              byId = obj2.getByName(match[2]);
            }
          }
          const obj = closure_1_1(5245);
        }
      }
    })(closure_0, content, f130871);
    if (typeof content.content === "string") {
      const type = content.type;
      if ("emoji" === type) {
        const obj3 = { position: closure_3.length, length: content.content.length, id: content.id };
        closure_4.push(obj3);
        closure_3 = closure_3 + content.content;
      } else {
        if ("codeBlock" !== type) {
          if ("inlineCode" !== type) {
            if ("mention" !== type) {
              if ("roleMention" !== type) {
                if ("gameMention" !== type) {
                  if ("channel" !== type) {
                    closure_3 = closure_3 + closure_1(content.content);
                  }
                }
              }
            }
          }
        }
        if (true === closure_0.isNotification) {
          closure_3 = closure_3 + closure_0(8726).isolate(content.content);
          let obj2 = closure_0(8726);
        } else {
          closure_3 = closure_3 + content.content;
        }
      }
    } else {
      const _Array = Array;
      if (content.content.constructor === Array) {
        const tmp24 = rebuild(content.content, closure_0, closure_1, f130871);
        const emoji = tmp24.emoji;
        for (const item10008 of emoji) {
          let obj = { position: null, length: null, id: null };
          obj.position = closure_3.length + item10008.position;
          ({ length: obj.length, id: obj.id } = item10008);
          let arr2 = closure_4.push(obj);
          continue;
        }
        closure_3 = closure_3 + tmp24.content;
      }
    }
  });
  return { content, emoji: items };
}
function createParserState(getGuildId, mentionGames) {
  let guildId;
  if (getGuildId != null) {
    guildId = getGuildId.getGuildId();
  }
  let guild = null;
  if (null != guildId) {
    guild = GuildStore.getGuild(guildId);
  }
  importDefault = PermissionStore.can(constants.MENTION_EVERYONE, getGuildId);
  let isPrivateResult;
  if (getGuildId != null) {
    isPrivateResult = getGuildId.isPrivate();
  }
  if (isPrivateResult) {
    const recipients = getGuildId.recipients;
    const mapped = recipients.map((userId) => ({ userId, nick: null }));
    const currentUser = UserStore.getCurrentUser();
    let mapped1 = mapped;
    if (null != currentUser) {
      let obj = { userId: currentUser.id, nick: null };
      mapped.push(obj);
      mapped1 = mapped;
    }
  } else if (null != guildId) {
    const members = GuildMemberStore.getMembers(guildId);
    mapped1 = members.map((userId) => ({ userId: userId.userId, nick: userId.nick }));
  } else {
    mapped1 = [];
  }
  const tmp11 = require("apply");
  const tmp11Result = require("apply")(
    mapped1.reduce((arr, userId) => {
      userId = userId.userId;
      user = user.getUser(userId);
      if (null != user) {
        const obj = { id: userId, text: user.tag };
        arr = arr.push(obj);
      }
      return arr;
    }, []),
  );
  if (null != guild) {
    let sortedRoles = GuildRoleStore.getSortedRoles(guild.id);
  } else {
    sortedRoles = [];
  }
  const tmp13 = require("apply");
  const found = require("apply")(sortedRoles).filter((mentionable) => {
    mentionable = closure_1;
    if (!closure_1) {
      mentionable = mentionable.mentionable;
    }
    return mentionable;
  });
  const mapped2 = found.map((id) => ({ id: id.id, text: id.name }));
  const tmp13Result = require("apply")(sortedRoles);
  const tmp9Result = require("apply");
  const mapped3 = require("apply")(GuildChannelStore.getTextChannelNameDisambiguations(guildId)).map((id) => ({
    id: id.id,
    text: id.name,
  }));
  if (null != guildId) {
    const tmp9Result3 = tmp9(12);
    const found1 = tmp9(12)(guildId(6171).COMMAND_SUPPORTED_CHANNEL_TYPE_KEYS).filter((item) => item !== closure_1_7);
    const tmp9Result1Result = tmp9(12)(guildId(6171).COMMAND_SUPPORTED_CHANNEL_TYPE_KEYS);
    const flatMapResult = found1.flatMap((item) =>
      GuildChannelStore.getChannels(guildId)[item].map((channel) => {
        channel = channel.channel;
        if (!channel.isCategory()) {
          const obj = {
            id: channel.channel.id,
            text: guildId(dependencyMap[14]).computeChannelName(channel.channel, user, closure_1_12),
          };
          let tmp3 = obj;
          const obj2 = guildId(dependencyMap[14]);
        } else {
          tmp3 = null;
        }
        return tmp3;
      }),
    );
    items = found1
      .flatMap((item) =>
        GuildChannelStore.getChannels(guildId)[item].map((channel) => {
          channel = channel.channel;
          if (!channel.isCategory()) {
            const obj = {
              id: channel.channel.id,
              text: guildId(dependencyMap[14]).computeChannelName(channel.channel, user, closure_1_12),
            };
            let tmp3 = obj;
            const obj2 = guildId(dependencyMap[14]);
          } else {
            tmp3 = null;
          }
          return tmp3;
        }),
      )
      .filter(guildId(1258).isNotNullish)
      .value();
    const iter = found1
      .flatMap((item) =>
        GuildChannelStore.getChannels(guildId)[item].map((channel) => {
          channel = channel.channel;
          if (!channel.isCategory()) {
            const obj = {
              id: channel.channel.id,
              text: guildId(dependencyMap[14]).computeChannelName(channel.channel, user, closure_1_12),
            };
            let tmp3 = obj;
            const obj2 = guildId(dependencyMap[14]);
          } else {
            tmp3 = null;
          }
          return tmp3;
        }),
      )
      .filter(guildId(1258).isNotNullish);
  } else {
    items = [];
  }
  if (null != guildId) {
    const allActiveJoinedThreads = ActiveJoinedThreadsStore.computeAllActiveJoinedThreads(guildId);
    let mapped4 = allActiveJoinedThreads.map((id) => {
      const obj = { id: id.id, text: guildId(dependencyMap[14]).computeChannelName(id, user, RelationshipStore) };
      return obj;
    });
  } else {
    mapped4 = [];
  }
  const disambiguatedEmojiContext = EmojiStore.getDisambiguatedEmojiContext(guildId);
  const escapedCustomEmoticonNames = disambiguatedEmojiContext.getEscapedCustomEmoticonNames();
  const customEmoji = disambiguatedEmojiContext.getCustomEmoji();
  let obj2 = {
    inline: true,
    mentionableRoles: mapped2,
    guild,
    users: tmp11Result,
    games: null,
    channels: null,
    emojiContext: null,
    customEmoticonsRegex: null,
    customEmoji: null,
    textExclusions: null,
    isNotification: false,
  };
  const customEmoticonRegex = disambiguatedEmojiContext.getCustomEmoticonRegex();
  const tmp9ResultResult = require("apply")(GuildChannelStore.getTextChannelNameDisambiguations(guildId));
  if (null != mentionGames) {
    const _Array = Array;
    let arr2 = Array.from(mentionGames.values());
  } else {
    arr2 = [];
  }
  const tmp9Result4 = require("apply");
  obj2.games = require("apply")(arr2).map((id) => ({ id: id.id, text: id.name }));
  const combined = mapped3.concat(items);
  obj2.channels = combined.concat(mapped4);
  obj2.emojiContext = disambiguatedEmojiContext;
  obj2.customEmoticonsRegex = customEmoticonRegex;
  obj2.customEmoji = customEmoji;
  obj2.textExclusions = escapedCustomEmoticonNames;
  return obj2;
}
function NOOP(arg0) {
  return arg0;
}
function unparseWithMeta(content1, id, isNotification) {
  const channel = ChannelStore.getChannel(id);
  let guildId = null;
  if (null != channel) {
    guildId = channel.getGuildId();
  }
  let guild = null;
  if (null != guildId) {
    guild = GuildStore.getGuild(guildId);
  }
  if (isNotification) {
    let omitResult = obj8;
  } else {
    omitResult = translateSurrogatesToInlineEmoji(12).omit(obj8, ["spoiler", "timestamp", "unicodeEmoji"]);
    const obj2 = translateSurrogatesToInlineEmoji(12);
  }
  if (isNotification) {
    translateSurrogatesToInlineEmoji = NOOP;
  } else {
    translateSurrogatesToInlineEmoji = translateSurrogatesToInlineEmoji(5245).translateSurrogatesToInlineEmoji;
  }
  const obj = { inline: true, guild, channelId: id, isNotification };
  const obj4 = translateSurrogatesToInlineEmoji(2076);
  dependencyMap = undefined;
  content = "";
  items = [];
  const item = translateSurrogatesToInlineEmoji(2076)
    .parserFor(omitResult)(content1, { inline: true, guild, channelId: id, isNotification })
    .forEach((content) => {
      (function handleEmoji(emojiContext, type, f130871) {
        if (null != f130871) {
          if ("customEmoticon" === type.type) {
            f130871(type.emoji, false);
          }
          if ("emoticon" === type.type) {
            const result = closure_1_1(5245).translateSurrogatesToInlineEmoji(type.content);
            let match = regex.exec(result);
            if (null !== match) {
              while (true) {
                if (null != match[1]) {
                  if ("" !== match[1]) {
                    let byId;
                    if (emojiContext.emojiContext) {
                      emojiContext = emojiContext.emojiContext;
                      byId = emojiContext.getById(match[1]);
                    }
                    if (byId) {
                      let tmp11 = type.isShortcut || false;
                      let tmp12 = f130871(byId, tmp11);
                    }
                    match = regex.exec(result);
                    if (null === match) {
                      break;
                    }
                  }
                }
                let obj2 = closure_1_1(5245);
                byId = obj2.getByName(match[2]);
              }
            }
            const obj = closure_1_1(5245);
          }
        }
      })(closure_0, content, f130871);
      if (typeof content.content === "string") {
        const type = content.type;
        if ("emoji" === type) {
          const obj3 = { position: closure_3.length, length: content.content.length, id: content.id };
          closure_4.push(obj3);
          closure_3 = closure_3 + content.content;
        } else {
          if ("codeBlock" !== type) {
            if ("inlineCode" !== type) {
              if ("mention" !== type) {
                if ("roleMention" !== type) {
                  if ("gameMention" !== type) {
                    if ("channel" !== type) {
                      closure_3 = closure_3 + closure_1(content.content);
                    }
                  }
                }
              }
            }
          }
          if (true === closure_0.isNotification) {
            closure_3 = closure_3 + closure_0(8726).isolate(content.content);
            let obj2 = closure_0(8726);
          } else {
            closure_3 = closure_3 + content.content;
          }
        }
      } else {
        const _Array = Array;
        if (content.content.constructor === Array) {
          const tmp24 = rebuild(content.content, closure_0, closure_1, f130871);
          const emoji = tmp24.emoji;
          for (const item10008 of emoji) {
            let obj = { position: null, length: null, id: null };
            obj.position = closure_3.length + item10008.position;
            ({ length: obj.length, id: obj.id } = item10008);
            let arr2 = closure_4.push(obj);
            continue;
          }
          closure_3 = closure_3 + tmp24.content;
        }
      }
    });
  return { content, emoji: items };
}
let closure_7 = fn(5230).GUILD_SELECTABLE_CHANNELS_KEY;
const Constants = fn(1071);
({ Permissions: closure_15, MARKDOWN_SPOILER_REGEXP, MARKDOWN_STATIC_ROUTE_NAME_REGEXP } = Constants);
const GAME_MENTION_SENTINEL = fn(6798).GAME_MENTION_SENTINEL;
const EmojiIntention = fn(1394).EmojiIntention;
const weakMap = new WeakMap();
const weakMap1 = new WeakMap();
let tmp5 = /^<@!?(\d+)>/;
let tmp6 = /^<@&(\d+)>/;
let tmp7 = /^<#(\d+)>/;
let tmp8 = /^<a?:(\w+):(\d+)>/;
const re21 = /(@everyone|@here|@Clyde)\b/;
let obj = {
  link: null,
  autolink: null,
  url: null,
  inlineCode: null,
  codeBlock: null,
  rawUserMention: null,
  rawRoleMention: null,
  rawChannelMention: null,
  rawEmoji: null,
  mention: null,
  channel: null,
  emoticon: null,
  emoji: null,
  customEmoticons: null,
  text: null,
};
let str = t.defaultRules.link;
let closure_129_0 = str;
obj.link = {
  order: str.order,
  match: str.match,
  parse(content) {
    return { type: require.type, content: content[0] };
  },
};
let str2 = t.defaultRules.autolink;
let closure_130_0 = str2;
obj.autolink = {
  order: str2.order,
  match: str2.match,
  parse(content) {
    return { type: require.type, content: content[0] };
  },
};
const str3 = t.defaultRules.url;
let closure_131_0 = str3;
obj.url = {
  order: str3.order,
  match: str3.match,
  parse(content) {
    return { type: require.type, content: content[0] };
  },
};
let str4 = MarkupRulesDefault.RULES.inlineCode;
let closure_132_0 = str4;
obj.inlineCode = {
  order: str4.order,
  match: str4.match,
  parse(content) {
    return { type: require.type, content: content[0] };
  },
};
let str5 = MarkupRulesDefault.RULES.codeBlock;
let closure_133_0 = str5;
obj.codeBlock = {
  order: str5.order,
  match: str5.match,
  parse(content) {
    return { type: require.type, content: content[0] };
  },
};
let obj2 = { match: null, parse: null };
let t = t_mod;
obj2.match = t.anyScopeRegex(tmp5);
obj2.parse = function parse(content) {
  return { type: "text", content: content[0] };
};
obj.rawUserMention = obj2;
let obj3 = { match: null, parse: null };
let t = t_mod;
obj3.match = t.anyScopeRegex(tmp6);
obj3.parse = function parse(content) {
  return { type: "text", content: content[0] };
};
obj.rawRoleMention = obj3;
let obj4 = { match: null, parse: null };
let t = t_mod;
obj4.match = t.anyScopeRegex(tmp7);
obj4.parse = function parse(content) {
  return { type: "text", content: content[0] };
};
obj.rawChannelMention = obj4;
let obj5 = { match: null, parse: null };
let t = t_mod;
obj5.match = t.anyScopeRegex(tmp8);
obj5.parse = function parse(content) {
  return { type: "text", content: content[0] };
};
obj.rawEmoji = obj5;
obj.mention = {
  match(arg0, games, str) {
    if ("@" !== arg0[0]) {
      if (arg0[0] !== GAME_MENTION_SENTINEL) {
        return null;
      }
    }
    const parts = str.split(" ");
    const sum = parts.pop() + arg0;
    if (null == tmp2) {
      const searchResult = sum.search(/\s/);
      let substr = sum;
      if (-1 !== searchResult) {
        substr = sum.slice(0, searchResult);
      }
      const index = substr.indexOf("@", 1);
      let flag = false;
      if (-1 !== index) {
        let obj = /\.[^.]/g;
        obj.lastIndex = index + 2;
        flag = obj.test(substr);
      }
      if (flag) {
        return null;
      }
    } else {
      const AUTOCOMPLETE_BOUNDARY_CHARACTERS_SET = AutocompleteBoundaryUtils.AUTOCOMPLETE_BOUNDARY_CHARACTERS_SET;
    }
    const tmp9 = matchPrefix(GAME_MENTION_SENTINEL, arg0, games.games, "gameMention");
    if (null != tmp9) {
      return tmp9;
    } else if ("@" !== arg0[0]) {
      return null;
    } else {
      const tmp8Result = matchPrefix("@", arg0, games.users, "mention");
      if (null != tmp8Result) {
        return tmp8Result;
      } else {
        const tmp8Result3 = matchPrefix("@", arg0, games.mentionableRoles, "roleMention");
        if (null != tmp8Result3) {
          return tmp8Result3;
        } else {
          value = weakMap1.get(games.users);
          if (null == value) {
            const users = games.users;
            const mapped = users.map((text) => {
              const obj = {};
              const merged = Object.assign(text);
              obj.text = text.text.split("#")[0];
              return obj;
            });
            const result = weakMap1.set(games.users, mapped);
            value = mapped;
          }
          const tmp8Result4 = matchPrefix("@", arg0, value, "mention");
          if (null == tmp8Result4) {
            return null;
          } else {
            const match = re21.exec(arg0);
            if (null != match) {
              if (tmp8Result4[0].length <= match[0].length) {
                return null;
              }
            }
            if ("" === str) {
              const SILENT_RE = parseContentForSuppressNotifications.SILENT_RE;
              const match1 = SILENT_RE.exec(arg0);
              if (null != match1) {
                if (tmp8Result4[0].length <= match1[0].length) {
                  return null;
                }
              }
            }
            return tmp8Result4;
          }
        }
      }
    }
    tmp2 = str[str.length - 1];
  },
  parse(arg0) {
    [, tmp, tmp2] = arg0;
    if ("gameMention" === tmp2) {
      const obj2 = { type: tmp2, content: null };
      const _HermesInternal2 = HermesInternal;
      obj2.content = "<@$" + tmp + ">";
      return obj2;
    } else {
      let str = "@";
      if ("roleMention" === tmp2) {
        str = "@&";
      }
      const obj = { type: tmp2, content: null };
      const _HermesInternal = HermesInternal;
      obj.content = "<" + str + tmp + ">";
      return obj;
    }
  },
};
obj.channel = {
  match(str, channels) {
    channels = channels.channels;
    closure_0 = undefined;
    let tmp;
    if (str[0] === "#") {
      if ('"' !== str[1]) {
        tmp = matchPrefix("#", str, channels, "channel");
      } else {
        let num2 = 2;
        let num = 2;
        if (2 < str.length) {
          while (true) {
            if ("\\" !== str[num2]) {
              let sum = num2;
              num = num2;
              if ('"' === str[num2]) {
                break;
              }
            } else {
              sum = num2 + 1;
            }
            num2 = sum + 1;
            num = num2;
            if (num2 >= str.length) {
              break;
            }
          }
        }
        const substr = str.substring(0, num + 1);
        closure_0 = useChannelName.unescapeChannelName(str.substring(2, num));
        const found = channels.find((text) => closure_0 === text.text);
        let tmp9;
        if (null != found) {
          items = [substr, found.id, "channel"];
          tmp9 = items;
        }
        tmp = tmp9;
      }
    }
    if (tmp == null) {
      tmp = null;
    }
    return tmp;
  },
  parse(arg0) {
    return { type: "text", content: "<#" + arg0[1] + ">" };
  },
};
obj.emoticon = {
  match(arg0, arg1, arg2) {
    const ConvertEmoticons = UserSettings.ConvertEmoticons;
    if (ConvertEmoticons.getSetting()) {
      if (0 !== arg2.length) {
        if (!obj.test(arg2)) {
          return null;
        }
        obj = /\s$/;
      }
      const EMOJI_SHORTCUT_RE = UnicodeEmojisDefault.EMOJI_SHORTCUT_RE;
      const match = EMOJI_SHORTCUT_RE.exec(arg0);
      let tmp9 = null;
      if (null != match) {
        if (match[0].length !== arg0.length) {
          if (" " !== arg0[match[0].length]) {
            tmp9 = null;
          }
        }
        tmp9 = match;
      }
      return tmp9;
    } else {
      return null;
    }
  },
  parse(arg0) {
    const obj = { type: "emoticon", content: UnicodeEmojisDefault.convertShortcutToName(arg0[1]), isShortcut: true };
    return obj;
  },
};
obj.emoji = {
  order: MarkupRulesDefault.RULES.emoji.order,
  match(arg0) {
    const EMOJI_NAME_RE = UnicodeEmojisDefault.EMOJI_NAME_RE;
    return EMOJI_NAME_RE.exec(arg0);
  },
  parse(arg0, arg1, arg2) {
    [tmp, tmp2] = arg0;
    ({ customEmoji, emojiContext } = arg2);
    const tmp3 = getGuildOrPackEmojiByNameDefault(emojiContext, tmp2, customEmoji);
    if (null != tmp3) {
      let str = "";
      if (true === tmp3.animated) {
        str = "a";
      }
      let name = tmp3.originalName;
      if (name == null) {
        name = tmp3.name;
      }
      const obj2 = { type: "customEmoticon", content: null, emoji: null };
      const _HermesInternal = HermesInternal;
      obj2.content = "<" + str + ":" + name + ":" + tmp3.id + ">";
      obj2.emoji = tmp3;
      let obj = obj2;
    } else {
      obj = { type: "text", content: tmp };
    }
    return obj;
  },
};
obj.customEmoticons = {
  match(arg0, customEmoticonsRegex) {
    customEmoticonsRegex = customEmoticonsRegex.customEmoticonsRegex;
    let match;
    if (customEmoticonsRegex != null) {
      match = customEmoticonsRegex.exec(arg0);
    }
    if (match == null) {
      match = null;
    }
    return match;
  },
  parse(arg0, arg1, emojiContext) {
    [tmp, tmp2] = arg0;
    emojiContext = emojiContext.emojiContext;
    const emoticonByName = emojiContext.getEmoticonByName(tmp2);
    if (null != emoticonByName) {
      let str = "";
      if (true === emoticonByName.animated) {
        str = "a";
      }
      const obj2 = { type: "customEmoticon", content: null, emoji: null };
      const _HermesInternal = HermesInternal;
      obj2.content = "<" + str + ":" + emoticonByName.name + ":" + emoticonByName.id + ">";
      obj2.emoji = emoticonByName;
      let obj = obj2;
    } else {
      obj = { type: "text", content: tmp };
    }
    return obj;
  },
};
let obj7 = {};
Object.assign(MarkupTextRuleDefault);
obj7.match = function match(arg0, textExclusions) {
  if (typeof textExclusions.textExclusions === "string") {
    if ("" !== textExclusions.textExclusions) {
      const result = MarkupTextRule2.textMarkupPatternWithExclusions(textExclusions.textExclusions);
      let match = result.exec(arg0);
    }
    return match;
  }
  match = null;
  if (null != MarkupTextRuleDefault.match) {
    match = MarkupTextRuleDefault.match(arg0, textExclusions, "");
  }
};
obj.text = obj7;
let obj8 = {
  inlineCode: null,
  codeBlock: null,
  mention: null,
  roleMention: null,
  channel: null,
  emoji: null,
  soundboard: null,
  unicodeEmoji: null,
  spoiler: null,
  staticRouteLink: null,
  timestamp: null,
  text: null,
};
const str6 = MarkupRulesDefault.RULES.inlineCode;
let closure_134_0 = str6;
obj8.inlineCode = {
  order: str6.order,
  match: str6.match,
  parse(content) {
    return { type: require.type, content: content[0] };
  },
};
const str7 = MarkupRulesDefault.RULES.codeBlock;
let closure_135_0 = str7;
obj8.codeBlock = {
  order: str7.order,
  match: str7.match,
  parse(content) {
    return { type: require.type, content: content[0] };
  },
};
const obj9 = { match: null, parse: null };
let t = t_mod;
obj9.match = t.anyScopeRegex(tmp5);
obj9.parse = function parse(arg0, arg1, channelId) {
  ({ isNotification, guild } = channelId);
  closure_0 = undefined;
  const user = UserStore.getUser(arg0[1]);
  if (null == user) {
    const obj2 = { content: arg0[0] };
    return obj2;
  } else {
    let str = "always";
    if (isNotification) {
      str = "always";
      if (StreamerModeStore.enabled) {
        str = "never";
      }
    }
    const obj = { identifiable: str };
    const str2 = UserUtilsDefault.getUserTag(user, obj);
    if (isNotification) {
      let id;
      if (guild != null) {
        id = guild.id;
      }
      let nickname = NicknameUtilsDefault.getNickname(id, channelId.channelId, user);
      if (nickname == null) {
        nickname = UserUtilsDefault.getGlobalName(user);
        const tmp13Result3 = UserUtilsDefault;
      }
      if (null != nickname) {
        const _HermesInternal6 = HermesInternal;
        let combined = "@" + nickname;
      } else {
        const _HermesInternal5 = HermesInternal;
        combined = "@" + str2;
      }
      const obj3 = { content: combined };
      return obj3;
    } else if (user.bot) {
      const obj4 = { content: null };
      const _HermesInternal4 = HermesInternal;
      obj4.content = "@" + str2;
      return obj4;
    } else {
      let id1;
      if (guild != null) {
        id1 = guild.id;
      }
      let str4 = "";
      if (null != id1) {
        closure_0 = str2.toLowerCase();
        let str5 = "";
        if (
          tmp13Result4.some(GuildRoleStore.getUnsafeMutableRoles(guild.id), (name) =>
            closure_0.startsWith(name.name.toLowerCase()),
          )
        ) {
          const _HermesInternal = HermesInternal;
          const combined1 = "" + user.discriminator;
          const _HermesInternal2 = HermesInternal;
          str5 = "#" + combined1.padStart(4, "0");
        }
        str4 = str5;
        tmp13Result4 = require("apply");
      }
      const obj5 = { content: null };
      const _HermesInternal3 = HermesInternal;
      obj5.content = "@" + str2 + str4;
      return obj5;
    }
  }
};
obj8.mention = obj9;
let obj10 = { match: null, parse: null };
let t = t_mod;
obj10.match = t.anyScopeRegex(tmp6);
obj10.parse = function parse(content, arg1, guild) {
  guild = guild.guild;
  if (null != guild) {
    const role = GuildRoleStore.getRole(guild.id, content[1]);
    if (null != role) {
      const obj2 = { content: null };
      const _HermesInternal = HermesInternal;
      obj2.content = "@" + role.name;
      return obj2;
    }
  }
  return { content: content[0] };
};
obj8.roleMention = obj10;
const obj11 = { match: null, parse: null };
let t = t_mod;
obj11.match = t.anyScopeRegex(tmp7);
obj11.parse = function parse(arg0) {
  const channel = ChannelStore.getChannel(arg0[1]);
  if (null == channel) {
    content = arg0[0];
  } else {
    const obj = useChannelName;
    content = obj.computeChannelName(channel, UserStore, RelationshipStore, true, true);
  }
  return { content };
};
obj8.channel = obj11;
const obj12 = { match: null, parse: null };
let t = t_mod;
obj12.match = t.anyScopeRegex(tmp8);
obj12.parse = function parse(arg0, arg1, guild) {
  [, name, tmp] = arg0;
  guild = guild.guild;
  let id = null;
  if (guild) {
    id = guild.id;
  }
  const disambiguatedEmojiContext = EmojiStore.getDisambiguatedEmojiContext(id);
  const byId = disambiguatedEmojiContext.getById(tmp);
  if (null != byId) {
    name = byId.name;
  }
  return { content: ":" + name + ":", id: tmp };
};
obj8.emoji = obj12;
const obj13 = { match: null, parse: null };
let t = t_mod;
obj13.match = t.anyScopeRegex(fn(6809).soundmojiRawFormatRegex);
obj13.parse = function parse(arg0) {
  [, tmp, tmp2] = arg0;
  return { content: "<sound:" + tmp + ":" + tmp2 + ">" };
};
obj8.soundboard = obj13;
const obj14 = { match: null, parse: null };
let t = t_mod;
obj14.match = t.anyScopeRegex(UnicodeEmojisDefault.EMOJI_NAME_RE);
obj14.parse = function parse(arg0) {
  [tmp, tmp2] = arg0;
  const result = UnicodeEmojisDefault.convertNameToSurrogate(tmp2);
  if ("" !== result) {
    content = result;
  }
  return { content };
};
obj8.unicodeEmoji = obj14;
const obj15 = { match: null, parse: null };
let t = t_mod;
obj15.match = t.anyScopeRegex(MARKDOWN_SPOILER_REGEXP);
obj15.parse = function parse() {
  const obj = { content: null };
  const intl = util.intl;
  obj.content = "<" + intl.string(util.t["F+x38C"]).toLowerCase() + ">";
  return obj;
};
obj8.spoiler = obj15;
const obj16 = { match: null, parse: null };
let t = t_mod;
obj16.match = t.anyScopeRegex(MARKDOWN_STATIC_ROUTE_NAME_REGEXP);
obj16.parse = function parse(arg0) {
  return { content: "<id:" + arg0[1] + ">" };
};
obj8.staticRouteLink = obj16;
const obj17 = {};
const merged1 = Object.assign(MarkupRulesDefault.RULES.timestamp);
obj17.parse = function parse() {
  items = [...arguments];
  const timestamp = MarkupRulesDefault.RULES.timestamp;
  const items1 = [...items];
  const applyResult = timestamp.parse.apply(items1);
  if ("text" === applyResult.type) {
    const obj2 = { content: applyResult.content };
    let obj = obj2;
  } else {
    obj = { content: applyResult.formatted };
  }
  return obj;
};
obj8.timestamp = obj17;
const MarkupTextRule = Object.assign(MarkupTextRuleDefault);
obj8.text = {};
let items = [obj, obj8];
let item = items.forEach((item) => {
  const keys = Object.keys(item);
  item = keys.forEach((item, order) => {
    item[item].order = order;
  });
});
let t = t_mod;
let closure_23 = t.parserFor(obj);
let t = t_mod;
let closure_24 = t.parserFor(
  apply.mapValues(obj, (arg0, arg1) => {
    closure_0 = arg0;
    let obj = {};
    let merged = Object.assign(arg0);
    if ("text" === arg1) {
      let fn = (arr, matchText) => matchText.matchText(arr);
    } else {
      fn = arg0.match;
    }
    obj.match = fn;
    obj.parse = function parse(arg0, arg1, arg2) {
      const obj = {};
      const merged = Object.assign(closure_0.parse(arg0, arg1, arg2));
      obj.source = arg0[0];
      return obj;
    };
    return obj;
  }),
);
const re25 = /(?:<a?:\w+:(\d+)>)|:(?:([^\s:]+?)(?:::skin-tone-\d)?:)/g;
const size = fn(2);
let result = size.fileFinishedImporting("modules/messages/MessageParser.tsx");

export default {
  parse(getGuildId, content, arg2) {
    const channel = getGuildId;
    let tmp = arg2;
    let obj;
    if (tmp == null) {
      tmp = createParserState(getGuildId, mentionGames);
    }
    obj = { content, tts: false, invalidEmojis: [], validNonShortcutEmojis: [] };
    closure_129_0 = tmp;
    closure_129_1 = obj(5245).translateInlineEmojiToSurrogates;
    closure_129_2 = (emoji, arg1) => {
      obj = EmojiUtilsDefault;
      if (obj.isEmojiPremiumLocked(obj2)) {
        const invalidEmojis = obj.invalidEmojis;
        invalidEmojis.push(emoji);
      } else if (!arg1) {
        const prop = obj.validNonShortcutEmojis;
        prop.push(emoji);
      }
    };
    closure_129_3 = "";
    closure_129_4 = [];
    const item = closure_23(obj.content, tmp).forEach((content) => {
      (function handleEmoji(emojiContext, type, f130871) {
        if (null != f130871) {
          if ("customEmoticon" === type.type) {
            f130871(type.emoji, false);
          }
          if ("emoticon" === type.type) {
            const result = closure_1_1(5245).translateSurrogatesToInlineEmoji(type.content);
            let match = regex.exec(result);
            if (null !== match) {
              while (true) {
                if (null != match[1]) {
                  if ("" !== match[1]) {
                    let byId;
                    if (emojiContext.emojiContext) {
                      emojiContext = emojiContext.emojiContext;
                      byId = emojiContext.getById(match[1]);
                    }
                    if (byId) {
                      let tmp11 = type.isShortcut || false;
                      let tmp12 = f130871(byId, tmp11);
                    }
                    match = regex.exec(result);
                    if (null === match) {
                      break;
                    }
                  }
                }
                let obj2 = closure_1_1(5245);
                byId = obj2.getByName(match[2]);
              }
            }
            const obj = closure_1_1(5245);
          }
        }
      })(closure_0, content, f130871);
      if (typeof content.content === "string") {
        const type = content.type;
        if ("emoji" === type) {
          const obj3 = { position: closure_3.length, length: content.content.length, id: content.id };
          closure_4.push(obj3);
          closure_3 = closure_3 + content.content;
        } else {
          if ("codeBlock" !== type) {
            if ("inlineCode" !== type) {
              if ("mention" !== type) {
                if ("roleMention" !== type) {
                  if ("gameMention" !== type) {
                    if ("channel" !== type) {
                      closure_3 = closure_3 + closure_1(content.content);
                    }
                  }
                }
              }
            }
          }
          if (true === closure_0.isNotification) {
            closure_3 = closure_3 + closure_0(8726).isolate(content.content);
            let obj2 = closure_0(8726);
          } else {
            closure_3 = closure_3 + content.content;
          }
        }
      } else {
        const _Array = Array;
        if (content.content.constructor === Array) {
          const tmp24 = rebuild(content.content, closure_0, closure_1, f130871);
          const emoji = tmp24.emoji;
          for (const item10008 of emoji) {
            let obj = { position: null, length: null, id: null };
            obj.position = closure_3.length + item10008.position;
            ({ length: obj.length, id: obj.id } = item10008);
            let arr2 = closure_4.push(obj);
            continue;
          }
          closure_3 = closure_3 + tmp24.content;
        }
      }
    });
    obj.content = closure_129_3;
    return obj;
  },
  parsePreprocessor(getGuildId, arg1) {
    return closure_23(arg1, createParserState(getGuildId));
  },
  unparse(content, id, isNotification) {
    return unparseWithMeta(content, id, isNotification).content;
  },
  unparseWithMeta,
};
export function parseAndRebuild(arg0, arg1, arg2) {
  closure_0 = arg1;
  importDefault = UnicodeEmojisDefault.translateInlineEmojiToSurrogates;
  dependencyMap = arg2;
  c3 = "";
  closure_4 = [];
  const item = closure_23(arg0, arg1).forEach((content) => {
    (function handleEmoji(emojiContext, type, f130871) {
      if (null != f130871) {
        if ("customEmoticon" === type.type) {
          f130871(type.emoji, false);
        }
        if ("emoticon" === type.type) {
          const result = closure_1_1(5245).translateSurrogatesToInlineEmoji(type.content);
          let match = regex.exec(result);
          if (null !== match) {
            while (true) {
              if (null != match[1]) {
                if ("" !== match[1]) {
                  let byId;
                  if (emojiContext.emojiContext) {
                    emojiContext = emojiContext.emojiContext;
                    byId = emojiContext.getById(match[1]);
                  }
                  if (byId) {
                    let tmp11 = type.isShortcut || false;
                    let tmp12 = f130871(byId, tmp11);
                  }
                  match = regex.exec(result);
                  if (null === match) {
                    break;
                  }
                }
              }
              let obj2 = closure_1_1(5245);
              byId = obj2.getByName(match[2]);
            }
          }
          const obj = closure_1_1(5245);
        }
      }
    })(closure_0, content, f130871);
    if (typeof content.content === "string") {
      const type = content.type;
      if ("emoji" === type) {
        const obj3 = { position: closure_3.length, length: content.content.length, id: content.id };
        closure_4.push(obj3);
        closure_3 = closure_3 + content.content;
      } else {
        if ("codeBlock" !== type) {
          if ("inlineCode" !== type) {
            if ("mention" !== type) {
              if ("roleMention" !== type) {
                if ("gameMention" !== type) {
                  if ("channel" !== type) {
                    closure_3 = closure_3 + closure_1(content.content);
                  }
                }
              }
            }
          }
        }
        if (true === closure_0.isNotification) {
          closure_3 = closure_3 + closure_0(8726).isolate(content.content);
          let obj2 = closure_0(8726);
        } else {
          closure_3 = closure_3 + content.content;
        }
      }
    } else {
      const _Array = Array;
      if (content.content.constructor === Array) {
        const tmp24 = rebuild(content.content, closure_0, closure_1, f130871);
        const emoji = tmp24.emoji;
        for (const item10008 of emoji) {
          let obj = { position: null, length: null, id: null };
          obj.position = closure_3.length + item10008.position;
          ({ length: obj.length, id: obj.id } = item10008);
          let arr2 = closure_4.push(obj);
          continue;
        }
        closure_3 = closure_3 + tmp24.content;
      }
    }
  });
  return c3;
}
export function parseMessageContentSegments(result1, parserState) {
  closure_0 = parserState;
  items = [0];
  let num = 0;
  if (0 < result1.length) {
    do {
      let tmp = result1[num];
      if ("\u000C" !== tmp) {
        if ("\t" === tmp) {
          let arr = items.push(num, num, num);
        }
        let tmp5 = "\r" === tmp && "\n" === result1[num + 1];
        let sum = num;
        if (tmp5) {
          sum = num + 1;
        }
        let arr2 = items.push(sum + 1);
        let tmp3 = sum;
      } else {
        items[items.length - 1] = num + 1;
        tmp3 = num;
      }
      num = tmp3 + 1;
    } while (num < result1.length);
  }
  dependencyMap = 0;
  const preprocessResult = items(2076).preprocess(result1);
  const EmojiStore = preprocessResult;
  const uint8Array = new Uint8Array(preprocessResult.length + 1);
  if (null != parserState.textExclusions) {
    if ("" !== parserState.textExclusions) {
      let obj2 = /[^0-9A-Za-z\s\u00ff-\uffff]/;
    }
    for (let num3 = 0; num3 < preprocessResult.length; num3 = num3 + 1) {
      let tmp10 = preprocessResult[num3];
      let isMatch = obj2.test(tmp10);
      if (!isMatch) {
        isMatch = preprocessResult.startsWith("\n\n", num3);
      }
      if (isMatch) {
        uint8Array[num3] = 1;
      }
      if (":" === tmp10) {
        let sum1 = num3 + 1;
        if (sum1 < preprocessResult.length) {
          let obj3 = /\S/;
          if (obj3.test(preprocessResult[sum1])) {
            let diff = num3 - 1;
            if (0 <= diff) {
              let obj4 = /\w/;
              if (obj4.test(preprocessResult[diff])) {
                uint8Array[diff] = 1;
                let diff1 = diff - 1;
                while (0 <= diff1) {
                  let obj5 = /\w/;
                  diff = diff1;
                  if (!obj5.test(preprocessResult[diff1])) {
                    break;
                  }
                }
              }
            }
          }
        }
      }
      if ("." === tmp10) {
        let diff2 = num3 - 1;
        if (0 <= diff2) {
          let obj6 = /[0-9]/;
          if (obj6.test(preprocessResult[diff2])) {
            uint8Array[diff2] = 1;
            let diff3 = diff2 - 1;
            while (0 <= diff3) {
              let obj7 = /[0-9]/;
              diff2 = diff3;
              if (!obj7.test(preprocessResult[diff3])) {
                break;
              }
            }
          }
        }
      }
      if ("\n" === tmp10) {
        let diff4 = num3 - 2;
        if (0 <= diff4) {
          if (" " === preprocessResult[diff4]) {
            if (" " === preprocessResult[diff4 + 1]) {
              uint8Array[diff4] = 1;
              let diff5 = diff4 - 1;
              while (0 <= diff5) {
                if (" " !== preprocessResult[diff5]) {
                  break;
                } else {
                  diff4 = diff5;
                  if (" " !== preprocessResult[diff5 + 1]) {
                    break;
                  }
                }
              }
            }
          }
        }
      }
    }
    if (null != parserState.textExclusions) {
      if ("" !== parserState.textExclusions) {
        const _RegExp = RegExp;
        const regExp = new RegExp(parserState.textExclusions, "g");
        let match = regExp.exec(preprocessResult);
        if (null != match) {
          do {
            uint8Array[match.index] = 1;
            regExp.lastIndex = match.index + 1;
            match = regExp.exec(preprocessResult);
          } while (null != match);
        }
      }
    }
    const _Uint32Array = Uint32Array;
    const uint32Array = new Uint32Array(preprocessResult.length + 1);
    uint32Array[preprocessResult.length] = preprocessResult.length;
    let diff6 = preprocessResult.length - 1;
    if (0 <= diff6) {
      do {
        let tmp29 = diff6;
        if (1 !== uint8Array[diff6]) {
          tmp29 = uint32Array[diff6 + 1];
        }
        uint32Array[diff6] = tmp29;
        diff6 = diff6 - 1;
      } while (0 <= diff6);
    }
    obj8 = {};
    const merged = Object.assign(parserState);
    obj8.matchText = function matchText(arr) {
      const diff = preprocessResult.length - arr.length;
      items = [arr.slice(0, uint32Array[diff + 1] - diff)];
      return items;
    };
    return closure_24(result1, obj8).map((source) => {
      closure_2 = closure_2 + source.source.length;
      let obj = { source: source.source, sourceOffsets: items.slice(closure_2, closure_2 + 1), content: null };
      items = [source];
      closure_1 = UnicodeEmojisDefault.translateInlineEmojiToSurrogates;
      const f130871 = () => {};
      content = "";
      closure_4 = [];
      const item = items.forEach((content) => {
        (function handleEmoji(emojiContext, type, f130871) {
          if (null != f130871) {
            if ("customEmoticon" === type.type) {
              f130871(type.emoji, false);
            }
            if ("emoticon" === type.type) {
              const result = closure_1_1(5245).translateSurrogatesToInlineEmoji(type.content);
              let match = regex.exec(result);
              if (null !== match) {
                while (true) {
                  if (null != match[1]) {
                    if ("" !== match[1]) {
                      let byId;
                      if (emojiContext.emojiContext) {
                        emojiContext = emojiContext.emojiContext;
                        byId = emojiContext.getById(match[1]);
                      }
                      if (byId) {
                        let tmp11 = type.isShortcut || false;
                        let tmp12 = f130871(byId, tmp11);
                      }
                      match = regex.exec(result);
                      if (null === match) {
                        break;
                      }
                    }
                  }
                  let obj2 = closure_1_1(5245);
                  byId = obj2.getByName(match[2]);
                }
              }
              const obj = closure_1_1(5245);
            }
          }
        })(closure_0, content, f130871);
        if (typeof content.content === "string") {
          const type = content.type;
          if ("emoji" === type) {
            const obj3 = { position: closure_3.length, length: content.content.length, id: content.id };
            closure_4.push(obj3);
            closure_3 = closure_3 + content.content;
          } else {
            if ("codeBlock" !== type) {
              if ("inlineCode" !== type) {
                if ("mention" !== type) {
                  if ("roleMention" !== type) {
                    if ("gameMention" !== type) {
                      if ("channel" !== type) {
                        closure_3 = closure_3 + closure_1(content.content);
                      }
                    }
                  }
                }
              }
            }
            if (true === closure_0.isNotification) {
              closure_3 = closure_3 + closure_0(8726).isolate(content.content);
              let obj2 = closure_0(8726);
            } else {
              closure_3 = closure_3 + content.content;
            }
          }
        } else {
          const _Array = Array;
          if (content.content.constructor === Array) {
            const tmp24 = rebuild(content.content, closure_0, closure_1, f130871);
            const emoji = tmp24.emoji;
            for (const item10008 of emoji) {
              let obj = { position: null, length: null, id: null };
              obj.position = closure_3.length + item10008.position;
              ({ length: obj.length, id: obj.id } = item10008);
              let arr2 = closure_4.push(obj);
              continue;
            }
            closure_3 = closure_3 + tmp24.content;
          }
        }
      });
      obj.content = content;
      return obj;
    });
  }
  obj2 = /[^0-9A-Za-z\s\u00c0-\uffff]/;
  let obj = items(2076);
}
export { createParserState };
export function createParserStateCache() {
  function invalidate() {
    c1 = undefined;
  }
  items = [
    GuildStore,
    GuildMemberStore,
    UserStore,
    GuildRoleStore,
    GuildChannelStore,
    PermissionStore,
    ChannelStore,
    RelationshipStore,
    ActiveJoinedThreadsStore,
  ];
  items[9] = items;
  let item = items.forEach((addChangeListener) => addChangeListener.addChangeListener(invalidate));
  return {
    get(getGuildId, arr) {
      let tmp = null != c1;
      if (tmp) {
        tmp = closure_0 === getGuildId;
      }
      if (!tmp) {
        closure_0 = getGuildId;
        c1 = createParserState(getGuildId);
      }
      const obj = {};
      const merged = Object.assign(c1);
      if (null != arr) {
        const _Array = Array;
        items = Array.from(arr.values());
      } else {
        items = [];
      }
      const tmp5 = require("apply");
      obj.games = require("apply")(items).map((id) => ({ id: id.id, text: id.name }));
      return obj;
    },
    dispose() {
      const item = items.forEach((removeChangeListener) => removeChangeListener.removeChangeListener(invalidate));
      c1 = undefined;
    },
  };
}
