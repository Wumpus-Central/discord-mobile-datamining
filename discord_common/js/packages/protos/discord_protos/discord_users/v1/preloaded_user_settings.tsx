// discord_common/js/packages/protos/discord_protos/discord_users/v1/preloaded_user_settings.tsx
import _mod1199 from "../../../../../../../_runtime/metro/01199__.js";
import user_settings_shared from "user_settings_shared.tsx";
import timestamp from "../../../google/protobuf/timestamp.tsx";
import wrappers from "../../../google/protobuf/wrappers.tsx";
import _slicedToArray from "../../../../../../../_runtime/metro/00032__.js";

require = fn;
const InboxTab = {
  UNSPECIFIED: 0,
  [0]: "UNSPECIFIED",
  MENTIONS: 1,
  [1]: "MENTIONS",
  UNREADS: 2,
  [2]: "UNREADS",
  TODOS: 3,
  [3]: "TODOS",
  FOR_YOU: 4,
  [4]: "FOR_YOU",
  GAME_INVITES: 5,
  [5]: "GAME_INVITES",
  BOOKMARKS: 6,
  [6]: "BOOKMARKS",
  SCHEDULED: 7,
  [7]: "SCHEDULED",
  REMINDERS: 8,
  [8]: "REMINDERS",
};
let obj2 = {
  NO_PROGRESS: 0,
  [0]: "NO_PROGRESS",
  JOIN_GUILD: 1,
  [1]: "JOIN_GUILD",
  INVITE_USER: 2,
  [2]: "INVITE_USER",
  CONTACT_SYNC: 4,
  [4]: "CONTACT_SYNC",
};
let obj3 = {
  NO_GUILD_ONBOARDING: 0,
  [0]: "NO_GUILD_ONBOARDING",
  GUILD_NOTICE_SHOWN: 1,
  [1]: "GUILD_NOTICE_SHOWN",
  GUILD_NOTICE_CLEARED: 2,
  [2]: "GUILD_NOTICE_CLEARED",
};
const obj4 = {
  UNSET_EXPLICIT_CONTENT_REDACTION: 0,
  [0]: "UNSET_EXPLICIT_CONTENT_REDACTION",
  SHOW: 1,
  [1]: "SHOW",
  BLUR: 2,
  [2]: "BLUR",
  BLOCK: 3,
  [3]: "BLOCK",
};
const obj5 = {
  DEFAULT_UNSET: 0,
  [0]: "DEFAULT_UNSET",
  DISABLED: 1,
  [1]: "DISABLED",
  NON_FRIENDS: 2,
  [2]: "NON_FRIENDS",
  FRIENDS_AND_NON_FRIENDS: 3,
  [3]: "FRIENDS_AND_NON_FRIENDS",
};
const obj6 = {
  NOTIFICATIONS_ENABLED: 0,
  [0]: "NOTIFICATIONS_ENABLED",
  ONLY_DMS: 1,
  [1]: "ONLY_DMS",
  NOTIFICATIONS_DISABLED: 2,
  [2]: "NOTIFICATIONS_DISABLED",
};
const obj7 = {
  ACTIVITY_NOTIFICATIONS_UNSET: 0,
  [0]: "ACTIVITY_NOTIFICATIONS_UNSET",
  ACTIVITY_NOTIFICATIONS_DISABLED: 1,
  [1]: "ACTIVITY_NOTIFICATIONS_DISABLED",
  ACTIVITY_NOTIFICATIONS_ENABLED: 2,
  [2]: "ACTIVITY_NOTIFICATIONS_ENABLED",
  ONLY_GAMES_PLAYED: 3,
  [3]: "ONLY_GAMES_PLAYED",
};
const obj8 = {
  STATUS_PUSH_UNSET: 0,
  [0]: "STATUS_PUSH_UNSET",
  STATUS_PUSH_ENABLED: 1,
  [1]: "STATUS_PUSH_ENABLED",
  STATUS_PUSH_DISABLED: 2,
  [2]: "STATUS_PUSH_DISABLED",
};
const obj9 = {
  UNSET: 0,
  [0]: "UNSET",
  GOOGLE: 1,
  [1]: "GOOGLE",
  BING: 2,
  [2]: "BING",
  DUCKDUCKGO: 3,
  [3]: "DUCKDUCKGO",
  CUSTOM: 4,
  [4]: "CUSTOM",
};
const obj10 = { OFF: 0, [0]: "OFF", ON_FOR_LARGE_GUILDS: 1, [1]: "ON_FOR_LARGE_GUILDS", ON: 2, [2]: "ON" };
const obj11 = {
  ACTIVITY_STATUS_UNSET: 0,
  [0]: "ACTIVITY_STATUS_UNSET",
  ACTIVITY_STATUS_OFF: 1,
  [1]: "ACTIVITY_STATUS_OFF",
  ACTIVITY_STATUS_ON_FOR_LARGE_GUILDS: 2,
  [2]: "ACTIVITY_STATUS_ON_FOR_LARGE_GUILDS",
  ACTIVITY_STATUS_ON: 3,
  [3]: "ACTIVITY_STATUS_ON",
};
const obj12 = { OFF_FOR_NEW_GUILDS: 0, [0]: "OFF_FOR_NEW_GUILDS", ON_FOR_NEW_GUILDS: 1, [1]: "ON_FOR_NEW_GUILDS" };
const obj13 = {
  SLAYER_SDK_RECEIVE_IN_GAME_DMS_UNSET: 0,
  [0]: "SLAYER_SDK_RECEIVE_IN_GAME_DMS_UNSET",
  SLAYER_SDK_RECEIVE_IN_GAME_DMS_ALL: 1,
  [1]: "SLAYER_SDK_RECEIVE_IN_GAME_DMS_ALL",
  SLAYER_SDK_RECEIVE_IN_GAME_DMS_USERS_WITH_GAME: 2,
  [2]: "SLAYER_SDK_RECEIVE_IN_GAME_DMS_USERS_WITH_GAME",
  SLAYER_SDK_RECEIVE_IN_GAME_DMS_NONE: 3,
  [3]: "SLAYER_SDK_RECEIVE_IN_GAME_DMS_NONE",
};
const obj14 = {
  UNSET: 0,
  [0]: "UNSET",
  FRIENDS_ONLY: 1,
  [1]: "FRIENDS_ONLY",
  FRIENDS_AND_SMALL_GUILDS: 2,
  [2]: "FRIENDS_AND_SMALL_GUILDS",
  FRIENDS_AND_ALL_GUILDS: 3,
  [3]: "FRIENDS_AND_ALL_GUILDS",
};
const obj15 = { UNSPECIFIED: 0, [0]: "UNSPECIFIED", REAL_MONEY_GAMING: 1, [1]: "REAL_MONEY_GAMING" };
const obj16 = { UNSPECIFIED: 0, [0]: "UNSPECIFIED", PERSONAL: 1, [1]: "PERSONAL", GUILD: 2, [2]: "GUILD" };
const obj17 = {
  UNSET_UI_DENSITY: 0,
  [0]: "UNSET_UI_DENSITY",
  COMPACT: 1,
  [1]: "COMPACT",
  COZY: 2,
  [2]: "COZY",
  RESPONSIVE: 3,
  [3]: "RESPONSIVE",
  DEFAULT: 4,
  [4]: "DEFAULT",
};
const obj18 = {
  UNSET: 0,
  [0]: "UNSET",
  DARK: 1,
  [1]: "DARK",
  LIGHT: 2,
  [2]: "LIGHT",
  DARKER: 3,
  [3]: "DARKER",
  MIDNIGHT: 4,
  [4]: "MIDNIGHT",
};
const obj19 = {
  MINT_APPLE: 0,
  [0]: "MINT_APPLE",
  CITRUS_SHERBERT: 1,
  [1]: "CITRUS_SHERBERT",
  RETRO_RAINCLOUD: 2,
  [2]: "RETRO_RAINCLOUD",
  HANAMI: 3,
  [3]: "HANAMI",
  SUNRISE: 4,
  [4]: "SUNRISE",
  COTTON_CANDY: 5,
  [5]: "COTTON_CANDY",
  LOFI_VIBES: 6,
  [6]: "LOFI_VIBES",
  DESERT_KHAKI: 7,
  [7]: "DESERT_KHAKI",
  SUNSET: 8,
  [8]: "SUNSET",
  CHROMA_GLOW: 9,
  [9]: "CHROMA_GLOW",
  FOREST: 10,
  [10]: "FOREST",
  CRIMSON_MOON: 11,
  [11]: "CRIMSON_MOON",
  MIDNIGHT_BLURPLE: 12,
  [12]: "MIDNIGHT_BLURPLE",
  MARS: 13,
  [13]: "MARS",
  DUSK: 14,
  [14]: "DUSK",
  UNDER_THE_SEA: 15,
  [15]: "UNDER_THE_SEA",
  EASTER_EGG: 16,
  [16]: "EASTER_EGG",
  RETRO_STORM: 17,
  [17]: "RETRO_STORM",
  NEON_NIGHTS: 18,
  [18]: "NEON_NIGHTS",
  SEPIA: 19,
  [19]: "SEPIA",
  STRAWBERRY_LEMONADE: 20,
  [20]: "STRAWBERRY_LEMONADE",
  AURORA: 21,
  [21]: "AURORA",
  BLURPLE_TWILIGHT: 22,
  [22]: "BLURPLE_TWILIGHT",
  HEXAGON: 23,
  [23]: "HEXAGON",
};
const obj20 = { AUTO: 0, [0]: "AUTO", H12: 1, [1]: "H12", H23: 2, [2]: "H23" };
const obj21 = {
  LAUNCH_PAD_DISABLED: 0,
  [0]: "LAUNCH_PAD_DISABLED",
  LAUNCH_PAD_GESTURE_FULL_SCREEN: 1,
  [1]: "LAUNCH_PAD_GESTURE_FULL_SCREEN",
  LAUNCH_PAD_GESTURE_RIGHT_EDGE: 2,
  [2]: "LAUNCH_PAD_GESTURE_RIGHT_EDGE",
  LAUNCH_PAD_PULL_TAB: 3,
  [3]: "LAUNCH_PAD_PULL_TAB",
};
const obj22 = {
  SWIPE_RIGHT_TO_LEFT_UNSET: 0,
  [0]: "SWIPE_RIGHT_TO_LEFT_UNSET",
  SWIPE_RIGHT_TO_LEFT_CHANNEL_DETAILS: 1,
  [1]: "SWIPE_RIGHT_TO_LEFT_CHANNEL_DETAILS",
  SWIPE_RIGHT_TO_LEFT_REPLY: 2,
  [2]: "SWIPE_RIGHT_TO_LEFT_REPLY",
};
const obj23 = {
  UNSET_FAVORITE_CHANNEL_TYPE: 0,
  [0]: "UNSET_FAVORITE_CHANNEL_TYPE",
  REFERENCE_ORIGINAL: 1,
  [1]: "REFERENCE_ORIGINAL",
  CATEGORY: 2,
  [2]: "CATEGORY",
};
const obj24 = {
  UNSET_SAFETY_SETTINGS_PRESET: 0,
  [0]: "UNSET_SAFETY_SETTINGS_PRESET",
  BALANCED: 1,
  [1]: "BALANCED",
  STRICT: 2,
  [2]: "STRICT",
  RELAXED: 3,
  [3]: "RELAXED",
  CUSTOM: 4,
  [4]: "CUSTOM",
};
const obj25 = {
  UNSPECIFIED: 0,
  [0]: "UNSPECIFIED",
  ALL: 1,
  [1]: "ALL",
  BOOKMARKS: 2,
  [2]: "BOOKMARKS",
  REMINDERS: 3,
  [3]: "REMINDERS",
};
const obj26 = {
  VOICE: 0,
  [0]: "VOICE",
  STREAM: 1,
  [1]: "STREAM",
  VIDEO_BACKGROUND: 2,
  [2]: "VIDEO_BACKGROUND",
  ACTIVITY: 3,
  [3]: "ACTIVITY",
  IN_APP_REPORTS: 4,
  [4]: "IN_APP_REPORTS",
  SEARCH_RESULTS: 8,
  [8]: "SEARCH_RESULTS",
  CONJURE: 10,
  [10]: "CONJURE",
};
const MessageType = fn(1199).MessageType;
class PreloadedUserSettings$Type extends MessageType {
  constructor() {
    obj = {
      no: 1,
      name: "versions",
      kind: "message",
      T() {
        return require("user_settings_shared").Versions;
      },
    };
    items = [, , , , , , , , , , , , , , , , , , , , , , , , , , ,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "inbox",
      kind: "message",
      T() {
        return closure_1_25;
      },
    };
    items[2] = {
      no: 3,
      name: "guilds",
      kind: "message",
      T() {
        return closure_1_26;
      },
    };
    items[3] = {
      no: 4,
      name: "user_content",
      kind: "message",
      T() {
        return closure_1_33;
      },
    };
    items[4] = {
      no: 5,
      name: "voice_and_video",
      kind: "message",
      T() {
        return closure_1_36;
      },
    };
    items[5] = {
      no: 6,
      name: "text_and_images",
      kind: "message",
      T() {
        return textAndImagesSettingsType;
      },
    };
    items[6] = {
      no: 7,
      name: "notifications",
      kind: "message",
      T() {
        return notificationSettingsType;
      },
    };
    items[7] = {
      no: 8,
      name: "privacy",
      kind: "message",
      T() {
        return privacySettingsType;
      },
    };
    items[8] = {
      no: 9,
      name: "debug",
      kind: "message",
      T() {
        return closure_1_44;
      },
    };
    items[9] = {
      no: 10,
      name: "game_library",
      kind: "message",
      T() {
        return closure_1_45;
      },
    };
    items[10] = {
      no: 11,
      name: "status",
      kind: "message",
      T() {
        return closure_1_46;
      },
    };
    items[11] = {
      no: 12,
      name: "localization",
      kind: "message",
      T() {
        return closure_1_48;
      },
    };
    items[12] = {
      no: 13,
      name: "appearance",
      kind: "message",
      T() {
        return appearanceSettingsType;
      },
    };
    items[13] = {
      no: 14,
      name: "guild_folders",
      kind: "message",
      T() {
        return closure_1_53;
      },
    };
    items[14] = {
      no: 15,
      name: "favorites",
      kind: "message",
      T() {
        return closure_1_55;
      },
    };
    items[15] = {
      no: 16,
      name: "audio_context_settings",
      kind: "message",
      T() {
        return closure_1_58;
      },
    };
    items[16] = {
      no: 17,
      name: "communities",
      kind: "message",
      T() {
        return closure_1_59;
      },
    };
    items[17] = {
      no: 18,
      name: "broadcast",
      kind: "message",
      T() {
        return closure_1_62;
      },
    };
    items[18] = {
      no: 19,
      name: "clips",
      kind: "message",
      T() {
        return closure_1_63;
      },
    };
    items[19] = {
      no: 20,
      name: "for_later",
      kind: "message",
      T() {
        return closure_1_67;
      },
    };
    items[20] = {
      no: 21,
      name: "safety_settings",
      kind: "message",
      T() {
        return closure_1_66;
      },
    };
    items[21] = {
      no: 22,
      name: "icymi_settings",
      kind: "message",
      T() {
        return closure_1_68;
      },
    };
    items[22] = {
      no: 23,
      name: "applications",
      kind: "message",
      T() {
        return closure_1_69;
      },
    };
    items[23] = {
      no: 24,
      name: "ads",
      kind: "message",
      T() {
        return closure_1_73;
      },
    };
    items[24] = {
      no: 25,
      name: "in_app_feedback_settings",
      kind: "message",
      T() {
        return closure_1_76;
      },
    };
    items[25] = {
      no: 26,
      name: "app_version_settings",
      kind: "message",
      T() {
        return closure_1_77;
      },
    };
    obj1 = { no: 27, name: "conjure", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_78;
      }
    }
    obj1.T = T;
    items[26] = obj1;
    items[27] = {
      no: 28,
      name: "labs",
      kind: "message",
      T() {
        return conjureSettingsType1;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.PreloadedUserSettings", items, T);
    return tmp1;
  }
}
const prototype = PreloadedUserSettings$Type.prototype;
prototype["create"] = function create(partialSettings) {
  const obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype["internalBinaryRead"] = function internalBinaryRead(pos, arg1, arg2, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  if (pos.pos < pos.pos + arg1) {
    [r10019, r10020] = pos.tag();
    const tmp3 = _slicedToArray(pos.tag(), 2);
  }
  return obj;
};
prototype["internalBinaryWrite"] = function internalBinaryWrite(versions, tag, writeUnknownFields) {
  if (versions.versions) {
    const Versions = user_settings_shared.Versions;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = Versions.internalBinaryWrite(
      versions.versions,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = Versions.internalBinaryWrite(
      versions.versions,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.inbox) {
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined1 = closure_25
      .internalBinaryWrite(versions.inbox, tag.tag(2, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult1 = closure_25.internalBinaryWrite(
      versions.inbox,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.guilds) {
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined2 = closure_26
      .internalBinaryWrite(versions.guilds, tag.tag(3, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult2 = closure_26.internalBinaryWrite(
      versions.guilds,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.userContent) {
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined3 = closure_33
      .internalBinaryWrite(
        versions.userContent,
        tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult3 = closure_33.internalBinaryWrite(
      versions.userContent,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.voiceAndVideo) {
    const tagResult4 = tag.tag(5, _mod1199.WireType.LengthDelimited);
    const joined4 = closure_36
      .internalBinaryWrite(
        versions.voiceAndVideo,
        tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult4 = closure_36.internalBinaryWrite(
      versions.voiceAndVideo,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.textAndImages) {
    const tagResult5 = tag.tag(6, _mod1199.WireType.LengthDelimited);
    const joined5 = textAndImagesSettingsType
      .internalBinaryWrite(
        versions.textAndImages,
        tag.tag(6, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult5 = textAndImagesSettingsType.internalBinaryWrite(
      versions.textAndImages,
      tag.tag(6, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.notifications) {
    const tagResult6 = tag.tag(7, _mod1199.WireType.LengthDelimited);
    const joined6 = notificationSettingsType
      .internalBinaryWrite(
        versions.notifications,
        tag.tag(7, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult6 = notificationSettingsType.internalBinaryWrite(
      versions.notifications,
      tag.tag(7, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.privacy) {
    const tagResult7 = tag.tag(8, _mod1199.WireType.LengthDelimited);
    const joined7 = privacySettingsType
      .internalBinaryWrite(versions.privacy, tag.tag(8, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult7 = privacySettingsType.internalBinaryWrite(
      versions.privacy,
      tag.tag(8, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.debug) {
    const tagResult8 = tag.tag(9, _mod1199.WireType.LengthDelimited);
    const joined8 = closure_44
      .internalBinaryWrite(versions.debug, tag.tag(9, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult8 = closure_44.internalBinaryWrite(
      versions.debug,
      tag.tag(9, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.gameLibrary) {
    const tagResult9 = tag.tag(10, _mod1199.WireType.LengthDelimited);
    const joined9 = closure_45
      .internalBinaryWrite(
        versions.gameLibrary,
        tag.tag(10, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult9 = closure_45.internalBinaryWrite(
      versions.gameLibrary,
      tag.tag(10, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.status) {
    const tagResult10 = tag.tag(11, _mod1199.WireType.LengthDelimited);
    const joined10 = closure_46
      .internalBinaryWrite(versions.status, tag.tag(11, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult10 = closure_46.internalBinaryWrite(
      versions.status,
      tag.tag(11, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.localization) {
    const tagResult11 = tag.tag(12, _mod1199.WireType.LengthDelimited);
    const joined11 = closure_48
      .internalBinaryWrite(
        versions.localization,
        tag.tag(12, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult11 = closure_48.internalBinaryWrite(
      versions.localization,
      tag.tag(12, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.appearance) {
    const tagResult12 = tag.tag(13, _mod1199.WireType.LengthDelimited);
    const joined12 = appearanceSettingsType
      .internalBinaryWrite(
        versions.appearance,
        tag.tag(13, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult12 = appearanceSettingsType.internalBinaryWrite(
      versions.appearance,
      tag.tag(13, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.guildFolders) {
    const tagResult13 = tag.tag(14, _mod1199.WireType.LengthDelimited);
    const joined13 = closure_53
      .internalBinaryWrite(
        versions.guildFolders,
        tag.tag(14, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult13 = closure_53.internalBinaryWrite(
      versions.guildFolders,
      tag.tag(14, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.favorites) {
    const tagResult14 = tag.tag(15, _mod1199.WireType.LengthDelimited);
    const joined14 = closure_55
      .internalBinaryWrite(
        versions.favorites,
        tag.tag(15, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult14 = closure_55.internalBinaryWrite(
      versions.favorites,
      tag.tag(15, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.audioContextSettings) {
    const tagResult15 = tag.tag(16, _mod1199.WireType.LengthDelimited);
    const joined15 = closure_58
      .internalBinaryWrite(
        versions.audioContextSettings,
        tag.tag(16, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult15 = closure_58.internalBinaryWrite(
      versions.audioContextSettings,
      tag.tag(16, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.communities) {
    const tagResult16 = tag.tag(17, _mod1199.WireType.LengthDelimited);
    const joined16 = closure_59
      .internalBinaryWrite(
        versions.communities,
        tag.tag(17, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult16 = closure_59.internalBinaryWrite(
      versions.communities,
      tag.tag(17, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.broadcast) {
    const tagResult17 = tag.tag(18, _mod1199.WireType.LengthDelimited);
    const joined17 = closure_62
      .internalBinaryWrite(
        versions.broadcast,
        tag.tag(18, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult17 = closure_62.internalBinaryWrite(
      versions.broadcast,
      tag.tag(18, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.clips) {
    const tagResult18 = tag.tag(19, _mod1199.WireType.LengthDelimited);
    const joined18 = closure_63
      .internalBinaryWrite(versions.clips, tag.tag(19, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult18 = closure_63.internalBinaryWrite(
      versions.clips,
      tag.tag(19, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.forLater) {
    const tagResult19 = tag.tag(20, _mod1199.WireType.LengthDelimited);
    const joined19 = closure_67
      .internalBinaryWrite(versions.forLater, tag.tag(20, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult19 = closure_67.internalBinaryWrite(
      versions.forLater,
      tag.tag(20, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.safetySettings) {
    const tagResult20 = tag.tag(21, _mod1199.WireType.LengthDelimited);
    const joined20 = closure_66
      .internalBinaryWrite(
        versions.safetySettings,
        tag.tag(21, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult20 = closure_66.internalBinaryWrite(
      versions.safetySettings,
      tag.tag(21, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.icymiSettings) {
    const tagResult21 = tag.tag(22, _mod1199.WireType.LengthDelimited);
    const joined21 = closure_68
      .internalBinaryWrite(
        versions.icymiSettings,
        tag.tag(22, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult21 = closure_68.internalBinaryWrite(
      versions.icymiSettings,
      tag.tag(22, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.applications) {
    const tagResult22 = tag.tag(23, _mod1199.WireType.LengthDelimited);
    const joined22 = closure_69
      .internalBinaryWrite(
        versions.applications,
        tag.tag(23, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult22 = closure_69.internalBinaryWrite(
      versions.applications,
      tag.tag(23, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.ads) {
    const tagResult23 = tag.tag(24, _mod1199.WireType.LengthDelimited);
    const joined23 = closure_73
      .internalBinaryWrite(versions.ads, tag.tag(24, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult23 = closure_73.internalBinaryWrite(
      versions.ads,
      tag.tag(24, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.inAppFeedbackSettings) {
    const tagResult24 = tag.tag(25, _mod1199.WireType.LengthDelimited);
    const joined24 = closure_76
      .internalBinaryWrite(
        versions.inAppFeedbackSettings,
        tag.tag(25, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult24 = closure_76.internalBinaryWrite(
      versions.inAppFeedbackSettings,
      tag.tag(25, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.appVersionSettings) {
    const tagResult25 = tag.tag(26, _mod1199.WireType.LengthDelimited);
    const joined25 = closure_77
      .internalBinaryWrite(
        versions.appVersionSettings,
        tag.tag(26, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult25 = closure_77.internalBinaryWrite(
      versions.appVersionSettings,
      tag.tag(26, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.conjure) {
    const tagResult26 = tag.tag(27, _mod1199.WireType.LengthDelimited);
    const joined26 = closure_78
      .internalBinaryWrite(versions.conjure, tag.tag(27, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult26 = closure_78.internalBinaryWrite(
      versions.conjure,
      tag.tag(27, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (versions.labs) {
    const tagResult27 = tag.tag(28, _mod1199.WireType.LengthDelimited);
    const joined27 = conjureSettingsType1
      .internalBinaryWrite(versions.labs, tag.tag(28, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult27 = conjureSettingsType1.internalBinaryWrite(
      versions.labs,
      tag.tag(28, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, versions, tag);
  }
  return tag;
};
const preloadedUserSettingsType = new PreloadedUserSettings$Type();
const MessageType2 = fn(1199).MessageType;
class InboxSettings$Type extends MessageType2 {
  constructor() {
    obj = {
      no: 1,
      name: "current_tab",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.InboxTab", InboxTab, "INBOX_TAB_"];
        return items;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = { no: 2, name: "viewed_tutorial", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.discord_users.v1.InboxSettings", items, new.target);
    return tmp1;
  }
}
const prototype2 = InboxSettings$Type.prototype;
prototype2["create"] = function create(partialSettings) {
  const obj = { currentTab: 0, viewedTutorial: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype2["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.currentTab = pos.int32();
      } else if (2 === tmp5) {
        obj.viewedTutorial = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype2["internalBinaryWrite"] = function internalBinaryWrite(currentTab, tag, writeUnknownFields) {
  if (0 !== currentTab.currentTab) {
    tag.tag(1, _mod1199.WireType.Varint).int32(currentTab.currentTab);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  if (false !== currentTab.viewedTutorial) {
    tag.tag(2, _mod1199.WireType.Varint).bool(currentTab.viewedTutorial);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, currentTab, tag);
  }
  return tag;
};
let items = [
  {
    no: 1,
    name: "current_tab",
    kind: "enum",
    T() {
      items = ["discord_protos.discord_users.v1.InboxTab", InboxTab, "INBOX_TAB_"];
      return items;
    },
  },
  { no: 2, name: "viewed_tutorial", kind: "scalar", T: 8 },
];
const tmp9 = new "CUSTOM"(
  "discord_protos.discord_users.v1.InboxSettings",
  items,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  tmp3,
  tmp2,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_25 = tmp9;
const MessageType3 = fn(1199).MessageType;
class AllGuildSettings$Type extends MessageType3 {
  constructor() {
    obj = {
      no: 1,
      name: "guilds",
      kind: "map",
      K: 6,
      V: {
        kind: "message",
        T() {
          return guildSettingsType;
        },
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.discord_users.v1.AllGuildSettings", items, new.target);
    return tmp1;
  }
}
const prototype3 = AllGuildSettings$Type.prototype;
prototype3["create"] = function create(partialSettings) {
  const obj = { guilds: {} };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype3["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let binaryReadMap1Result = self.binaryReadMap1(obj.guilds, pos, readUnknownField);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype3["binaryReadMap1"] = function binaryReadMap1(arg0, pos, arg2) {
  const sum = pos.pos + pos.uint32();
  let obj;
  let str;
  if (pos.pos < sum) {
    while (true) {
      let tmp6 = _slicedToArray(pos.tag(), 2);
      [tmp7, r10020] = tmp6;
      let str1 = tmp3;
      if (1 === tmp7) {
        let str3 = pos.fixed64();
        str1 = str3.toString();
        let internalBinaryReadResult = tmp2;
      } else if (2 !== tmp7) {
        break;
      } else {
        internalBinaryReadResult = guildSettingsType.internalBinaryRead(pos, pos.uint32(), arg2);
      }
      tmp2 = internalBinaryReadResult;
      tmp3 = str1;
      obj = internalBinaryReadResult;
      str = str1;
    }
    const _globalThis = globalThis;
    const error = new Error(
      "unknown map entry field for field discord_protos.discord_users.v1.AllGuildSettings.guilds",
    );
    throw error;
  }
  if (str == null) {
    str = "0";
  }
  if (obj == null) {
    obj = guildSettingsType.create();
  }
  arg0[str] = obj;
};
prototype3["internalBinaryWrite"] = function internalBinaryWrite(guilds, tag, writeUnknownFields) {
  const keys = Object.keys(guilds.guilds);
  const iter = keys[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    let forkResult = tagResult.fork();
    let tagResult1 = forkResult.tag(1, _mod1199.WireType.Bit64);
    let fixed64Result = tagResult1.fixed64(nextResult);
    let tagResult2 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    let forkResult1 = tagResult2.fork();
    let internalBinaryWriteResult = guildSettingsType.internalBinaryWrite(
      guilds.guilds[nextResult],
      tag,
      writeUnknownFields,
    );
    let joined = tag.join();
    let joined1 = joined.join();
    continue;
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, guilds, tag);
  }
  return tag;
};
const items1 = [
  {
    no: 1,
    name: "guilds",
    kind: "map",
    K: 6,
    V: {
      kind: "message",
      T() {
        return guildSettingsType;
      },
    },
  },
];
let tmp10 = new "CUSTOM"(
  "discord_protos.discord_users.v1.AllGuildSettings",
  items1,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_26 = tmp10;
const MessageType4 = fn(1199).MessageType;
class GuildDismissibleContentState$Type extends MessageType4 {
  constructor() {
    items = [, , , ,];
    items[0] = { no: 1, name: "dismissed", kind: "scalar", T: 8 };
    items[1] = { no: 2, name: "last_dismissed_version", kind: "scalar", T: 13 };
    items[2] = { no: 3, name: "last_dismissed_at_ms", kind: "scalar", T: 4 };
    items[3] = { no: 4, name: "last_dismissed_object_id", kind: "scalar", T: 4 };
    items[4] = { no: 5, name: "num_times_dismissed", kind: "scalar", T: 13 };
    tmp1 = new tmp("discord_protos.discord_users.v1.GuildDismissibleContentState", items, new.target);
    return tmp1;
  }
}
const prototype4 = GuildDismissibleContentState$Type.prototype;
prototype4["create"] = function create(partialSettings) {
  const obj = {
    dismissed: false,
    lastDismissedVersion: 0,
    lastDismissedAtMs: "0",
    lastDismissedObjectId: "0",
    numTimesDismissed: 0,
  };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype4["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.dismissed = pos.bool();
      } else if (2 === tmp5) {
        obj.lastDismissedVersion = pos.uint32();
      } else if (3 === tmp5) {
        let str5 = pos.uint64();
        obj.lastDismissedAtMs = str5.toString();
      } else if (4 === tmp5) {
        let str4 = pos.uint64();
        obj.lastDismissedObjectId = str4.toString();
      } else if (5 === tmp5) {
        obj.numTimesDismissed = pos.uint32();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype4["internalBinaryWrite"] = function internalBinaryWrite(dismissed, tag, writeUnknownFields) {
  if (false !== dismissed.dismissed) {
    tag.tag(1, _mod1199.WireType.Varint).bool(dismissed.dismissed);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  if (0 !== dismissed.lastDismissedVersion) {
    tag.tag(2, _mod1199.WireType.Varint).uint32(dismissed.lastDismissedVersion);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Varint);
  }
  if ("0" !== dismissed.lastDismissedAtMs) {
    tag.tag(3, _mod1199.WireType.Varint).uint64(dismissed.lastDismissedAtMs);
    const tagResult2 = tag.tag(3, _mod1199.WireType.Varint);
  }
  if ("0" !== dismissed.lastDismissedObjectId) {
    tag.tag(4, _mod1199.WireType.Varint).uint64(dismissed.lastDismissedObjectId);
    const tagResult3 = tag.tag(4, _mod1199.WireType.Varint);
  }
  if (0 !== dismissed.numTimesDismissed) {
    tag.tag(5, _mod1199.WireType.Varint).uint32(dismissed.numTimesDismissed);
    const tagResult4 = tag.tag(5, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, dismissed, tag);
  }
  return tag;
};
const items2 = [
  { no: 1, name: "dismissed", kind: "scalar", T: 8 },
  { no: 2, name: "last_dismissed_version", kind: "scalar", T: 13 },
  { no: 3, name: "last_dismissed_at_ms", kind: "scalar", T: 4 },
  { no: 4, name: "last_dismissed_object_id", kind: "scalar", T: 4 },
  { no: 5, name: "num_times_dismissed", kind: "scalar", T: 13 },
];
const tmp11 = new "CUSTOM"(
  "discord_protos.discord_users.v1.GuildDismissibleContentState",
  items2,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_27 = tmp11;
const MessageType5 = fn(1199).MessageType;
class GuildSettings$Type extends MessageType5 {
  constructor() {
    obj = {
      no: 1,
      name: "channels",
      kind: "map",
      K: 6,
      V: {
        kind: "message",
        T() {
          return closure_1_30;
        },
      },
    };
    items = [, , , , , , , , , , , ,];
    items[0] = obj;
    items[1] = { no: 2, name: "hub_progress", kind: "scalar", T: 13 };
    items[2] = { no: 3, name: "guild_onboarding_progress", kind: "scalar", T: 13 };
    items[3] = {
      no: 4,
      name: "guild_recents_dismissed_at",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    items[4] = { no: 5, name: "dismissed_guild_content", kind: "scalar", T: 12 };
    items[5] = {
      no: 6,
      name: "join_sound",
      kind: "message",
      T() {
        return closure_1_61;
      },
    };
    items[6] = {
      no: 7,
      name: "mobile_redesign_channel_list_settings",
      kind: "message",
      T() {
        return closure_1_49;
      },
    };
    items[7] = { no: 8, name: "disable_raid_alert_push", kind: "scalar", T: 8 };
    items[8] = { no: 9, name: "disable_raid_alert_nag", kind: "scalar", T: 8 };
    items[9] = {
      no: 10,
      name: "custom_notification_sound_config",
      kind: "message",
      T() {
        return closure_1_31;
      },
    };
    items[10] = { no: 11, name: "leaderboards_disabled", kind: "scalar", T: 8 };
    obj1 = { no: 12, name: "guild_dismissible_content_states", kind: "map", K: 5, V: null };
    obj4 = { kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_27;
      }
    }
    obj4.T = T;
    obj1.V = obj4;
    items[11] = obj1;
    items[12] = {
      no: 13,
      name: "guild_theme_source_preference",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.GuildThemeSourcePreference", obj16, "GUILD_THEME_SOURCE_PREFERENCE_"];
        return items;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.GuildSettings", items, T);
    return tmp1;
  }
}
const prototype5 = GuildSettings$Type.prototype;
prototype5["create"] = function create(partialSettings) {
  const obj = {
    channels: {},
    hubProgress: 0,
    guildOnboardingProgress: 0,
    dismissedGuildContent: null,
    disableRaidAlertPush: false,
    disableRaidAlertNag: false,
    leaderboardsDisabled: false,
    guildDismissibleContentStates: null,
    guildThemeSourcePreference: 0,
  };
  const uint8Array = new Uint8Array(0);
  obj.dismissedGuildContent = uint8Array;
  obj.guildDismissibleContentStates = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmp2Result = _mod1199;
  }
  return obj;
};
prototype5["internalBinaryRead"] = function internalBinaryRead(pos, arg1, arg2, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  if (pos.pos < pos.pos + arg1) {
    [r10019, r10020] = pos.tag();
    const tmp3 = _slicedToArray(pos.tag(), 2);
  }
  return obj;
};
prototype5["binaryReadMap1"] = function binaryReadMap1(arg0, pos, arg2) {
  const sum = pos.pos + pos.uint32();
  let obj;
  let str;
  if (pos.pos < sum) {
    while (true) {
      let tmp6 = _slicedToArray(pos.tag(), 2);
      [tmp7, r10020] = tmp6;
      let str1 = tmp3;
      if (1 === tmp7) {
        let str3 = pos.fixed64();
        str1 = str3.toString();
        let internalBinaryReadResult = tmp2;
      } else if (2 !== tmp7) {
        break;
      } else {
        internalBinaryReadResult = closure_30.internalBinaryRead(pos, pos.uint32(), arg2);
      }
      tmp2 = internalBinaryReadResult;
      tmp3 = str1;
      obj = internalBinaryReadResult;
      str = str1;
    }
    const _globalThis = globalThis;
    const error = new Error("unknown map entry field for field discord_protos.discord_users.v1.GuildSettings.channels");
    throw error;
  }
  if (str == null) {
    str = "0";
  }
  if (obj == null) {
    obj = closure_30.create();
  }
  arg0[str] = obj;
};
prototype5["binaryReadMap12"] = function binaryReadMap12(arg0, pos, arg2) {
  const sum = pos.pos + pos.uint32();
  let obj;
  let num;
  if (pos.pos < sum) {
    while (true) {
      let tmp6 = _slicedToArray(pos.tag(), 2);
      [tmp7, r10020] = tmp6;
      let int32Result = tmp3;
      if (1 === tmp7) {
        int32Result = pos.int32();
        let internalBinaryReadResult = tmp2;
      } else if (2 !== tmp7) {
        break;
      } else {
        internalBinaryReadResult = closure_27.internalBinaryRead(pos, pos.uint32(), arg2);
      }
      tmp2 = internalBinaryReadResult;
      tmp3 = int32Result;
      obj = internalBinaryReadResult;
      num = int32Result;
    }
    const _globalThis = globalThis;
    const error = new Error(
      "unknown map entry field for field discord_protos.discord_users.v1.GuildSettings.guild_dismissible_content_states",
    );
    throw error;
  }
  if (num == null) {
    num = 0;
  }
  if (obj == null) {
    obj = closure_27.create();
  }
  arg0[num] = obj;
};
prototype5["internalBinaryWrite"] = function internalBinaryWrite(channels, tag, writeUnknownFields) {
  const keys = Object.keys(channels.channels);
  const iter = keys[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    let forkResult = tagResult.fork();
    let tagResult1 = forkResult.tag(1, _mod1199.WireType.Bit64);
    let fixed64Result = tagResult1.fixed64(nextResult);
    let tagResult2 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    let forkResult1 = tagResult2.fork();
    let internalBinaryWriteResult = closure_30.internalBinaryWrite(
      channels.channels[nextResult],
      tag,
      writeUnknownFields,
    );
    let joined = tag.join();
    let joined1 = joined.join();
    continue;
  }
  if (0 !== channels.hubProgress) {
    tag.tag(2, _mod1199.WireType.Varint).uint32(channels.hubProgress);
    const tagResult3 = tag.tag(2, _mod1199.WireType.Varint);
  }
  if (0 !== channels.guildOnboardingProgress) {
    tag.tag(3, _mod1199.WireType.Varint).uint32(channels.guildOnboardingProgress);
    const tagResult4 = tag.tag(3, _mod1199.WireType.Varint);
  }
  if (channels.guildRecentsDismissedAt) {
    const Timestamp = timestamp.Timestamp;
    const tagResult5 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined2 = Timestamp.internalBinaryWrite(
      channels.guildRecentsDismissedAt,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = Timestamp.internalBinaryWrite(
      channels.guildRecentsDismissedAt,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (channels.dismissedGuildContent.length) {
    tag.tag(5, _mod1199.WireType.LengthDelimited).bytes(channels.dismissedGuildContent);
    const tagResult6 = tag.tag(5, _mod1199.WireType.LengthDelimited);
  }
  if (channels.joinSound) {
    const tagResult7 = tag.tag(6, _mod1199.WireType.LengthDelimited);
    const joined3 = closure_61
      .internalBinaryWrite(channels.joinSound, tag.tag(6, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult2 = closure_61.internalBinaryWrite(
      channels.joinSound,
      tag.tag(6, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (channels.mobileRedesignChannelListSettings) {
    const tagResult8 = tag.tag(7, _mod1199.WireType.LengthDelimited);
    const joined4 = closure_49
      .internalBinaryWrite(
        channels.mobileRedesignChannelListSettings,
        tag.tag(7, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult3 = closure_49.internalBinaryWrite(
      channels.mobileRedesignChannelListSettings,
      tag.tag(7, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (false !== channels.disableRaidAlertPush) {
    tag.tag(8, _mod1199.WireType.Varint).bool(channels.disableRaidAlertPush);
    const tagResult9 = tag.tag(8, _mod1199.WireType.Varint);
  }
  if (false !== channels.disableRaidAlertNag) {
    tag.tag(9, _mod1199.WireType.Varint).bool(channels.disableRaidAlertNag);
    const tagResult10 = tag.tag(9, _mod1199.WireType.Varint);
  }
  if (channels.customNotificationSoundConfig) {
    const tagResult11 = tag.tag(10, _mod1199.WireType.LengthDelimited);
    const joined5 = closure_31
      .internalBinaryWrite(
        channels.customNotificationSoundConfig,
        tag.tag(10, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult4 = closure_31.internalBinaryWrite(
      channels.customNotificationSoundConfig,
      tag.tag(10, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (false !== channels.leaderboardsDisabled) {
    tag.tag(11, _mod1199.WireType.Varint).bool(channels.leaderboardsDisabled);
    const tagResult12 = tag.tag(11, _mod1199.WireType.Varint);
  }
  const keys1 = Object.keys(channels.guildDismissibleContentStates);
  const iter2 = keys1[Symbol.iterator]();
  const nextResult1 = iter2.next();
  while (iter2 !== undefined) {
    let tagResult13 = tag.tag(12, _mod1199.WireType.LengthDelimited);
    let forkResult2 = tagResult13.fork();
    let tagResult14 = forkResult2.tag(1, _mod1199.WireType.Varint);
    let _parseInt = parseInt;
    let int32Result = tagResult14.int32(parseInt(nextResult1));
    let tagResult15 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    let forkResult3 = tagResult15.fork();
    let internalBinaryWriteResult5 = closure_27.internalBinaryWrite(
      channels.guildDismissibleContentStates[nextResult1],
      tag,
      writeUnknownFields,
    );
    let joined6 = tag.join();
    let joined7 = joined6.join();
    continue;
  }
  if (0 !== channels.guildThemeSourcePreference) {
    tag.tag(13, _mod1199.WireType.Varint).int32(channels.guildThemeSourcePreference);
    const tagResult16 = tag.tag(13, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, channels, tag);
  }
  return tag;
};
const guildSettingsType = new GuildSettings$Type();
const MessageType6 = fn(1199).MessageType;
class ChannelIconEmoji$Type extends MessageType6 {
  constructor() {
    obj = {
      no: 1,
      name: "id",
      kind: "message",
      T() {
        return require("wrappers").UInt64Value;
      },
    };
    items = [, ,];
    items[0] = obj;
    obj1 = { no: 2, name: "name", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[4]).StringValue;
      }
    }
    obj1.T = T;
    items[1] = obj1;
    items[2] = {
      no: 3,
      name: "color",
      kind: "message",
      T() {
        return require("wrappers").UInt64Value;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.ChannelIconEmoji", items, T);
    return tmp1;
  }
}
const prototype6 = ChannelIconEmoji$Type.prototype;
prototype6["create"] = function create(partialSettings) {
  const obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype6["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let UInt64Value2 = wrappers.UInt64Value;
        obj.id = UInt64Value2.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.id);
      } else if (2 === tmp5) {
        let StringValue = wrappers.StringValue;
        obj.name = StringValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.name);
      } else if (3 === tmp5) {
        let UInt64Value = wrappers.UInt64Value;
        obj.color = UInt64Value.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.color);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype6["internalBinaryWrite"] = function internalBinaryWrite(id, tag, writeUnknownFields) {
  if (id.id) {
    const UInt64Value = wrappers.UInt64Value;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = UInt64Value.internalBinaryWrite(
      id.id,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = UInt64Value.internalBinaryWrite(
      id.id,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (id.name) {
    const StringValue = wrappers.StringValue;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined1 = StringValue.internalBinaryWrite(
      id.name,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = StringValue.internalBinaryWrite(
      id.name,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (id.color) {
    const UInt64Value2 = wrappers.UInt64Value;
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined2 = UInt64Value2.internalBinaryWrite(
      id.color,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = UInt64Value2.internalBinaryWrite(
      id.color,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, id, tag);
  }
  return tag;
};
const items3 = [
  {
    no: 1,
    name: "id",
    kind: "message",
    T() {
      return require("wrappers").UInt64Value;
    },
  },
  {
    no: 2,
    name: "name",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
  {
    no: 3,
    name: "color",
    kind: "message",
    T() {
      return require("wrappers").UInt64Value;
    },
  },
];
let tmp13 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.ChannelIconEmoji",
  items3,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_29 = tmp13;
const MessageType7 = fn(1199).MessageType;
class ChannelSettings$Type extends MessageType7 {
  constructor() {
    items = [, ,];
    items[0] = { no: 1, name: "collapsed_in_inbox", kind: "scalar", T: 8 };
    obj = { no: 2, name: "icon_emoji", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_29;
      }
    }
    obj.T = T;
    items[1] = obj;
    items[2] = {
      no: 3,
      name: "custom_notification_sound_config",
      kind: "message",
      T() {
        return closure_1_31;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.ChannelSettings", items, T);
    return tmp1;
  }
}
const prototype7 = ChannelSettings$Type.prototype;
prototype7["create"] = function create(partialSettings) {
  const obj = { collapsedInInbox: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype7["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.collapsedInInbox = pos.bool();
      } else if (2 === tmp5) {
        obj.iconEmoji = closure_29.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.iconEmoji);
      } else if (3 === tmp5) {
        obj.customNotificationSoundConfig = closure_31.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.customNotificationSoundConfig,
        );
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype7["internalBinaryWrite"] = function internalBinaryWrite(collapsedInInbox, tag, writeUnknownFields) {
  if (false !== collapsedInInbox.collapsedInInbox) {
    tag.tag(1, _mod1199.WireType.Varint).bool(collapsedInInbox.collapsedInInbox);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  if (collapsedInInbox.iconEmoji) {
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined = closure_29
      .internalBinaryWrite(
        collapsedInInbox.iconEmoji,
        tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult = closure_29.internalBinaryWrite(
      collapsedInInbox.iconEmoji,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (collapsedInInbox.customNotificationSoundConfig) {
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined1 = closure_31
      .internalBinaryWrite(
        collapsedInInbox.customNotificationSoundConfig,
        tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult1 = closure_31.internalBinaryWrite(
      collapsedInInbox.customNotificationSoundConfig,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, collapsedInInbox, tag);
  }
  return tag;
};
const items4 = [
  { no: 1, name: "collapsed_in_inbox", kind: "scalar", T: 8 },
  {
    no: 2,
    name: "icon_emoji",
    kind: "message",
    T() {
      return closure_1_29;
    },
  },
  {
    no: 3,
    name: "custom_notification_sound_config",
    kind: "message",
    T() {
      return closure_1_31;
    },
  },
];
const tmp14 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.ChannelSettings",
  items4,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_30 = tmp14;
const MessageType8 = fn(1199).MessageType;
class CustomNotificationSoundConfig$Type extends MessageType8 {
  constructor() {
    obj = {
      no: 1,
      name: "notification_sound_pack_id",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.discord_users.v1.CustomNotificationSoundConfig", items, new.target);
    return tmp1;
  }
}
const prototype8 = CustomNotificationSoundConfig$Type.prototype;
prototype8["create"] = function create(partialSettings) {
  const obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype8["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let StringValue = wrappers.StringValue;
        obj.notificationSoundPackId = StringValue.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.notificationSoundPackId,
        );
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype8["internalBinaryWrite"] = function internalBinaryWrite(notificationSoundPackId, tag, writeUnknownFields) {
  if (notificationSoundPackId.notificationSoundPackId) {
    const StringValue = wrappers.StringValue;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = StringValue.internalBinaryWrite(
      notificationSoundPackId.notificationSoundPackId,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = StringValue.internalBinaryWrite(
      notificationSoundPackId.notificationSoundPackId,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, notificationSoundPackId, tag);
  }
  return tag;
};
const items5 = [
  {
    no: 1,
    name: "notification_sound_pack_id",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
];
let tmp15 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.CustomNotificationSoundConfig",
  items5,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_31 = tmp15;
const MessageType9 = fn(1199).MessageType;
class RecurringDismissibleContentState$Type extends MessageType9 {
  constructor() {
    items = [, , ,];
    items[0] = { no: 1, name: "last_dismissed_version", kind: "scalar", T: 13 };
    items[1] = { no: 2, name: "last_dismissed_at_ms", kind: "scalar", T: 4 };
    items[2] = { no: 3, name: "last_dismissed_object_id", kind: "scalar", T: 4 };
    items[3] = { no: 4, name: "num_times_dismissed", kind: "scalar", T: 13 };
    tmp1 = new tmp("discord_protos.discord_users.v1.RecurringDismissibleContentState", items, new.target);
    return tmp1;
  }
}
const prototype9 = RecurringDismissibleContentState$Type.prototype;
prototype9["create"] = function create(partialSettings) {
  const obj = { lastDismissedVersion: 0, lastDismissedAtMs: "0", lastDismissedObjectId: "0", numTimesDismissed: 0 };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype9["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.lastDismissedVersion = pos.uint32();
      } else if (2 === tmp5) {
        let str5 = pos.uint64();
        obj.lastDismissedAtMs = str5.toString();
      } else if (3 === tmp5) {
        let str4 = pos.uint64();
        obj.lastDismissedObjectId = str4.toString();
      } else if (4 === tmp5) {
        obj.numTimesDismissed = pos.uint32();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype9["internalBinaryWrite"] = function internalBinaryWrite(lastDismissedVersion, tag, writeUnknownFields) {
  if (0 !== lastDismissedVersion.lastDismissedVersion) {
    tag.tag(1, _mod1199.WireType.Varint).uint32(lastDismissedVersion.lastDismissedVersion);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  if ("0" !== lastDismissedVersion.lastDismissedAtMs) {
    tag.tag(2, _mod1199.WireType.Varint).uint64(lastDismissedVersion.lastDismissedAtMs);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Varint);
  }
  if ("0" !== lastDismissedVersion.lastDismissedObjectId) {
    tag.tag(3, _mod1199.WireType.Varint).uint64(lastDismissedVersion.lastDismissedObjectId);
    const tagResult2 = tag.tag(3, _mod1199.WireType.Varint);
  }
  if (0 !== lastDismissedVersion.numTimesDismissed) {
    tag.tag(4, _mod1199.WireType.Varint).uint32(lastDismissedVersion.numTimesDismissed);
    const tagResult3 = tag.tag(4, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, lastDismissedVersion, tag);
  }
  return tag;
};
const items6 = [
  { no: 1, name: "last_dismissed_version", kind: "scalar", T: 13 },
  { no: 2, name: "last_dismissed_at_ms", kind: "scalar", T: 4 },
  { no: 3, name: "last_dismissed_object_id", kind: "scalar", T: 4 },
  { no: 4, name: "num_times_dismissed", kind: "scalar", T: 13 },
];
const tmp16 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.RecurringDismissibleContentState",
  items6,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_32 = tmp16;
const MessageType10 = fn(1199).MessageType;
class UserContentSettings$Type extends MessageType10 {
  constructor() {
    items = [, , , , , , , ,];
    items[0] = { no: 1, name: "dismissed_contents", kind: "scalar", T: 12 };
    items[1] = {
      no: 2,
      name: "last_dismissed_outbound_promotion_start_date",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    items[2] = {
      no: 3,
      name: "premium_tier_0_modal_dismissed_at",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    items[3] = {
      no: 4,
      name: "guild_onboarding_upsell_dismissed_at",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    items[4] = {
      no: 5,
      name: "safety_user_sentiment_notice_dismissed_at",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    items[5] = { no: 6, name: "last_received_changelog_id", kind: "scalar", T: 6 };
    obj = { no: 7, name: "recurring_dismissible_content_states", kind: "map", K: 5, V: null };
    obj1 = { kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_32;
      }
    }
    obj1.T = T;
    obj.V = obj1;
    items[6] = obj;
    items[7] = { no: 8, name: "last_gift_intent_dismissed_at_ms", kind: "scalar", T: 6 };
    items[8] = { no: 9, name: "contextual_referral_upsell_dismissals_version", kind: "scalar", T: 6 };
    tmp1 = new tmp("discord_protos.discord_users.v1.UserContentSettings", items, T);
    return tmp1;
  }
}
const prototype10 = UserContentSettings$Type.prototype;
prototype10["create"] = function create(partialSettings) {
  const obj = {
    dismissedContents: null,
    lastReceivedChangelogId: "0",
    recurringDismissibleContentStates: null,
    lastGiftIntentDismissedAtMs: "0",
    contextualReferralUpsellDismissalsVersion: "0",
  };
  const uint8Array = new Uint8Array(0);
  obj.dismissedContents = uint8Array;
  obj.recurringDismissibleContentStates = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmp2Result = _mod1199;
  }
  return obj;
};
prototype10["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.dismissedContents = pos.bytes();
      } else if (2 === tmp5) {
        let StringValue = wrappers.StringValue;
        obj.lastDismissedOutboundPromotionStartDate = StringValue.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.lastDismissedOutboundPromotionStartDate,
        );
      } else if (3 === tmp5) {
        let Timestamp3 = timestamp.Timestamp;
        obj.premiumTier0ModalDismissedAt = Timestamp3.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.premiumTier0ModalDismissedAt,
        );
      } else if (4 === tmp5) {
        let Timestamp2 = timestamp.Timestamp;
        obj.guildOnboardingUpsellDismissedAt = Timestamp2.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.guildOnboardingUpsellDismissedAt,
        );
      } else if (5 === tmp5) {
        let Timestamp = timestamp.Timestamp;
        obj.safetyUserSentimentNoticeDismissedAt = Timestamp.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.safetyUserSentimentNoticeDismissedAt,
        );
      } else if (6 === tmp5) {
        let str6 = pos.fixed64();
        obj.lastReceivedChangelogId = str6.toString();
      } else if (7 === tmp5) {
        let binaryReadMap7Result = self.binaryReadMap7(obj.recurringDismissibleContentStates, pos, readUnknownField);
      } else if (8 === tmp5) {
        let str5 = pos.fixed64();
        obj.lastGiftIntentDismissedAtMs = str5.toString();
      } else if (9 === tmp5) {
        let str4 = pos.fixed64();
        obj.contextualReferralUpsellDismissalsVersion = str4.toString();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype10["binaryReadMap7"] = function binaryReadMap7(arg0, pos, arg2) {
  const sum = pos.pos + pos.uint32();
  let obj;
  let num;
  if (pos.pos < sum) {
    while (true) {
      let tmp6 = _slicedToArray(pos.tag(), 2);
      [tmp7, r10020] = tmp6;
      let int32Result = tmp3;
      if (1 === tmp7) {
        int32Result = pos.int32();
        let internalBinaryReadResult = tmp2;
      } else if (2 !== tmp7) {
        break;
      } else {
        internalBinaryReadResult = closure_32.internalBinaryRead(pos, pos.uint32(), arg2);
      }
      tmp2 = internalBinaryReadResult;
      tmp3 = int32Result;
      obj = internalBinaryReadResult;
      num = int32Result;
    }
    const _globalThis = globalThis;
    const error = new Error(
      "unknown map entry field for field discord_protos.discord_users.v1.UserContentSettings.recurring_dismissible_content_states",
    );
    throw error;
  }
  if (num == null) {
    num = 0;
  }
  if (obj == null) {
    obj = closure_32.create();
  }
  arg0[num] = obj;
};
prototype10["internalBinaryWrite"] = function internalBinaryWrite(dismissedContents, tag, writeUnknownFields) {
  if (dismissedContents.dismissedContents.length) {
    tag.tag(1, _mod1199.WireType.LengthDelimited).bytes(dismissedContents.dismissedContents);
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
  }
  if (dismissedContents.lastDismissedOutboundPromotionStartDate) {
    const StringValue = wrappers.StringValue;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined = StringValue.internalBinaryWrite(
      dismissedContents.lastDismissedOutboundPromotionStartDate,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = StringValue.internalBinaryWrite(
      dismissedContents.lastDismissedOutboundPromotionStartDate,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (dismissedContents.premiumTier0ModalDismissedAt) {
    const Timestamp = timestamp.Timestamp;
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined1 = Timestamp.internalBinaryWrite(
      dismissedContents.premiumTier0ModalDismissedAt,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = Timestamp.internalBinaryWrite(
      dismissedContents.premiumTier0ModalDismissedAt,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (dismissedContents.guildOnboardingUpsellDismissedAt) {
    const Timestamp2 = timestamp.Timestamp;
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined2 = Timestamp2.internalBinaryWrite(
      dismissedContents.guildOnboardingUpsellDismissedAt,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = Timestamp2.internalBinaryWrite(
      dismissedContents.guildOnboardingUpsellDismissedAt,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (dismissedContents.safetyUserSentimentNoticeDismissedAt) {
    const Timestamp3 = timestamp.Timestamp;
    const tagResult4 = tag.tag(5, _mod1199.WireType.LengthDelimited);
    const joined3 = Timestamp3.internalBinaryWrite(
      dismissedContents.safetyUserSentimentNoticeDismissedAt,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult3 = Timestamp3.internalBinaryWrite(
      dismissedContents.safetyUserSentimentNoticeDismissedAt,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("0" !== dismissedContents.lastReceivedChangelogId) {
    tag.tag(6, _mod1199.WireType.Bit64).fixed64(dismissedContents.lastReceivedChangelogId);
    const tagResult5 = tag.tag(6, _mod1199.WireType.Bit64);
  }
  const keys = Object.keys(dismissedContents.recurringDismissibleContentStates);
  const iter = keys[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tagResult6 = tag.tag(7, _mod1199.WireType.LengthDelimited);
    let forkResult = tagResult6.fork();
    let tagResult7 = forkResult.tag(1, _mod1199.WireType.Varint);
    let _parseInt = parseInt;
    let int32Result = tagResult7.int32(parseInt(nextResult));
    let tagResult8 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    let forkResult1 = tagResult8.fork();
    let internalBinaryWriteResult4 = closure_32.internalBinaryWrite(
      dismissedContents.recurringDismissibleContentStates[nextResult],
      tag,
      writeUnknownFields,
    );
    let joined4 = tag.join();
    let joined5 = joined4.join();
    continue;
  }
  if ("0" !== dismissedContents.lastGiftIntentDismissedAtMs) {
    tag.tag(8, _mod1199.WireType.Bit64).fixed64(dismissedContents.lastGiftIntentDismissedAtMs);
    const tagResult9 = tag.tag(8, _mod1199.WireType.Bit64);
  }
  if ("0" !== dismissedContents.contextualReferralUpsellDismissalsVersion) {
    tag.tag(9, _mod1199.WireType.Bit64).fixed64(dismissedContents.contextualReferralUpsellDismissalsVersion);
    const tagResult10 = tag.tag(9, _mod1199.WireType.Bit64);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, dismissedContents, tag);
  }
  return tag;
};
const items7 = [
  { no: 1, name: "dismissed_contents", kind: "scalar", T: 12 },
  {
    no: 2,
    name: "last_dismissed_outbound_promotion_start_date",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
  {
    no: 3,
    name: "premium_tier_0_modal_dismissed_at",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
  {
    no: 4,
    name: "guild_onboarding_upsell_dismissed_at",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
  {
    no: 5,
    name: "safety_user_sentiment_notice_dismissed_at",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
  { no: 6, name: "last_received_changelog_id", kind: "scalar", T: 6 },
  {
    no: 7,
    name: "recurring_dismissible_content_states",
    kind: "map",
    K: 5,
    V: {
      kind: "message",
      T() {
        return closure_1_32;
      },
    },
  },
  { no: 8, name: "last_gift_intent_dismissed_at_ms", kind: "scalar", T: 6 },
  { no: 9, name: "contextual_referral_upsell_dismissals_version", kind: "scalar", T: 6 },
];
const tmp17 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.UserContentSettings",
  items7,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_33 = tmp17;
const MessageType11 = fn(1199).MessageType;
class VideoFilterAsset$Type extends MessageType11 {
  constructor() {
    items = [,];
    items[0] = { no: 1, name: "id", kind: "scalar", T: 6 };
    items[1] = { no: 2, name: "asset_hash", kind: "scalar", T: 9 };
    tmp1 = new tmp("discord_protos.discord_users.v1.VideoFilterAsset", items, new.target);
    return tmp1;
  }
}
const prototype11 = VideoFilterAsset$Type.prototype;
prototype11["create"] = function create(partialSettings) {
  const obj = { id: "0", assetHash: "" };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype11["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let str4 = pos.fixed64();
        obj.id = str4.toString();
      } else if (2 === tmp5) {
        obj.assetHash = pos.string();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype11["internalBinaryWrite"] = function internalBinaryWrite(id, tag, writeUnknownFields) {
  if ("0" !== id.id) {
    tag.tag(1, _mod1199.WireType.Bit64).fixed64(id.id);
    const tagResult = tag.tag(1, _mod1199.WireType.Bit64);
  }
  if ("" !== id.assetHash) {
    tag.tag(2, _mod1199.WireType.LengthDelimited).string(id.assetHash);
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, id, tag);
  }
  return tag;
};
const items8 = [
  { no: 1, name: "id", kind: "scalar", T: 6 },
  { no: 2, name: "asset_hash", kind: "scalar", T: 9 },
];
let tmp18 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.VideoFilterAsset",
  items8,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_34 = tmp18;
const MessageType12 = fn(1199).MessageType;
class VideoFilterBackgroundBlur$Type extends MessageType12 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "use_blur", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.discord_users.v1.VideoFilterBackgroundBlur", items, new.target);
    return tmp1;
  }
}
const prototype12 = VideoFilterBackgroundBlur$Type.prototype;
prototype12["create"] = function create(partialSettings) {
  const obj = { useBlur: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype12["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.useBlur = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype12["internalBinaryWrite"] = function internalBinaryWrite(useBlur, tag, writeUnknownFields) {
  if (false !== useBlur.useBlur) {
    tag.tag(1, _mod1199.WireType.Varint).bool(useBlur.useBlur);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, useBlur, tag);
  }
  return tag;
};
const items9 = [{ no: 1, name: "use_blur", kind: "scalar", T: 8 }];
let tmp19 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.VideoFilterBackgroundBlur",
  items9,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_35 = tmp19;
const MessageType13 = fn(1199).MessageType;
class VoiceAndVideoSettings$Type extends MessageType13 {
  constructor() {
    obj = {
      no: 1,
      name: "blur",
      kind: "message",
      oneof: "videoBackgroundFilterDesktop",
      T() {
        return closure_1_35;
      },
    };
    items = [, , , , , , , , ,];
    items[0] = obj;
    items[1] = { no: 2, name: "preset_option", kind: "scalar", oneof: "videoBackgroundFilterDesktop", T: 13 };
    items[2] = {
      no: 3,
      name: "custom_asset",
      kind: "message",
      oneof: "videoBackgroundFilterDesktop",
      T() {
        return closure_1_34;
      },
    };
    items[3] = {
      no: 5,
      name: "always_preview_video",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[4] = {
      no: 6,
      name: "afk_timeout",
      kind: "message",
      T() {
        return require("wrappers").UInt32Value;
      },
    };
    items[5] = {
      no: 7,
      name: "stream_notifications_enabled",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[6] = {
      no: 8,
      name: "native_phone_integration_enabled",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[7] = {
      no: 9,
      name: "soundboard_settings",
      kind: "message",
      T() {
        return closure_1_60;
      },
    };
    obj1 = { no: 10, name: "disable_stream_previews", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[4]).BoolValue;
      }
    }
    obj1.T = T;
    items[8] = obj1;
    items[9] = {
      no: 11,
      name: "soundmoji_volume",
      kind: "message",
      T() {
        return require("wrappers").FloatValue;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.VoiceAndVideoSettings", items, T);
    return tmp1;
  }
}
const prototype13 = VoiceAndVideoSettings$Type.prototype;
prototype13["create"] = function create(partialSettings) {
  const obj = { videoBackgroundFilterDesktop: { oneofKind: "diversity" } };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype13["internalBinaryRead"] = function internalBinaryRead(pos, arg1, arg2, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  if (pos.pos < pos.pos + arg1) {
    [r10019, r10020] = pos.tag();
    const tmp3 = _slicedToArray(pos.tag(), 2);
  }
  return obj;
};
prototype13["internalBinaryWrite"] = function internalBinaryWrite(
  videoBackgroundFilterDesktop,
  tag,
  writeUnknownFields,
) {
  if ("blur" === videoBackgroundFilterDesktop.videoBackgroundFilterDesktop.oneofKind) {
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = closure_35
      .internalBinaryWrite(
        videoBackgroundFilterDesktop.videoBackgroundFilterDesktop.blur,
        tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult = closure_35.internalBinaryWrite(
      videoBackgroundFilterDesktop.videoBackgroundFilterDesktop.blur,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("presetOption" === videoBackgroundFilterDesktop.videoBackgroundFilterDesktop.oneofKind) {
    tag.tag(2, _mod1199.WireType.Varint).uint32(videoBackgroundFilterDesktop.videoBackgroundFilterDesktop.presetOption);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Varint);
  }
  if ("customAsset" === videoBackgroundFilterDesktop.videoBackgroundFilterDesktop.oneofKind) {
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined1 = closure_34
      .internalBinaryWrite(
        videoBackgroundFilterDesktop.videoBackgroundFilterDesktop.customAsset,
        tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult1 = closure_34.internalBinaryWrite(
      videoBackgroundFilterDesktop.videoBackgroundFilterDesktop.customAsset,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (videoBackgroundFilterDesktop.alwaysPreviewVideo) {
    const BoolValue = wrappers.BoolValue;
    const tagResult3 = tag.tag(5, _mod1199.WireType.LengthDelimited);
    const joined2 = BoolValue.internalBinaryWrite(
      videoBackgroundFilterDesktop.alwaysPreviewVideo,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = BoolValue.internalBinaryWrite(
      videoBackgroundFilterDesktop.alwaysPreviewVideo,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (videoBackgroundFilterDesktop.afkTimeout) {
    const UInt32Value = wrappers.UInt32Value;
    const tagResult4 = tag.tag(6, _mod1199.WireType.LengthDelimited);
    const joined3 = UInt32Value.internalBinaryWrite(
      videoBackgroundFilterDesktop.afkTimeout,
      tag.tag(6, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult3 = UInt32Value.internalBinaryWrite(
      videoBackgroundFilterDesktop.afkTimeout,
      tag.tag(6, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (videoBackgroundFilterDesktop.streamNotificationsEnabled) {
    const BoolValue2 = wrappers.BoolValue;
    const tagResult5 = tag.tag(7, _mod1199.WireType.LengthDelimited);
    const joined4 = BoolValue2.internalBinaryWrite(
      videoBackgroundFilterDesktop.streamNotificationsEnabled,
      tag.tag(7, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult4 = BoolValue2.internalBinaryWrite(
      videoBackgroundFilterDesktop.streamNotificationsEnabled,
      tag.tag(7, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (videoBackgroundFilterDesktop.nativePhoneIntegrationEnabled) {
    const BoolValue3 = wrappers.BoolValue;
    const tagResult6 = tag.tag(8, _mod1199.WireType.LengthDelimited);
    const joined5 = BoolValue3.internalBinaryWrite(
      videoBackgroundFilterDesktop.nativePhoneIntegrationEnabled,
      tag.tag(8, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult5 = BoolValue3.internalBinaryWrite(
      videoBackgroundFilterDesktop.nativePhoneIntegrationEnabled,
      tag.tag(8, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (videoBackgroundFilterDesktop.soundboardSettings) {
    const tagResult7 = tag.tag(9, _mod1199.WireType.LengthDelimited);
    const joined6 = closure_60
      .internalBinaryWrite(
        videoBackgroundFilterDesktop.soundboardSettings,
        tag.tag(9, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult6 = closure_60.internalBinaryWrite(
      videoBackgroundFilterDesktop.soundboardSettings,
      tag.tag(9, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (videoBackgroundFilterDesktop.disableStreamPreviews) {
    const BoolValue4 = wrappers.BoolValue;
    const tagResult8 = tag.tag(10, _mod1199.WireType.LengthDelimited);
    const joined7 = BoolValue4.internalBinaryWrite(
      videoBackgroundFilterDesktop.disableStreamPreviews,
      tag.tag(10, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult7 = BoolValue4.internalBinaryWrite(
      videoBackgroundFilterDesktop.disableStreamPreviews,
      tag.tag(10, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (videoBackgroundFilterDesktop.soundmojiVolume) {
    const FloatValue = wrappers.FloatValue;
    const tagResult9 = tag.tag(11, _mod1199.WireType.LengthDelimited);
    const joined8 = FloatValue.internalBinaryWrite(
      videoBackgroundFilterDesktop.soundmojiVolume,
      tag.tag(11, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult8 = FloatValue.internalBinaryWrite(
      videoBackgroundFilterDesktop.soundmojiVolume,
      tag.tag(11, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, videoBackgroundFilterDesktop, tag);
  }
  return tag;
};
const items10 = [
  {
    no: 1,
    name: "blur",
    kind: "message",
    oneof: "videoBackgroundFilterDesktop",
    T() {
      return closure_1_35;
    },
  },
  { no: 2, name: "preset_option", kind: "scalar", oneof: "videoBackgroundFilterDesktop", T: 13 },
  {
    no: 3,
    name: "custom_asset",
    kind: "message",
    oneof: "videoBackgroundFilterDesktop",
    T() {
      return closure_1_34;
    },
  },
  {
    no: 5,
    name: "always_preview_video",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
  {
    no: 6,
    name: "afk_timeout",
    kind: "message",
    T() {
      return require("wrappers").UInt32Value;
    },
  },
  {
    no: 7,
    name: "stream_notifications_enabled",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
  {
    no: 8,
    name: "native_phone_integration_enabled",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
  {
    no: 9,
    name: "soundboard_settings",
    kind: "message",
    T() {
      return closure_1_60;
    },
  },
  {
    no: 10,
    name: "disable_stream_previews",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
  {
    no: 11,
    name: "soundmoji_volume",
    kind: "message",
    T() {
      return require("wrappers").FloatValue;
    },
  },
];
const tmp20 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.VoiceAndVideoSettings",
  items10,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_36 = tmp20;
const MessageType14 = fn(1199).MessageType;
class ExplicitContentSettings$Type extends MessageType14 {
  constructor() {
    obj = {
      no: 1,
      name: "explicit_content_guilds",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.ExplicitContentRedaction", obj4];
        return items;
      },
    };
    items = [, ,];
    items[0] = obj;
    obj1 = { no: 2, name: "explicit_content_friend_dm", kind: "enum", T: null };
    class T {
      constructor() {
        items = ["discord_protos.discord_users.v1.ExplicitContentRedaction"];
        items[1] = closure_1_4;
        return items;
      }
    }
    obj1.T = T;
    items[1] = obj1;
    items[2] = {
      no: 3,
      name: "explicit_content_non_friend_dm",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.ExplicitContentRedaction", obj4];
        return items;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.ExplicitContentSettings", items, T);
    return tmp1;
  }
}
const prototype14 = ExplicitContentSettings$Type.prototype;
prototype14["create"] = function create(partialSettings) {
  const obj = { explicitContentGuilds: 0, explicitContentFriendDm: 0, explicitContentNonFriendDm: 0 };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype14["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.explicitContentGuilds = pos.int32();
      } else if (2 === tmp5) {
        obj.explicitContentFriendDm = pos.int32();
      } else if (3 === tmp5) {
        obj.explicitContentNonFriendDm = pos.int32();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype14["internalBinaryWrite"] = function internalBinaryWrite(explicitContentGuilds, tag, writeUnknownFields) {
  if (0 !== explicitContentGuilds.explicitContentGuilds) {
    tag.tag(1, _mod1199.WireType.Varint).int32(explicitContentGuilds.explicitContentGuilds);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  if (0 !== explicitContentGuilds.explicitContentFriendDm) {
    tag.tag(2, _mod1199.WireType.Varint).int32(explicitContentGuilds.explicitContentFriendDm);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Varint);
  }
  if (0 !== explicitContentGuilds.explicitContentNonFriendDm) {
    tag.tag(3, _mod1199.WireType.Varint).int32(explicitContentGuilds.explicitContentNonFriendDm);
    const tagResult2 = tag.tag(3, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, explicitContentGuilds, tag);
  }
  return tag;
};
const items11 = [
  {
    no: 1,
    name: "explicit_content_guilds",
    kind: "enum",
    T() {
      items = ["discord_protos.discord_users.v1.ExplicitContentRedaction", obj4];
      return items;
    },
  },
  {
    no: 2,
    name: "explicit_content_friend_dm",
    kind: "enum",
    T() {
      items = ["discord_protos.discord_users.v1.ExplicitContentRedaction", obj4];
      return items;
    },
  },
  {
    no: 3,
    name: "explicit_content_non_friend_dm",
    kind: "enum",
    T() {
      items = ["discord_protos.discord_users.v1.ExplicitContentRedaction", obj4];
      return items;
    },
  },
];
let tmp21 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.ExplicitContentSettings",
  items11,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_37 = tmp21;
const MessageType15 = fn(1199).MessageType;
class GoreContentSettings$Type extends MessageType15 {
  constructor() {
    obj = {
      no: 1,
      name: "gore_content_guilds",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.ExplicitContentRedaction", obj4];
        return items;
      },
    };
    items = [, ,];
    items[0] = obj;
    obj1 = { no: 2, name: "gore_content_friend_dm", kind: "enum", T: null };
    class T {
      constructor() {
        items = ["discord_protos.discord_users.v1.ExplicitContentRedaction"];
        items[1] = closure_1_4;
        return items;
      }
    }
    obj1.T = T;
    items[1] = obj1;
    items[2] = {
      no: 3,
      name: "gore_content_non_friend_dm",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.ExplicitContentRedaction", obj4];
        return items;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.GoreContentSettings", items, T);
    return tmp1;
  }
}
const prototype15 = GoreContentSettings$Type.prototype;
prototype15["create"] = function create(partialSettings) {
  const obj = { goreContentGuilds: 0, goreContentFriendDm: 0, goreContentNonFriendDm: 0 };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype15["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.goreContentGuilds = pos.int32();
      } else if (2 === tmp5) {
        obj.goreContentFriendDm = pos.int32();
      } else if (3 === tmp5) {
        obj.goreContentNonFriendDm = pos.int32();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype15["internalBinaryWrite"] = function internalBinaryWrite(goreContentGuilds, tag, writeUnknownFields) {
  if (0 !== goreContentGuilds.goreContentGuilds) {
    tag.tag(1, _mod1199.WireType.Varint).int32(goreContentGuilds.goreContentGuilds);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  if (0 !== goreContentGuilds.goreContentFriendDm) {
    tag.tag(2, _mod1199.WireType.Varint).int32(goreContentGuilds.goreContentFriendDm);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Varint);
  }
  if (0 !== goreContentGuilds.goreContentNonFriendDm) {
    tag.tag(3, _mod1199.WireType.Varint).int32(goreContentGuilds.goreContentNonFriendDm);
    const tagResult2 = tag.tag(3, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, goreContentGuilds, tag);
  }
  return tag;
};
const items12 = [
  {
    no: 1,
    name: "gore_content_guilds",
    kind: "enum",
    T() {
      items = ["discord_protos.discord_users.v1.ExplicitContentRedaction", obj4];
      return items;
    },
  },
  {
    no: 2,
    name: "gore_content_friend_dm",
    kind: "enum",
    T() {
      items = ["discord_protos.discord_users.v1.ExplicitContentRedaction", obj4];
      return items;
    },
  },
  {
    no: 3,
    name: "gore_content_non_friend_dm",
    kind: "enum",
    T() {
      items = ["discord_protos.discord_users.v1.ExplicitContentRedaction", obj4];
      return items;
    },
  },
];
const tmp22 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.GoreContentSettings",
  items12,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_38 = tmp22;
const MessageType16 = fn(1199).MessageType;
class SelfHarmContentSettings$Type extends MessageType16 {
  constructor() {
    obj = {
      no: 1,
      name: "self_harm_content_guilds",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.ExplicitContentRedaction", obj4];
        return items;
      },
    };
    items = [, ,];
    items[0] = obj;
    obj1 = { no: 2, name: "self_harm_content_friend_dm", kind: "enum", T: null };
    class T {
      constructor() {
        items = ["discord_protos.discord_users.v1.ExplicitContentRedaction"];
        items[1] = closure_1_4;
        return items;
      }
    }
    obj1.T = T;
    items[1] = obj1;
    items[2] = {
      no: 3,
      name: "self_harm_content_non_friend_dm",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.ExplicitContentRedaction", obj4];
        return items;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.SelfHarmContentSettings", items, T);
    return tmp1;
  }
}
const prototype16 = SelfHarmContentSettings$Type.prototype;
prototype16["create"] = function create(partialSettings) {
  const obj = { selfHarmContentGuilds: 0, selfHarmContentFriendDm: 0, selfHarmContentNonFriendDm: 0 };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype16["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.selfHarmContentGuilds = pos.int32();
      } else if (2 === tmp5) {
        obj.selfHarmContentFriendDm = pos.int32();
      } else if (3 === tmp5) {
        obj.selfHarmContentNonFriendDm = pos.int32();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype16["internalBinaryWrite"] = function internalBinaryWrite(selfHarmContentGuilds, tag, writeUnknownFields) {
  if (0 !== selfHarmContentGuilds.selfHarmContentGuilds) {
    tag.tag(1, _mod1199.WireType.Varint).int32(selfHarmContentGuilds.selfHarmContentGuilds);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  if (0 !== selfHarmContentGuilds.selfHarmContentFriendDm) {
    tag.tag(2, _mod1199.WireType.Varint).int32(selfHarmContentGuilds.selfHarmContentFriendDm);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Varint);
  }
  if (0 !== selfHarmContentGuilds.selfHarmContentNonFriendDm) {
    tag.tag(3, _mod1199.WireType.Varint).int32(selfHarmContentGuilds.selfHarmContentNonFriendDm);
    const tagResult2 = tag.tag(3, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, selfHarmContentGuilds, tag);
  }
  return tag;
};
const items13 = [
  {
    no: 1,
    name: "self_harm_content_guilds",
    kind: "enum",
    T() {
      items = ["discord_protos.discord_users.v1.ExplicitContentRedaction", obj4];
      return items;
    },
  },
  {
    no: 2,
    name: "self_harm_content_friend_dm",
    kind: "enum",
    T() {
      items = ["discord_protos.discord_users.v1.ExplicitContentRedaction", obj4];
      return items;
    },
  },
  {
    no: 3,
    name: "self_harm_content_non_friend_dm",
    kind: "enum",
    T() {
      items = ["discord_protos.discord_users.v1.ExplicitContentRedaction", obj4];
      return items;
    },
  },
];
const tmp23 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.SelfHarmContentSettings",
  items13,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_39 = tmp23;
const MessageType17 = fn(1199).MessageType;
class KeywordFilterSettings$Type extends MessageType17 {
  constructor() {
    obj = {
      no: 1,
      name: "profanity",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items = [, ,];
    items[0] = obj;
    obj1 = { no: 2, name: "sexual_content", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[4]).BoolValue;
      }
    }
    obj1.T = T;
    items[1] = obj1;
    items[2] = {
      no: 3,
      name: "slurs",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.KeywordFilterSettings", items, T);
    return tmp1;
  }
}
const prototype17 = KeywordFilterSettings$Type.prototype;
prototype17["create"] = function create(partialSettings) {
  const obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype17["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let BoolValue3 = wrappers.BoolValue;
        obj.profanity = BoolValue3.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.profanity);
      } else if (2 === tmp5) {
        let BoolValue2 = wrappers.BoolValue;
        obj.sexualContent = BoolValue2.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.sexualContent);
      } else if (3 === tmp5) {
        let BoolValue = wrappers.BoolValue;
        obj.slurs = BoolValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.slurs);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype17["internalBinaryWrite"] = function internalBinaryWrite(profanity, tag, writeUnknownFields) {
  if (profanity.profanity) {
    const BoolValue = wrappers.BoolValue;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = BoolValue.internalBinaryWrite(
      profanity.profanity,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = BoolValue.internalBinaryWrite(
      profanity.profanity,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (profanity.sexualContent) {
    const BoolValue2 = wrappers.BoolValue;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined1 = BoolValue2.internalBinaryWrite(
      profanity.sexualContent,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = BoolValue2.internalBinaryWrite(
      profanity.sexualContent,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (profanity.slurs) {
    const BoolValue3 = wrappers.BoolValue;
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined2 = BoolValue3.internalBinaryWrite(
      profanity.slurs,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = BoolValue3.internalBinaryWrite(
      profanity.slurs,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, profanity, tag);
  }
  return tag;
};
const items14 = [
  {
    no: 1,
    name: "profanity",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
  {
    no: 2,
    name: "sexual_content",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
  {
    no: 3,
    name: "slurs",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
];
let tmp24 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.KeywordFilterSettings",
  items14,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_40 = tmp24;
const MessageType18 = fn(1199).MessageType;
class TextAndImagesSettings$Type extends MessageType18 {
  constructor() {
    obj = {
      no: 1,
      name: "diversity_surrogate",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    items = [, , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , ,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "use_rich_chat_input",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[2] = {
      no: 3,
      name: "use_thread_sidebar",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[3] = {
      no: 4,
      name: "render_spoilers",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    items[4] = { no: 5, name: "emoji_picker_collapsed_sections", kind: "scalar", repeat: 2, T: 9 };
    items[5] = { no: 6, name: "sticker_picker_collapsed_sections", kind: "scalar", repeat: 2, T: 9 };
    items[6] = {
      no: 7,
      name: "view_image_descriptions",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[7] = {
      no: 8,
      name: "show_command_suggestions",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[8] = {
      no: 9,
      name: "inline_attachment_media",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[9] = {
      no: 10,
      name: "inline_embed_media",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[10] = {
      no: 11,
      name: "gif_auto_play",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[11] = {
      no: 12,
      name: "render_embeds",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[12] = {
      no: 13,
      name: "render_reactions",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[13] = {
      no: 14,
      name: "animate_emoji",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[14] = {
      no: 15,
      name: "animate_stickers",
      kind: "message",
      T() {
        return require("wrappers").UInt32Value;
      },
    };
    items[15] = {
      no: 16,
      name: "enable_tts_command",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[16] = {
      no: 17,
      name: "message_display_compact",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[17] = {
      no: 19,
      name: "explicit_content_filter",
      kind: "message",
      T() {
        return require("wrappers").UInt32Value;
      },
    };
    items[18] = {
      no: 20,
      name: "view_nsfw_guilds",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[19] = {
      no: 21,
      name: "convert_emoticons",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[20] = {
      no: 22,
      name: "expression_suggestions_enabled",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[21] = {
      no: 23,
      name: "view_nsfw_commands",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[22] = {
      no: 24,
      name: "use_legacy_chat_input",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[23] = { no: 25, name: "soundboard_picker_collapsed_sections", kind: "scalar", repeat: 2, T: 9 };
    items[24] = {
      no: 26,
      name: "dm_spam_filter",
      kind: "message",
      T() {
        return require("wrappers").UInt32Value;
      },
    };
    items[25] = {
      no: 27,
      name: "dm_spam_filter_v2",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.DmSpamFilterV2", obj5];
        return items;
      },
    };
    items[26] = {
      no: 28,
      name: "include_stickers_in_autocomplete",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[27] = {
      no: 29,
      name: "explicit_content_settings",
      kind: "message",
      T() {
        return closure_1_37;
      },
    };
    items[28] = {
      no: 30,
      name: "keyword_filter_settings",
      kind: "message",
      T() {
        return closure_1_40;
      },
    };
    items[29] = {
      no: 31,
      name: "include_soundmoji_in_autocomplete",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[30] = {
      no: 32,
      name: "gore_content_settings",
      kind: "message",
      T() {
        return closure_1_38;
      },
    };
    items[31] = {
      no: 33,
      name: "default_reaction_emoji",
      kind: "message",
      T() {
        return closure_1_75;
      },
    };
    items[32] = {
      no: 34,
      name: "show_mention_suggestions",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[33] = {
      no: 35,
      name: "self_harm_content_settings",
      kind: "message",
      T() {
        return closure_1_39;
      },
    };
    items[34] = {
      no: 36,
      name: "is_cross_dm_search_enabled",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[35] = {
      no: 37,
      name: "search_provider",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.SearchProvider", obj9, "SEARCH_PROVIDER_"];
        return items;
      },
    };
    items[36] = {
      no: 38,
      name: "custom_search_url",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    items[37] = {
      no: 39,
      name: "include_game_mentions_in_autocomplete",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    obj1 = { no: 40, name: "inline_emoji_suggestions_enabled", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[4]).BoolValue;
      }
    }
    obj1.T = T;
    items[38] = obj1;
    items[39] = {
      no: 41,
      name: "display_compact_avatars",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.TextAndImagesSettings", items, T);
    return tmp1;
  }
}
const prototype18 = TextAndImagesSettings$Type.prototype;
prototype18["create"] = function create(partialSettings) {
  const obj = {
    emojiPickerCollapsedSections: [],
    stickerPickerCollapsedSections: [],
    soundboardPickerCollapsedSections: [],
    dmSpamFilterV2: 0,
    searchProvider: 0,
  };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype18["internalBinaryRead"] = function internalBinaryRead(pos, arg1, arg2, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  if (pos.pos < pos.pos + arg1) {
    [r10019, r10020] = pos.tag();
    const tmp3 = _slicedToArray(pos.tag(), 2);
  }
  return obj;
};
prototype18["internalBinaryWrite"] = function internalBinaryWrite(diversitySurrogate, tag, writeUnknownFields) {
  let length;
  let length2;
  let length3;
  if (diversitySurrogate.diversitySurrogate) {
    const StringValue = wrappers.StringValue;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = StringValue.internalBinaryWrite(
      diversitySurrogate.diversitySurrogate,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = StringValue.internalBinaryWrite(
      diversitySurrogate.diversitySurrogate,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.useRichChatInput) {
    const BoolValue = wrappers.BoolValue;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined1 = BoolValue.internalBinaryWrite(
      diversitySurrogate.useRichChatInput,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = BoolValue.internalBinaryWrite(
      diversitySurrogate.useRichChatInput,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.useThreadSidebar) {
    const BoolValue2 = wrappers.BoolValue;
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined2 = BoolValue2.internalBinaryWrite(
      diversitySurrogate.useThreadSidebar,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = BoolValue2.internalBinaryWrite(
      diversitySurrogate.useThreadSidebar,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.renderSpoilers) {
    const StringValue2 = wrappers.StringValue;
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined3 = StringValue2.internalBinaryWrite(
      diversitySurrogate.renderSpoilers,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult3 = StringValue2.internalBinaryWrite(
      diversitySurrogate.renderSpoilers,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let num5 = 0;
  if (0 < diversitySurrogate.emojiPickerCollapsedSections.length) {
    do {
      let tagResult4 = tag.tag(5, _mod1199.WireType.LengthDelimited);
      let stringResult = tagResult4.string(diversitySurrogate.emojiPickerCollapsedSections[num5]);
      num5 = num5 + 1;
      length = diversitySurrogate.emojiPickerCollapsedSections.length;
    } while (num5 < length);
  }
  let num6 = 0;
  if (0 < diversitySurrogate.stickerPickerCollapsedSections.length) {
    do {
      let tagResult5 = tag.tag(6, _mod1199.WireType.LengthDelimited);
      let stringResult1 = tagResult5.string(diversitySurrogate.stickerPickerCollapsedSections[num6]);
      num6 = num6 + 1;
      length2 = diversitySurrogate.stickerPickerCollapsedSections.length;
    } while (num6 < length2);
  }
  if (diversitySurrogate.viewImageDescriptions) {
    const BoolValue3 = wrappers.BoolValue;
    const tagResult6 = tag.tag(7, _mod1199.WireType.LengthDelimited);
    const joined4 = BoolValue3.internalBinaryWrite(
      diversitySurrogate.viewImageDescriptions,
      tag.tag(7, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult4 = BoolValue3.internalBinaryWrite(
      diversitySurrogate.viewImageDescriptions,
      tag.tag(7, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.showCommandSuggestions) {
    const BoolValue4 = wrappers.BoolValue;
    const tagResult7 = tag.tag(8, _mod1199.WireType.LengthDelimited);
    const joined5 = BoolValue4.internalBinaryWrite(
      diversitySurrogate.showCommandSuggestions,
      tag.tag(8, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult5 = BoolValue4.internalBinaryWrite(
      diversitySurrogate.showCommandSuggestions,
      tag.tag(8, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.inlineAttachmentMedia) {
    const BoolValue5 = wrappers.BoolValue;
    const tagResult8 = tag.tag(9, _mod1199.WireType.LengthDelimited);
    const joined6 = BoolValue5.internalBinaryWrite(
      diversitySurrogate.inlineAttachmentMedia,
      tag.tag(9, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult6 = BoolValue5.internalBinaryWrite(
      diversitySurrogate.inlineAttachmentMedia,
      tag.tag(9, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.inlineEmbedMedia) {
    const BoolValue6 = wrappers.BoolValue;
    const tagResult9 = tag.tag(10, _mod1199.WireType.LengthDelimited);
    const joined7 = BoolValue6.internalBinaryWrite(
      diversitySurrogate.inlineEmbedMedia,
      tag.tag(10, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult7 = BoolValue6.internalBinaryWrite(
      diversitySurrogate.inlineEmbedMedia,
      tag.tag(10, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.gifAutoPlay) {
    const BoolValue7 = wrappers.BoolValue;
    const tagResult10 = tag.tag(11, _mod1199.WireType.LengthDelimited);
    const joined8 = BoolValue7.internalBinaryWrite(
      diversitySurrogate.gifAutoPlay,
      tag.tag(11, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult8 = BoolValue7.internalBinaryWrite(
      diversitySurrogate.gifAutoPlay,
      tag.tag(11, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.renderEmbeds) {
    const BoolValue8 = wrappers.BoolValue;
    const tagResult11 = tag.tag(12, _mod1199.WireType.LengthDelimited);
    const joined9 = BoolValue8.internalBinaryWrite(
      diversitySurrogate.renderEmbeds,
      tag.tag(12, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult9 = BoolValue8.internalBinaryWrite(
      diversitySurrogate.renderEmbeds,
      tag.tag(12, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.renderReactions) {
    const BoolValue9 = wrappers.BoolValue;
    const tagResult12 = tag.tag(13, _mod1199.WireType.LengthDelimited);
    const joined10 = BoolValue9.internalBinaryWrite(
      diversitySurrogate.renderReactions,
      tag.tag(13, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult10 = BoolValue9.internalBinaryWrite(
      diversitySurrogate.renderReactions,
      tag.tag(13, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.animateEmoji) {
    const BoolValue10 = wrappers.BoolValue;
    const tagResult13 = tag.tag(14, _mod1199.WireType.LengthDelimited);
    const joined11 = BoolValue10.internalBinaryWrite(
      diversitySurrogate.animateEmoji,
      tag.tag(14, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult11 = BoolValue10.internalBinaryWrite(
      diversitySurrogate.animateEmoji,
      tag.tag(14, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.animateStickers) {
    const UInt32Value = wrappers.UInt32Value;
    const tagResult14 = tag.tag(15, _mod1199.WireType.LengthDelimited);
    const joined12 = UInt32Value.internalBinaryWrite(
      diversitySurrogate.animateStickers,
      tag.tag(15, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult12 = UInt32Value.internalBinaryWrite(
      diversitySurrogate.animateStickers,
      tag.tag(15, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.enableTtsCommand) {
    const BoolValue11 = wrappers.BoolValue;
    const tagResult15 = tag.tag(16, _mod1199.WireType.LengthDelimited);
    const joined13 = BoolValue11.internalBinaryWrite(
      diversitySurrogate.enableTtsCommand,
      tag.tag(16, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult13 = BoolValue11.internalBinaryWrite(
      diversitySurrogate.enableTtsCommand,
      tag.tag(16, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.messageDisplayCompact) {
    const BoolValue12 = wrappers.BoolValue;
    const tagResult16 = tag.tag(17, _mod1199.WireType.LengthDelimited);
    const joined14 = BoolValue12.internalBinaryWrite(
      diversitySurrogate.messageDisplayCompact,
      tag.tag(17, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult14 = BoolValue12.internalBinaryWrite(
      diversitySurrogate.messageDisplayCompact,
      tag.tag(17, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.explicitContentFilter) {
    const UInt32Value2 = wrappers.UInt32Value;
    const tagResult17 = tag.tag(19, _mod1199.WireType.LengthDelimited);
    const joined15 = UInt32Value2.internalBinaryWrite(
      diversitySurrogate.explicitContentFilter,
      tag.tag(19, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult15 = UInt32Value2.internalBinaryWrite(
      diversitySurrogate.explicitContentFilter,
      tag.tag(19, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.viewNsfwGuilds) {
    const BoolValue13 = wrappers.BoolValue;
    const tagResult18 = tag.tag(20, _mod1199.WireType.LengthDelimited);
    const joined16 = BoolValue13.internalBinaryWrite(
      diversitySurrogate.viewNsfwGuilds,
      tag.tag(20, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult16 = BoolValue13.internalBinaryWrite(
      diversitySurrogate.viewNsfwGuilds,
      tag.tag(20, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.convertEmoticons) {
    const BoolValue14 = wrappers.BoolValue;
    const tagResult19 = tag.tag(21, _mod1199.WireType.LengthDelimited);
    const joined17 = BoolValue14.internalBinaryWrite(
      diversitySurrogate.convertEmoticons,
      tag.tag(21, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult17 = BoolValue14.internalBinaryWrite(
      diversitySurrogate.convertEmoticons,
      tag.tag(21, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.expressionSuggestionsEnabled) {
    const BoolValue15 = wrappers.BoolValue;
    const tagResult20 = tag.tag(22, _mod1199.WireType.LengthDelimited);
    const joined18 = BoolValue15.internalBinaryWrite(
      diversitySurrogate.expressionSuggestionsEnabled,
      tag.tag(22, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult18 = BoolValue15.internalBinaryWrite(
      diversitySurrogate.expressionSuggestionsEnabled,
      tag.tag(22, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.viewNsfwCommands) {
    const BoolValue16 = wrappers.BoolValue;
    const tagResult21 = tag.tag(23, _mod1199.WireType.LengthDelimited);
    const joined19 = BoolValue16.internalBinaryWrite(
      diversitySurrogate.viewNsfwCommands,
      tag.tag(23, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult19 = BoolValue16.internalBinaryWrite(
      diversitySurrogate.viewNsfwCommands,
      tag.tag(23, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.useLegacyChatInput) {
    const BoolValue17 = wrappers.BoolValue;
    const tagResult22 = tag.tag(24, _mod1199.WireType.LengthDelimited);
    const joined20 = BoolValue17.internalBinaryWrite(
      diversitySurrogate.useLegacyChatInput,
      tag.tag(24, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult20 = BoolValue17.internalBinaryWrite(
      diversitySurrogate.useLegacyChatInput,
      tag.tag(24, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let num24 = 0;
  if (0 < diversitySurrogate.soundboardPickerCollapsedSections.length) {
    do {
      let tagResult23 = tag.tag(25, _mod1199.WireType.LengthDelimited);
      let stringResult2 = tagResult23.string(diversitySurrogate.soundboardPickerCollapsedSections[num24]);
      num24 = num24 + 1;
      length3 = diversitySurrogate.soundboardPickerCollapsedSections.length;
    } while (num24 < length3);
  }
  if (diversitySurrogate.dmSpamFilter) {
    const UInt32Value3 = wrappers.UInt32Value;
    const tagResult24 = tag.tag(26, _mod1199.WireType.LengthDelimited);
    const joined21 = UInt32Value3.internalBinaryWrite(
      diversitySurrogate.dmSpamFilter,
      tag.tag(26, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult21 = UInt32Value3.internalBinaryWrite(
      diversitySurrogate.dmSpamFilter,
      tag.tag(26, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (0 !== diversitySurrogate.dmSpamFilterV2) {
    tag.tag(27, _mod1199.WireType.Varint).int32(diversitySurrogate.dmSpamFilterV2);
    const tagResult25 = tag.tag(27, _mod1199.WireType.Varint);
  }
  if (diversitySurrogate.includeStickersInAutocomplete) {
    const BoolValue18 = wrappers.BoolValue;
    const tagResult26 = tag.tag(28, _mod1199.WireType.LengthDelimited);
    const joined22 = BoolValue18.internalBinaryWrite(
      diversitySurrogate.includeStickersInAutocomplete,
      tag.tag(28, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult22 = BoolValue18.internalBinaryWrite(
      diversitySurrogate.includeStickersInAutocomplete,
      tag.tag(28, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.explicitContentSettings) {
    const tagResult27 = tag.tag(29, _mod1199.WireType.LengthDelimited);
    const joined23 = closure_37
      .internalBinaryWrite(
        diversitySurrogate.explicitContentSettings,
        tag.tag(29, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult23 = closure_37.internalBinaryWrite(
      diversitySurrogate.explicitContentSettings,
      tag.tag(29, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.keywordFilterSettings) {
    const tagResult28 = tag.tag(30, _mod1199.WireType.LengthDelimited);
    const joined24 = closure_40
      .internalBinaryWrite(
        diversitySurrogate.keywordFilterSettings,
        tag.tag(30, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult24 = closure_40.internalBinaryWrite(
      diversitySurrogate.keywordFilterSettings,
      tag.tag(30, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.includeSoundmojiInAutocomplete) {
    const BoolValue19 = wrappers.BoolValue;
    const tagResult29 = tag.tag(31, _mod1199.WireType.LengthDelimited);
    const joined25 = BoolValue19.internalBinaryWrite(
      diversitySurrogate.includeSoundmojiInAutocomplete,
      tag.tag(31, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult25 = BoolValue19.internalBinaryWrite(
      diversitySurrogate.includeSoundmojiInAutocomplete,
      tag.tag(31, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.goreContentSettings) {
    const tagResult30 = tag.tag(32, _mod1199.WireType.LengthDelimited);
    const joined26 = closure_38
      .internalBinaryWrite(
        diversitySurrogate.goreContentSettings,
        tag.tag(32, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult26 = closure_38.internalBinaryWrite(
      diversitySurrogate.goreContentSettings,
      tag.tag(32, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.defaultReactionEmoji) {
    const tagResult31 = tag.tag(33, _mod1199.WireType.LengthDelimited);
    const joined27 = closure_75
      .internalBinaryWrite(
        diversitySurrogate.defaultReactionEmoji,
        tag.tag(33, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult27 = closure_75.internalBinaryWrite(
      diversitySurrogate.defaultReactionEmoji,
      tag.tag(33, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.showMentionSuggestions) {
    const BoolValue20 = wrappers.BoolValue;
    const tagResult32 = tag.tag(34, _mod1199.WireType.LengthDelimited);
    const joined28 = BoolValue20.internalBinaryWrite(
      diversitySurrogate.showMentionSuggestions,
      tag.tag(34, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult28 = BoolValue20.internalBinaryWrite(
      diversitySurrogate.showMentionSuggestions,
      tag.tag(34, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.selfHarmContentSettings) {
    const tagResult33 = tag.tag(35, _mod1199.WireType.LengthDelimited);
    const joined29 = closure_39
      .internalBinaryWrite(
        diversitySurrogate.selfHarmContentSettings,
        tag.tag(35, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult29 = closure_39.internalBinaryWrite(
      diversitySurrogate.selfHarmContentSettings,
      tag.tag(35, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.isCrossDmSearchEnabled) {
    const BoolValue21 = wrappers.BoolValue;
    const tagResult34 = tag.tag(36, _mod1199.WireType.LengthDelimited);
    const joined30 = BoolValue21.internalBinaryWrite(
      diversitySurrogate.isCrossDmSearchEnabled,
      tag.tag(36, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult30 = BoolValue21.internalBinaryWrite(
      diversitySurrogate.isCrossDmSearchEnabled,
      tag.tag(36, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (0 !== diversitySurrogate.searchProvider) {
    tag.tag(37, _mod1199.WireType.Varint).int32(diversitySurrogate.searchProvider);
    const tagResult35 = tag.tag(37, _mod1199.WireType.Varint);
  }
  if (diversitySurrogate.customSearchUrl) {
    const StringValue3 = wrappers.StringValue;
    const tagResult36 = tag.tag(38, _mod1199.WireType.LengthDelimited);
    const joined31 = StringValue3.internalBinaryWrite(
      diversitySurrogate.customSearchUrl,
      tag.tag(38, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult31 = StringValue3.internalBinaryWrite(
      diversitySurrogate.customSearchUrl,
      tag.tag(38, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.includeGameMentionsInAutocomplete) {
    const BoolValue22 = wrappers.BoolValue;
    const tagResult37 = tag.tag(39, _mod1199.WireType.LengthDelimited);
    const joined32 = BoolValue22.internalBinaryWrite(
      diversitySurrogate.includeGameMentionsInAutocomplete,
      tag.tag(39, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult32 = BoolValue22.internalBinaryWrite(
      diversitySurrogate.includeGameMentionsInAutocomplete,
      tag.tag(39, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.inlineEmojiSuggestionsEnabled) {
    const BoolValue23 = wrappers.BoolValue;
    const tagResult38 = tag.tag(40, _mod1199.WireType.LengthDelimited);
    const joined33 = BoolValue23.internalBinaryWrite(
      diversitySurrogate.inlineEmojiSuggestionsEnabled,
      tag.tag(40, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult33 = BoolValue23.internalBinaryWrite(
      diversitySurrogate.inlineEmojiSuggestionsEnabled,
      tag.tag(40, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (diversitySurrogate.displayCompactAvatars) {
    const BoolValue24 = wrappers.BoolValue;
    const tagResult39 = tag.tag(41, _mod1199.WireType.LengthDelimited);
    const joined34 = BoolValue24.internalBinaryWrite(
      diversitySurrogate.displayCompactAvatars,
      tag.tag(41, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult34 = BoolValue24.internalBinaryWrite(
      diversitySurrogate.displayCompactAvatars,
      tag.tag(41, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, diversitySurrogate, tag);
  }
  return tag;
};
const textAndImagesSettingsType = new TextAndImagesSettings$Type();
const MessageType19 = fn(1199).MessageType;
class NotificationSettings$Type extends MessageType19 {
  constructor() {
    obj = {
      no: 1,
      name: "show_in_app_notifications",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items = [, , , , , , , , , , , , , , , , , , , , , , , , , , ,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "notify_friends_on_go_live",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[2] = { no: 3, name: "notification_center_acked_before_id", kind: "scalar", T: 6 };
    items[3] = {
      no: 4,
      name: "enable_burst_reaction_notifications",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[4] = {
      no: 5,
      name: "quiet_mode",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[5] = { no: 6, name: "focus_mode_expires_at_ms", kind: "scalar", T: 6 };
    items[6] = {
      no: 7,
      name: "reaction_notifications",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.ReactionNotificationType", obj6];
        return items;
      },
    };
    items[7] = {
      no: 8,
      name: "game_activity_notifications",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.GameActivityNotificationType", obj7];
        return items;
      },
    };
    items[8] = {
      no: 9,
      name: "custom_status_push_notifications",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.CustomStatusPushNotificationType", obj8];
        return items;
      },
    };
    items[9] = {
      no: 10,
      name: "game_activity_exclude_steam_notifications",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[10] = {
      no: 11,
      name: "enable_voice_activity_notifications",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[11] = {
      no: 12,
      name: "enable_friend_online_notifications",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[12] = {
      no: 13,
      name: "enable_user_resurrection_notifications",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[13] = {
      no: 14,
      name: "enable_friend_anniversary_notifications",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[14] = {
      no: 15,
      name: "enable_game_update_notifications",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[15] = {
      no: 16,
      name: "enable_profile_updates_notifications",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[16] = {
      no: 17,
      name: "enable_server_trending_notifications",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[17] = {
      no: 18,
      name: "enable_dm_reply_nudge_reminders",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[18] = {
      no: 19,
      name: "enable_summary_reminder_notifications",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[19] = {
      no: 20,
      name: "enable_gdm_all_reaction_notifications",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[20] = {
      no: 21,
      name: "enable_friend_gaming_activity_notifications",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[21] = {
      no: 22,
      name: "enable_upcoming_server_event_notifications",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[22] = {
      no: 23,
      name: "enable_screen_downtime_schedule_notifications",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[23] = {
      no: 24,
      name: "notify_friends_on_profile_update",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[24] = {
      no: 25,
      name: "notify_friends_on_come_online",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[25] = {
      no: 26,
      name: "notify_server_members_on_go_live",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    obj1 = { no: 27, name: "notify_friends_on_custom_status_update", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[4]).BoolValue;
      }
    }
    obj1.T = T;
    items[26] = obj1;
    items[27] = {
      no: 28,
      name: "contextual_mention_badge_colors",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.NotificationSettings", items, T);
    return tmp1;
  }
}
const prototype19 = NotificationSettings$Type.prototype;
prototype19["create"] = function create(partialSettings) {
  const obj = {
    notificationCenterAckedBeforeId: "0",
    focusModeExpiresAtMs: "0",
    reactionNotifications: 0,
    gameActivityNotifications: 0,
    customStatusPushNotifications: 0,
  };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype19["internalBinaryRead"] = function internalBinaryRead(pos, arg1, arg2, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  if (pos.pos < pos.pos + arg1) {
    [r10019, r10020] = pos.tag();
    const tmp3 = _slicedToArray(pos.tag(), 2);
  }
  return obj;
};
prototype19["internalBinaryWrite"] = function internalBinaryWrite(showInAppNotifications, tag, writeUnknownFields) {
  if (showInAppNotifications.showInAppNotifications) {
    const BoolValue = wrappers.BoolValue;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = BoolValue.internalBinaryWrite(
      showInAppNotifications.showInAppNotifications,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = BoolValue.internalBinaryWrite(
      showInAppNotifications.showInAppNotifications,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.notifyFriendsOnGoLive) {
    const BoolValue2 = wrappers.BoolValue;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined1 = BoolValue2.internalBinaryWrite(
      showInAppNotifications.notifyFriendsOnGoLive,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = BoolValue2.internalBinaryWrite(
      showInAppNotifications.notifyFriendsOnGoLive,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("0" !== showInAppNotifications.notificationCenterAckedBeforeId) {
    tag.tag(3, _mod1199.WireType.Bit64).fixed64(showInAppNotifications.notificationCenterAckedBeforeId);
    const tagResult2 = tag.tag(3, _mod1199.WireType.Bit64);
  }
  if (showInAppNotifications.enableBurstReactionNotifications) {
    const BoolValue3 = wrappers.BoolValue;
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined2 = BoolValue3.internalBinaryWrite(
      showInAppNotifications.enableBurstReactionNotifications,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = BoolValue3.internalBinaryWrite(
      showInAppNotifications.enableBurstReactionNotifications,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.quietMode) {
    const BoolValue4 = wrappers.BoolValue;
    const tagResult4 = tag.tag(5, _mod1199.WireType.LengthDelimited);
    const joined3 = BoolValue4.internalBinaryWrite(
      showInAppNotifications.quietMode,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult3 = BoolValue4.internalBinaryWrite(
      showInAppNotifications.quietMode,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("0" !== showInAppNotifications.focusModeExpiresAtMs) {
    tag.tag(6, _mod1199.WireType.Bit64).fixed64(showInAppNotifications.focusModeExpiresAtMs);
    const tagResult5 = tag.tag(6, _mod1199.WireType.Bit64);
  }
  if (0 !== showInAppNotifications.reactionNotifications) {
    tag.tag(7, _mod1199.WireType.Varint).int32(showInAppNotifications.reactionNotifications);
    const tagResult6 = tag.tag(7, _mod1199.WireType.Varint);
  }
  if (0 !== showInAppNotifications.gameActivityNotifications) {
    tag.tag(8, _mod1199.WireType.Varint).int32(showInAppNotifications.gameActivityNotifications);
    const tagResult7 = tag.tag(8, _mod1199.WireType.Varint);
  }
  if (0 !== showInAppNotifications.customStatusPushNotifications) {
    tag.tag(9, _mod1199.WireType.Varint).int32(showInAppNotifications.customStatusPushNotifications);
    const tagResult8 = tag.tag(9, _mod1199.WireType.Varint);
  }
  if (showInAppNotifications.gameActivityExcludeSteamNotifications) {
    const BoolValue5 = wrappers.BoolValue;
    const tagResult9 = tag.tag(10, _mod1199.WireType.LengthDelimited);
    const joined4 = BoolValue5.internalBinaryWrite(
      showInAppNotifications.gameActivityExcludeSteamNotifications,
      tag.tag(10, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult4 = BoolValue5.internalBinaryWrite(
      showInAppNotifications.gameActivityExcludeSteamNotifications,
      tag.tag(10, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.enableVoiceActivityNotifications) {
    const BoolValue6 = wrappers.BoolValue;
    const tagResult10 = tag.tag(11, _mod1199.WireType.LengthDelimited);
    const joined5 = BoolValue6.internalBinaryWrite(
      showInAppNotifications.enableVoiceActivityNotifications,
      tag.tag(11, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult5 = BoolValue6.internalBinaryWrite(
      showInAppNotifications.enableVoiceActivityNotifications,
      tag.tag(11, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.enableFriendOnlineNotifications) {
    const BoolValue7 = wrappers.BoolValue;
    const tagResult11 = tag.tag(12, _mod1199.WireType.LengthDelimited);
    const joined6 = BoolValue7.internalBinaryWrite(
      showInAppNotifications.enableFriendOnlineNotifications,
      tag.tag(12, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult6 = BoolValue7.internalBinaryWrite(
      showInAppNotifications.enableFriendOnlineNotifications,
      tag.tag(12, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.enableUserResurrectionNotifications) {
    const BoolValue8 = wrappers.BoolValue;
    const tagResult12 = tag.tag(13, _mod1199.WireType.LengthDelimited);
    const joined7 = BoolValue8.internalBinaryWrite(
      showInAppNotifications.enableUserResurrectionNotifications,
      tag.tag(13, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult7 = BoolValue8.internalBinaryWrite(
      showInAppNotifications.enableUserResurrectionNotifications,
      tag.tag(13, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.enableFriendAnniversaryNotifications) {
    const BoolValue9 = wrappers.BoolValue;
    const tagResult13 = tag.tag(14, _mod1199.WireType.LengthDelimited);
    const joined8 = BoolValue9.internalBinaryWrite(
      showInAppNotifications.enableFriendAnniversaryNotifications,
      tag.tag(14, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult8 = BoolValue9.internalBinaryWrite(
      showInAppNotifications.enableFriendAnniversaryNotifications,
      tag.tag(14, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.enableGameUpdateNotifications) {
    const BoolValue10 = wrappers.BoolValue;
    const tagResult14 = tag.tag(15, _mod1199.WireType.LengthDelimited);
    const joined9 = BoolValue10.internalBinaryWrite(
      showInAppNotifications.enableGameUpdateNotifications,
      tag.tag(15, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult9 = BoolValue10.internalBinaryWrite(
      showInAppNotifications.enableGameUpdateNotifications,
      tag.tag(15, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.enableProfileUpdatesNotifications) {
    const BoolValue11 = wrappers.BoolValue;
    const tagResult15 = tag.tag(16, _mod1199.WireType.LengthDelimited);
    const joined10 = BoolValue11.internalBinaryWrite(
      showInAppNotifications.enableProfileUpdatesNotifications,
      tag.tag(16, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult10 = BoolValue11.internalBinaryWrite(
      showInAppNotifications.enableProfileUpdatesNotifications,
      tag.tag(16, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.enableServerTrendingNotifications) {
    const BoolValue12 = wrappers.BoolValue;
    const tagResult16 = tag.tag(17, _mod1199.WireType.LengthDelimited);
    const joined11 = BoolValue12.internalBinaryWrite(
      showInAppNotifications.enableServerTrendingNotifications,
      tag.tag(17, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult11 = BoolValue12.internalBinaryWrite(
      showInAppNotifications.enableServerTrendingNotifications,
      tag.tag(17, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.enableDmReplyNudgeReminders) {
    const BoolValue13 = wrappers.BoolValue;
    const tagResult17 = tag.tag(18, _mod1199.WireType.LengthDelimited);
    const joined12 = BoolValue13.internalBinaryWrite(
      showInAppNotifications.enableDmReplyNudgeReminders,
      tag.tag(18, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult12 = BoolValue13.internalBinaryWrite(
      showInAppNotifications.enableDmReplyNudgeReminders,
      tag.tag(18, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.enableSummaryReminderNotifications) {
    const BoolValue14 = wrappers.BoolValue;
    const tagResult18 = tag.tag(19, _mod1199.WireType.LengthDelimited);
    const joined13 = BoolValue14.internalBinaryWrite(
      showInAppNotifications.enableSummaryReminderNotifications,
      tag.tag(19, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult13 = BoolValue14.internalBinaryWrite(
      showInAppNotifications.enableSummaryReminderNotifications,
      tag.tag(19, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.enableGdmAllReactionNotifications) {
    const BoolValue15 = wrappers.BoolValue;
    const tagResult19 = tag.tag(20, _mod1199.WireType.LengthDelimited);
    const joined14 = BoolValue15.internalBinaryWrite(
      showInAppNotifications.enableGdmAllReactionNotifications,
      tag.tag(20, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult14 = BoolValue15.internalBinaryWrite(
      showInAppNotifications.enableGdmAllReactionNotifications,
      tag.tag(20, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.enableFriendGamingActivityNotifications) {
    const BoolValue16 = wrappers.BoolValue;
    const tagResult20 = tag.tag(21, _mod1199.WireType.LengthDelimited);
    const joined15 = BoolValue16.internalBinaryWrite(
      showInAppNotifications.enableFriendGamingActivityNotifications,
      tag.tag(21, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult15 = BoolValue16.internalBinaryWrite(
      showInAppNotifications.enableFriendGamingActivityNotifications,
      tag.tag(21, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.enableUpcomingServerEventNotifications) {
    const BoolValue17 = wrappers.BoolValue;
    const tagResult21 = tag.tag(22, _mod1199.WireType.LengthDelimited);
    const joined16 = BoolValue17.internalBinaryWrite(
      showInAppNotifications.enableUpcomingServerEventNotifications,
      tag.tag(22, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult16 = BoolValue17.internalBinaryWrite(
      showInAppNotifications.enableUpcomingServerEventNotifications,
      tag.tag(22, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.enableScreenDowntimeScheduleNotifications) {
    const BoolValue18 = wrappers.BoolValue;
    const tagResult22 = tag.tag(23, _mod1199.WireType.LengthDelimited);
    const joined17 = BoolValue18.internalBinaryWrite(
      showInAppNotifications.enableScreenDowntimeScheduleNotifications,
      tag.tag(23, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult17 = BoolValue18.internalBinaryWrite(
      showInAppNotifications.enableScreenDowntimeScheduleNotifications,
      tag.tag(23, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.notifyFriendsOnProfileUpdate) {
    const BoolValue19 = wrappers.BoolValue;
    const tagResult23 = tag.tag(24, _mod1199.WireType.LengthDelimited);
    const joined18 = BoolValue19.internalBinaryWrite(
      showInAppNotifications.notifyFriendsOnProfileUpdate,
      tag.tag(24, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult18 = BoolValue19.internalBinaryWrite(
      showInAppNotifications.notifyFriendsOnProfileUpdate,
      tag.tag(24, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.notifyFriendsOnComeOnline) {
    const BoolValue20 = wrappers.BoolValue;
    const tagResult24 = tag.tag(25, _mod1199.WireType.LengthDelimited);
    const joined19 = BoolValue20.internalBinaryWrite(
      showInAppNotifications.notifyFriendsOnComeOnline,
      tag.tag(25, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult19 = BoolValue20.internalBinaryWrite(
      showInAppNotifications.notifyFriendsOnComeOnline,
      tag.tag(25, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.notifyServerMembersOnGoLive) {
    const BoolValue21 = wrappers.BoolValue;
    const tagResult25 = tag.tag(26, _mod1199.WireType.LengthDelimited);
    const joined20 = BoolValue21.internalBinaryWrite(
      showInAppNotifications.notifyServerMembersOnGoLive,
      tag.tag(26, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult20 = BoolValue21.internalBinaryWrite(
      showInAppNotifications.notifyServerMembersOnGoLive,
      tag.tag(26, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.notifyFriendsOnCustomStatusUpdate) {
    const BoolValue22 = wrappers.BoolValue;
    const tagResult26 = tag.tag(27, _mod1199.WireType.LengthDelimited);
    const joined21 = BoolValue22.internalBinaryWrite(
      showInAppNotifications.notifyFriendsOnCustomStatusUpdate,
      tag.tag(27, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult21 = BoolValue22.internalBinaryWrite(
      showInAppNotifications.notifyFriendsOnCustomStatusUpdate,
      tag.tag(27, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (showInAppNotifications.contextualMentionBadgeColors) {
    const BoolValue23 = wrappers.BoolValue;
    const tagResult27 = tag.tag(28, _mod1199.WireType.LengthDelimited);
    const joined22 = BoolValue23.internalBinaryWrite(
      showInAppNotifications.contextualMentionBadgeColors,
      tag.tag(28, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult22 = BoolValue23.internalBinaryWrite(
      showInAppNotifications.contextualMentionBadgeColors,
      tag.tag(28, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, showInAppNotifications, tag);
  }
  return tag;
};
const notificationSettingsType = new NotificationSettings$Type();
const MessageType20 = fn(1199).MessageType;
class PrivacySettings$Type extends MessageType20 {
  constructor() {
    obj = {
      no: 1,
      name: "allow_activity_party_privacy_friends",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items = [, , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , , ,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "allow_activity_party_privacy_voice_channel",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[2] = { no: 3, name: "restricted_guild_ids", kind: "scalar", repeat: 1, T: 6 };
    items[3] = { no: 4, name: "default_guilds_restricted", kind: "scalar", T: 8 };
    items[4] = { no: 7, name: "allow_accessibility_detection", kind: "scalar", T: 8 };
    items[5] = {
      no: 8,
      name: "detect_platform_accounts",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[6] = {
      no: 9,
      name: "passwordless",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[7] = {
      no: 10,
      name: "contact_sync_enabled",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[8] = {
      no: 11,
      name: "friend_source_flags",
      kind: "message",
      T() {
        return require("wrappers").UInt32Value;
      },
    };
    items[9] = {
      no: 12,
      name: "friend_discovery_flags",
      kind: "message",
      T() {
        return require("wrappers").UInt32Value;
      },
    };
    items[10] = { no: 13, name: "activity_restricted_guild_ids", kind: "scalar", repeat: 1, T: 6 };
    items[11] = {
      no: 14,
      name: "default_guilds_activity_restricted",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.GuildActivityStatusRestrictionDefault", obj10];
        return items;
      },
    };
    items[12] = { no: 15, name: "activity_joining_restricted_guild_ids", kind: "scalar", repeat: 1, T: 6 };
    items[13] = { no: 16, name: "message_request_restricted_guild_ids", kind: "scalar", repeat: 1, T: 6 };
    items[14] = {
      no: 17,
      name: "default_message_request_restricted",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[15] = {
      no: 18,
      name: "drops_opted_out",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[16] = {
      no: 19,
      name: "non_spam_retraining_opt_in",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[17] = {
      no: 20,
      name: "family_center_enabled",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[18] = {
      no: 21,
      name: "family_center_enabled_v2",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[19] = {
      no: 22,
      name: "hide_legacy_username",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[20] = {
      no: 23,
      name: "inappropriate_conversation_warnings",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[21] = {
      no: 24,
      name: "recent_games_enabled",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[22] = {
      no: 25,
      name: "guilds_leaderboard_opt_out_default",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.GuildsLeaderboardOptOutDefault", obj12];
        return items;
      },
    };
    items[23] = {
      no: 26,
      name: "allow_game_friend_dms_in_discord",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[24] = {
      no: 27,
      name: "default_guilds_restricted_v2",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[25] = {
      no: 28,
      name: "slayer_sdk_receive_dms_in_game",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.SlayerSDKReceiveInGameDMs", obj13];
        return items;
      },
    };
    items[26] = {
      no: 29,
      name: "default_guilds_activity_restricted_v2",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.GuildActivityStatusRestrictionDefaultV2", obj11];
        return items;
      },
    };
    items[27] = {
      no: 30,
      name: "quests_3p_data_opted_out",
      kind: "message",
      jsonName: "quests3pDataOptedOut",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[28] = {
      no: 31,
      name: "show_local_time",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[29] = {
      no: 32,
      name: "profile_visibility",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.ProfileVisibility", obj14, "PROFILE_VISIBILITY_"];
        return items;
      },
    };
    items[30] = {
      no: 33,
      name: "hide_friend_request_notes",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[31] = {
      no: 34,
      name: "ad_topic_opt_outs",
      kind: "enum",
      repeat: 1,
      T() {
        items = ["discord_protos.discord_users.v1.AdTopic", obj15, "AD_TOPIC_"];
        return items;
      },
    };
    items[32] = {
      no: 35,
      name: "swp_message_promotion_opted_out",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    obj1 = { no: 36, name: "personal_access_opted_out", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[4]).BoolValue;
      }
    }
    obj1.T = T;
    items[33] = obj1;
    items[34] = {
      no: 37,
      name: "dm_friends_only",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.PrivacySettings", items, T);
    return tmp1;
  }
}
const prototype20 = PrivacySettings$Type.prototype;
prototype20["create"] = function create(partialSettings) {
  const obj = {
    restrictedGuildIds: [],
    defaultGuildsRestricted: false,
    allowAccessibilityDetection: false,
    activityRestrictedGuildIds: [],
    defaultGuildsActivityRestricted: 0,
    activityJoiningRestrictedGuildIds: [],
    messageRequestRestrictedGuildIds: [],
    guildsLeaderboardOptOutDefault: 0,
    slayerSdkReceiveDmsInGame: 0,
    defaultGuildsActivityRestrictedV2: 0,
    profileVisibility: 0,
    adTopicOptOuts: [],
  };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype20["internalBinaryRead"] = function internalBinaryRead(pos, arg1, arg2, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  if (pos.pos < pos.pos + arg1) {
    [r10019, r10020] = pos.tag();
    const tmp3 = _slicedToArray(pos.tag(), 2);
  }
  return obj;
};
prototype20["internalBinaryWrite"] = function internalBinaryWrite(
  allowActivityPartyPrivacyFriends,
  tag,
  writeUnknownFields,
) {
  let length;
  let length2;
  let length3;
  let length4;
  let length5;
  if (allowActivityPartyPrivacyFriends.allowActivityPartyPrivacyFriends) {
    const BoolValue = wrappers.BoolValue;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = BoolValue.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.allowActivityPartyPrivacyFriends,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = BoolValue.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.allowActivityPartyPrivacyFriends,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.allowActivityPartyPrivacyVoiceChannel) {
    const BoolValue2 = wrappers.BoolValue;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined1 = BoolValue2.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.allowActivityPartyPrivacyVoiceChannel,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = BoolValue2.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.allowActivityPartyPrivacyVoiceChannel,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.restrictedGuildIds.length) {
    tag.tag(3, _mod1199.WireType.LengthDelimited).fork();
    let num4 = 0;
    if (0 < allowActivityPartyPrivacyFriends.restrictedGuildIds.length) {
      do {
        let fixed64Result = tag.fixed64(allowActivityPartyPrivacyFriends.restrictedGuildIds[num4]);
        num4 = num4 + 1;
        length = allowActivityPartyPrivacyFriends.restrictedGuildIds.length;
      } while (num4 < length);
    }
    const joined2 = tag.join();
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
  }
  if (false !== allowActivityPartyPrivacyFriends.defaultGuildsRestricted) {
    tag.tag(4, _mod1199.WireType.Varint).bool(allowActivityPartyPrivacyFriends.defaultGuildsRestricted);
    const tagResult3 = tag.tag(4, _mod1199.WireType.Varint);
  }
  if (false !== allowActivityPartyPrivacyFriends.allowAccessibilityDetection) {
    tag.tag(7, _mod1199.WireType.Varint).bool(allowActivityPartyPrivacyFriends.allowAccessibilityDetection);
    const tagResult4 = tag.tag(7, _mod1199.WireType.Varint);
  }
  if (allowActivityPartyPrivacyFriends.detectPlatformAccounts) {
    const BoolValue3 = wrappers.BoolValue;
    const tagResult5 = tag.tag(8, _mod1199.WireType.LengthDelimited);
    const joined3 = BoolValue3.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.detectPlatformAccounts,
      tag.tag(8, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = BoolValue3.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.detectPlatformAccounts,
      tag.tag(8, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.passwordless) {
    const BoolValue4 = wrappers.BoolValue;
    const tagResult6 = tag.tag(9, _mod1199.WireType.LengthDelimited);
    const joined4 = BoolValue4.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.passwordless,
      tag.tag(9, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult3 = BoolValue4.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.passwordless,
      tag.tag(9, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.contactSyncEnabled) {
    const BoolValue5 = wrappers.BoolValue;
    const tagResult7 = tag.tag(10, _mod1199.WireType.LengthDelimited);
    const joined5 = BoolValue5.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.contactSyncEnabled,
      tag.tag(10, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult4 = BoolValue5.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.contactSyncEnabled,
      tag.tag(10, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.friendSourceFlags) {
    const UInt32Value = wrappers.UInt32Value;
    const tagResult8 = tag.tag(11, _mod1199.WireType.LengthDelimited);
    const joined6 = UInt32Value.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.friendSourceFlags,
      tag.tag(11, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult5 = UInt32Value.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.friendSourceFlags,
      tag.tag(11, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.friendDiscoveryFlags) {
    const UInt32Value2 = wrappers.UInt32Value;
    const tagResult9 = tag.tag(12, _mod1199.WireType.LengthDelimited);
    const joined7 = UInt32Value2.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.friendDiscoveryFlags,
      tag.tag(12, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult6 = UInt32Value2.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.friendDiscoveryFlags,
      tag.tag(12, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.activityRestrictedGuildIds.length) {
    tag.tag(13, _mod1199.WireType.LengthDelimited).fork();
    let num14 = 0;
    if (0 < allowActivityPartyPrivacyFriends.activityRestrictedGuildIds.length) {
      do {
        let fixed64Result1 = tag.fixed64(allowActivityPartyPrivacyFriends.activityRestrictedGuildIds[num14]);
        num14 = num14 + 1;
        length2 = allowActivityPartyPrivacyFriends.activityRestrictedGuildIds.length;
      } while (num14 < length2);
    }
    const joined8 = tag.join();
    const tagResult10 = tag.tag(13, _mod1199.WireType.LengthDelimited);
  }
  if (0 !== allowActivityPartyPrivacyFriends.defaultGuildsActivityRestricted) {
    tag.tag(14, _mod1199.WireType.Varint).int32(allowActivityPartyPrivacyFriends.defaultGuildsActivityRestricted);
    const tagResult11 = tag.tag(14, _mod1199.WireType.Varint);
  }
  if (allowActivityPartyPrivacyFriends.activityJoiningRestrictedGuildIds.length) {
    tag.tag(15, _mod1199.WireType.LengthDelimited).fork();
    let num19 = 0;
    if (0 < allowActivityPartyPrivacyFriends.activityJoiningRestrictedGuildIds.length) {
      do {
        let fixed64Result2 = tag.fixed64(allowActivityPartyPrivacyFriends.activityJoiningRestrictedGuildIds[num19]);
        num19 = num19 + 1;
        length3 = allowActivityPartyPrivacyFriends.activityJoiningRestrictedGuildIds.length;
      } while (num19 < length3);
    }
    const joined9 = tag.join();
    const tagResult12 = tag.tag(15, _mod1199.WireType.LengthDelimited);
  }
  if (allowActivityPartyPrivacyFriends.messageRequestRestrictedGuildIds.length) {
    tag.tag(16, _mod1199.WireType.LengthDelimited).fork();
    let num22 = 0;
    if (0 < allowActivityPartyPrivacyFriends.messageRequestRestrictedGuildIds.length) {
      do {
        let fixed64Result3 = tag.fixed64(allowActivityPartyPrivacyFriends.messageRequestRestrictedGuildIds[num22]);
        num22 = num22 + 1;
        length4 = allowActivityPartyPrivacyFriends.messageRequestRestrictedGuildIds.length;
      } while (num22 < length4);
    }
    const joined10 = tag.join();
    const tagResult13 = tag.tag(16, _mod1199.WireType.LengthDelimited);
  }
  if (allowActivityPartyPrivacyFriends.defaultMessageRequestRestricted) {
    const BoolValue6 = wrappers.BoolValue;
    const tagResult14 = tag.tag(17, _mod1199.WireType.LengthDelimited);
    const joined11 = BoolValue6.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.defaultMessageRequestRestricted,
      tag.tag(17, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult7 = BoolValue6.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.defaultMessageRequestRestricted,
      tag.tag(17, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.dropsOptedOut) {
    const BoolValue7 = wrappers.BoolValue;
    const tagResult15 = tag.tag(18, _mod1199.WireType.LengthDelimited);
    const joined12 = BoolValue7.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.dropsOptedOut,
      tag.tag(18, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult8 = BoolValue7.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.dropsOptedOut,
      tag.tag(18, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.nonSpamRetrainingOptIn) {
    const BoolValue8 = wrappers.BoolValue;
    const tagResult16 = tag.tag(19, _mod1199.WireType.LengthDelimited);
    const joined13 = BoolValue8.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.nonSpamRetrainingOptIn,
      tag.tag(19, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult9 = BoolValue8.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.nonSpamRetrainingOptIn,
      tag.tag(19, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.familyCenterEnabled) {
    const BoolValue9 = wrappers.BoolValue;
    const tagResult17 = tag.tag(20, _mod1199.WireType.LengthDelimited);
    const joined14 = BoolValue9.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.familyCenterEnabled,
      tag.tag(20, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult10 = BoolValue9.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.familyCenterEnabled,
      tag.tag(20, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.familyCenterEnabledV2) {
    const BoolValue10 = wrappers.BoolValue;
    const tagResult18 = tag.tag(21, _mod1199.WireType.LengthDelimited);
    const joined15 = BoolValue10.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.familyCenterEnabledV2,
      tag.tag(21, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult11 = BoolValue10.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.familyCenterEnabledV2,
      tag.tag(21, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.hideLegacyUsername) {
    const BoolValue11 = wrappers.BoolValue;
    const tagResult19 = tag.tag(22, _mod1199.WireType.LengthDelimited);
    const joined16 = BoolValue11.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.hideLegacyUsername,
      tag.tag(22, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult12 = BoolValue11.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.hideLegacyUsername,
      tag.tag(22, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.inappropriateConversationWarnings) {
    const BoolValue12 = wrappers.BoolValue;
    const tagResult20 = tag.tag(23, _mod1199.WireType.LengthDelimited);
    const joined17 = BoolValue12.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.inappropriateConversationWarnings,
      tag.tag(23, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult13 = BoolValue12.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.inappropriateConversationWarnings,
      tag.tag(23, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.recentGamesEnabled) {
    const BoolValue13 = wrappers.BoolValue;
    const tagResult21 = tag.tag(24, _mod1199.WireType.LengthDelimited);
    const joined18 = BoolValue13.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.recentGamesEnabled,
      tag.tag(24, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult14 = BoolValue13.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.recentGamesEnabled,
      tag.tag(24, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (0 !== allowActivityPartyPrivacyFriends.guildsLeaderboardOptOutDefault) {
    tag.tag(25, _mod1199.WireType.Varint).int32(allowActivityPartyPrivacyFriends.guildsLeaderboardOptOutDefault);
    const tagResult22 = tag.tag(25, _mod1199.WireType.Varint);
  }
  if (allowActivityPartyPrivacyFriends.allowGameFriendDmsInDiscord) {
    const BoolValue14 = wrappers.BoolValue;
    const tagResult23 = tag.tag(26, _mod1199.WireType.LengthDelimited);
    const joined19 = BoolValue14.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.allowGameFriendDmsInDiscord,
      tag.tag(26, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult15 = BoolValue14.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.allowGameFriendDmsInDiscord,
      tag.tag(26, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.defaultGuildsRestrictedV2) {
    const BoolValue15 = wrappers.BoolValue;
    const tagResult24 = tag.tag(27, _mod1199.WireType.LengthDelimited);
    const joined20 = BoolValue15.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.defaultGuildsRestrictedV2,
      tag.tag(27, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult16 = BoolValue15.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.defaultGuildsRestrictedV2,
      tag.tag(27, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (0 !== allowActivityPartyPrivacyFriends.slayerSdkReceiveDmsInGame) {
    tag.tag(28, _mod1199.WireType.Varint).int32(allowActivityPartyPrivacyFriends.slayerSdkReceiveDmsInGame);
    const tagResult25 = tag.tag(28, _mod1199.WireType.Varint);
  }
  if (0 !== allowActivityPartyPrivacyFriends.defaultGuildsActivityRestrictedV2) {
    tag.tag(29, _mod1199.WireType.Varint).int32(allowActivityPartyPrivacyFriends.defaultGuildsActivityRestrictedV2);
    const tagResult26 = tag.tag(29, _mod1199.WireType.Varint);
  }
  if (allowActivityPartyPrivacyFriends.quests3PDataOptedOut) {
    const BoolValue16 = wrappers.BoolValue;
    const tagResult27 = tag.tag(30, _mod1199.WireType.LengthDelimited);
    const joined21 = BoolValue16.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.quests3PDataOptedOut,
      tag.tag(30, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult17 = BoolValue16.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.quests3PDataOptedOut,
      tag.tag(30, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.showLocalTime) {
    const BoolValue17 = wrappers.BoolValue;
    const tagResult28 = tag.tag(31, _mod1199.WireType.LengthDelimited);
    const joined22 = BoolValue17.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.showLocalTime,
      tag.tag(31, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult18 = BoolValue17.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.showLocalTime,
      tag.tag(31, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (0 !== allowActivityPartyPrivacyFriends.profileVisibility) {
    tag.tag(32, _mod1199.WireType.Varint).int32(allowActivityPartyPrivacyFriends.profileVisibility);
    const tagResult29 = tag.tag(32, _mod1199.WireType.Varint);
  }
  if (allowActivityPartyPrivacyFriends.hideFriendRequestNotes) {
    const BoolValue18 = wrappers.BoolValue;
    const tagResult30 = tag.tag(33, _mod1199.WireType.LengthDelimited);
    const joined23 = BoolValue18.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.hideFriendRequestNotes,
      tag.tag(33, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult19 = BoolValue18.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.hideFriendRequestNotes,
      tag.tag(33, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.adTopicOptOuts.length) {
    tag.tag(34, _mod1199.WireType.LengthDelimited).fork();
    let num42 = 0;
    if (0 < allowActivityPartyPrivacyFriends.adTopicOptOuts.length) {
      do {
        let int32Result5 = tag.int32(allowActivityPartyPrivacyFriends.adTopicOptOuts[num42]);
        num42 = num42 + 1;
        length5 = allowActivityPartyPrivacyFriends.adTopicOptOuts.length;
      } while (num42 < length5);
    }
    const joined24 = tag.join();
    const tagResult31 = tag.tag(34, _mod1199.WireType.LengthDelimited);
  }
  if (allowActivityPartyPrivacyFriends.swpMessagePromotionOptedOut) {
    const BoolValue19 = wrappers.BoolValue;
    const tagResult32 = tag.tag(35, _mod1199.WireType.LengthDelimited);
    const joined25 = BoolValue19.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.swpMessagePromotionOptedOut,
      tag.tag(35, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult20 = BoolValue19.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.swpMessagePromotionOptedOut,
      tag.tag(35, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.personalAccessOptedOut) {
    const BoolValue20 = wrappers.BoolValue;
    const tagResult33 = tag.tag(36, _mod1199.WireType.LengthDelimited);
    const joined26 = BoolValue20.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.personalAccessOptedOut,
      tag.tag(36, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult21 = BoolValue20.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.personalAccessOptedOut,
      tag.tag(36, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowActivityPartyPrivacyFriends.dmFriendsOnly) {
    const BoolValue21 = wrappers.BoolValue;
    const tagResult34 = tag.tag(37, _mod1199.WireType.LengthDelimited);
    const joined27 = BoolValue21.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.dmFriendsOnly,
      tag.tag(37, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult22 = BoolValue21.internalBinaryWrite(
      allowActivityPartyPrivacyFriends.dmFriendsOnly,
      tag.tag(37, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, allowActivityPartyPrivacyFriends, tag);
  }
  return tag;
};
const privacySettingsType = new PrivacySettings$Type();
const MessageType21 = fn(1199).MessageType;
class DebugSettings$Type extends MessageType21 {
  constructor() {
    obj = {
      no: 1,
      name: "rtc_panel_show_voice_states",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.discord_users.v1.DebugSettings", items, new.target);
    return tmp1;
  }
}
const prototype21 = DebugSettings$Type.prototype;
prototype21["create"] = function create(partialSettings) {
  const obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype21["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let BoolValue = wrappers.BoolValue;
        obj.rtcPanelShowVoiceStates = BoolValue.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.rtcPanelShowVoiceStates,
        );
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype21["internalBinaryWrite"] = function internalBinaryWrite(rtcPanelShowVoiceStates, tag, writeUnknownFields) {
  if (rtcPanelShowVoiceStates.rtcPanelShowVoiceStates) {
    const BoolValue = wrappers.BoolValue;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = BoolValue.internalBinaryWrite(
      rtcPanelShowVoiceStates.rtcPanelShowVoiceStates,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = BoolValue.internalBinaryWrite(
      rtcPanelShowVoiceStates.rtcPanelShowVoiceStates,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, rtcPanelShowVoiceStates, tag);
  }
  return tag;
};
const items15 = [
  {
    no: 1,
    name: "rtc_panel_show_voice_states",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
];
let tmp28 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.DebugSettings",
  items15,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_44 = tmp28;
const MessageType22 = fn(1199).MessageType;
class GameLibrarySettings$Type extends MessageType22 {
  constructor() {
    obj = {
      no: 1,
      name: "install_shortcut_desktop",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items = [, ,];
    items[0] = obj;
    obj1 = { no: 2, name: "install_shortcut_start_menu", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[4]).BoolValue;
      }
    }
    obj1.T = T;
    items[1] = obj1;
    items[2] = {
      no: 3,
      name: "disable_games_tab",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.GameLibrarySettings", items, T);
    return tmp1;
  }
}
const prototype22 = GameLibrarySettings$Type.prototype;
prototype22["create"] = function create(partialSettings) {
  const obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype22["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let BoolValue3 = wrappers.BoolValue;
        obj.installShortcutDesktop = BoolValue3.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.installShortcutDesktop,
        );
      } else if (2 === tmp5) {
        let BoolValue2 = wrappers.BoolValue;
        obj.installShortcutStartMenu = BoolValue2.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.installShortcutStartMenu,
        );
      } else if (3 === tmp5) {
        let BoolValue = wrappers.BoolValue;
        obj.disableGamesTab = BoolValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.disableGamesTab);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype22["internalBinaryWrite"] = function internalBinaryWrite(installShortcutDesktop, tag, writeUnknownFields) {
  if (installShortcutDesktop.installShortcutDesktop) {
    const BoolValue = wrappers.BoolValue;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = BoolValue.internalBinaryWrite(
      installShortcutDesktop.installShortcutDesktop,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = BoolValue.internalBinaryWrite(
      installShortcutDesktop.installShortcutDesktop,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (installShortcutDesktop.installShortcutStartMenu) {
    const BoolValue2 = wrappers.BoolValue;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined1 = BoolValue2.internalBinaryWrite(
      installShortcutDesktop.installShortcutStartMenu,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = BoolValue2.internalBinaryWrite(
      installShortcutDesktop.installShortcutStartMenu,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (installShortcutDesktop.disableGamesTab) {
    const BoolValue3 = wrappers.BoolValue;
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined2 = BoolValue3.internalBinaryWrite(
      installShortcutDesktop.disableGamesTab,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = BoolValue3.internalBinaryWrite(
      installShortcutDesktop.disableGamesTab,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, installShortcutDesktop, tag);
  }
  return tag;
};
const items16 = [
  {
    no: 1,
    name: "install_shortcut_desktop",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
  {
    no: 2,
    name: "install_shortcut_start_menu",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
  {
    no: 3,
    name: "disable_games_tab",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
];
let tmp29 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.GameLibrarySettings",
  items16,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_45 = tmp29;
const MessageType23 = fn(1199).MessageType;
class StatusSettings$Type extends MessageType23 {
  constructor() {
    obj = {
      no: 1,
      name: "status",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    items = [, , , ,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "custom_status",
      kind: "message",
      T() {
        return closure_1_47;
      },
    };
    obj1 = { no: 3, name: "show_current_game", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[4]).BoolValue;
      }
    }
    obj1.T = T;
    items[2] = obj1;
    items[3] = { no: 4, name: "status_expires_at_ms", kind: "scalar", T: 6 };
    items[4] = {
      no: 5,
      name: "status_created_at_ms",
      kind: "message",
      T() {
        return require("wrappers").UInt64Value;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.StatusSettings", items, T);
    return tmp1;
  }
}
const prototype23 = StatusSettings$Type.prototype;
prototype23["create"] = function create(partialSettings) {
  const obj = { statusExpiresAtMs: "0" };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype23["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let StringValue = wrappers.StringValue;
        obj.status = StringValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.status);
      } else if (2 === tmp5) {
        obj.customStatus = closure_47.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.customStatus);
      } else if (3 === tmp5) {
        let BoolValue = wrappers.BoolValue;
        obj.showCurrentGame = BoolValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.showCurrentGame);
      } else if (4 === tmp5) {
        let str4 = pos.fixed64();
        obj.statusExpiresAtMs = str4.toString();
      } else if (5 === tmp5) {
        let UInt64Value = wrappers.UInt64Value;
        obj.statusCreatedAtMs = UInt64Value.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.statusCreatedAtMs,
        );
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype23["internalBinaryWrite"] = function internalBinaryWrite(status, tag, writeUnknownFields) {
  if (status.status) {
    const StringValue = wrappers.StringValue;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = StringValue.internalBinaryWrite(
      status.status,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = StringValue.internalBinaryWrite(
      status.status,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (status.customStatus) {
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined1 = closure_47
      .internalBinaryWrite(
        status.customStatus,
        tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult1 = closure_47.internalBinaryWrite(
      status.customStatus,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (status.showCurrentGame) {
    const BoolValue = wrappers.BoolValue;
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined2 = BoolValue.internalBinaryWrite(
      status.showCurrentGame,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = BoolValue.internalBinaryWrite(
      status.showCurrentGame,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("0" !== status.statusExpiresAtMs) {
    tag.tag(4, _mod1199.WireType.Bit64).fixed64(status.statusExpiresAtMs);
    const tagResult3 = tag.tag(4, _mod1199.WireType.Bit64);
  }
  if (status.statusCreatedAtMs) {
    const UInt64Value = wrappers.UInt64Value;
    const tagResult4 = tag.tag(5, _mod1199.WireType.LengthDelimited);
    const joined3 = UInt64Value.internalBinaryWrite(
      status.statusCreatedAtMs,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult3 = UInt64Value.internalBinaryWrite(
      status.statusCreatedAtMs,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, status, tag);
  }
  return tag;
};
const items17 = [
  {
    no: 1,
    name: "status",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
  {
    no: 2,
    name: "custom_status",
    kind: "message",
    T() {
      return closure_1_47;
    },
  },
  {
    no: 3,
    name: "show_current_game",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
  { no: 4, name: "status_expires_at_ms", kind: "scalar", T: 6 },
  {
    no: 5,
    name: "status_created_at_ms",
    kind: "message",
    T() {
      return require("wrappers").UInt64Value;
    },
  },
];
let tmp30 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.StatusSettings",
  items17,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_46 = tmp30;
const MessageType24 = fn(1199).MessageType;
class CustomStatus$Type extends MessageType24 {
  constructor() {
    items = [, , , , ,];
    items[0] = { no: 1, name: "text", kind: "scalar", T: 9 };
    items[1] = { no: 2, name: "emoji_id", kind: "scalar", T: 6 };
    items[2] = { no: 3, name: "emoji_name", kind: "scalar", T: 9 };
    items[3] = { no: 4, name: "expires_at_ms", kind: "scalar", T: 6 };
    items[4] = { no: 5, name: "created_at_ms", kind: "scalar", T: 6 };
    items[5] = {
      no: 6,
      name: "label",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.CustomStatus", items, new.target);
    return tmp1;
  }
}
const prototype24 = CustomStatus$Type.prototype;
prototype24["create"] = function create(partialSettings) {
  const obj = { text: "", emojiId: "0", emojiName: "", expiresAtMs: "0", createdAtMs: "0" };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype24["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.text = pos.string();
      } else if (2 === tmp5) {
        let str6 = pos.fixed64();
        obj.emojiId = str6.toString();
      } else if (3 === tmp5) {
        obj.emojiName = pos.string();
      } else if (4 === tmp5) {
        let str5 = pos.fixed64();
        obj.expiresAtMs = str5.toString();
      } else if (5 === tmp5) {
        let str4 = pos.fixed64();
        obj.createdAtMs = str4.toString();
      } else if (6 === tmp5) {
        let StringValue = wrappers.StringValue;
        obj.label = StringValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.label);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype24["internalBinaryWrite"] = function internalBinaryWrite(text, tag, writeUnknownFields) {
  if ("" !== text.text) {
    tag.tag(1, _mod1199.WireType.LengthDelimited).string(text.text);
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
  }
  if ("0" !== text.emojiId) {
    tag.tag(2, _mod1199.WireType.Bit64).fixed64(text.emojiId);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Bit64);
  }
  if ("" !== text.emojiName) {
    tag.tag(3, _mod1199.WireType.LengthDelimited).string(text.emojiName);
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
  }
  if ("0" !== text.expiresAtMs) {
    tag.tag(4, _mod1199.WireType.Bit64).fixed64(text.expiresAtMs);
    const tagResult3 = tag.tag(4, _mod1199.WireType.Bit64);
  }
  if ("0" !== text.createdAtMs) {
    tag.tag(5, _mod1199.WireType.Bit64).fixed64(text.createdAtMs);
    const tagResult4 = tag.tag(5, _mod1199.WireType.Bit64);
  }
  if (text.label) {
    const StringValue = wrappers.StringValue;
    const tagResult5 = tag.tag(6, _mod1199.WireType.LengthDelimited);
    const joined = StringValue.internalBinaryWrite(
      text.label,
      tag.tag(6, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = StringValue.internalBinaryWrite(
      text.label,
      tag.tag(6, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, text, tag);
  }
  return tag;
};
const items18 = [
  { no: 1, name: "text", kind: "scalar", T: 9 },
  { no: 2, name: "emoji_id", kind: "scalar", T: 6 },
  { no: 3, name: "emoji_name", kind: "scalar", T: 9 },
  { no: 4, name: "expires_at_ms", kind: "scalar", T: 6 },
  { no: 5, name: "created_at_ms", kind: "scalar", T: 6 },
  {
    no: 6,
    name: "label",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
];
let tmp31 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.CustomStatus",
  items18,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_47 = tmp31;
const MessageType25 = fn(1199).MessageType;
class LocalizationSettings$Type extends MessageType25 {
  constructor() {
    obj = {
      no: 1,
      name: "locale",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    items = [, ,];
    items[0] = obj;
    obj1 = { no: 2, name: "timezone_offset", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[4]).Int32Value;
      }
    }
    obj1.T = T;
    items[1] = obj1;
    items[2] = {
      no: 3,
      name: "timezone_name",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.LocalizationSettings", items, T);
    return tmp1;
  }
}
const prototype25 = LocalizationSettings$Type.prototype;
prototype25["create"] = function create(partialSettings) {
  const obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype25["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let StringValue2 = wrappers.StringValue;
        obj.locale = StringValue2.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.locale);
      } else if (2 === tmp5) {
        let Int32Value = wrappers.Int32Value;
        obj.timezoneOffset = Int32Value.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.timezoneOffset);
      } else if (3 === tmp5) {
        let StringValue = wrappers.StringValue;
        obj.timezoneName = StringValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.timezoneName);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype25["internalBinaryWrite"] = function internalBinaryWrite(locale, tag, writeUnknownFields) {
  if (locale.locale) {
    const StringValue = wrappers.StringValue;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = StringValue.internalBinaryWrite(
      locale.locale,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = StringValue.internalBinaryWrite(
      locale.locale,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (locale.timezoneOffset) {
    const Int32Value = wrappers.Int32Value;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined1 = Int32Value.internalBinaryWrite(
      locale.timezoneOffset,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = Int32Value.internalBinaryWrite(
      locale.timezoneOffset,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (locale.timezoneName) {
    const StringValue2 = wrappers.StringValue;
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined2 = StringValue2.internalBinaryWrite(
      locale.timezoneName,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = StringValue2.internalBinaryWrite(
      locale.timezoneName,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, locale, tag);
  }
  return tag;
};
const items19 = [
  {
    no: 1,
    name: "locale",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
  {
    no: 2,
    name: "timezone_offset",
    kind: "message",
    T() {
      return require("wrappers").Int32Value;
    },
  },
  {
    no: 3,
    name: "timezone_name",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
];
let tmp32 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.LocalizationSettings",
  items19,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_48 = tmp32;
const MessageType26 = fn(1199).MessageType;
class ChannelListSettings$Type extends MessageType26 {
  constructor() {
    obj = {
      no: 1,
      name: "layout",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "message_previews",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.ChannelListSettings", items, new.target);
    return tmp1;
  }
}
const prototype26 = ChannelListSettings$Type.prototype;
prototype26["create"] = function create(partialSettings) {
  const obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype26["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let StringValue2 = wrappers.StringValue;
        obj.layout = StringValue2.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.layout);
      } else if (2 === tmp5) {
        let StringValue = wrappers.StringValue;
        obj.messagePreviews = StringValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.messagePreviews);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype26["internalBinaryWrite"] = function internalBinaryWrite(layout, tag, writeUnknownFields) {
  if (layout.layout) {
    const StringValue = wrappers.StringValue;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = StringValue.internalBinaryWrite(
      layout.layout,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = StringValue.internalBinaryWrite(
      layout.layout,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (layout.messagePreviews) {
    const StringValue2 = wrappers.StringValue;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined1 = StringValue2.internalBinaryWrite(
      layout.messagePreviews,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = StringValue2.internalBinaryWrite(
      layout.messagePreviews,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, layout, tag);
  }
  return tag;
};
const items20 = [
  {
    no: 1,
    name: "layout",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
  {
    no: 2,
    name: "message_previews",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
];
const tmp33 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.ChannelListSettings",
  items20,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_49 = tmp33;
const MessageType27 = fn(1199).MessageType;
class AppearanceSettings$Type extends MessageType27 {
  constructor() {
    obj = {
      no: 1,
      name: "theme",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.Theme", obj18];
        return items;
      },
    };
    items = [, , , , , , , , , , , , ,];
    items[0] = obj;
    items[1] = { no: 2, name: "developer_mode", kind: "scalar", T: 8 };
    items[2] = {
      no: 3,
      name: "client_theme_settings",
      kind: "message",
      T() {
        return closure_1_52;
      },
    };
    items[3] = { no: 4, name: "mobile_redesign_disabled", kind: "scalar", T: 8 };
    items[4] = {
      no: 6,
      name: "channel_list_layout",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    items[5] = {
      no: 7,
      name: "message_previews",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    items[6] = {
      no: 8,
      name: "search_result_exact_count_enabled",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[7] = {
      no: 9,
      name: "timestamp_hour_cycle",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.TimestampHourCycle", obj20];
        return items;
      },
    };
    items[8] = {
      no: 10,
      name: "happening_now_cards_disabled",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[9] = {
      no: 11,
      name: "launch_pad_mode",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.LaunchPadMode", obj21];
        return items;
      },
    };
    items[10] = {
      no: 12,
      name: "ui_density",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.UIDensity", obj17];
        return items;
      },
    };
    obj1 = { no: 13, name: "swipe_right_to_left_mode", kind: "enum", T: null };
    class T {
      constructor() {
        items = ["discord_protos.discord_users.v1.SwipeRightToLeftMode"];
        items[1] = closure_1_21;
        return items;
      }
    }
    obj1.T = T;
    items[11] = obj1;
    items[12] = {
      no: 14,
      name: "default_guild_theme_preference",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.GuildThemeSourcePreference", obj16, "GUILD_THEME_SOURCE_PREFERENCE_"];
        return items;
      },
    };
    items[13] = { no: 15, name: "dark_sidebar", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.discord_users.v1.AppearanceSettings", items, T);
    return tmp1;
  }
}
const prototype27 = AppearanceSettings$Type.prototype;
prototype27["create"] = function create(partialSettings) {
  const obj = {
    theme: 0,
    developerMode: false,
    mobileRedesignDisabled: false,
    timestampHourCycle: 0,
    launchPadMode: 0,
    uiDensity: 0,
    swipeRightToLeftMode: 0,
    defaultGuildThemePreference: 0,
    darkSidebar: false,
  };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype27["internalBinaryRead"] = function internalBinaryRead(pos, arg1, arg2, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  if (pos.pos < pos.pos + arg1) {
    [r10019, r10020] = pos.tag();
    const tmp3 = _slicedToArray(pos.tag(), 2);
  }
  return obj;
};
prototype27["internalBinaryWrite"] = function internalBinaryWrite(theme, tag, writeUnknownFields) {
  if (0 !== theme.theme) {
    tag.tag(1, _mod1199.WireType.Varint).int32(theme.theme);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  if (false !== theme.developerMode) {
    tag.tag(2, _mod1199.WireType.Varint).bool(theme.developerMode);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Varint);
  }
  if (theme.clientThemeSettings) {
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined = closure_52
      .internalBinaryWrite(
        theme.clientThemeSettings,
        tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult = closure_52.internalBinaryWrite(
      theme.clientThemeSettings,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (false !== theme.mobileRedesignDisabled) {
    tag.tag(4, _mod1199.WireType.Varint).bool(theme.mobileRedesignDisabled);
    const tagResult3 = tag.tag(4, _mod1199.WireType.Varint);
  }
  if (theme.channelListLayout) {
    const StringValue = wrappers.StringValue;
    const tagResult4 = tag.tag(6, _mod1199.WireType.LengthDelimited);
    const joined1 = StringValue.internalBinaryWrite(
      theme.channelListLayout,
      tag.tag(6, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = StringValue.internalBinaryWrite(
      theme.channelListLayout,
      tag.tag(6, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (theme.messagePreviews) {
    const StringValue2 = wrappers.StringValue;
    const tagResult5 = tag.tag(7, _mod1199.WireType.LengthDelimited);
    const joined2 = StringValue2.internalBinaryWrite(
      theme.messagePreviews,
      tag.tag(7, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = StringValue2.internalBinaryWrite(
      theme.messagePreviews,
      tag.tag(7, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (theme.searchResultExactCountEnabled) {
    const BoolValue = wrappers.BoolValue;
    const tagResult6 = tag.tag(8, _mod1199.WireType.LengthDelimited);
    const joined3 = BoolValue.internalBinaryWrite(
      theme.searchResultExactCountEnabled,
      tag.tag(8, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult3 = BoolValue.internalBinaryWrite(
      theme.searchResultExactCountEnabled,
      tag.tag(8, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (0 !== theme.timestampHourCycle) {
    tag.tag(9, _mod1199.WireType.Varint).int32(theme.timestampHourCycle);
    const tagResult7 = tag.tag(9, _mod1199.WireType.Varint);
  }
  if (theme.happeningNowCardsDisabled) {
    const BoolValue2 = wrappers.BoolValue;
    const tagResult8 = tag.tag(10, _mod1199.WireType.LengthDelimited);
    const joined4 = BoolValue2.internalBinaryWrite(
      theme.happeningNowCardsDisabled,
      tag.tag(10, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult4 = BoolValue2.internalBinaryWrite(
      theme.happeningNowCardsDisabled,
      tag.tag(10, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (0 !== theme.launchPadMode) {
    tag.tag(11, _mod1199.WireType.Varint).int32(theme.launchPadMode);
    const tagResult9 = tag.tag(11, _mod1199.WireType.Varint);
  }
  if (0 !== theme.uiDensity) {
    tag.tag(12, _mod1199.WireType.Varint).int32(theme.uiDensity);
    const tagResult10 = tag.tag(12, _mod1199.WireType.Varint);
  }
  if (0 !== theme.swipeRightToLeftMode) {
    tag.tag(13, _mod1199.WireType.Varint).int32(theme.swipeRightToLeftMode);
    const tagResult11 = tag.tag(13, _mod1199.WireType.Varint);
  }
  if (0 !== theme.defaultGuildThemePreference) {
    tag.tag(14, _mod1199.WireType.Varint).int32(theme.defaultGuildThemePreference);
    const tagResult12 = tag.tag(14, _mod1199.WireType.Varint);
  }
  if (false !== theme.darkSidebar) {
    tag.tag(15, _mod1199.WireType.Varint).bool(theme.darkSidebar);
    const tagResult13 = tag.tag(15, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, theme, tag);
  }
  return tag;
};
const appearanceSettingsType = new AppearanceSettings$Type();
const MessageType28 = fn(1199).MessageType;
class CustomUserThemeSettings$Type extends MessageType28 {
  constructor() {
    items = [, , ,];
    items[0] = { no: 1, name: "colors", kind: "scalar", repeat: 2, T: 9 };
    items[1] = { no: 2, name: "gradient_color_stops", kind: "scalar", repeat: 1, T: 2 };
    items[2] = { no: 3, name: "gradient_angle", kind: "scalar", T: 5 };
    items[3] = { no: 4, name: "base_mix", kind: "scalar", T: 5 };
    tmp1 = new tmp("discord_protos.discord_users.v1.CustomUserThemeSettings", items, new.target);
    return tmp1;
  }
}
const prototype28 = CustomUserThemeSettings$Type.prototype;
prototype28["create"] = function create(partialSettings) {
  const obj = { colors: [], gradientColorStops: [], gradientAngle: 0, baseMix: 0 };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype28["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        colors = obj.colors;
        let arr = colors.push(pos.string());
      } else if (2 === tmp5) {
        if (tmp6 === _mod1199.WireType.LengthDelimited) {
          let sum1 = pos.int32() + pos.pos;
          if (pos.pos < sum1) {
            do {
              let gradientColorStops = obj.gradientColorStops;
              let arr2 = gradientColorStops.push(pos.float());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let gradientColorStops1 = obj.gradientColorStops;
          let arr3 = gradientColorStops1.push(pos.float());
        }
      } else if (3 === tmp5) {
        obj.gradientAngle = pos.int32();
      } else if (4 === tmp5) {
        obj.baseMix = pos.int32();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype28["internalBinaryWrite"] = function internalBinaryWrite(colors, tag, writeUnknownFields) {
  let length;
  let length2;
  let num = 0;
  if (0 < colors.colors.length) {
    do {
      let tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
      let stringResult = tagResult.string(colors.colors[num]);
      num = num + 1;
      length = colors.colors.length;
    } while (num < length);
  }
  if (colors.gradientColorStops.length) {
    tag.tag(2, _mod1199.WireType.LengthDelimited).fork();
    let num3 = 0;
    if (0 < colors.gradientColorStops.length) {
      do {
        let floatResult = tag.float(colors.gradientColorStops[num3]);
        num3 = num3 + 1;
        length2 = colors.gradientColorStops.length;
      } while (num3 < length2);
    }
    const joined = tag.join();
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
  }
  if (0 !== colors.gradientAngle) {
    tag.tag(3, _mod1199.WireType.Varint).int32(colors.gradientAngle);
    const tagResult2 = tag.tag(3, _mod1199.WireType.Varint);
  }
  if (0 !== colors.baseMix) {
    tag.tag(4, _mod1199.WireType.Varint).int32(colors.baseMix);
    const tagResult3 = tag.tag(4, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, colors, tag);
  }
  return tag;
};
const items21 = [
  { no: 1, name: "colors", kind: "scalar", repeat: 2, T: 9 },
  { no: 2, name: "gradient_color_stops", kind: "scalar", repeat: 1, T: 2 },
  { no: 3, name: "gradient_angle", kind: "scalar", T: 5 },
  { no: 4, name: "base_mix", kind: "scalar", T: 5 },
];
let tmp35 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.CustomUserThemeSettings",
  items21,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_51 = tmp35;
const MessageType29 = fn(1199).MessageType;
class ClientThemeSettings$Type extends MessageType29 {
  constructor() {
    obj = {
      no: 2,
      name: "background_gradient_preset_id",
      kind: "message",
      T() {
        return require("wrappers").UInt32Value;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = {
      no: 4,
      name: "custom_user_theme_settings",
      kind: "message",
      T() {
        return closure_1_51;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.ClientThemeSettings", items, new.target);
    return tmp1;
  }
}
const prototype29 = ClientThemeSettings$Type.prototype;
prototype29["create"] = function create(partialSettings) {
  const obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype29["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (2 === tmp5) {
        let UInt32Value = wrappers.UInt32Value;
        obj.backgroundGradientPresetId = UInt32Value.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.backgroundGradientPresetId,
        );
      } else if (4 === tmp5) {
        obj.customUserThemeSettings = closure_51.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.customUserThemeSettings,
        );
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype29["internalBinaryWrite"] = function internalBinaryWrite(backgroundGradientPresetId, tag, writeUnknownFields) {
  if (backgroundGradientPresetId.backgroundGradientPresetId) {
    const UInt32Value = wrappers.UInt32Value;
    const tagResult = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined = UInt32Value.internalBinaryWrite(
      backgroundGradientPresetId.backgroundGradientPresetId,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = UInt32Value.internalBinaryWrite(
      backgroundGradientPresetId.backgroundGradientPresetId,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (backgroundGradientPresetId.customUserThemeSettings) {
    const tagResult1 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined1 = closure_51
      .internalBinaryWrite(
        backgroundGradientPresetId.customUserThemeSettings,
        tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult1 = closure_51.internalBinaryWrite(
      backgroundGradientPresetId.customUserThemeSettings,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, backgroundGradientPresetId, tag);
  }
  return tag;
};
const items22 = [
  {
    no: 2,
    name: "background_gradient_preset_id",
    kind: "message",
    T() {
      return require("wrappers").UInt32Value;
    },
  },
  {
    no: 4,
    name: "custom_user_theme_settings",
    kind: "message",
    T() {
      return closure_1_51;
    },
  },
];
let tmp36 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.ClientThemeSettings",
  items22,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_52 = tmp36;
const MessageType30 = fn(1199).MessageType;
class GuildFolders$Type extends MessageType30 {
  constructor() {
    obj = {
      no: 1,
      name: "folders",
      kind: "message",
      repeat: 1,
      T() {
        return closure_1_54;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = { no: 2, name: "guild_positions", kind: "scalar", repeat: 1, T: 6 };
    tmp1 = new tmp("discord_protos.discord_users.v1.GuildFolders", items, new.target);
    return tmp1;
  }
}
const prototype30 = GuildFolders$Type.prototype;
prototype30["create"] = function create(partialSettings) {
  const obj = { folders: [], guildPositions: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype30["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let folders = obj.folders;
        let arr = folders.push(closure_54.internalBinaryRead(pos, pos.uint32(), readUnknownField));
      } else if (2 === tmp5) {
        if (tmp6 === _mod1199.WireType.LengthDelimited) {
          let sum1 = pos.int32() + pos.pos;
          if (pos.pos < sum1) {
            do {
              let guildPositions = obj.guildPositions;
              let str5 = pos.fixed64();
              let arr2 = guildPositions.push(str5.toString());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let guildPositions1 = obj.guildPositions;
          let str4 = pos.fixed64();
          let arr3 = guildPositions1.push(str4.toString());
        }
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype30["internalBinaryWrite"] = function internalBinaryWrite(folders, tag, writeUnknownFields) {
  let length;
  let length2;
  let num = 0;
  if (0 < folders.folders.length) {
    do {
      let tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
      let internalBinaryWriteResult = closure_54.internalBinaryWrite(
        folders.folders[num],
        tagResult.fork(),
        writeUnknownFields,
      );
      let joined = internalBinaryWriteResult.join();
      num = num + 1;
      length = folders.folders.length;
    } while (num < length);
  }
  if (folders.guildPositions.length) {
    tag.tag(2, _mod1199.WireType.LengthDelimited).fork();
    let num3 = 0;
    if (0 < folders.guildPositions.length) {
      do {
        let fixed64Result = tag.fixed64(folders.guildPositions[num3]);
        num3 = num3 + 1;
        length2 = folders.guildPositions.length;
      } while (num3 < length2);
    }
    const joined1 = tag.join();
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, folders, tag);
  }
  return tag;
};
const items23 = [
  {
    no: 1,
    name: "folders",
    kind: "message",
    repeat: 1,
    T() {
      return closure_1_54;
    },
  },
  { no: 2, name: "guild_positions", kind: "scalar", repeat: 1, T: 6 },
];
let tmp37 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.GuildFolders",
  items23,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_53 = tmp37;
const MessageType31 = fn(1199).MessageType;
class GuildFolder$Type extends MessageType31 {
  constructor() {
    items = [, , ,];
    items[0] = { no: 1, name: "guild_ids", kind: "scalar", repeat: 1, T: 6 };
    items[1] = {
      no: 2,
      name: "id",
      kind: "message",
      T() {
        return require("wrappers").Int64Value;
      },
    };
    obj = { no: 3, name: "name", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[4]).StringValue;
      }
    }
    obj.T = T;
    items[2] = obj;
    items[3] = {
      no: 4,
      name: "color",
      kind: "message",
      T() {
        return require("wrappers").UInt64Value;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.GuildFolder", items, T);
    return tmp1;
  }
}
const prototype31 = GuildFolder$Type.prototype;
prototype31["create"] = function create(partialSettings) {
  const obj = { guildIds: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype31["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        if (tmp6 === _mod1199.WireType.LengthDelimited) {
          let sum1 = pos.int32() + pos.pos;
          if (pos.pos < sum1) {
            do {
              let guildIds = obj.guildIds;
              let str5 = pos.fixed64();
              let arr = guildIds.push(str5.toString());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let guildIds1 = obj.guildIds;
          let str4 = pos.fixed64();
          let arr2 = guildIds1.push(str4.toString());
        }
      } else if (2 === tmp5) {
        let Int64Value = wrappers.Int64Value;
        obj.id = Int64Value.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.id);
      } else if (3 === tmp5) {
        let StringValue = wrappers.StringValue;
        obj.name = StringValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.name);
      } else if (4 === tmp5) {
        let UInt64Value = wrappers.UInt64Value;
        obj.color = UInt64Value.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.color);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype31["internalBinaryWrite"] = function internalBinaryWrite(guildIds, tag, writeUnknownFields) {
  let length;
  if (guildIds.guildIds.length) {
    tag.tag(1, _mod1199.WireType.LengthDelimited).fork();
    let num2 = 0;
    if (0 < guildIds.guildIds.length) {
      do {
        let fixed64Result = tag.fixed64(guildIds.guildIds[num2]);
        num2 = num2 + 1;
        length = guildIds.guildIds.length;
      } while (num2 < length);
    }
    const joined = tag.join();
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
  }
  if (guildIds.id) {
    const Int64Value = wrappers.Int64Value;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined1 = Int64Value.internalBinaryWrite(
      guildIds.id,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = Int64Value.internalBinaryWrite(
      guildIds.id,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (guildIds.name) {
    const StringValue = wrappers.StringValue;
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined2 = StringValue.internalBinaryWrite(
      guildIds.name,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = StringValue.internalBinaryWrite(
      guildIds.name,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (guildIds.color) {
    const UInt64Value = wrappers.UInt64Value;
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined3 = UInt64Value.internalBinaryWrite(
      guildIds.color,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = UInt64Value.internalBinaryWrite(
      guildIds.color,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, guildIds, tag);
  }
  return tag;
};
const items24 = [
  { no: 1, name: "guild_ids", kind: "scalar", repeat: 1, T: 6 },
  {
    no: 2,
    name: "id",
    kind: "message",
    T() {
      return require("wrappers").Int64Value;
    },
  },
  {
    no: 3,
    name: "name",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
  {
    no: 4,
    name: "color",
    kind: "message",
    T() {
      return require("wrappers").UInt64Value;
    },
  },
];
let tmp38 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.GuildFolder",
  items24,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_54 = tmp38;
const MessageType32 = fn(1199).MessageType;
class Favorites$Type extends MessageType32 {
  constructor() {
    obj = {
      no: 1,
      name: "favorite_channels",
      kind: "map",
      K: 6,
      V: {
        kind: "message",
        T() {
          return closure_1_56;
        },
      },
    };
    items = [, , , , , , ,];
    items[0] = obj;
    items[1] = { no: 2, name: "muted", kind: "scalar", T: 8 };
    obj1 = { no: 3, name: "guild_visible", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[4]).BoolValue;
      }
    }
    obj1.T = T;
    items[2] = obj1;
    items[3] = { no: 4, name: "auto_add_joined_threads", kind: "scalar", T: 8 };
    items[4] = {
      no: 5,
      name: "prune_inactive_threads",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items[5] = { no: 6, name: "prune_inactive_threads_days", kind: "scalar", T: 13 };
    items[6] = { no: 7, name: "prune_all_favorited_threads", kind: "scalar", T: 8 };
    items[7] = { no: 8, name: "auto_add_joined_threads_per_guild", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.discord_users.v1.Favorites", items, T);
    return tmp1;
  }
}
const prototype32 = Favorites$Type.prototype;
prototype32["create"] = function create(partialSettings) {
  const obj = {
    favoriteChannels: {},
    muted: false,
    autoAddJoinedThreads: false,
    pruneInactiveThreadsDays: 0,
    pruneAllFavoritedThreads: false,
    autoAddJoinedThreadsPerGuild: false,
  };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype32["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let binaryReadMap1Result = self.binaryReadMap1(obj.favoriteChannels, pos, readUnknownField);
      } else if (2 === tmp5) {
        obj.muted = pos.bool();
      } else if (3 === tmp5) {
        let BoolValue2 = wrappers.BoolValue;
        obj.guildVisible = BoolValue2.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.guildVisible);
      } else if (4 === tmp5) {
        obj.autoAddJoinedThreads = pos.bool();
      } else if (5 === tmp5) {
        let BoolValue = wrappers.BoolValue;
        obj.pruneInactiveThreads = BoolValue.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.pruneInactiveThreads,
        );
      } else if (6 === tmp5) {
        obj.pruneInactiveThreadsDays = pos.uint32();
      } else if (7 === tmp5) {
        obj.pruneAllFavoritedThreads = pos.bool();
      } else if (8 === tmp5) {
        obj.autoAddJoinedThreadsPerGuild = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype32["binaryReadMap1"] = function binaryReadMap1(arg0, pos, arg2) {
  const sum = pos.pos + pos.uint32();
  let obj;
  let str;
  if (pos.pos < sum) {
    while (true) {
      let tmp6 = _slicedToArray(pos.tag(), 2);
      [tmp7, r10020] = tmp6;
      let str1 = tmp3;
      if (1 === tmp7) {
        let str3 = pos.fixed64();
        str1 = str3.toString();
        let internalBinaryReadResult = tmp2;
      } else if (2 !== tmp7) {
        break;
      } else {
        internalBinaryReadResult = closure_56.internalBinaryRead(pos, pos.uint32(), arg2);
      }
      tmp2 = internalBinaryReadResult;
      tmp3 = str1;
      obj = internalBinaryReadResult;
      str = str1;
    }
    const _globalThis = globalThis;
    const error = new Error(
      "unknown map entry field for field discord_protos.discord_users.v1.Favorites.favorite_channels",
    );
    throw error;
  }
  if (str == null) {
    str = "0";
  }
  if (obj == null) {
    obj = closure_56.create();
  }
  arg0[str] = obj;
};
prototype32["internalBinaryWrite"] = function internalBinaryWrite(favoriteChannels, tag, writeUnknownFields) {
  const keys = Object.keys(favoriteChannels.favoriteChannels);
  const iter = keys[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    let forkResult = tagResult.fork();
    let tagResult1 = forkResult.tag(1, _mod1199.WireType.Bit64);
    let fixed64Result = tagResult1.fixed64(nextResult);
    let tagResult2 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    let forkResult1 = tagResult2.fork();
    let internalBinaryWriteResult = closure_56.internalBinaryWrite(
      favoriteChannels.favoriteChannels[nextResult],
      tag,
      writeUnknownFields,
    );
    let joined = tag.join();
    let joined1 = joined.join();
    continue;
  }
  if (false !== favoriteChannels.muted) {
    tag.tag(2, _mod1199.WireType.Varint).bool(favoriteChannels.muted);
    const tagResult3 = tag.tag(2, _mod1199.WireType.Varint);
  }
  if (favoriteChannels.guildVisible) {
    const BoolValue = wrappers.BoolValue;
    const tagResult4 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined2 = BoolValue.internalBinaryWrite(
      favoriteChannels.guildVisible,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = BoolValue.internalBinaryWrite(
      favoriteChannels.guildVisible,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (false !== favoriteChannels.autoAddJoinedThreads) {
    tag.tag(4, _mod1199.WireType.Varint).bool(favoriteChannels.autoAddJoinedThreads);
    const tagResult5 = tag.tag(4, _mod1199.WireType.Varint);
  }
  if (favoriteChannels.pruneInactiveThreads) {
    const BoolValue2 = wrappers.BoolValue;
    const tagResult6 = tag.tag(5, _mod1199.WireType.LengthDelimited);
    const joined3 = BoolValue2.internalBinaryWrite(
      favoriteChannels.pruneInactiveThreads,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = BoolValue2.internalBinaryWrite(
      favoriteChannels.pruneInactiveThreads,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (0 !== favoriteChannels.pruneInactiveThreadsDays) {
    tag.tag(6, _mod1199.WireType.Varint).uint32(favoriteChannels.pruneInactiveThreadsDays);
    const tagResult7 = tag.tag(6, _mod1199.WireType.Varint);
  }
  if (false !== favoriteChannels.pruneAllFavoritedThreads) {
    tag.tag(7, _mod1199.WireType.Varint).bool(favoriteChannels.pruneAllFavoritedThreads);
    const tagResult8 = tag.tag(7, _mod1199.WireType.Varint);
  }
  if (false !== favoriteChannels.autoAddJoinedThreadsPerGuild) {
    tag.tag(8, _mod1199.WireType.Varint).bool(favoriteChannels.autoAddJoinedThreadsPerGuild);
    const tagResult9 = tag.tag(8, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, favoriteChannels, tag);
  }
  return tag;
};
const items25 = [
  {
    no: 1,
    name: "favorite_channels",
    kind: "map",
    K: 6,
    V: {
      kind: "message",
      T() {
        return closure_1_56;
      },
    },
  },
  { no: 2, name: "muted", kind: "scalar", T: 8 },
  {
    no: 3,
    name: "guild_visible",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
  { no: 4, name: "auto_add_joined_threads", kind: "scalar", T: 8 },
  {
    no: 5,
    name: "prune_inactive_threads",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
  { no: 6, name: "prune_inactive_threads_days", kind: "scalar", T: 13 },
  { no: 7, name: "prune_all_favorited_threads", kind: "scalar", T: 8 },
  { no: 8, name: "auto_add_joined_threads_per_guild", kind: "scalar", T: 8 },
];
let tmp39 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.Favorites",
  items25,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_55 = tmp39;
const MessageType33 = fn(1199).MessageType;
class FavoriteChannel$Type extends MessageType33 {
  constructor() {
    items = [, , , , ,];
    items[0] = { no: 1, name: "nickname", kind: "scalar", T: 9 };
    obj = { no: 2, name: "type", kind: "enum", T: null };
    class T {
      constructor() {
        items = ["discord_protos.discord_users.v1.FavoriteChannelType"];
        items[1] = closure_1_22;
        return items;
      }
    }
    obj.T = T;
    items[1] = obj;
    items[2] = { no: 3, name: "position", kind: "scalar", T: 13 };
    items[3] = { no: 4, name: "parent_id", kind: "scalar", T: 6 };
    items[4] = {
      no: 5,
      name: "channel_type",
      kind: "message",
      T() {
        return require("wrappers").UInt32Value;
      },
    };
    items[5] = { no: 6, name: "collapsed", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.discord_users.v1.FavoriteChannel", items, T);
    return tmp1;
  }
}
const prototype33 = FavoriteChannel$Type.prototype;
prototype33["create"] = function create(partialSettings) {
  const obj = { nickname: "", type: 0, position: 0, parentId: "0", collapsed: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype33["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.nickname = pos.string();
      } else if (2 === tmp5) {
        obj.type = pos.int32();
      } else if (3 === tmp5) {
        obj.position = pos.uint32();
      } else if (4 === tmp5) {
        let str4 = pos.fixed64();
        obj.parentId = str4.toString();
      } else if (5 === tmp5) {
        let UInt32Value = wrappers.UInt32Value;
        obj.channelType = UInt32Value.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.channelType);
      } else if (6 === tmp5) {
        obj.collapsed = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype33["internalBinaryWrite"] = function internalBinaryWrite(nickname, tag, writeUnknownFields) {
  if ("" !== nickname.nickname) {
    tag.tag(1, _mod1199.WireType.LengthDelimited).string(nickname.nickname);
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
  }
  if (0 !== nickname.type) {
    tag.tag(2, _mod1199.WireType.Varint).int32(nickname.type);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Varint);
  }
  if (0 !== nickname.position) {
    tag.tag(3, _mod1199.WireType.Varint).uint32(nickname.position);
    const tagResult2 = tag.tag(3, _mod1199.WireType.Varint);
  }
  if ("0" !== nickname.parentId) {
    tag.tag(4, _mod1199.WireType.Bit64).fixed64(nickname.parentId);
    const tagResult3 = tag.tag(4, _mod1199.WireType.Bit64);
  }
  if (nickname.channelType) {
    const UInt32Value = wrappers.UInt32Value;
    const tagResult4 = tag.tag(5, _mod1199.WireType.LengthDelimited);
    const joined = UInt32Value.internalBinaryWrite(
      nickname.channelType,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = UInt32Value.internalBinaryWrite(
      nickname.channelType,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (false !== nickname.collapsed) {
    tag.tag(6, _mod1199.WireType.Varint).bool(nickname.collapsed);
    const tagResult5 = tag.tag(6, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, nickname, tag);
  }
  return tag;
};
const items26 = [
  { no: 1, name: "nickname", kind: "scalar", T: 9 },
  {
    no: 2,
    name: "type",
    kind: "enum",
    T() {
      items = ["discord_protos.discord_users.v1.FavoriteChannelType", obj23];
      return items;
    },
  },
  { no: 3, name: "position", kind: "scalar", T: 13 },
  { no: 4, name: "parent_id", kind: "scalar", T: 6 },
  {
    no: 5,
    name: "channel_type",
    kind: "message",
    T() {
      return require("wrappers").UInt32Value;
    },
  },
  { no: 6, name: "collapsed", kind: "scalar", T: 8 },
];
let tmp40 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.FavoriteChannel",
  items26,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_56 = tmp40;
const MessageType34 = fn(1199).MessageType;
class AudioContextSetting$Type extends MessageType34 {
  constructor() {
    items = [, , , ,];
    items[0] = { no: 1, name: "muted", kind: "scalar", T: 8 };
    items[1] = { no: 2, name: "volume", kind: "scalar", T: 2 };
    items[2] = { no: 3, name: "modified_at", kind: "scalar", T: 6 };
    items[3] = { no: 4, name: "soundboard_muted", kind: "scalar", T: 8 };
    items[4] = { no: 5, name: "soundboard_muted_until_ms", kind: "scalar", T: 6 };
    tmp1 = new tmp("discord_protos.discord_users.v1.AudioContextSetting", items, new.target);
    return tmp1;
  }
}
const prototype34 = AudioContextSetting$Type.prototype;
prototype34["create"] = function create(partialSettings) {
  const obj = { muted: false, volume: 0, modifiedAt: "0", soundboardMuted: false, soundboardMutedUntilMs: "0" };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype34["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.muted = pos.bool();
      } else if (2 === tmp5) {
        obj.volume = pos.float();
      } else if (3 === tmp5) {
        let str5 = pos.fixed64();
        obj.modifiedAt = str5.toString();
      } else if (4 === tmp5) {
        obj.soundboardMuted = pos.bool();
      } else if (5 === tmp5) {
        let str4 = pos.fixed64();
        obj.soundboardMutedUntilMs = str4.toString();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype34["internalBinaryWrite"] = function internalBinaryWrite(muted, tag, writeUnknownFields) {
  if (false !== muted.muted) {
    tag.tag(1, _mod1199.WireType.Varint).bool(muted.muted);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  if (0 !== muted.volume) {
    tag.tag(2, _mod1199.WireType.Bit32).float(muted.volume);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Bit32);
  }
  if ("0" !== muted.modifiedAt) {
    tag.tag(3, _mod1199.WireType.Bit64).fixed64(muted.modifiedAt);
    const tagResult2 = tag.tag(3, _mod1199.WireType.Bit64);
  }
  if (false !== muted.soundboardMuted) {
    tag.tag(4, _mod1199.WireType.Varint).bool(muted.soundboardMuted);
    const tagResult3 = tag.tag(4, _mod1199.WireType.Varint);
  }
  if ("0" !== muted.soundboardMutedUntilMs) {
    tag.tag(5, _mod1199.WireType.Bit64).fixed64(muted.soundboardMutedUntilMs);
    const tagResult4 = tag.tag(5, _mod1199.WireType.Bit64);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, muted, tag);
  }
  return tag;
};
const items27 = [
  { no: 1, name: "muted", kind: "scalar", T: 8 },
  { no: 2, name: "volume", kind: "scalar", T: 2 },
  { no: 3, name: "modified_at", kind: "scalar", T: 6 },
  { no: 4, name: "soundboard_muted", kind: "scalar", T: 8 },
  { no: 5, name: "soundboard_muted_until_ms", kind: "scalar", T: 6 },
];
let tmp41 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.AudioContextSetting",
  items27,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_57 = tmp41;
const MessageType35 = fn(1199).MessageType;
class AudioSettings$Type extends MessageType35 {
  constructor() {
    obj = {
      no: 1,
      name: "user",
      kind: "map",
      K: 6,
      V: {
        kind: "message",
        T() {
          return closure_1_57;
        },
      },
    };
    items = [,];
    items[0] = obj;
    obj1 = { no: 2, name: "stream", kind: "map", K: 6, V: null };
    obj4 = { kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_57;
      }
    }
    obj4.T = T;
    obj1.V = obj4;
    items[1] = obj1;
    tmp1 = new tmp("discord_protos.discord_users.v1.AudioSettings", items, T);
    return tmp1;
  }
}
const prototype35 = AudioSettings$Type.prototype;
prototype35["create"] = function create(partialSettings) {
  const obj = { user: {}, stream: {} };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype35["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let binaryReadMap1Result = self.binaryReadMap1(obj.user, pos, readUnknownField);
      } else if (2 === tmp5) {
        let binaryReadMap2Result = self.binaryReadMap2(obj.stream, pos, readUnknownField);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype35["binaryReadMap1"] = function binaryReadMap1(arg0, pos, arg2) {
  const sum = pos.pos + pos.uint32();
  let obj;
  let str;
  if (pos.pos < sum) {
    while (true) {
      let tmp6 = _slicedToArray(pos.tag(), 2);
      [tmp7, r10020] = tmp6;
      let str1 = tmp3;
      if (1 === tmp7) {
        let str3 = pos.fixed64();
        str1 = str3.toString();
        let internalBinaryReadResult = tmp2;
      } else if (2 !== tmp7) {
        break;
      } else {
        internalBinaryReadResult = closure_57.internalBinaryRead(pos, pos.uint32(), arg2);
      }
      tmp2 = internalBinaryReadResult;
      tmp3 = str1;
      obj = internalBinaryReadResult;
      str = str1;
    }
    const _globalThis = globalThis;
    const error = new Error("unknown map entry field for field discord_protos.discord_users.v1.AudioSettings.user");
    throw error;
  }
  if (str == null) {
    str = "0";
  }
  if (obj == null) {
    obj = closure_57.create();
  }
  arg0[str] = obj;
};
prototype35["binaryReadMap2"] = function binaryReadMap2(arg0, pos, arg2) {
  const sum = pos.pos + pos.uint32();
  let obj;
  let str;
  if (pos.pos < sum) {
    while (true) {
      let tmp6 = _slicedToArray(pos.tag(), 2);
      [tmp7, r10020] = tmp6;
      let str1 = tmp3;
      if (1 === tmp7) {
        let str3 = pos.fixed64();
        str1 = str3.toString();
        let internalBinaryReadResult = tmp2;
      } else if (2 !== tmp7) {
        break;
      } else {
        internalBinaryReadResult = closure_57.internalBinaryRead(pos, pos.uint32(), arg2);
      }
      tmp2 = internalBinaryReadResult;
      tmp3 = str1;
      obj = internalBinaryReadResult;
      str = str1;
    }
    const _globalThis = globalThis;
    const error = new Error("unknown map entry field for field discord_protos.discord_users.v1.AudioSettings.stream");
    throw error;
  }
  if (str == null) {
    str = "0";
  }
  if (obj == null) {
    obj = closure_57.create();
  }
  arg0[str] = obj;
};
prototype35["internalBinaryWrite"] = function internalBinaryWrite(user, tag, writeUnknownFields) {
  const keys = Object.keys(user.user);
  const iter = keys[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    let forkResult = tagResult.fork();
    let tagResult1 = forkResult.tag(1, _mod1199.WireType.Bit64);
    let fixed64Result = tagResult1.fixed64(nextResult);
    let tagResult2 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    let forkResult1 = tagResult2.fork();
    let internalBinaryWriteResult = closure_57.internalBinaryWrite(user.user[nextResult], tag, writeUnknownFields);
    let joined = tag.join();
    let joined1 = joined.join();
    continue;
  }
  const keys1 = Object.keys(user.stream);
  for (const item10059 of keys1) {
    let tagResult3 = require("../../../../../../../_runtime/metro/00002__.js");
    let forkResult2 = tagResult3.fork();
    let tagResult4 = forkResult2.tag(1, _mod1199.WireType.Bit64);
    let fixed64Result1 = tagResult4.fixed64(item10059);
    let tagResult5 = require("../../../../../../../_runtime/metro/00002__.js");
    let forkResult3 = tagResult5.fork();
    let internalBinaryWriteResult1 = closure_57.internalBinaryWrite(arg0.stream[item10059], arg1, arg2);
    let joined2 = arg1.join();
    let joined3 = joined2.join();
    continue;
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, user, tag);
  }
  return tag;
};
const items28 = [
  {
    no: 1,
    name: "user",
    kind: "map",
    K: 6,
    V: {
      kind: "message",
      T() {
        return closure_1_57;
      },
    },
  },
  {
    no: 2,
    name: "stream",
    kind: "map",
    K: 6,
    V: {
      kind: "message",
      T() {
        return closure_1_57;
      },
    },
  },
];
let tmp42 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.AudioSettings",
  items28,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_58 = tmp42;
const MessageType36 = fn(1199).MessageType;
class CommunitiesSettings$Type extends MessageType36 {
  constructor() {
    obj = {
      no: 1,
      name: "disable_home_auto_nav",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.discord_users.v1.CommunitiesSettings", items, new.target);
    return tmp1;
  }
}
const prototype36 = CommunitiesSettings$Type.prototype;
prototype36["create"] = function create(partialSettings) {
  const obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype36["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let BoolValue = wrappers.BoolValue;
        obj.disableHomeAutoNav = BoolValue.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.disableHomeAutoNav,
        );
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype36["internalBinaryWrite"] = function internalBinaryWrite(disableHomeAutoNav, tag, writeUnknownFields) {
  if (disableHomeAutoNav.disableHomeAutoNav) {
    const BoolValue = wrappers.BoolValue;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = BoolValue.internalBinaryWrite(
      disableHomeAutoNav.disableHomeAutoNav,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = BoolValue.internalBinaryWrite(
      disableHomeAutoNav.disableHomeAutoNav,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, disableHomeAutoNav, tag);
  }
  return tag;
};
const items29 = [
  {
    no: 1,
    name: "disable_home_auto_nav",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
];
const tmp43 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.CommunitiesSettings",
  items29,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_59 = tmp43;
const MessageType37 = fn(1199).MessageType;
class SoundboardSettings$Type extends MessageType37 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "volume", kind: "scalar", T: 2 };
    tmp1 = new tmp("discord_protos.discord_users.v1.SoundboardSettings", items, new.target);
    return tmp1;
  }
}
const prototype37 = SoundboardSettings$Type.prototype;
prototype37["create"] = function create(partialSettings) {
  const obj = { volume: 0 };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype37["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.volume = pos.float();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype37["internalBinaryWrite"] = function internalBinaryWrite(volume, tag, writeUnknownFields) {
  if (0 !== volume.volume) {
    tag.tag(1, _mod1199.WireType.Bit32).float(volume.volume);
    const tagResult = tag.tag(1, _mod1199.WireType.Bit32);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, volume, tag);
  }
  return tag;
};
const items30 = [{ no: 1, name: "volume", kind: "scalar", T: 2 }];
const tmp44 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.SoundboardSettings",
  items30,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_60 = tmp44;
const MessageType38 = fn(1199).MessageType;
class CustomCallSound$Type extends MessageType38 {
  constructor() {
    items = [,];
    items[0] = { no: 1, name: "sound_id", kind: "scalar", T: 6 };
    items[1] = { no: 2, name: "guild_id", kind: "scalar", T: 6 };
    tmp1 = new tmp("discord_protos.discord_users.v1.CustomCallSound", items, new.target);
    return tmp1;
  }
}
const prototype38 = CustomCallSound$Type.prototype;
prototype38["create"] = function create(partialSettings) {
  const obj = { soundId: "0", guildId: "0" };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype38["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let str5 = pos.fixed64();
        obj.soundId = str5.toString();
      } else if (2 === tmp5) {
        let str4 = pos.fixed64();
        obj.guildId = str4.toString();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype38["internalBinaryWrite"] = function internalBinaryWrite(soundId, tag, writeUnknownFields) {
  if ("0" !== soundId.soundId) {
    tag.tag(1, _mod1199.WireType.Bit64).fixed64(soundId.soundId);
    const tagResult = tag.tag(1, _mod1199.WireType.Bit64);
  }
  if ("0" !== soundId.guildId) {
    tag.tag(2, _mod1199.WireType.Bit64).fixed64(soundId.guildId);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Bit64);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, soundId, tag);
  }
  return tag;
};
const items31 = [
  { no: 1, name: "sound_id", kind: "scalar", T: 6 },
  { no: 2, name: "guild_id", kind: "scalar", T: 6 },
];
const tmp45 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.CustomCallSound",
  items31,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_61 = tmp45;
const MessageType39 = fn(1199).MessageType;
class BroadcastSettings$Type extends MessageType39 {
  constructor() {
    obj = {
      no: 1,
      name: "allow_friends",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items = [, , ,];
    items[0] = obj;
    items[1] = { no: 2, name: "allowed_guild_ids", kind: "scalar", repeat: 1, T: 6 };
    items[2] = { no: 3, name: "allowed_user_ids", kind: "scalar", repeat: 1, T: 6 };
    items[3] = {
      no: 4,
      name: "auto_broadcast",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.BroadcastSettings", items, new.target);
    return tmp1;
  }
}
const prototype39 = BroadcastSettings$Type.prototype;
prototype39["create"] = function create(partialSettings) {
  const obj = { allowedGuildIds: [], allowedUserIds: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype39["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let BoolValue2 = wrappers.BoolValue;
        obj.allowFriends = BoolValue2.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.allowFriends);
      } else if (2 === tmp5) {
        if (tmp6 === _mod1199.WireType.LengthDelimited) {
          let sum1 = pos.int32() + pos.pos;
          if (pos.pos < sum1) {
            do {
              let allowedGuildIds = obj.allowedGuildIds;
              let str7 = pos.fixed64();
              let arr = allowedGuildIds.push(str7.toString());
              pos2 = pos.pos;
            } while (pos2 < sum1);
          }
        } else {
          let allowedGuildIds1 = obj.allowedGuildIds;
          let str6 = pos.fixed64();
          let arr2 = allowedGuildIds1.push(str6.toString());
        }
      } else if (3 === tmp5) {
        if (tmp6 === _mod1199.WireType.LengthDelimited) {
          let sum2 = pos.int32() + pos.pos;
          if (pos.pos < sum2) {
            do {
              let allowedUserIds = obj.allowedUserIds;
              let str5 = pos.fixed64();
              let arr3 = allowedUserIds.push(str5.toString());
              pos = pos.pos;
            } while (pos < sum2);
          }
        } else {
          let allowedUserIds1 = obj.allowedUserIds;
          let str4 = pos.fixed64();
          let arr4 = allowedUserIds1.push(str4.toString());
        }
      } else if (4 === tmp5) {
        let BoolValue = wrappers.BoolValue;
        obj.autoBroadcast = BoolValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.autoBroadcast);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype39["internalBinaryWrite"] = function internalBinaryWrite(allowFriends, tag, writeUnknownFields) {
  let length;
  let length2;
  if (allowFriends.allowFriends) {
    const BoolValue = wrappers.BoolValue;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = BoolValue.internalBinaryWrite(
      allowFriends.allowFriends,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = BoolValue.internalBinaryWrite(
      allowFriends.allowFriends,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (allowFriends.allowedGuildIds.length) {
    tag.tag(2, _mod1199.WireType.LengthDelimited).fork();
    let num3 = 0;
    if (0 < allowFriends.allowedGuildIds.length) {
      do {
        let fixed64Result = tag.fixed64(allowFriends.allowedGuildIds[num3]);
        num3 = num3 + 1;
        length = allowFriends.allowedGuildIds.length;
      } while (num3 < length);
    }
    const joined1 = tag.join();
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
  }
  if (allowFriends.allowedUserIds.length) {
    tag.tag(3, _mod1199.WireType.LengthDelimited).fork();
    let num6 = 0;
    if (0 < allowFriends.allowedUserIds.length) {
      do {
        let fixed64Result1 = tag.fixed64(allowFriends.allowedUserIds[num6]);
        num6 = num6 + 1;
        length2 = allowFriends.allowedUserIds.length;
      } while (num6 < length2);
    }
    const joined2 = tag.join();
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
  }
  if (allowFriends.autoBroadcast) {
    const BoolValue2 = wrappers.BoolValue;
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined3 = BoolValue2.internalBinaryWrite(
      allowFriends.autoBroadcast,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = BoolValue2.internalBinaryWrite(
      allowFriends.autoBroadcast,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, allowFriends, tag);
  }
  return tag;
};
const items32 = [
  {
    no: 1,
    name: "allow_friends",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
  { no: 2, name: "allowed_guild_ids", kind: "scalar", repeat: 1, T: 6 },
  { no: 3, name: "allowed_user_ids", kind: "scalar", repeat: 1, T: 6 },
  {
    no: 4,
    name: "auto_broadcast",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
];
const tmp46 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.BroadcastSettings",
  items32,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_62 = tmp46;
const MessageType40 = fn(1199).MessageType;
class ClipsSettings$Type extends MessageType40 {
  constructor() {
    obj = {
      no: 1,
      name: "allow_voice_recording",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.discord_users.v1.ClipsSettings", items, new.target);
    return tmp1;
  }
}
const prototype40 = ClipsSettings$Type.prototype;
prototype40["create"] = function create(partialSettings) {
  const obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype40["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let BoolValue = wrappers.BoolValue;
        obj.allowVoiceRecording = BoolValue.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.allowVoiceRecording,
        );
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype40["internalBinaryWrite"] = function internalBinaryWrite(allowVoiceRecording, tag, writeUnknownFields) {
  if (allowVoiceRecording.allowVoiceRecording) {
    const BoolValue = wrappers.BoolValue;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = BoolValue.internalBinaryWrite(
      allowVoiceRecording.allowVoiceRecording,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = BoolValue.internalBinaryWrite(
      allowVoiceRecording.allowVoiceRecording,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, allowVoiceRecording, tag);
  }
  return tag;
};
const items33 = [
  {
    no: 1,
    name: "allow_voice_recording",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
];
const tmp47 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.ClipsSettings",
  items33,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_63 = tmp47;
const MessageType41 = fn(1199).MessageType;
class SpendingLimit$Type extends MessageType41 {
  constructor() {
    items = [,];
    items[0] = { no: 1, name: "amount", kind: "scalar", T: 4 };
    items[1] = { no: 2, name: "currency", kind: "scalar", T: 9 };
    tmp1 = new tmp("discord_protos.discord_users.v1.SpendingLimit", items, new.target);
    return tmp1;
  }
}
const prototype41 = SpendingLimit$Type.prototype;
prototype41["create"] = function create(partialSettings) {
  const obj = { amount: "0", currency: "" };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype41["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let str4 = pos.uint64();
        obj.amount = str4.toString();
      } else if (2 === tmp5) {
        obj.currency = pos.string();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype41["internalBinaryWrite"] = function internalBinaryWrite(amount, tag, writeUnknownFields) {
  if ("0" !== amount.amount) {
    tag.tag(1, _mod1199.WireType.Varint).uint64(amount.amount);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  if ("" !== amount.currency) {
    tag.tag(2, _mod1199.WireType.LengthDelimited).string(amount.currency);
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, amount, tag);
  }
  return tag;
};
const items34 = [
  { no: 1, name: "amount", kind: "scalar", T: 4 },
  { no: 2, name: "currency", kind: "scalar", T: 9 },
];
const tmp48 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.SpendingLimit",
  items34,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_64 = tmp48;
const MessageType42 = fn(1199).MessageType;
class SpendingLimitSettings$Type extends MessageType42 {
  constructor() {
    obj = {
      no: 1,
      name: "one_time_purchase_limit",
      kind: "message",
      T() {
        return closure_1_64;
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.discord_users.v1.SpendingLimitSettings", items, new.target);
    return tmp1;
  }
}
const prototype42 = SpendingLimitSettings$Type.prototype;
prototype42["create"] = function create(partialSettings) {
  const obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype42["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.oneTimePurchaseLimit = closure_64.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.oneTimePurchaseLimit,
        );
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype42["internalBinaryWrite"] = function internalBinaryWrite(oneTimePurchaseLimit, tag, writeUnknownFields) {
  if (oneTimePurchaseLimit.oneTimePurchaseLimit) {
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = closure_64
      .internalBinaryWrite(
        oneTimePurchaseLimit.oneTimePurchaseLimit,
        tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult = closure_64.internalBinaryWrite(
      oneTimePurchaseLimit.oneTimePurchaseLimit,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, oneTimePurchaseLimit, tag);
  }
  return tag;
};
const items35 = [
  {
    no: 1,
    name: "one_time_purchase_limit",
    kind: "message",
    T() {
      return closure_1_64;
    },
  },
];
const tmp49 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.SpendingLimitSettings",
  items35,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_65 = tmp49;
const MessageType43 = fn(1199).MessageType;
class SafetySettings$Type extends MessageType43 {
  constructor() {
    obj = {
      no: 1,
      name: "safety_settings_preset",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.SafetySettingsPresetType", obj24];
        return items;
      },
    };
    items = [, , , , ,];
    items[0] = obj;
    items[1] = { no: 2, name: "ignore_profile_speedbump_disabled", kind: "scalar", T: 8 };
    items[2] = {
      no: 3,
      name: "spending_limit_settings",
      kind: "message",
      T() {
        return closure_1_65;
      },
    };
    items[3] = {
      no: 4,
      name: "subscription_purchases_allowed",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    obj1 = { no: 5, name: "dm_friends_only_override", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[4]).BoolValue;
      }
    }
    obj1.T = T;
    items[4] = obj1;
    items[5] = {
      no: 6,
      name: "profile_visibility_override",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.ProfileVisibility", obj14, "PROFILE_VISIBILITY_"];
        return items;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.SafetySettings", items, T);
    return tmp1;
  }
}
const prototype43 = SafetySettings$Type.prototype;
prototype43["create"] = function create(partialSettings) {
  const obj = { safetySettingsPreset: 0, ignoreProfileSpeedbumpDisabled: false, profileVisibilityOverride: 0 };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype43["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.safetySettingsPreset = pos.int32();
      } else if (2 === tmp5) {
        obj.ignoreProfileSpeedbumpDisabled = pos.bool();
      } else if (3 === tmp5) {
        obj.spendingLimitSettings = closure_65.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.spendingLimitSettings,
        );
      } else if (4 === tmp5) {
        let BoolValue2 = wrappers.BoolValue;
        obj.subscriptionPurchasesAllowed = BoolValue2.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.subscriptionPurchasesAllowed,
        );
      } else if (5 === tmp5) {
        let BoolValue = wrappers.BoolValue;
        obj.dmFriendsOnlyOverride = BoolValue.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.dmFriendsOnlyOverride,
        );
      } else if (6 === tmp5) {
        obj.profileVisibilityOverride = pos.int32();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype43["internalBinaryWrite"] = function internalBinaryWrite(safetySettingsPreset, tag, writeUnknownFields) {
  if (0 !== safetySettingsPreset.safetySettingsPreset) {
    tag.tag(1, _mod1199.WireType.Varint).int32(safetySettingsPreset.safetySettingsPreset);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  if (false !== safetySettingsPreset.ignoreProfileSpeedbumpDisabled) {
    tag.tag(2, _mod1199.WireType.Varint).bool(safetySettingsPreset.ignoreProfileSpeedbumpDisabled);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Varint);
  }
  if (safetySettingsPreset.spendingLimitSettings) {
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined = closure_65
      .internalBinaryWrite(
        safetySettingsPreset.spendingLimitSettings,
        tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult = closure_65.internalBinaryWrite(
      safetySettingsPreset.spendingLimitSettings,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (safetySettingsPreset.subscriptionPurchasesAllowed) {
    const BoolValue = wrappers.BoolValue;
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined1 = BoolValue.internalBinaryWrite(
      safetySettingsPreset.subscriptionPurchasesAllowed,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = BoolValue.internalBinaryWrite(
      safetySettingsPreset.subscriptionPurchasesAllowed,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (safetySettingsPreset.dmFriendsOnlyOverride) {
    const BoolValue2 = wrappers.BoolValue;
    const tagResult4 = tag.tag(5, _mod1199.WireType.LengthDelimited);
    const joined2 = BoolValue2.internalBinaryWrite(
      safetySettingsPreset.dmFriendsOnlyOverride,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = BoolValue2.internalBinaryWrite(
      safetySettingsPreset.dmFriendsOnlyOverride,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (0 !== safetySettingsPreset.profileVisibilityOverride) {
    tag.tag(6, _mod1199.WireType.Varint).int32(safetySettingsPreset.profileVisibilityOverride);
    const tagResult5 = tag.tag(6, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, safetySettingsPreset, tag);
  }
  return tag;
};
const items36 = [
  {
    no: 1,
    name: "safety_settings_preset",
    kind: "enum",
    T() {
      items = ["discord_protos.discord_users.v1.SafetySettingsPresetType", obj24];
      return items;
    },
  },
  { no: 2, name: "ignore_profile_speedbump_disabled", kind: "scalar", T: 8 },
  {
    no: 3,
    name: "spending_limit_settings",
    kind: "message",
    T() {
      return closure_1_65;
    },
  },
  {
    no: 4,
    name: "subscription_purchases_allowed",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
  {
    no: 5,
    name: "dm_friends_only_override",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
  {
    no: 6,
    name: "profile_visibility_override",
    kind: "enum",
    T() {
      items = ["discord_protos.discord_users.v1.ProfileVisibility", obj14, "PROFILE_VISIBILITY_"];
      return items;
    },
  },
];
const tmp50 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.SafetySettings",
  items36,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_66 = tmp50;
const MessageType44 = fn(1199).MessageType;
class ForLaterSettings$Type extends MessageType44 {
  constructor() {
    obj = {
      no: 1,
      name: "current_tab",
      kind: "enum",
      T() {
        items = ["discord_protos.discord_users.v1.ForLaterTab", obj25, "FOR_LATER_TAB_"];
        return items;
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.discord_users.v1.ForLaterSettings", items, new.target);
    return tmp1;
  }
}
const prototype44 = ForLaterSettings$Type.prototype;
prototype44["create"] = function create(partialSettings) {
  const obj = { currentTab: 0 };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype44["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.currentTab = pos.int32();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype44["internalBinaryWrite"] = function internalBinaryWrite(currentTab, tag, writeUnknownFields) {
  if (0 !== currentTab.currentTab) {
    tag.tag(1, _mod1199.WireType.Varint).int32(currentTab.currentTab);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, currentTab, tag);
  }
  return tag;
};
const items37 = [
  {
    no: 1,
    name: "current_tab",
    kind: "enum",
    T() {
      items = ["discord_protos.discord_users.v1.ForLaterTab", obj25, "FOR_LATER_TAB_"];
      return items;
    },
  },
];
const tmp51 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.ForLaterSettings",
  items37,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_67 = tmp51;
const MessageType45 = fn(1199).MessageType;
class ICYMISettings$Type extends MessageType45 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "feed_generated_at", kind: "scalar", T: 6 };
    tmp1 = new tmp("discord_protos.discord_users.v1.ICYMISettings", items, new.target);
    return tmp1;
  }
}
const prototype45 = ICYMISettings$Type.prototype;
prototype45["create"] = function create(partialSettings) {
  const obj = { feedGeneratedAt: "0" };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype45["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let str4 = pos.fixed64();
        obj.feedGeneratedAt = str4.toString();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype45["internalBinaryWrite"] = function internalBinaryWrite(feedGeneratedAt, tag, writeUnknownFields) {
  if ("0" !== feedGeneratedAt.feedGeneratedAt) {
    tag.tag(1, _mod1199.WireType.Bit64).fixed64(feedGeneratedAt.feedGeneratedAt);
    const tagResult = tag.tag(1, _mod1199.WireType.Bit64);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, feedGeneratedAt, tag);
  }
  return tag;
};
const items38 = [{ no: 1, name: "feed_generated_at", kind: "scalar", T: 6 }];
const tmp52 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.ICYMISettings",
  items38,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_68 = tmp52;
const MessageType46 = fn(1199).MessageType;
class AllApplicationSettings$Type extends MessageType46 {
  constructor() {
    obj = {
      no: 1,
      name: "app_settings",
      kind: "map",
      K: 6,
      V: {
        kind: "message",
        T() {
          return closure_1_70;
        },
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.discord_users.v1.AllApplicationSettings", items, new.target);
    return tmp1;
  }
}
const prototype46 = AllApplicationSettings$Type.prototype;
prototype46["create"] = function create(partialSettings) {
  const obj = { appSettings: {} };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype46["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let binaryReadMap1Result = self.binaryReadMap1(obj.appSettings, pos, readUnknownField);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype46["binaryReadMap1"] = function binaryReadMap1(arg0, pos, arg2) {
  const sum = pos.pos + pos.uint32();
  let obj;
  let str;
  if (pos.pos < sum) {
    while (true) {
      let tmp6 = _slicedToArray(pos.tag(), 2);
      [tmp7, r10020] = tmp6;
      let str1 = tmp3;
      if (1 === tmp7) {
        let str3 = pos.fixed64();
        str1 = str3.toString();
        let internalBinaryReadResult = tmp2;
      } else if (2 !== tmp7) {
        break;
      } else {
        internalBinaryReadResult = closure_70.internalBinaryRead(pos, pos.uint32(), arg2);
      }
      tmp2 = internalBinaryReadResult;
      tmp3 = str1;
      obj = internalBinaryReadResult;
      str = str1;
    }
    const _globalThis = globalThis;
    const error = new Error(
      "unknown map entry field for field discord_protos.discord_users.v1.AllApplicationSettings.app_settings",
    );
    throw error;
  }
  if (str == null) {
    str = "0";
  }
  if (obj == null) {
    obj = closure_70.create();
  }
  arg0[str] = obj;
};
prototype46["internalBinaryWrite"] = function internalBinaryWrite(appSettings, tag, writeUnknownFields) {
  const keys = Object.keys(appSettings.appSettings);
  const iter = keys[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    let forkResult = tagResult.fork();
    let tagResult1 = forkResult.tag(1, _mod1199.WireType.Bit64);
    let fixed64Result = tagResult1.fixed64(nextResult);
    let tagResult2 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    let forkResult1 = tagResult2.fork();
    let internalBinaryWriteResult = closure_70.internalBinaryWrite(
      appSettings.appSettings[nextResult],
      tag,
      writeUnknownFields,
    );
    let joined = tag.join();
    let joined1 = joined.join();
    continue;
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, appSettings, tag);
  }
  return tag;
};
const items39 = [
  {
    no: 1,
    name: "app_settings",
    kind: "map",
    K: 6,
    V: {
      kind: "message",
      T() {
        return closure_1_70;
      },
    },
  },
];
const tmp53 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.AllApplicationSettings",
  items39,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_69 = tmp53;
const MessageType47 = fn(1199).MessageType;
class ApplicationSettings$Type extends MessageType47 {
  constructor() {
    obj = {
      no: 1,
      name: "app_dm_settings",
      kind: "message",
      T() {
        return closure_1_71;
      },
    };
    items = [, ,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "app_sharing_settings",
      kind: "message",
      T() {
        return closure_1_72;
      },
    };
    items[2] = { no: 3, name: "server_widget_upsell_dismissed", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.discord_users.v1.ApplicationSettings", items, new.target);
    return tmp1;
  }
}
const prototype47 = ApplicationSettings$Type.prototype;
prototype47["create"] = function create(partialSettings) {
  const obj = { serverWidgetUpsellDismissed: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype47["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.appDmSettings = closure_71.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.appDmSettings);
      } else if (2 === tmp5) {
        obj.appSharingSettings = closure_72.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.appSharingSettings,
        );
      } else if (3 === tmp5) {
        obj.serverWidgetUpsellDismissed = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype47["internalBinaryWrite"] = function internalBinaryWrite(appDmSettings, tag, writeUnknownFields) {
  if (appDmSettings.appDmSettings) {
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = closure_71
      .internalBinaryWrite(
        appDmSettings.appDmSettings,
        tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult = closure_71.internalBinaryWrite(
      appDmSettings.appDmSettings,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (appDmSettings.appSharingSettings) {
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined1 = closure_72
      .internalBinaryWrite(
        appDmSettings.appSharingSettings,
        tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult1 = closure_72.internalBinaryWrite(
      appDmSettings.appSharingSettings,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (false !== appDmSettings.serverWidgetUpsellDismissed) {
    tag.tag(3, _mod1199.WireType.Varint).bool(appDmSettings.serverWidgetUpsellDismissed);
    const tagResult2 = tag.tag(3, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, appDmSettings, tag);
  }
  return tag;
};
const items40 = [
  {
    no: 1,
    name: "app_dm_settings",
    kind: "message",
    T() {
      return closure_1_71;
    },
  },
  {
    no: 2,
    name: "app_sharing_settings",
    kind: "message",
    T() {
      return closure_1_72;
    },
  },
  { no: 3, name: "server_widget_upsell_dismissed", kind: "scalar", T: 8 },
];
const tmp54 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.ApplicationSettings",
  items40,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_70 = tmp54;
const MessageType48 = fn(1199).MessageType;
class ApplicationDMSettings$Type extends MessageType48 {
  constructor() {
    items = [];
    items[0] = { no: 2, name: "allow_mobile_push", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.discord_users.v1.ApplicationDMSettings", items, new.target);
    return tmp1;
  }
}
const prototype48 = ApplicationDMSettings$Type.prototype;
prototype48["create"] = function create(partialSettings) {
  const obj = { allowMobilePush: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype48["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (2 === tmp5) {
        obj.allowMobilePush = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype48["internalBinaryWrite"] = function internalBinaryWrite(allowMobilePush, tag, writeUnknownFields) {
  if (false !== allowMobilePush.allowMobilePush) {
    tag.tag(2, _mod1199.WireType.Varint).bool(allowMobilePush.allowMobilePush);
    const tagResult = tag.tag(2, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, allowMobilePush, tag);
  }
  return tag;
};
const items41 = [{ no: 2, name: "allow_mobile_push", kind: "scalar", T: 8 }];
const tmp55 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.ApplicationDMSettings",
  items41,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_71 = tmp55;
const MessageType49 = fn(1199).MessageType;
class ApplicationSharingSettings$Type extends MessageType49 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "disable_application_activity_sharing", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.discord_users.v1.ApplicationSharingSettings", items, new.target);
    return tmp1;
  }
}
const prototype49 = ApplicationSharingSettings$Type.prototype;
prototype49["create"] = function create(partialSettings) {
  const obj = { disableApplicationActivitySharing: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype49["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.disableApplicationActivitySharing = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype49["internalBinaryWrite"] = function internalBinaryWrite(
  disableApplicationActivitySharing,
  tag,
  writeUnknownFields,
) {
  if (false !== disableApplicationActivitySharing.disableApplicationActivitySharing) {
    tag.tag(1, _mod1199.WireType.Varint).bool(disableApplicationActivitySharing.disableApplicationActivitySharing);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, disableApplicationActivitySharing, tag);
  }
  return tag;
};
const items42 = [{ no: 1, name: "disable_application_activity_sharing", kind: "scalar", T: 8 }];
const tmp56 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.ApplicationSharingSettings",
  items42,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_72 = tmp56;
const MessageType50 = fn(1199).MessageType;
class AdsSettings$Type extends MessageType50 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "always_deliver", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.discord_users.v1.AdsSettings", items, new.target);
    return tmp1;
  }
}
const prototype50 = AdsSettings$Type.prototype;
prototype50["create"] = function create(partialSettings) {
  const obj = { alwaysDeliver: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype50["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.alwaysDeliver = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype50["internalBinaryWrite"] = function internalBinaryWrite(alwaysDeliver, tag, writeUnknownFields) {
  if (false !== alwaysDeliver.alwaysDeliver) {
    tag.tag(1, _mod1199.WireType.Varint).bool(alwaysDeliver.alwaysDeliver);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, alwaysDeliver, tag);
  }
  return tag;
};
const items43 = [{ no: 1, name: "always_deliver", kind: "scalar", T: 8 }];
const tmp57 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.AdsSettings",
  items43,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_73 = tmp57;
const MessageType51 = fn(1199).MessageType;
class InAppFeedbackState$Type extends MessageType51 {
  constructor() {
    obj = {
      no: 1,
      name: "last_impression_time",
      kind: "message",
      T() {
        return require("wrappers").UInt64Value;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "opt_out_expiry_time",
      kind: "message",
      T() {
        return require("wrappers").UInt64Value;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.InAppFeedbackState", items, new.target);
    return tmp1;
  }
}
const prototype51 = InAppFeedbackState$Type.prototype;
prototype51["create"] = function create(partialSettings) {
  const obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype51["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let UInt64Value2 = wrappers.UInt64Value;
        obj.lastImpressionTime = UInt64Value2.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.lastImpressionTime,
        );
      } else if (2 === tmp5) {
        let UInt64Value = wrappers.UInt64Value;
        obj.optOutExpiryTime = UInt64Value.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.optOutExpiryTime,
        );
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype51["internalBinaryWrite"] = function internalBinaryWrite(lastImpressionTime, tag, writeUnknownFields) {
  if (lastImpressionTime.lastImpressionTime) {
    const UInt64Value = wrappers.UInt64Value;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = UInt64Value.internalBinaryWrite(
      lastImpressionTime.lastImpressionTime,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = UInt64Value.internalBinaryWrite(
      lastImpressionTime.lastImpressionTime,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (lastImpressionTime.optOutExpiryTime) {
    const UInt64Value2 = wrappers.UInt64Value;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined1 = UInt64Value2.internalBinaryWrite(
      lastImpressionTime.optOutExpiryTime,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = UInt64Value2.internalBinaryWrite(
      lastImpressionTime.optOutExpiryTime,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, lastImpressionTime, tag);
  }
  return tag;
};
const items44 = [
  {
    no: 1,
    name: "last_impression_time",
    kind: "message",
    T() {
      return require("wrappers").UInt64Value;
    },
  },
  {
    no: 2,
    name: "opt_out_expiry_time",
    kind: "message",
    T() {
      return require("wrappers").UInt64Value;
    },
  },
];
const tmp58 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.InAppFeedbackState",
  items44,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_74 = tmp58;
const MessageType52 = fn(1199).MessageType;
class DefaultReactionEmoji$Type extends MessageType52 {
  constructor() {
    obj = {
      no: 1,
      name: "emoji_id",
      kind: "message",
      T() {
        return require("wrappers").UInt64Value;
      },
    };
    items = [, , ,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "emoji_name",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    obj1 = { no: 3, name: "animated", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[4]).BoolValue;
      }
    }
    obj1.T = T;
    items[2] = obj1;
    items[3] = {
      no: 4,
      name: "disable_double_tap",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    tmp1 = new tmp("discord_protos.discord_users.v1.DefaultReactionEmoji", items, T);
    return tmp1;
  }
}
const prototype52 = DefaultReactionEmoji$Type.prototype;
prototype52["create"] = function create(partialSettings) {
  const obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype52["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let UInt64Value = wrappers.UInt64Value;
        obj.emojiId = UInt64Value.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.emojiId);
      } else if (2 === tmp5) {
        let StringValue = wrappers.StringValue;
        obj.emojiName = StringValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.emojiName);
      } else if (3 === tmp5) {
        let BoolValue2 = wrappers.BoolValue;
        obj.animated = BoolValue2.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.animated);
      } else if (4 === tmp5) {
        let BoolValue = wrappers.BoolValue;
        obj.disableDoubleTap = BoolValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.disableDoubleTap);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype52["internalBinaryWrite"] = function internalBinaryWrite(emojiId, tag, writeUnknownFields) {
  if (emojiId.emojiId) {
    const UInt64Value = wrappers.UInt64Value;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = UInt64Value.internalBinaryWrite(
      emojiId.emojiId,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = UInt64Value.internalBinaryWrite(
      emojiId.emojiId,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (emojiId.emojiName) {
    const StringValue = wrappers.StringValue;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined1 = StringValue.internalBinaryWrite(
      emojiId.emojiName,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = StringValue.internalBinaryWrite(
      emojiId.emojiName,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (emojiId.animated) {
    const BoolValue = wrappers.BoolValue;
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined2 = BoolValue.internalBinaryWrite(
      emojiId.animated,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = BoolValue.internalBinaryWrite(
      emojiId.animated,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (emojiId.disableDoubleTap) {
    const BoolValue2 = wrappers.BoolValue;
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined3 = BoolValue2.internalBinaryWrite(
      emojiId.disableDoubleTap,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult3 = BoolValue2.internalBinaryWrite(
      emojiId.disableDoubleTap,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, emojiId, tag);
  }
  return tag;
};
const items45 = [
  {
    no: 1,
    name: "emoji_id",
    kind: "message",
    T() {
      return require("wrappers").UInt64Value;
    },
  },
  {
    no: 2,
    name: "emoji_name",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
  {
    no: 3,
    name: "animated",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
  {
    no: 4,
    name: "disable_double_tap",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
];
const tmp59 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.DefaultReactionEmoji",
  items45,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_75 = tmp59;
const MessageType53 = fn(1199).MessageType;
class InAppFeedbackSettings$Type extends MessageType53 {
  constructor() {
    obj = {
      no: 1,
      name: "in_app_feedback_states",
      kind: "map",
      K: 5,
      V: {
        kind: "message",
        T() {
          return closure_1_74;
        },
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.discord_users.v1.InAppFeedbackSettings", items, new.target);
    return tmp1;
  }
}
const prototype53 = InAppFeedbackSettings$Type.prototype;
prototype53["create"] = function create(partialSettings) {
  const obj = { inAppFeedbackStates: {} };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype53["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let binaryReadMap1Result = self.binaryReadMap1(obj.inAppFeedbackStates, pos, readUnknownField);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype53["binaryReadMap1"] = function binaryReadMap1(arg0, pos, arg2) {
  const sum = pos.pos + pos.uint32();
  let obj;
  let num;
  if (pos.pos < sum) {
    while (true) {
      let tmp6 = _slicedToArray(pos.tag(), 2);
      [tmp7, r10020] = tmp6;
      let int32Result = tmp3;
      if (1 === tmp7) {
        int32Result = pos.int32();
        let internalBinaryReadResult = tmp2;
      } else if (2 !== tmp7) {
        break;
      } else {
        internalBinaryReadResult = closure_74.internalBinaryRead(pos, pos.uint32(), arg2);
      }
      tmp2 = internalBinaryReadResult;
      tmp3 = int32Result;
      obj = internalBinaryReadResult;
      num = int32Result;
    }
    const _globalThis = globalThis;
    const error = new Error(
      "unknown map entry field for field discord_protos.discord_users.v1.InAppFeedbackSettings.in_app_feedback_states",
    );
    throw error;
  }
  if (num == null) {
    num = 0;
  }
  if (obj == null) {
    obj = closure_74.create();
  }
  arg0[num] = obj;
};
prototype53["internalBinaryWrite"] = function internalBinaryWrite(inAppFeedbackStates, tag, writeUnknownFields) {
  const keys = Object.keys(inAppFeedbackStates.inAppFeedbackStates);
  const iter = keys[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    let forkResult = tagResult.fork();
    let tagResult1 = forkResult.tag(1, _mod1199.WireType.Varint);
    let _parseInt = parseInt;
    let int32Result = tagResult1.int32(parseInt(nextResult));
    let tagResult2 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    let forkResult1 = tagResult2.fork();
    let internalBinaryWriteResult = closure_74.internalBinaryWrite(
      inAppFeedbackStates.inAppFeedbackStates[nextResult],
      tag,
      writeUnknownFields,
    );
    let joined = tag.join();
    let joined1 = joined.join();
    continue;
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, inAppFeedbackStates, tag);
  }
  return tag;
};
const items46 = [
  {
    no: 1,
    name: "in_app_feedback_states",
    kind: "map",
    K: 5,
    V: {
      kind: "message",
      T() {
        return closure_1_74;
      },
    },
  },
];
const tmp60 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.InAppFeedbackSettings",
  items46,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_76 = tmp60;
const MessageType54 = fn(1199).MessageType;
class AppVersionSettings$Type extends MessageType54 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "is_using_outdated_mobile_version", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.discord_users.v1.AppVersionSettings", items, new.target);
    return tmp1;
  }
}
const prototype54 = AppVersionSettings$Type.prototype;
prototype54["create"] = function create(partialSettings) {
  const obj = { isUsingOutdatedMobileVersion: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype54["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.isUsingOutdatedMobileVersion = pos.bool();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype54["internalBinaryWrite"] = function internalBinaryWrite(
  isUsingOutdatedMobileVersion,
  tag,
  writeUnknownFields,
) {
  if (false !== isUsingOutdatedMobileVersion.isUsingOutdatedMobileVersion) {
    tag.tag(1, _mod1199.WireType.Varint).bool(isUsingOutdatedMobileVersion.isUsingOutdatedMobileVersion);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, isUsingOutdatedMobileVersion, tag);
  }
  return tag;
};
const items47 = [{ no: 1, name: "is_using_outdated_mobile_version", kind: "scalar", T: 8 }];
const tmp61 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.AppVersionSettings",
  items47,
  tmp6,
  tmp5,
  "create",
  tmp4,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
);
let closure_77 = tmp61;
const MessageType55 = fn(1199).MessageType;
class ConjureSettings$Type extends MessageType55 {
  constructor() {
    obj = {
      no: 1,
      name: "projects",
      kind: "map",
      K: 6,
      V: {
        kind: "message",
        T() {
          return conjureSettingsType;
        },
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = { no: 2, name: "pinned_project_ids", kind: "scalar", repeat: 1, T: 6 };
    tmp1 = new tmp("discord_protos.discord_users.v1.ConjureSettings", items, new.target);
    return tmp1;
  }
}
const prototype55 = ConjureSettings$Type.prototype;
prototype55["create"] = function create(partialSettings) {
  const obj = { projects: {}, pinnedProjectIds: [] };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype55["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let binaryReadMap1Result = self.binaryReadMap1(obj.projects, pos, readUnknownField);
      } else if (2 === tmp5) {
        if (tmp6 === _mod1199.WireType.LengthDelimited) {
          let sum1 = pos.int32() + pos.pos;
          if (pos.pos < sum1) {
            do {
              let pinnedProjectIds = obj.pinnedProjectIds;
              let str5 = pos.fixed64();
              let arr = pinnedProjectIds.push(str5.toString());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let pinnedProjectIds1 = obj.pinnedProjectIds;
          let str4 = pos.fixed64();
          let arr2 = pinnedProjectIds1.push(str4.toString());
        }
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype55["binaryReadMap1"] = function binaryReadMap1(arg0, pos, arg2) {
  const sum = pos.pos + pos.uint32();
  let obj;
  let str;
  if (pos.pos < sum) {
    while (true) {
      let tmp6 = _slicedToArray(pos.tag(), 2);
      [tmp7, r10020] = tmp6;
      let str1 = tmp3;
      if (1 === tmp7) {
        let str3 = pos.fixed64();
        str1 = str3.toString();
        let internalBinaryReadResult = tmp2;
      } else if (2 !== tmp7) {
        break;
      } else {
        internalBinaryReadResult = conjureSettingsType.internalBinaryRead(pos, pos.uint32(), arg2);
      }
      tmp2 = internalBinaryReadResult;
      tmp3 = str1;
      obj = internalBinaryReadResult;
      str = str1;
    }
    const _globalThis = globalThis;
    const error = new Error(
      "unknown map entry field for field discord_protos.discord_users.v1.ConjureSettings.projects",
    );
    throw error;
  }
  if (str == null) {
    str = "0";
  }
  if (obj == null) {
    obj = conjureSettingsType.create();
  }
  arg0[str] = obj;
};
prototype55["internalBinaryWrite"] = function internalBinaryWrite(projects, tag, writeUnknownFields) {
  let length;
  const keys = Object.keys(projects.projects);
  const iter = keys[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    let forkResult = tagResult.fork();
    let tagResult1 = forkResult.tag(1, _mod1199.WireType.Bit64);
    let fixed64Result = tagResult1.fixed64(nextResult);
    let tagResult2 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    let forkResult1 = tagResult2.fork();
    let internalBinaryWriteResult = conjureSettingsType.internalBinaryWrite(
      projects.projects[nextResult],
      tag,
      writeUnknownFields,
    );
    let joined = tag.join();
    let joined1 = joined.join();
    continue;
  }
  if (projects.pinnedProjectIds.length) {
    tag.tag(2, _mod1199.WireType.LengthDelimited).fork();
    let num = 0;
    if (0 < projects.pinnedProjectIds.length) {
      do {
        let fixed64Result1 = tag.fixed64(projects.pinnedProjectIds[num]);
        num = num + 1;
        length = projects.pinnedProjectIds.length;
      } while (num < length);
    }
    const joined2 = tag.join();
    const tagResult3 = tag.tag(2, _mod1199.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, projects, tag);
  }
  return tag;
};
const items48 = [
  {
    no: 1,
    name: "projects",
    kind: "map",
    K: 6,
    V: {
      kind: "message",
      T() {
        return conjureSettingsType;
      },
    },
  },
];
const obj59 = { no: 2, name: "pinned_project_ids", kind: "scalar", repeat: 1, T: 6 };
items48[1] = obj59;
const tmp62 = new "binaryReadMap12"(
  "discord_protos.discord_users.v1.ConjureSettings",
  items48,
  tmp6,
  tmp5,
  "create",
  ConjureSettings$Type,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
  obj2,
  obj3,
  obj4,
  obj5,
  obj6,
  obj7,
  obj8,
  obj9,
  obj10,
  obj11,
  obj12,
  obj13,
  obj14,
  obj15,
  obj16,
  obj17,
  obj18,
  obj19,
  obj20,
  obj21,
  obj22,
  obj23,
  obj24,
  obj25,
  obj26,
  preloadedUserSettingsType,
  tmp9,
  tmp10,
  tmp11,
  guildSettingsType,
  tmp13,
  tmp14,
  tmp15,
  tmp16,
  tmp17,
  tmp18,
  tmp19,
  tmp20,
  tmp21,
  tmp22,
  tmp23,
  tmp24,
  textAndImagesSettingsType,
  notificationSettingsType,
  privacySettingsType,
  tmp28,
  tmp29,
  tmp30,
  tmp31,
  tmp32,
  tmp33,
  appearanceSettingsType,
  tmp35,
  tmp36,
  tmp37,
  tmp38,
  tmp39,
  tmp40,
  tmp41,
  tmp42,
  tmp43,
  tmp44,
  tmp45,
  tmp46,
  tmp47,
  tmp48,
  tmp49,
  tmp50,
  tmp51,
  tmp52,
  tmp53,
  tmp54,
  tmp55,
  tmp56,
  tmp57,
  tmp58,
  tmp59,
  tmp60,
  tmp61,
  "binaryReadMap12",
  items48,
  new.target,
  exports,
  obj59,
  undefined,
  8,
  4,
);
let closure_78 = tmp62;
const MessageType56 = fn(1199).MessageType;
class ConjureProjectSettings$Type extends MessageType56 {
  constructor() {
    items = [,];
    items[0] = { no: 1, name: "muted", kind: "scalar", T: 8 };
    items[1] = { no: 2, name: "sidebar_dismissed_at", kind: "scalar", T: 4 };
    tmp1 = new tmp("discord_protos.discord_users.v1.ConjureProjectSettings", items, new.target);
    return tmp1;
  }
}
const prototype56 = ConjureProjectSettings$Type.prototype;
prototype56["create"] = function create(partialSettings) {
  const obj = { muted: false, sidebarDismissedAt: "0" };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype56["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.muted = pos.bool();
      } else if (2 === tmp5) {
        let str4 = pos.uint64();
        obj.sidebarDismissedAt = str4.toString();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype56["internalBinaryWrite"] = function internalBinaryWrite(muted, tag, writeUnknownFields) {
  if (false !== muted.muted) {
    tag.tag(1, _mod1199.WireType.Varint).bool(muted.muted);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  if ("0" !== muted.sidebarDismissedAt) {
    tag.tag(2, _mod1199.WireType.Varint).uint64(muted.sidebarDismissedAt);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, muted, tag);
  }
  return tag;
};
const items49 = [{ no: 1, name: "muted", kind: "scalar", T: 8 }];
const obj60 = { no: 2, name: "sidebar_dismissed_at", kind: "scalar", T: 4 };
items49[1] = obj60;
const conjureSettingsType = new ConjureSettings$Type(
  "discord_protos.discord_users.v1.ConjureProjectSettings",
  items49,
  tmp6,
  ConjureProjectSettings$Type,
  "create",
  ConjureSettings$Type,
  "internalBinaryRead",
  "internalBinaryWrite",
  "binaryReadMap1",
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
  obj2,
  obj3,
  obj4,
  obj5,
  obj6,
  obj7,
  obj8,
  obj9,
  obj10,
  obj11,
  obj12,
  obj13,
  obj14,
  obj15,
  obj16,
  obj17,
  obj18,
  obj19,
  obj20,
  obj21,
  obj22,
  obj23,
  obj24,
  obj25,
  obj26,
  preloadedUserSettingsType,
  tmp9,
  tmp10,
  tmp11,
  guildSettingsType,
  tmp13,
  tmp14,
  tmp15,
  tmp16,
  tmp17,
  tmp18,
  tmp19,
  tmp20,
  tmp21,
  tmp22,
  tmp23,
  tmp24,
  textAndImagesSettingsType,
  notificationSettingsType,
  privacySettingsType,
  tmp28,
  tmp29,
  tmp30,
  tmp31,
  tmp32,
  tmp33,
  appearanceSettingsType,
  tmp35,
  tmp36,
  tmp37,
  tmp38,
  tmp39,
  tmp40,
  tmp41,
  tmp42,
  tmp43,
  tmp44,
  tmp45,
  tmp46,
  tmp47,
  tmp48,
  tmp49,
  tmp50,
  tmp51,
  tmp52,
  tmp53,
  tmp54,
  tmp55,
  tmp56,
  tmp57,
  tmp58,
  tmp59,
  tmp60,
  tmp61,
  tmp62,
  items49,
  new.target,
  exports,
  obj60,
  undefined,
  8,
  4,
  3,
  2,
);
const MessageType57 = fn(1199).MessageType;
class LabsSettings$Type extends MessageType57 {
  constructor() {
    obj = {
      no: 1,
      name: "labs",
      kind: "map",
      K: 9,
      V: {
        kind: "message",
        T() {
          return closure_1_81;
        },
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.discord_users.v1.LabsSettings", items, new.target);
    return tmp1;
  }
}
const prototype57 = LabsSettings$Type.prototype;
prototype57["create"] = function create(partialSettings) {
  const obj = { labs: {} };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype57["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let binaryReadMap1Result = self.binaryReadMap1(obj.labs, pos, readUnknownField);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype57["binaryReadMap1"] = function binaryReadMap1(arg0, pos, arg2) {
  const sum = pos.pos + pos.uint32();
  let obj;
  let str;
  if (pos.pos < sum) {
    while (true) {
      let tmp6 = _slicedToArray(pos.tag(), 2);
      [tmp7, r10020] = tmp6;
      let stringResult = tmp3;
      if (1 === tmp7) {
        stringResult = pos.string();
        let internalBinaryReadResult = tmp2;
      } else if (2 !== tmp7) {
        break;
      } else {
        internalBinaryReadResult = closure_81.internalBinaryRead(pos, pos.uint32(), arg2);
      }
      tmp2 = internalBinaryReadResult;
      tmp3 = stringResult;
      obj = internalBinaryReadResult;
      str = stringResult;
    }
    const _globalThis = globalThis;
    const error = new Error("unknown map entry field for field discord_protos.discord_users.v1.LabsSettings.labs");
    throw error;
  }
  if (str == null) {
    str = "";
  }
  if (obj == null) {
    obj = closure_81.create();
  }
  arg0[str] = obj;
};
prototype57["internalBinaryWrite"] = function internalBinaryWrite(labs, tag, writeUnknownFields) {
  const keys = Object.keys(labs.labs);
  const iter = keys[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    let forkResult = tagResult.fork();
    let tagResult1 = forkResult.tag(1, _mod1199.WireType.LengthDelimited);
    let stringResult = tagResult1.string(nextResult);
    let tagResult2 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    let forkResult1 = tagResult2.fork();
    let internalBinaryWriteResult = closure_81.internalBinaryWrite(labs.labs[nextResult], tag, writeUnknownFields);
    let joined = tag.join();
    let joined1 = joined.join();
    continue;
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, labs, tag);
  }
  return tag;
};
const obj61 = {
  no: 1,
  name: "labs",
  kind: "map",
  K: 9,
  V: {
    kind: "message",
    T() {
      return closure_1_81;
    },
  },
};
const items50 = [obj61];
const conjureSettingsType1 = new ConjureSettings$Type(
  "discord_protos.discord_users.v1.LabsSettings",
  items50,
  tmp6,
  LabsSettings$Type,
  "create",
  ConjureSettings$Type,
  "internalBinaryRead",
  "internalBinaryWrite",
  items50,
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
  obj2,
  obj3,
  obj4,
  obj5,
  obj6,
  obj7,
  obj8,
  obj9,
  obj10,
  obj11,
  obj12,
  obj13,
  obj14,
  obj15,
  obj16,
  obj17,
  obj18,
  obj19,
  obj20,
  obj21,
  obj22,
  obj23,
  obj24,
  obj25,
  obj26,
  preloadedUserSettingsType,
  tmp9,
  tmp10,
  tmp11,
  guildSettingsType,
  tmp13,
  tmp14,
  tmp15,
  tmp16,
  tmp17,
  tmp18,
  tmp19,
  tmp20,
  tmp21,
  tmp22,
  tmp23,
  tmp24,
  textAndImagesSettingsType,
  notificationSettingsType,
  privacySettingsType,
  tmp28,
  tmp29,
  tmp30,
  tmp31,
  tmp32,
  tmp33,
  appearanceSettingsType,
  tmp35,
  tmp36,
  tmp37,
  tmp38,
  tmp39,
  tmp40,
  tmp41,
  tmp42,
  tmp43,
  tmp44,
  tmp45,
  tmp46,
  tmp47,
  tmp48,
  tmp49,
  tmp50,
  tmp51,
  tmp52,
  tmp53,
  tmp54,
  tmp55,
  tmp56,
  tmp57,
  tmp58,
  tmp59,
  tmp60,
  tmp61,
  tmp62,
  conjureSettingsType,
  new.target,
  exports,
  obj61,
  undefined,
  8,
  4,
  3,
  2,
);
const MessageType58 = fn(1199).MessageType;
class LabSettings$Type extends MessageType58 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "seen_at", kind: "scalar", T: 4 };
    tmp1 = new tmp("discord_protos.discord_users.v1.LabSettings", items, new.target);
    return tmp1;
  }
}
const prototype58 = LabSettings$Type.prototype;
prototype58["create"] = function create(partialSettings) {
  const obj = { seenAt: "0" };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype58["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  let obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let str4 = pos.uint64();
        obj.seenAt = str4.toString();
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp15 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp18 = new.target;
          let tmp19 = new.target;
          let error = new Error("Unknown field " + tmp5 + " (wire type " + tmp6 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp6);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype58["internalBinaryWrite"] = function internalBinaryWrite(seenAt, tag, writeUnknownFields) {
  if ("0" !== seenAt.seenAt) {
    tag.tag(1, _mod1199.WireType.Varint).uint64(seenAt.seenAt);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, seenAt, tag);
  }
  return tag;
};
const items51 = [];
const obj62 = { no: 1, name: "seen_at", kind: "scalar", T: 4 };
items51[0] = obj62;
const tmp65 = new "internalBinaryRead"(
  "discord_protos.discord_users.v1.LabSettings",
  items51,
  tmp6,
  LabsSettings$Type,
  "create",
  LabSettings$Type,
  "internalBinaryRead",
  items51,
  new.target,
  undefined,
  tmp,
  fn,
  dependencyMap,
  InboxTab,
  obj2,
  obj3,
  obj4,
  obj5,
  obj6,
  obj7,
  obj8,
  obj9,
  obj10,
  obj11,
  obj12,
  obj13,
  obj14,
  obj15,
  obj16,
  obj17,
  obj18,
  obj19,
  obj20,
  obj21,
  obj22,
  obj23,
  obj24,
  obj25,
  obj26,
  preloadedUserSettingsType,
  tmp9,
  tmp10,
  tmp11,
  guildSettingsType,
  tmp13,
  tmp14,
  tmp15,
  tmp16,
  tmp17,
  tmp18,
  tmp19,
  tmp20,
  tmp21,
  tmp22,
  tmp23,
  tmp24,
  textAndImagesSettingsType,
  notificationSettingsType,
  privacySettingsType,
  tmp28,
  tmp29,
  tmp30,
  tmp31,
  tmp32,
  tmp33,
  appearanceSettingsType,
  tmp35,
  tmp36,
  tmp37,
  tmp38,
  tmp39,
  tmp40,
  tmp41,
  tmp42,
  tmp43,
  tmp44,
  tmp45,
  tmp46,
  tmp47,
  tmp48,
  tmp49,
  tmp50,
  tmp51,
  tmp52,
  tmp53,
  tmp54,
  tmp55,
  tmp56,
  tmp57,
  tmp58,
  tmp59,
  tmp60,
  tmp61,
  tmp62,
  conjureSettingsType,
  conjureSettingsType1,
  exports,
  obj62,
  undefined,
  8,
  4,
);
let closure_81 = tmp65;
const size = fn(2);
let result = size.fileFinishedImporting(
  "../discord_common/js/packages/protos/discord_protos/discord_users/v1/preloaded_user_settings.tsx",
);

export { InboxTab };
export const HubProgressStep = obj2;
export const GuildOnboardingProgress = obj3;
export const ExplicitContentRedaction = obj4;
export const DmSpamFilterV2 = obj5;
export const ReactionNotificationType = obj6;
export const GameActivityNotificationType = obj7;
export const CustomStatusPushNotificationType = obj8;
export const SearchProvider = obj9;
export const GuildActivityStatusRestrictionDefault = obj10;
export const GuildActivityStatusRestrictionDefaultV2 = obj11;
export const GuildsLeaderboardOptOutDefault = obj12;
export const SlayerSDKReceiveInGameDMs = obj13;
export const ProfileVisibility = obj14;
export const AdTopic = obj15;
export const GuildThemeSourcePreference = obj16;
export const UIDensity = obj17;
export const Theme = obj18;
export const BackgroundGradientPresetId = obj19;
export const TimestampHourCycle = obj20;
export const LaunchPadMode = obj21;
export const SwipeRightToLeftMode = obj22;
export const FavoriteChannelType = obj23;
export const SafetySettingsPresetType = obj24;
export const ForLaterTab = obj25;
export const InAppFeedbackType = obj26;
export const PreloadedUserSettings = preloadedUserSettingsType;
export const InboxSettings = tmp9;
export const AllGuildSettings = tmp10;
export const GuildDismissibleContentState = tmp11;
export const GuildSettings = guildSettingsType;
export const ChannelIconEmoji = tmp13;
export const ChannelSettings = tmp14;
export const CustomNotificationSoundConfig = tmp15;
export const RecurringDismissibleContentState = tmp16;
export const UserContentSettings = tmp17;
export const VideoFilterAsset = tmp18;
export const VideoFilterBackgroundBlur = tmp19;
export const VoiceAndVideoSettings = tmp20;
export const ExplicitContentSettings = tmp21;
export const GoreContentSettings = tmp22;
export const SelfHarmContentSettings = tmp23;
export const KeywordFilterSettings = tmp24;
export const TextAndImagesSettings = textAndImagesSettingsType;
export const NotificationSettings = notificationSettingsType;
export const PrivacySettings = privacySettingsType;
export const DebugSettings = tmp28;
export const GameLibrarySettings = tmp29;
export const StatusSettings = tmp30;
export const CustomStatus = tmp31;
export const LocalizationSettings = tmp32;
export const ChannelListSettings = tmp33;
export const AppearanceSettings = appearanceSettingsType;
export const CustomUserThemeSettings = tmp35;
export const ClientThemeSettings = tmp36;
export const GuildFolders = tmp37;
export const GuildFolder = tmp38;
export const Favorites = tmp39;
export const FavoriteChannel = tmp40;
export const AudioContextSetting = tmp41;
export const AudioSettings = tmp42;
export const CommunitiesSettings = tmp43;
export const SoundboardSettings = tmp44;
export const CustomCallSound = tmp45;
export const BroadcastSettings = tmp46;
export const ClipsSettings = tmp47;
export const SpendingLimit = tmp48;
export const SpendingLimitSettings = tmp49;
export const SafetySettings = tmp50;
export const ForLaterSettings = tmp51;
export const ICYMISettings = tmp52;
export const AllApplicationSettings = tmp53;
export const ApplicationSettings = tmp54;
export const ApplicationDMSettings = tmp55;
export const ApplicationSharingSettings = tmp56;
export const AdsSettings = tmp57;
export const InAppFeedbackState = tmp58;
export const DefaultReactionEmoji = tmp59;
export const InAppFeedbackSettings = tmp60;
export const AppVersionSettings = tmp61;
export const ConjureSettings = tmp62;
export const ConjureProjectSettings = conjureSettingsType;
export const LabsSettings = conjureSettingsType1;
export const LabSettings = tmp65;
