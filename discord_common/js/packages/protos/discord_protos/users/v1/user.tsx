// discord_common/js/packages/protos/discord_protos/users/v1/user.tsx
import _mod1199 from "../../../../../../../_runtime/metro/01199__.js";
import timestamp from "../../../google/protobuf/timestamp.tsx";
import wrappers from "../../../google/protobuf/wrappers.tsx";
import safety_state from "../../safety_common/v1/safety_state.tsx";
import _slicedToArray from "../../../../../../../_runtime/metro/00032__.js";

require = fn;
const DayOfWeek = {
  DAY_OF_WEEK_UNSPECIFIED: 0,
  [0]: "DAY_OF_WEEK_UNSPECIFIED",
  MONDAY: 1,
  [1]: "MONDAY",
  TUESDAY: 2,
  [2]: "TUESDAY",
  WEDNESDAY: 3,
  [3]: "WEDNESDAY",
  THURSDAY: 4,
  [4]: "THURSDAY",
  FRIDAY: 5,
  [5]: "FRIDAY",
  SATURDAY: 6,
  [6]: "SATURDAY",
  SUNDAY: 7,
  [7]: "SUNDAY",
};
let obj2 = {
  UNSPECIFIED: 0,
  [0]: "UNSPECIFIED",
  DEFAULT: 11,
  [11]: "DEFAULT",
  BANGERS: 1,
  [1]: "BANGERS",
  BIO_RHYME: 2,
  [2]: "BIO_RHYME",
  CHERRY_BOMB: 3,
  [3]: "CHERRY_BOMB",
  CHICLE: 4,
  [4]: "CHICLE",
  COMPAGNON: 5,
  [5]: "COMPAGNON",
  MUSEO_MODERNO: 6,
  [6]: "MUSEO_MODERNO",
  NEO_CASTEL: 7,
  [7]: "NEO_CASTEL",
  PIXELIFY: 8,
  [8]: "PIXELIFY",
  RIBES: 9,
  [9]: "RIBES",
  SINISTRE: 10,
  [10]: "SINISTRE",
  ZILLA_SLAB: 12,
  [12]: "ZILLA_SLAB",
  PLAYPEN_SANS: 13,
  [13]: "PLAYPEN_SANS",
  ORBITRON: 14,
  [14]: "ORBITRON",
  NEW_ROCKER: 15,
  [15]: "NEW_ROCKER",
  KALAM: 16,
  [16]: "KALAM",
  HEXAGON: 17,
  [17]: "HEXAGON",
};
let obj3 = {
  UNSPECIFIED: 0,
  [0]: "UNSPECIFIED",
  SOLID: 1,
  [1]: "SOLID",
  GRADIENT: 2,
  [2]: "GRADIENT",
  NEON: 3,
  [3]: "NEON",
  TOON: 4,
  [4]: "TOON",
  POP: 5,
  [5]: "POP",
  GLOW: 6,
  [6]: "GLOW",
  PRISM: 7,
  [7]: "PRISM",
  GUMMY: 8,
  [8]: "GUMMY",
  TEST_1: 1001,
  [1001]: "TEST_1",
  TEST_2: 1002,
  [1002]: "TEST_2",
  TEST_3: 1003,
  [1003]: "TEST_3",
  TEST_4: 1004,
  [1004]: "TEST_4",
};
let obj4 = { UNSPECIFIED: 0, [0]: "UNSPECIFIED", PULSE: 1, [1]: "PULSE", RING: 2, [2]: "RING", WAVE: 3, [3]: "WAVE" };
let obj5 = {
  UNSPECIFIED: 0,
  [0]: "UNSPECIFIED",
  YAPPING: 1,
  [1]: "YAPPING",
  VENTING: 2,
  [2]: "VENTING",
  OVERSHARING: 3,
  [3]: "OVERSHARING",
  BARKING: 4,
  [4]: "BARKING",
  BABBLING: 5,
  [5]: "BABBLING",
  DAYDREAMING: 6,
  [6]: "DAYDREAMING",
  MEOWING: 7,
  [7]: "MEOWING",
  PURRING: 8,
  [8]: "PURRING",
  CHIRPING: 9,
  [9]: "CHIRPING",
  KEYSMASHING: 10,
  [10]: "KEYSMASHING",
  THINKING: 11,
  [11]: "THINKING",
  SQUEAKING: 12,
  [12]: "SQUEAKING",
};
let obj6 = { BADGE_TYPE_UNSPECIFIED: 0, [0]: "BADGE_TYPE_UNSPECIFIED", APRIL_FOOLS_2026: 1, [1]: "APRIL_FOOLS_2026" };
const obj7 = {
  UNSPECIFIED: 0,
  [0]: "UNSPECIFIED",
  TO_BE_ANONYMIZED_USER: 1,
  [1]: "TO_BE_ANONYMIZED_USER",
  INACCESSIBLE_ANONYMIZED_USER: 2,
  [2]: "INACCESSIBLE_ANONYMIZED_USER",
  ANONYMOUS_USER: 3,
  [3]: "ANONYMOUS_USER",
  ABANDONED_ZOMBIE: 4,
  [4]: "ABANDONED_ZOMBIE",
};
const obj8 = {
  AGE_ASSURANCE_TIER_UNSPECIFIED: 0,
  [0]: "AGE_ASSURANCE_TIER_UNSPECIFIED",
  AGE_ASSURANCE_TIER_1: 1,
  [1]: "AGE_ASSURANCE_TIER_1",
  AGE_ASSURANCE_TIER_2: 2,
  [2]: "AGE_ASSURANCE_TIER_2",
  AGE_ASSURANCE_TIER_3: 3,
  [3]: "AGE_ASSURANCE_TIER_3",
  AGE_ASSURANCE_TIER_4: 4,
  [4]: "AGE_ASSURANCE_TIER_4",
};
const obj9 = {
  UNSPECIFIED: 0,
  [0]: "UNSPECIFIED",
  ID_SELFIE_MATCH: 1,
  [1]: "ID_SELFIE_MATCH",
  ID_SCAN: 2,
  [2]: "ID_SCAN",
  FACIAL_AGE_ESTIMATION: 3,
  [3]: "FACIAL_AGE_ESTIMATION",
  BEHAVIORAL_INFERENCE: 4,
  [4]: "BEHAVIORAL_INFERENCE",
  CREDIT_CARD: 5,
  [5]: "CREDIT_CARD",
  EMAIL_DOMAIN: 6,
  [6]: "EMAIL_DOMAIN",
  OS_SIGNAL: 7,
  [7]: "OS_SIGNAL",
  ML_AGE_INFERENCE: 8,
  [8]: "ML_AGE_INFERENCE",
  GOOGLE_WALLET: 9,
  [9]: "GOOGLE_WALLET",
  AGE_KEY: 10,
  [10]: "AGE_KEY",
  MANUAL_REVIEW: 11,
  [11]: "MANUAL_REVIEW",
  OS_SIGNAL_CONFIRMED: 12,
  [12]: "OS_SIGNAL_CONFIRMED",
  TNS_DETERMINATION: 13,
  [13]: "TNS_DETERMINATION",
};
const obj10 = {
  UNSPECIFIED: 0,
  [0]: "UNSPECIFIED",
  K_ID: 1,
  [1]: "K_ID",
  PERSONA: 2,
  [2]: "PERSONA",
  INCODE: 3,
  [3]: "INCODE",
  DISCORD: 4,
  [4]: "DISCORD",
  GOOGLE_WALLET: 5,
  [5]: "GOOGLE_WALLET",
  APPLE_APP_STORE: 6,
  [6]: "APPLE_APP_STORE",
  GOOGLE_PLAY: 7,
  [7]: "GOOGLE_PLAY",
};
const obj11 = {
  AGE_ASSURANCE_GROUP_UNSPECIFIED: 0,
  [0]: "AGE_ASSURANCE_GROUP_UNSPECIFIED",
  AGE_ASSURANCE_GROUP_13: 1,
  [1]: "AGE_ASSURANCE_GROUP_13",
  AGE_ASSURANCE_GROUP_14: 2,
  [2]: "AGE_ASSURANCE_GROUP_14",
  AGE_ASSURANCE_GROUP_15: 3,
  [3]: "AGE_ASSURANCE_GROUP_15",
  AGE_ASSURANCE_GROUP_16: 4,
  [4]: "AGE_ASSURANCE_GROUP_16",
  AGE_ASSURANCE_GROUP_17: 5,
  [5]: "AGE_ASSURANCE_GROUP_17",
  AGE_ASSURANCE_GROUP_18_21: 6,
  [6]: "AGE_ASSURANCE_GROUP_18_21",
  AGE_ASSURANCE_GROUP_22_24: 7,
  [7]: "AGE_ASSURANCE_GROUP_22_24",
  AGE_ASSURANCE_GROUP_25_34: 8,
  [8]: "AGE_ASSURANCE_GROUP_25_34",
  AGE_ASSURANCE_GROUP_35_UP: 9,
  [9]: "AGE_ASSURANCE_GROUP_35_UP",
};
let obj12 = {
  USER_LINK_TYPE_UNSPECIFIED: 0,
  [0]: "USER_LINK_TYPE_UNSPECIFIED",
  PARENT: 1,
  [1]: "PARENT",
  CHILD: 2,
  [2]: "CHILD",
};
const obj13 = {
  USER_LINK_STATUS_UNSPECIFIED: 0,
  [0]: "USER_LINK_STATUS_UNSPECIFIED",
  PENDING: 1,
  [1]: "PENDING",
  ACTIVE: 2,
  [2]: "ACTIVE",
  INACTIVE: 3,
  [3]: "INACTIVE",
  DECLINED: 4,
  [4]: "DECLINED",
};
const obj14 = {
  RATE_LIMIT_TIER_UNSPECIFIED: 0,
  [0]: "RATE_LIMIT_TIER_UNSPECIFIED",
  UNLIMITED: 1,
  [1]: "UNLIMITED",
  TIER_2: 2,
  [2]: "TIER_2",
  TIER_3: 3,
  [3]: "TIER_3",
  TIER_4: 4,
  [4]: "TIER_4",
  DISABLED: 5,
  [5]: "DISABLED",
};
const obj15 = {
  FEATURE_LIMIT_NAME_UNSPECIFIED: 0,
  [0]: "FEATURE_LIMIT_NAME_UNSPECIFIED",
  GUILD_MESSAGE_SEND: 1,
  [1]: "GUILD_MESSAGE_SEND",
  DM_SEND: 2,
  [2]: "DM_SEND",
  FRIEND_REQUEST: 3,
  [3]: "FRIEND_REQUEST",
  GUILD_CREATE: 4,
  [4]: "GUILD_CREATE",
  GUILD_JOIN: 5,
  [5]: "GUILD_JOIN",
  GUILD_TEXT_CHANNEL_CREATE: 6,
  [6]: "GUILD_TEXT_CHANNEL_CREATE",
  GUILD_UPLOAD_ATTACHMENT: 7,
  [7]: "GUILD_UPLOAD_ATTACHMENT",
  DM_UPLOAD_ATTACHMENT: 8,
  [8]: "DM_UPLOAD_ATTACHMENT",
  GDM_UPLOAD_ATTACHMENT: 9,
  [9]: "GDM_UPLOAD_ATTACHMENT",
  GDM_SEND: 10,
  [10]: "GDM_SEND",
  GUILD_VOICE_CHANNEL_CREATE: 11,
  [11]: "GUILD_VOICE_CHANNEL_CREATE",
  USER_PROFILE_EDIT: 12,
  [12]: "USER_PROFILE_EDIT",
  QUEST_PARTICIPATION: 14,
  [14]: "QUEST_PARTICIPATION",
  REPORT_SUBMISSION: 15,
  [15]: "REPORT_SUBMISSION",
};
const obj16 = {
  SAFETY_FLAG_TYPE_UNSPECIFIED: 0,
  [0]: "SAFETY_FLAG_TYPE_UNSPECIFIED",
  STRANGER_DANGER: 1,
  [1]: "STRANGER_DANGER",
  LIKELY_ATO: 2,
  [2]: "LIKELY_ATO",
  PARENTAL_CONSENT_REVOKED_IOS: 3,
  [3]: "PARENTAL_CONSENT_REVOKED_IOS",
  PARENTAL_CONSENT_REVOKED_ANDROID: 4,
  [4]: "PARENTAL_CONSENT_REVOKED_ANDROID",
  REACTIVE_CHECK_APPLIED: 5,
  [5]: "REACTIVE_CHECK_APPLIED",
  PARENTAL_CONSENT_GRACE: 6,
  [6]: "PARENTAL_CONSENT_GRACE",
  ML_INFERRED_ADULT: 7,
  [7]: "ML_INFERRED_ADULT",
  ML_INFERRED_TEEN: 8,
  [8]: "ML_INFERRED_TEEN",
};
const obj17 = {
  NONE_UNSPECIFIED: 0,
  [0]: "NONE_UNSPECIFIED",
  SUBSCRIPTION: 1,
  [1]: "SUBSCRIPTION",
  FRACTIONAL_NITRO: 2,
  [2]: "FRACTIONAL_NITRO",
  REVERSE_TRIAL: 3,
  [3]: "REVERSE_TRIAL",
  SUBSCRIPTION_GROUP: 4,
  [4]: "SUBSCRIPTION_GROUP",
};
const obj18 = {
  NONE_UNSPECIFIED: 0,
  [0]: "NONE_UNSPECIFIED",
  BOOST_ONLY: 1,
  [1]: "BOOST_ONLY",
  TIER_0: 2,
  [2]: "TIER_0",
  TIER_1: 3,
  [3]: "TIER_1",
  TIER_2: 4,
  [4]: "TIER_2",
};
const obj19 = { UNSPECIFIED: 0, [0]: "UNSPECIFIED", PRIMARY: 1, [1]: "PRIMARY", MEMBER: 2, [2]: "MEMBER" };
const obj20 = {
  UNSPECIFIED: 0,
  [0]: "UNSPECIFIED",
  ANIMATED_EMOJIS: 1,
  [1]: "ANIMATED_EMOJIS",
  EMOJIS_EVERYWHERE: 2,
  [2]: "EMOJIS_EVERYWHERE",
  STICKERS_EVERYWHERE: 3,
  [3]: "STICKERS_EVERYWHERE",
  SOUNDBOARD_EVERYWHERE: 4,
  [4]: "SOUNDBOARD_EVERYWHERE",
  ANIMATED_AVATAR: 5,
  [5]: "ANIMATED_AVATAR",
  CUSTOM_DISCRIMINATOR: 6,
  [6]: "CUSTOM_DISCRIMINATOR",
  PREMIUM_GUILD_MEMBER_PROFILE: 7,
  [7]: "PREMIUM_GUILD_MEMBER_PROFILE",
  PROFILE_PREMIUM_FEATURES: 8,
  [8]: "PROFILE_PREMIUM_FEATURES",
  STREAM_MID_QUALITY: 9,
  [9]: "STREAM_MID_QUALITY",
  STREAM_HIGH_QUALITY: 10,
  [10]: "STREAM_HIGH_QUALITY",
  CUSTOM_NOTIFICATION_SOUNDS: 11,
  [11]: "CUSTOM_NOTIFICATION_SOUNDS",
  VIDEO_FILTER_ASSETS: 12,
  [12]: "VIDEO_FILTER_ASSETS",
  INCREASED_FILE_UPLOAD_SIZE: 13,
  [13]: "INCREASED_FILE_UPLOAD_SIZE",
  INCREASED_GUILD_LIMIT: 14,
  [14]: "INCREASED_GUILD_LIMIT",
  INCREASED_MESSAGE_LENGTH: 15,
  [15]: "INCREASED_MESSAGE_LENGTH",
  NITRO_REACTION_TOGGLE: 16,
  [16]: "NITRO_REACTION_TOGGLE",
  CLIENT_THEMES: 17,
  [17]: "CLIENT_THEMES",
  PREMIUM_COLLECTIBLES: 18,
  [18]: "PREMIUM_COLLECTIBLES",
  CUSTOM_CALL_SOUNDS: 19,
  [19]: "CUSTOM_CALL_SOUNDS",
  PREMIUM_VOICE_FILTERS: 21,
  [21]: "PREMIUM_VOICE_FILTERS",
  CHAT_WALLPAPERS: 22,
  [22]: "CHAT_WALLPAPERS",
  MONTHLY_ORBS: 23,
  [23]: "MONTHLY_ORBS",
  SHOP_DISCOUNTS: 24,
  [24]: "SHOP_DISCOUNTS",
  MORE_QUEST_ORBS: 25,
  [25]: "MORE_QUEST_ORBS",
  PROFILE_BADGES: 26,
  [26]: "PROFILE_BADGES",
  APP_ICONS: 27,
  [27]: "APP_ICONS",
  BOOST_DISCOUNT: 28,
  [28]: "BOOST_DISCOUNT",
  FREE_BOOSTS: 29,
  [29]: "FREE_BOOSTS",
  INSTALL_PREMIUM_APPLICATIONS: 30,
  [30]: "INSTALL_PREMIUM_APPLICATIONS",
  INCREASED_VIDEO_UPLOAD_QUALITY: 31,
  [31]: "INCREASED_VIDEO_UPLOAD_QUALITY",
  DISPLAY_NAME_STYLES: 32,
  [32]: "DISPLAY_NAME_STYLES",
  VAD_COLORS: 33,
  [33]: "VAD_COLORS",
  CUSTOM_TYPING_INDICATOR: 34,
  [34]: "CUSTOM_TYPING_INDICATOR",
  PREMIUM_REFERRALS: 35,
  [35]: "PREMIUM_REFERRALS",
  PREMIUM_TENURE_BADGE: 36,
  [36]: "PREMIUM_TENURE_BADGE",
  SCHEDULED_MESSAGES: 37,
  [37]: "SCHEDULED_MESSAGES",
  INCREASED_GROUP_DM_SIZE_LIMIT: 38,
  [38]: "INCREASED_GROUP_DM_SIZE_LIMIT",
  CLOUD_CLIPS: 39,
  [39]: "CLOUD_CLIPS",
};
const obj21 = {
  SOURCE_UNSPECIFIED: 0,
  [0]: "SOURCE_UNSPECIFIED",
  SOURCE_NITRO: 1,
  [1]: "SOURCE_NITRO",
  SOURCE_THIRDPARTY_CROISSANT: 2,
  [2]: "SOURCE_THIRDPARTY_CROISSANT",
  SOURCE_BOT: 3,
  [3]: "SOURCE_BOT",
  SOURCE_HEXAGON_CAMPAIGN: 4,
  [4]: "SOURCE_HEXAGON_CAMPAIGN",
};
const MessageType = fn(1199).MessageType;
class TimeOfDay$Type extends MessageType {
  constructor() {
    items = [, , ,];
    items[0] = { no: 1, name: "hours", kind: "scalar", T: 5 };
    items[1] = { no: 2, name: "minutes", kind: "scalar", T: 5 };
    items[2] = { no: 3, name: "seconds", kind: "scalar", T: 5 };
    items[3] = { no: 4, name: "nanos", kind: "scalar", T: 5 };
    tmp1 = new tmp("discord_protos.users.v1.TimeOfDay", items, new.target);
    return tmp1;
  }
}
const prototype = TimeOfDay$Type.prototype;
prototype["create"] = function create(partialSettings) {
  const time = { hours: 0, minutes: 0, seconds: 0, nanos: 0 };
  const _Object = Object;
  _Object.defineProperty(time, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, time, partialSettings);
    const tmpResult = _mod1199;
  }
  return time;
};
prototype["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.hours = pos.int32();
      } else if (2 === tmp5) {
        obj.minutes = pos.int32();
      } else if (3 === tmp5) {
        obj.seconds = pos.int32();
      } else if (4 === tmp5) {
        obj.nanos = pos.int32();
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
prototype["internalBinaryWrite"] = function internalBinaryWrite(hours, tag, writeUnknownFields) {
  if (0 !== hours.hours) {
    tag.tag(1, _mod1199.WireType.Varint).int32(hours.hours);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  if (0 !== hours.minutes) {
    tag.tag(2, _mod1199.WireType.Varint).int32(hours.minutes);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Varint);
  }
  if (0 !== hours.seconds) {
    tag.tag(3, _mod1199.WireType.Varint).int32(hours.seconds);
    const tagResult2 = tag.tag(3, _mod1199.WireType.Varint);
  }
  if (0 !== hours.nanos) {
    tag.tag(4, _mod1199.WireType.Varint).int32(hours.nanos);
    const tagResult3 = tag.tag(4, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, hours, tag);
  }
  return tag;
};
let items = [
  { no: 1, name: "hours", kind: "scalar", T: 5 },
  { no: 2, name: "minutes", kind: "scalar", T: 5 },
  { no: 3, name: "seconds", kind: "scalar", T: 5 },
  { no: 4, name: "nanos", kind: "scalar", T: 5 },
];
let tmp8 = new "SUBSCRIPTION_GROUP"(
  "discord_protos.users.v1.TimeOfDay",
  items,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  tmp2,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
let closure_18 = tmp8;
const MessageType2 = fn(1199).MessageType;
class User$Type extends MessageType2 {
  constructor() {
    items = [, , , , , , , , , , , ,];
    items[0] = { no: 1, name: "id", kind: "scalar", T: 4 };
    items[1] = { no: 2, name: "username", kind: "scalar", T: 9 };
    items[2] = { no: 3, name: "discriminator", kind: "scalar", T: 9 };
    items[3] = {
      no: 4,
      name: "avatar",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    items[4] = { no: 5, name: "bot", kind: "scalar", T: 8 };
    items[5] = { no: 6, name: "public_flags", kind: "scalar", T: 4 };
    items[6] = {
      no: 8,
      name: "global_name",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    items[7] = {
      no: 9,
      name: "avatar_decoration_data",
      kind: "message",
      T() {
        return mediumUserType;
      },
    };
    items[8] = {
      no: 10,
      name: "primary_guild",
      kind: "message",
      T() {
        return mediumUserType6;
      },
    };
    items[9] = {
      no: 11,
      name: "collectibles",
      kind: "message",
      T() {
        return mediumUserType5;
      },
    };
    items[10] = {
      no: 12,
      name: "safety_state",
      kind: "message",
      T() {
        return require("safety_state").SafetyState;
      },
    };
    obj = { no: 13, name: "display_name_styles", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_21;
      }
    }
    obj.T = T;
    items[11] = obj;
    items[12] = {
      no: 14,
      name: "vad_colors",
      kind: "message",
      T() {
        return userCountryDataType;
      },
    };
    tmp1 = new tmp("discord_protos.users.v1.User", items, T);
    return tmp1;
  }
}
const prototype2 = User$Type.prototype;
prototype2["create"] = function create(partialSettings) {
  obj = { id: "0", username: "", discriminator: "", bot: false, publicFlags: "0" };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype2["internalBinaryRead"] = function internalBinaryRead(pos, arg1, arg2, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  if (pos.pos < pos.pos + arg1) {
    [r10019, r10020] = pos.tag();
    const tmp3 = _slicedToArray(pos.tag(), 2);
  }
  return obj;
};
prototype2["internalBinaryWrite"] = function internalBinaryWrite(id, tag, writeUnknownFields) {
  if ("0" !== id.id) {
    tag.tag(1, _mod1199.WireType.Varint).uint64(id.id);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  if ("" !== id.username) {
    tag.tag(2, _mod1199.WireType.LengthDelimited).string(id.username);
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
  }
  if ("" !== id.discriminator) {
    tag.tag(3, _mod1199.WireType.LengthDelimited).string(id.discriminator);
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
  }
  if (id.avatar) {
    const StringValue = wrappers.StringValue;
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined = StringValue.internalBinaryWrite(
      id.avatar,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = StringValue.internalBinaryWrite(
      id.avatar,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (false !== id.bot) {
    tag.tag(5, _mod1199.WireType.Varint).bool(id.bot);
    const tagResult4 = tag.tag(5, _mod1199.WireType.Varint);
  }
  if ("0" !== id.publicFlags) {
    tag.tag(6, _mod1199.WireType.Varint).uint64(id.publicFlags);
    const tagResult5 = tag.tag(6, _mod1199.WireType.Varint);
  }
  if (id.globalName) {
    const StringValue2 = wrappers.StringValue;
    const tagResult6 = tag.tag(8, _mod1199.WireType.LengthDelimited);
    const joined1 = StringValue2.internalBinaryWrite(
      id.globalName,
      tag.tag(8, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = StringValue2.internalBinaryWrite(
      id.globalName,
      tag.tag(8, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (id.avatarDecorationData) {
    const tagResult7 = tag.tag(9, _mod1199.WireType.LengthDelimited);
    const joined2 = mediumUserType
      .internalBinaryWrite(
        id.avatarDecorationData,
        tag.tag(9, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult2 = mediumUserType.internalBinaryWrite(
      id.avatarDecorationData,
      tag.tag(9, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (id.primaryGuild) {
    const tagResult8 = tag.tag(10, _mod1199.WireType.LengthDelimited);
    const joined3 = mediumUserType6
      .internalBinaryWrite(id.primaryGuild, tag.tag(10, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult3 = mediumUserType6.internalBinaryWrite(
      id.primaryGuild,
      tag.tag(10, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (id.collectibles) {
    const tagResult9 = tag.tag(11, _mod1199.WireType.LengthDelimited);
    const joined4 = mediumUserType5
      .internalBinaryWrite(id.collectibles, tag.tag(11, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult4 = mediumUserType5.internalBinaryWrite(
      id.collectibles,
      tag.tag(11, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (id.safetyState) {
    const SafetyState = safety_state.SafetyState;
    const tagResult10 = tag.tag(12, _mod1199.WireType.LengthDelimited);
    const joined5 = SafetyState.internalBinaryWrite(
      id.safetyState,
      tag.tag(12, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult5 = SafetyState.internalBinaryWrite(
      id.safetyState,
      tag.tag(12, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (id.displayNameStyles) {
    const tagResult11 = tag.tag(13, _mod1199.WireType.LengthDelimited);
    const joined6 = mediumUserType2
      .internalBinaryWrite(
        id.displayNameStyles,
        tag.tag(13, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult6 = mediumUserType2.internalBinaryWrite(
      id.displayNameStyles,
      tag.tag(13, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (id.vadColors) {
    const tagResult12 = tag.tag(14, _mod1199.WireType.LengthDelimited);
    const joined7 = userCountryDataType
      .internalBinaryWrite(id.vadColors, tag.tag(14, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult7 = userCountryDataType.internalBinaryWrite(
      id.vadColors,
      tag.tag(14, _mod1199.WireType.LengthDelimited).fork(),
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
const items1 = [
  { no: 1, name: "id", kind: "scalar", T: 4 },
  { no: 2, name: "username", kind: "scalar", T: 9 },
  { no: 3, name: "discriminator", kind: "scalar", T: 9 },
  {
    no: 4,
    name: "avatar",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
  { no: 5, name: "bot", kind: "scalar", T: 8 },
  { no: 6, name: "public_flags", kind: "scalar", T: 4 },
  {
    no: 8,
    name: "global_name",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
  {
    no: 9,
    name: "avatar_decoration_data",
    kind: "message",
    T() {
      return mediumUserType;
    },
  },
  {
    no: 10,
    name: "primary_guild",
    kind: "message",
    T() {
      return mediumUserType6;
    },
  },
  {
    no: 11,
    name: "collectibles",
    kind: "message",
    T() {
      return mediumUserType5;
    },
  },
  {
    no: 12,
    name: "safety_state",
    kind: "message",
    T() {
      return require("safety_state").SafetyState;
    },
  },
  {
    no: 13,
    name: "display_name_styles",
    kind: "message",
    T() {
      return mediumUserType2;
    },
  },
  {
    no: 14,
    name: "vad_colors",
    kind: "message",
    T() {
      return userCountryDataType;
    },
  },
];
const items40 = new items(
  "discord_protos.users.v1.User",
  items1,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType3 = fn(1199).MessageType;
class MediumUser$Type extends MessageType3 {
  constructor() {
    items = [, , , , , , ,];
    items[0] = { no: 1, name: "id", kind: "scalar", T: 6 };
    items[1] = { no: 2, name: "username", kind: "scalar", T: 9 };
    items[2] = { no: 3, name: "discriminator", kind: "scalar", T: 13 };
    items[3] = {
      no: 4,
      name: "avatar_hash",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    items[4] = { no: 5, name: "bot", kind: "scalar", T: 8 };
    items[5] = { no: 6, name: "flags", kind: "scalar", T: 4 };
    obj = { no: 7, name: "email", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[2]).StringValue;
      }
    }
    obj.T = T;
    items[6] = obj;
    items[7] = {
      no: 8,
      name: "phone",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    tmp1 = new tmp("discord_protos.users.v1.MediumUser", items, T);
    return tmp1;
  }
}
const prototype3 = MediumUser$Type.prototype;
prototype3["create"] = function create(partialSettings) {
  obj = { id: "0", username: "", discriminator: 0, bot: false, flags: "0" };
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
  obj = arg3;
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
        obj.id = str5.toString();
      } else if (2 === tmp5) {
        obj.username = pos.string();
      } else if (3 === tmp5) {
        obj.discriminator = pos.uint32();
      } else if (4 === tmp5) {
        let StringValue3 = wrappers.StringValue;
        obj.avatarHash = StringValue3.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.avatarHash);
      } else if (5 === tmp5) {
        obj.bot = pos.bool();
      } else if (6 === tmp5) {
        let str4 = pos.uint64();
        obj.flags = str4.toString();
      } else if (7 === tmp5) {
        let StringValue2 = wrappers.StringValue;
        obj.email = StringValue2.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.email);
      } else if (8 === tmp5) {
        let StringValue = wrappers.StringValue;
        obj.phone = StringValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.phone);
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
prototype3["internalBinaryWrite"] = function internalBinaryWrite(id, tag, writeUnknownFields) {
  if ("0" !== id.id) {
    tag.tag(1, _mod1199.WireType.Bit64).fixed64(id.id);
    const tagResult = tag.tag(1, _mod1199.WireType.Bit64);
  }
  if ("" !== id.username) {
    tag.tag(2, _mod1199.WireType.LengthDelimited).string(id.username);
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
  }
  if (0 !== id.discriminator) {
    tag.tag(3, _mod1199.WireType.Varint).uint32(id.discriminator);
    const tagResult2 = tag.tag(3, _mod1199.WireType.Varint);
  }
  if (id.avatarHash) {
    const StringValue = wrappers.StringValue;
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined = StringValue.internalBinaryWrite(
      id.avatarHash,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = StringValue.internalBinaryWrite(
      id.avatarHash,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (false !== id.bot) {
    tag.tag(5, _mod1199.WireType.Varint).bool(id.bot);
    const tagResult4 = tag.tag(5, _mod1199.WireType.Varint);
  }
  if ("0" !== id.flags) {
    tag.tag(6, _mod1199.WireType.Varint).uint64(id.flags);
    const tagResult5 = tag.tag(6, _mod1199.WireType.Varint);
  }
  if (id.email) {
    const StringValue2 = wrappers.StringValue;
    const tagResult6 = tag.tag(7, _mod1199.WireType.LengthDelimited);
    const joined1 = StringValue2.internalBinaryWrite(
      id.email,
      tag.tag(7, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = StringValue2.internalBinaryWrite(
      id.email,
      tag.tag(7, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (id.phone) {
    const StringValue3 = wrappers.StringValue;
    const tagResult7 = tag.tag(8, _mod1199.WireType.LengthDelimited);
    const joined2 = StringValue3.internalBinaryWrite(
      id.phone,
      tag.tag(8, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = StringValue3.internalBinaryWrite(
      id.phone,
      tag.tag(8, _mod1199.WireType.LengthDelimited).fork(),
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
const items2 = [
  { no: 1, name: "id", kind: "scalar", T: 6 },
  { no: 2, name: "username", kind: "scalar", T: 9 },
  { no: 3, name: "discriminator", kind: "scalar", T: 13 },
  {
    no: 4,
    name: "avatar_hash",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
  { no: 5, name: "bot", kind: "scalar", T: 8 },
  { no: 6, name: "flags", kind: "scalar", T: 4 },
  {
    no: 7,
    name: "email",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
  {
    no: 8,
    name: "phone",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
];
const items41 = new items(
  "discord_protos.users.v1.MediumUser",
  items2,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType4 = fn(1199).MessageType;
class UserAvatarDecoration$Type extends MessageType4 {
  constructor() {
    items = [, ,];
    items[0] = { no: 1, name: "asset", kind: "scalar", T: 9 };
    obj = { no: 2, name: "sku_id", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[2]).UInt64Value;
      }
    }
    obj.T = T;
    items[1] = obj;
    items[2] = {
      no: 3,
      name: "expires_at",
      kind: "message",
      T() {
        return require("wrappers").UInt32Value;
      },
    };
    tmp1 = new tmp("discord_protos.users.v1.UserAvatarDecoration", items, T);
    return tmp1;
  }
}
const prototype4 = UserAvatarDecoration$Type.prototype;
prototype4["create"] = function create(partialSettings) {
  obj = { asset: "" };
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.asset = pos.string();
      } else if (2 === tmp5) {
        let UInt64Value = wrappers.UInt64Value;
        obj.skuId = UInt64Value.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.skuId);
      } else if (3 === tmp5) {
        let UInt32Value = wrappers.UInt32Value;
        obj.expiresAt = UInt32Value.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.expiresAt);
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
prototype4["internalBinaryWrite"] = function internalBinaryWrite(asset, tag, writeUnknownFields) {
  if ("" !== asset.asset) {
    tag.tag(1, _mod1199.WireType.LengthDelimited).string(asset.asset);
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
  }
  if (asset.skuId) {
    const UInt64Value = wrappers.UInt64Value;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined = UInt64Value.internalBinaryWrite(
      asset.skuId,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = UInt64Value.internalBinaryWrite(
      asset.skuId,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (asset.expiresAt) {
    const UInt32Value = wrappers.UInt32Value;
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined1 = UInt32Value.internalBinaryWrite(
      asset.expiresAt,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = UInt32Value.internalBinaryWrite(
      asset.expiresAt,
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
    onWrite(this.typeName, asset, tag);
  }
  return tag;
};
const items3 = [
  { no: 1, name: "asset", kind: "scalar", T: 9 },
  {
    no: 2,
    name: "sku_id",
    kind: "message",
    T() {
      return require("wrappers").UInt64Value;
    },
  },
  {
    no: 3,
    name: "expires_at",
    kind: "message",
    T() {
      return require("wrappers").UInt32Value;
    },
  },
];
const mediumUserType = new MediumUser$Type(
  "discord_protos.users.v1.UserAvatarDecoration",
  items3,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType5 = fn(1199).MessageType;
class UserNameplate$Type extends MessageType5 {
  constructor() {
    items = [, , , ,];
    items[0] = { no: 1, name: "asset", kind: "scalar", T: 9 };
    items[1] = { no: 2, name: "palette", kind: "scalar", T: 9 };
    obj = { no: 3, name: "sku_id", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[2]).UInt64Value;
      }
    }
    obj.T = T;
    items[2] = obj;
    items[3] = {
      no: 4,
      name: "expires_at",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    items[4] = { no: 5, name: "label", kind: "scalar", T: 9 };
    tmp1 = new tmp("discord_protos.users.v1.UserNameplate", items, T);
    return tmp1;
  }
}
const prototype5 = UserNameplate$Type.prototype;
prototype5["create"] = function create(partialSettings) {
  obj = { asset: "", palette: "", label: "" };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype5["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.asset = pos.string();
      } else if (2 === tmp5) {
        obj.palette = pos.string();
      } else if (3 === tmp5) {
        let UInt64Value = wrappers.UInt64Value;
        obj.skuId = UInt64Value.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.skuId);
      } else if (4 === tmp5) {
        let Timestamp = timestamp.Timestamp;
        obj.expiresAt = Timestamp.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.expiresAt);
      } else if (5 === tmp5) {
        obj.label = pos.string();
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
prototype5["internalBinaryWrite"] = function internalBinaryWrite(asset, tag, writeUnknownFields) {
  if ("" !== asset.asset) {
    tag.tag(1, _mod1199.WireType.LengthDelimited).string(asset.asset);
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
  }
  if ("" !== asset.palette) {
    tag.tag(2, _mod1199.WireType.LengthDelimited).string(asset.palette);
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
  }
  if (asset.skuId) {
    const UInt64Value = wrappers.UInt64Value;
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined = UInt64Value.internalBinaryWrite(
      asset.skuId,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = UInt64Value.internalBinaryWrite(
      asset.skuId,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (asset.expiresAt) {
    const Timestamp = timestamp.Timestamp;
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined1 = Timestamp.internalBinaryWrite(
      asset.expiresAt,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = Timestamp.internalBinaryWrite(
      asset.expiresAt,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("" !== asset.label) {
    tag.tag(5, _mod1199.WireType.LengthDelimited).string(asset.label);
    const tagResult4 = tag.tag(5, _mod1199.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, asset, tag);
  }
  return tag;
};
const items4 = [
  { no: 1, name: "asset", kind: "scalar", T: 9 },
  { no: 2, name: "palette", kind: "scalar", T: 9 },
  {
    no: 3,
    name: "sku_id",
    kind: "message",
    T() {
      return require("wrappers").UInt64Value;
    },
  },
  {
    no: 4,
    name: "expires_at",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
  { no: 5, name: "label", kind: "scalar", T: 9 },
];
const mediumUserType1 = new MediumUser$Type(
  "discord_protos.users.v1.UserNameplate",
  items4,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType6 = fn(1199).MessageType;
class DisplayNameStyles$Type extends MessageType6 {
  constructor() {
    obj = {
      no: 1,
      name: "font_id",
      kind: "enum",
      T() {
        items = ["discord_protos.users.v1.DisplayNameFont", obj2, "DISPLAY_NAME_FONT_"];
        return items;
      },
    };
    items = [, , ,];
    items[0] = obj;
    obj1 = { no: 2, name: "effect_id", kind: "enum", T: null };
    class T {
      constructor() {
        items = ["discord_protos.users.v1.DisplayNameEffect"];
        items[1] = closure_1_5;
        items[2] = "DISPLAY_NAME_EFFECT_";
        return items;
      }
    }
    obj1.T = T;
    items[1] = obj1;
    items[2] = { no: 3, name: "colors", kind: "scalar", repeat: 1, T: 13 };
    items[3] = {
      no: 4,
      name: "animated",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    tmp1 = new tmp("discord_protos.users.v1.DisplayNameStyles", items, T);
    return tmp1;
  }
}
const prototype6 = DisplayNameStyles$Type.prototype;
prototype6["create"] = function create(partialSettings) {
  obj = { fontId: 0, effectId: 0, colors: [] };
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.fontId = pos.int32();
      } else if (2 === tmp5) {
        obj.effectId = pos.int32();
      } else if (3 === tmp5) {
        if (tmp6 === _mod1199.WireType.LengthDelimited) {
          let sum1 = pos.int32() + pos.pos;
          if (pos.pos < sum1) {
            do {
              colors = obj.colors;
              let arr = colors.push(pos.uint32());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let colors1 = obj.colors;
          let arr2 = colors1.push(pos.uint32());
        }
      } else if (4 === tmp5) {
        let BoolValue = wrappers.BoolValue;
        obj.animated = BoolValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.animated);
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
prototype6["internalBinaryWrite"] = function internalBinaryWrite(fontId, tag, writeUnknownFields) {
  let length;
  if (0 !== fontId.fontId) {
    tag.tag(1, _mod1199.WireType.Varint).int32(fontId.fontId);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  if (0 !== fontId.effectId) {
    tag.tag(2, _mod1199.WireType.Varint).int32(fontId.effectId);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Varint);
  }
  if (fontId.colors.length) {
    tag.tag(3, _mod1199.WireType.LengthDelimited).fork();
    let num5 = 0;
    if (0 < fontId.colors.length) {
      do {
        let uint32Result = tag.uint32(fontId.colors[num5]);
        num5 = num5 + 1;
        length = fontId.colors.length;
      } while (num5 < length);
    }
    const joined = tag.join();
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
  }
  if (fontId.animated) {
    const BoolValue = wrappers.BoolValue;
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined1 = BoolValue.internalBinaryWrite(
      fontId.animated,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = BoolValue.internalBinaryWrite(
      fontId.animated,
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
    onWrite(this.typeName, fontId, tag);
  }
  return tag;
};
const items5 = [
  {
    no: 1,
    name: "font_id",
    kind: "enum",
    T() {
      items = ["discord_protos.users.v1.DisplayNameFont", obj2, "DISPLAY_NAME_FONT_"];
      return items;
    },
  },
  {
    no: 2,
    name: "effect_id",
    kind: "enum",
    T() {
      items = ["discord_protos.users.v1.DisplayNameEffect", obj3, "DISPLAY_NAME_EFFECT_"];
      return items;
    },
  },
  { no: 3, name: "colors", kind: "scalar", repeat: 1, T: 13 },
  {
    no: 4,
    name: "animated",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
];
const mediumUserType2 = new MediumUser$Type(
  "discord_protos.users.v1.DisplayNameStyles",
  items5,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType7 = fn(1199).MessageType;
class UserTypingIndicatorStyle$Type extends MessageType7 {
  constructor() {
    obj = {
      no: 1,
      name: "emojis",
      kind: "message",
      repeat: 1,
      T() {
        return mediumUserType4;
      },
    };
    items = [, ,];
    items[0] = obj;
    obj1 = { no: 2, name: "animation", kind: "enum", T: null };
    class T {
      constructor() {
        items = ["discord_protos.users.v1.TypingIndicatorAnimation"];
        items[1] = closure_1_6;
        items[2] = "TYPING_INDICATOR_ANIMATION_";
        return items;
      }
    }
    obj1.T = T;
    items[1] = obj1;
    items[2] = {
      no: 3,
      name: "typing_suggestion",
      kind: "enum",
      T() {
        items = ["discord_protos.users.v1.TypingSuggestion", obj5, "TYPING_SUGGESTION_"];
        return items;
      },
    };
    tmp1 = new tmp("discord_protos.users.v1.UserTypingIndicatorStyle", items, T);
    return tmp1;
  }
}
const prototype7 = UserTypingIndicatorStyle$Type.prototype;
prototype7["create"] = function create(partialSettings) {
  obj = { emojis: [], animation: 0, typingSuggestion: 0 };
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let emojis = obj.emojis;
        let arr = emojis.push(mediumUserType4.internalBinaryRead(pos, pos.uint32(), readUnknownField));
      } else if (2 === tmp5) {
        obj.animation = pos.int32();
      } else if (3 === tmp5) {
        obj.typingSuggestion = pos.int32();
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
prototype7["internalBinaryWrite"] = function internalBinaryWrite(emojis, tag, writeUnknownFields) {
  let length;
  let num = 0;
  if (0 < emojis.emojis.length) {
    do {
      let tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
      let internalBinaryWriteResult = mediumUserType4.internalBinaryWrite(
        emojis.emojis[num],
        tagResult.fork(),
        writeUnknownFields,
      );
      let joined = internalBinaryWriteResult.join();
      num = num + 1;
      length = emojis.emojis.length;
    } while (num < length);
  }
  if (0 !== emojis.animation) {
    tag.tag(2, _mod1199.WireType.Varint).int32(emojis.animation);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Varint);
  }
  if (0 !== emojis.typingSuggestion) {
    tag.tag(3, _mod1199.WireType.Varint).int32(emojis.typingSuggestion);
    const tagResult2 = tag.tag(3, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, emojis, tag);
  }
  return tag;
};
const items6 = [
  {
    no: 1,
    name: "emojis",
    kind: "message",
    repeat: 1,
    T() {
      return mediumUserType4;
    },
  },
  {
    no: 2,
    name: "animation",
    kind: "enum",
    T() {
      items = ["discord_protos.users.v1.TypingIndicatorAnimation", obj4, "TYPING_INDICATOR_ANIMATION_"];
      return items;
    },
  },
  {
    no: 3,
    name: "typing_suggestion",
    kind: "enum",
    T() {
      items = ["discord_protos.users.v1.TypingSuggestion", obj5, "TYPING_SUGGESTION_"];
      return items;
    },
  },
];
const mediumUserType3 = new MediumUser$Type(
  "discord_protos.users.v1.UserTypingIndicatorStyle",
  items6,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType8 = fn(1199).MessageType;
class TypingIndicatorEmoji$Type extends MessageType8 {
  constructor() {
    items = [, ,];
    items[0] = { no: 1, name: "custom_emoji_id", kind: "scalar", oneof: "emoji", T: 6 };
    items[1] = { no: 2, name: "unicode_emoji", kind: "scalar", oneof: "emoji", T: 9 };
    items[2] = { no: 3, name: "animated", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.users.v1.TypingIndicatorEmoji", items, new.target);
    return tmp1;
  }
}
const prototype8 = TypingIndicatorEmoji$Type.prototype;
prototype8["create"] = function create(partialSettings) {
  obj = { emoji: { oneofKind: "fileFinishedImporting" }, animated: false };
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
  obj2 = arg3;
  if (arg3 == null) {
    obj2 = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj4 = { oneofKind: "customEmojiId", customEmojiId: null };
        let str4 = pos.fixed64();
        obj4.customEmojiId = str4.toString();
        obj2.emoji = obj4;
      } else if (2 === tmp5) {
        let emoji = { oneofKind: "unicodeEmoji", unicodeEmoji: pos.string() };
        obj2.emoji = emoji;
      } else if (3 === tmp5) {
        obj2.animated = pos.bool();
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
            let onReadResult = onRead(self.typeName, obj2, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj2;
};
prototype8["internalBinaryWrite"] = function internalBinaryWrite(emoji, tag, writeUnknownFields) {
  if ("customEmojiId" === emoji.emoji.oneofKind) {
    tag.tag(1, _mod1199.WireType.Bit64).fixed64(emoji.emoji.customEmojiId);
    const tagResult = tag.tag(1, _mod1199.WireType.Bit64);
  }
  if ("unicodeEmoji" === emoji.emoji.oneofKind) {
    tag.tag(2, _mod1199.WireType.LengthDelimited).string(emoji.emoji.unicodeEmoji);
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
  }
  if (false !== emoji.animated) {
    tag.tag(3, _mod1199.WireType.Varint).bool(emoji.animated);
    const tagResult2 = tag.tag(3, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, emoji, tag);
  }
  return tag;
};
const items7 = [
  { no: 1, name: "custom_emoji_id", kind: "scalar", oneof: "emoji", T: 6 },
  { no: 2, name: "unicode_emoji", kind: "scalar", oneof: "emoji", T: 9 },
  { no: 3, name: "animated", kind: "scalar", T: 8 },
];
const mediumUserType4 = new MediumUser$Type(
  "discord_protos.users.v1.TypingIndicatorEmoji",
  items7,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType9 = fn(1199).MessageType;
class UserCollectibles$Type extends MessageType9 {
  constructor() {
    obj = {
      no: 1,
      name: "nameplate",
      kind: "message",
      T() {
        return mediumUserType1;
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.users.v1.UserCollectibles", items, new.target);
    return tmp1;
  }
}
const prototype9 = UserCollectibles$Type.prototype;
prototype9["create"] = function create(partialSettings) {
  obj = {};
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.nameplate = mediumUserType1.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.nameplate);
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
prototype9["internalBinaryWrite"] = function internalBinaryWrite(nameplate, tag, writeUnknownFields) {
  if (nameplate.nameplate) {
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = mediumUserType1
      .internalBinaryWrite(
        nameplate.nameplate,
        tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult = mediumUserType1.internalBinaryWrite(
      nameplate.nameplate,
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
    onWrite(this.typeName, nameplate, tag);
  }
  return tag;
};
const items8 = [
  {
    no: 1,
    name: "nameplate",
    kind: "message",
    T() {
      return mediumUserType1;
    },
  },
];
const mediumUserType5 = new MediumUser$Type(
  "discord_protos.users.v1.UserCollectibles",
  items8,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType10 = fn(1199).MessageType;
class UserPrimaryGuild$Type extends MessageType10 {
  constructor() {
    obj = {
      no: 1,
      name: "identity_guild_id",
      kind: "message",
      T() {
        return require("wrappers").UInt64Value;
      },
    };
    items = [, , ,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "identity_enabled",
      kind: "message",
      T() {
        return require("wrappers").BoolValue;
      },
    };
    obj1 = { no: 3, name: "tag", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[2]).StringValue;
      }
    }
    obj1.T = T;
    items[2] = obj1;
    items[3] = {
      no: 4,
      name: "badge",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    tmp1 = new tmp("discord_protos.users.v1.UserPrimaryGuild", items, T);
    return tmp1;
  }
}
const prototype10 = UserPrimaryGuild$Type.prototype;
prototype10["create"] = function create(partialSettings) {
  obj = {};
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype10["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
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
        obj.identityGuildId = UInt64Value.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.identityGuildId);
      } else if (2 === tmp5) {
        let BoolValue = wrappers.BoolValue;
        obj.identityEnabled = BoolValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.identityEnabled);
      } else if (3 === tmp5) {
        let StringValue2 = wrappers.StringValue;
        obj.tag = StringValue2.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.tag);
      } else if (4 === tmp5) {
        let StringValue = wrappers.StringValue;
        obj.badge = StringValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.badge);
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
prototype10["internalBinaryWrite"] = function internalBinaryWrite(identityGuildId, tag, writeUnknownFields) {
  if (identityGuildId.identityGuildId) {
    const UInt64Value = wrappers.UInt64Value;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = UInt64Value.internalBinaryWrite(
      identityGuildId.identityGuildId,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = UInt64Value.internalBinaryWrite(
      identityGuildId.identityGuildId,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (identityGuildId.identityEnabled) {
    const BoolValue = wrappers.BoolValue;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined1 = BoolValue.internalBinaryWrite(
      identityGuildId.identityEnabled,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = BoolValue.internalBinaryWrite(
      identityGuildId.identityEnabled,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (identityGuildId.tag) {
    const StringValue = wrappers.StringValue;
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined2 = StringValue.internalBinaryWrite(
      identityGuildId.tag,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = StringValue.internalBinaryWrite(
      identityGuildId.tag,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (identityGuildId.badge) {
    const StringValue2 = wrappers.StringValue;
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined3 = StringValue2.internalBinaryWrite(
      identityGuildId.badge,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult3 = StringValue2.internalBinaryWrite(
      identityGuildId.badge,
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
    onWrite(this.typeName, identityGuildId, tag);
  }
  return tag;
};
const items9 = [
  {
    no: 1,
    name: "identity_guild_id",
    kind: "message",
    T() {
      return require("wrappers").UInt64Value;
    },
  },
  {
    no: 2,
    name: "identity_enabled",
    kind: "message",
    T() {
      return require("wrappers").BoolValue;
    },
  },
  {
    no: 3,
    name: "tag",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
  {
    no: 4,
    name: "badge",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
];
const mediumUserType6 = new MediumUser$Type(
  "discord_protos.users.v1.UserPrimaryGuild",
  items9,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType11 = fn(1199).MessageType;
class ScheduleRule$Type extends MessageType11 {
  constructor() {
    items = [, , , , ,];
    items[0] = { no: 1, name: "rule_id", kind: "scalar", T: 9 };
    items[1] = { no: 2, name: "label", kind: "scalar", T: 9 };
    items[2] = {
      no: 3,
      name: "start_time",
      kind: "message",
      T() {
        return closure_1_18;
      },
    };
    obj = { no: 4, name: "end_time", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_18;
      }
    }
    obj.T = T;
    items[3] = obj;
    items[4] = {
      no: 5,
      name: "days",
      kind: "enum",
      repeat: 1,
      T() {
        items = ["discord_protos.users.v1.DayOfWeek", obj];
        return items;
      },
    };
    items[5] = { no: 6, name: "enabled", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.users.v1.ScheduleRule", items, T);
    return tmp1;
  }
}
const prototype11 = ScheduleRule$Type.prototype;
prototype11["create"] = function create(partialSettings) {
  obj = { ruleId: "", label: "", days: [], enabled: false };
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.ruleId = pos.string();
      } else if (2 === tmp5) {
        obj.label = pos.string();
      } else if (3 === tmp5) {
        obj.startTime = closure_18.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.startTime);
      } else if (4 === tmp5) {
        obj.endTime = closure_18.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.endTime);
      } else if (5 === tmp5) {
        if (tmp6 === _mod1199.WireType.LengthDelimited) {
          let sum1 = pos.int32() + pos.pos;
          if (pos.pos < sum1) {
            do {
              let days = obj.days;
              let arr = days.push(pos.int32());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let days1 = obj.days;
          let arr2 = days1.push(pos.int32());
        }
      } else if (6 === tmp5) {
        obj.enabled = pos.bool();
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
prototype11["internalBinaryWrite"] = function internalBinaryWrite(ruleId, tag, writeUnknownFields) {
  let length;
  if ("" !== ruleId.ruleId) {
    tag.tag(1, _mod1199.WireType.LengthDelimited).string(ruleId.ruleId);
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
  }
  if ("" !== ruleId.label) {
    tag.tag(2, _mod1199.WireType.LengthDelimited).string(ruleId.label);
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
  }
  if (ruleId.startTime) {
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined = closure_18
      .internalBinaryWrite(ruleId.startTime, tag.tag(3, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult = closure_18.internalBinaryWrite(
      ruleId.startTime,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (ruleId.endTime) {
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined1 = closure_18
      .internalBinaryWrite(ruleId.endTime, tag.tag(4, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult1 = closure_18.internalBinaryWrite(
      ruleId.endTime,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (ruleId.days.length) {
    tag.tag(5, _mod1199.WireType.LengthDelimited).fork();
    let num6 = 0;
    if (0 < ruleId.days.length) {
      do {
        let int32Result = tag.int32(ruleId.days[num6]);
        num6 = num6 + 1;
        length = ruleId.days.length;
      } while (num6 < length);
    }
    const joined2 = tag.join();
    const tagResult4 = tag.tag(5, _mod1199.WireType.LengthDelimited);
  }
  if (false !== ruleId.enabled) {
    tag.tag(6, _mod1199.WireType.Varint).bool(ruleId.enabled);
    const tagResult5 = tag.tag(6, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, ruleId, tag);
  }
  return tag;
};
const items10 = [
  { no: 1, name: "rule_id", kind: "scalar", T: 9 },
  { no: 2, name: "label", kind: "scalar", T: 9 },
  {
    no: 3,
    name: "start_time",
    kind: "message",
    T() {
      return closure_1_18;
    },
  },
  {
    no: 4,
    name: "end_time",
    kind: "message",
    T() {
      return closure_1_18;
    },
  },
  {
    no: 5,
    name: "days",
    kind: "enum",
    repeat: 1,
    T() {
      items = ["discord_protos.users.v1.DayOfWeek", obj];
      return items;
    },
  },
  { no: 6, name: "enabled", kind: "scalar", T: 8 },
];
const mediumUserType7 = new MediumUser$Type(
  "discord_protos.users.v1.ScheduleRule",
  items10,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType12 = fn(1199).MessageType;
class RestrictedSchedule$Type extends MessageType12 {
  constructor() {
    obj = {
      no: 1,
      name: "rules",
      kind: "message",
      repeat: 1,
      T() {
        return mediumUserType7;
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.users.v1.RestrictedSchedule", items, new.target);
    return tmp1;
  }
}
const prototype12 = RestrictedSchedule$Type.prototype;
prototype12["create"] = function create(partialSettings) {
  obj = { rules: [] };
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let rules = obj.rules;
        let arr = rules.push(mediumUserType7.internalBinaryRead(pos, pos.uint32(), readUnknownField));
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
prototype12["internalBinaryWrite"] = function internalBinaryWrite(rules, tag, writeUnknownFields) {
  let length;
  let num = 0;
  if (0 < rules.rules.length) {
    do {
      let tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
      let internalBinaryWriteResult = mediumUserType7.internalBinaryWrite(
        rules.rules[num],
        tagResult.fork(),
        writeUnknownFields,
      );
      let joined = internalBinaryWriteResult.join();
      num = num + 1;
      length = rules.rules.length;
    } while (num < length);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, rules, tag);
  }
  return tag;
};
const items11 = [
  {
    no: 1,
    name: "rules",
    kind: "message",
    repeat: 1,
    T() {
      return mediumUserType7;
    },
  },
];
const mediumUserType8 = new MediumUser$Type(
  "discord_protos.users.v1.RestrictedSchedule",
  items11,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType13 = fn(1199).MessageType;
class CrossPlatformRestriction$Type extends MessageType13 {
  constructor() {
    obj = {
      no: 1,
      name: "restriction_expiry",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = { no: 2, name: "application_id", kind: "scalar", T: 6 };
    tmp1 = new tmp("discord_protos.users.v1.CrossPlatformRestriction", items, new.target);
    return tmp1;
  }
}
const prototype13 = CrossPlatformRestriction$Type.prototype;
prototype13["create"] = function create(partialSettings) {
  obj = { applicationId: "0" };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype13["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let Timestamp = timestamp.Timestamp;
        obj.restrictionExpiry = Timestamp.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.restrictionExpiry,
        );
      } else if (2 === tmp5) {
        let str4 = pos.fixed64();
        obj.applicationId = str4.toString();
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
prototype13["internalBinaryWrite"] = function internalBinaryWrite(restrictionExpiry, tag, writeUnknownFields) {
  if (restrictionExpiry.restrictionExpiry) {
    const Timestamp = timestamp.Timestamp;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = Timestamp.internalBinaryWrite(
      restrictionExpiry.restrictionExpiry,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = Timestamp.internalBinaryWrite(
      restrictionExpiry.restrictionExpiry,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("0" !== restrictionExpiry.applicationId) {
    tag.tag(2, _mod1199.WireType.Bit64).fixed64(restrictionExpiry.applicationId);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Bit64);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, restrictionExpiry, tag);
  }
  return tag;
};
const items12 = [
  {
    no: 1,
    name: "restriction_expiry",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
  { no: 2, name: "application_id", kind: "scalar", T: 6 },
];
const mediumUserType9 = new MediumUser$Type(
  "discord_protos.users.v1.CrossPlatformRestriction",
  items12,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType14 = fn(1199).MessageType;
class BadgeCommon$Type extends MessageType14 {
  constructor() {
    obj = {
      no: 1,
      name: "obtained_at",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.users.v1.BadgeCommon", items, new.target);
    return tmp1;
  }
}
const prototype14 = BadgeCommon$Type.prototype;
prototype14["create"] = function create(partialSettings) {
  obj = {};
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let Timestamp = timestamp.Timestamp;
        obj.obtainedAt = Timestamp.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.obtainedAt);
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
prototype14["internalBinaryWrite"] = function internalBinaryWrite(obtainedAt, tag, writeUnknownFields) {
  if (obtainedAt.obtainedAt) {
    const Timestamp = timestamp.Timestamp;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = Timestamp.internalBinaryWrite(
      obtainedAt.obtainedAt,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = Timestamp.internalBinaryWrite(
      obtainedAt.obtainedAt,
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
    onWrite(this.typeName, obtainedAt, tag);
  }
  return tag;
};
const items13 = [
  {
    no: 1,
    name: "obtained_at",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
];
const mediumUserType10 = new MediumUser$Type(
  "discord_protos.users.v1.BadgeCommon",
  items13,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType15 = fn(1199).MessageType;
class AprilFools2026Badge$Type extends MessageType15 {
  constructor() {
    obj = {
      no: 1,
      name: "common",
      kind: "message",
      T() {
        return mediumUserType10;
      },
    };
    items = [, ,];
    items[0] = obj;
    items[1] = { no: 2, name: "level", kind: "scalar", T: 5 };
    items[2] = { no: 3, name: "combat_class", kind: "scalar", T: 9 };
    tmp1 = new tmp("discord_protos.users.v1.AprilFools2026Badge", items, new.target);
    return tmp1;
  }
}
const prototype15 = AprilFools2026Badge$Type.prototype;
prototype15["create"] = function create(partialSettings) {
  obj = { level: 0, combatClass: "" };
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.common = mediumUserType10.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.common);
      } else if (2 === tmp5) {
        obj.level = pos.int32();
      } else if (3 === tmp5) {
        obj.combatClass = pos.string();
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
prototype15["internalBinaryWrite"] = function internalBinaryWrite(common, tag, writeUnknownFields) {
  if (common.common) {
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = mediumUserType10
      .internalBinaryWrite(common.common, tag.tag(1, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult = mediumUserType10.internalBinaryWrite(
      common.common,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (0 !== common.level) {
    tag.tag(2, _mod1199.WireType.Varint).int32(common.level);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Varint);
  }
  if ("" !== common.combatClass) {
    tag.tag(3, _mod1199.WireType.LengthDelimited).string(common.combatClass);
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, common, tag);
  }
  return tag;
};
const items14 = [
  {
    no: 1,
    name: "common",
    kind: "message",
    T() {
      return mediumUserType10;
    },
  },
  { no: 2, name: "level", kind: "scalar", T: 5 },
  { no: 3, name: "combat_class", kind: "scalar", T: 9 },
];
const mediumUserType11 = new MediumUser$Type(
  "discord_protos.users.v1.AprilFools2026Badge",
  items14,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType16 = fn(1199).MessageType;
class Badge$Type extends MessageType16 {
  constructor() {
    obj = {
      no: 1,
      name: "april_fools_2026",
      kind: "message",
      oneof: "badge",
      T() {
        return mediumUserType11;
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.users.v1.Badge", items, new.target);
    return tmp1;
  }
}
const prototype16 = Badge$Type.prototype;
prototype16["create"] = function create(partialSettings) {
  obj = { badge: { oneofKind: "fileFinishedImporting" } };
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
  obj2 = arg3;
  if (arg3 == null) {
    obj2 = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let badge = { oneofKind: "aprilFools2026", aprilFools2026: null };
        badge.aprilFools2026 = mediumUserType11.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj2.badge.aprilFools2026,
        );
        obj2.badge = badge;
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
            let onReadResult = onRead(self.typeName, obj2, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj2;
};
prototype16["internalBinaryWrite"] = function internalBinaryWrite(badge, tag, writeUnknownFields) {
  if ("aprilFools2026" === badge.badge.oneofKind) {
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = mediumUserType11
      .internalBinaryWrite(
        badge.badge.aprilFools2026,
        tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult = mediumUserType11.internalBinaryWrite(
      badge.badge.aprilFools2026,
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
    onWrite(this.typeName, badge, tag);
  }
  return tag;
};
const items15 = [
  {
    no: 1,
    name: "april_fools_2026",
    kind: "message",
    oneof: "badge",
    T() {
      return mediumUserType11;
    },
  },
];
const mediumUserType12 = new MediumUser$Type(
  "discord_protos.users.v1.Badge",
  items15,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType17 = fn(1199).MessageType;
class UserBadges$Type extends MessageType17 {
  constructor() {
    obj = {
      no: 1,
      name: "badges",
      kind: "message",
      repeat: 1,
      T() {
        return mediumUserType12;
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.users.v1.UserBadges", items, new.target);
    return tmp1;
  }
}
const prototype17 = UserBadges$Type.prototype;
prototype17["create"] = function create(partialSettings) {
  obj = { badges: [] };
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let badges = obj.badges;
        let arr = badges.push(mediumUserType12.internalBinaryRead(pos, pos.uint32(), readUnknownField));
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
prototype17["internalBinaryWrite"] = function internalBinaryWrite(badges, tag, writeUnknownFields) {
  let length;
  let num = 0;
  if (0 < badges.badges.length) {
    do {
      let tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
      let internalBinaryWriteResult = mediumUserType12.internalBinaryWrite(
        badges.badges[num],
        tagResult.fork(),
        writeUnknownFields,
      );
      let joined = internalBinaryWriteResult.join();
      num = num + 1;
      length = badges.badges.length;
    } while (num < length);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, badges, tag);
  }
  return tag;
};
const items16 = [
  {
    no: 1,
    name: "badges",
    kind: "message",
    repeat: 1,
    T() {
      return mediumUserType12;
    },
  },
];
const mediumUserType13 = new MediumUser$Type(
  "discord_protos.users.v1.UserBadges",
  items16,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType18 = fn(1199).MessageType;
class AnonymizationInfo$Type extends MessageType18 {
  constructor() {
    obj = {
      no: 1,
      name: "status",
      kind: "enum",
      T() {
        items = ["discord_protos.users.v1.AnonymizationStatus", obj7, "ANONYMIZATION_STATUS_"];
        return items;
      },
    };
    items = [, , ,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "anon_user_id",
      kind: "message",
      T() {
        return require("wrappers").UInt64Value;
      },
    };
    obj1 = { no: 3, name: "original_user_created_at", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[4]).Timestamp;
      }
    }
    obj1.T = T;
    items[2] = obj1;
    items[3] = {
      no: 4,
      name: "original_user_id",
      kind: "message",
      T() {
        return require("wrappers").UInt64Value;
      },
    };
    tmp1 = new tmp("discord_protos.users.v1.AnonymizationInfo", items, T);
    return tmp1;
  }
}
const prototype18 = AnonymizationInfo$Type.prototype;
prototype18["create"] = function create(partialSettings) {
  obj = { status: 0 };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype18["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.status = pos.int32();
      } else if (2 === tmp5) {
        let UInt64Value2 = wrappers.UInt64Value;
        obj.anonUserId = UInt64Value2.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.anonUserId);
      } else if (3 === tmp5) {
        let Timestamp = timestamp.Timestamp;
        obj.originalUserCreatedAt = Timestamp.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.originalUserCreatedAt,
        );
      } else if (4 === tmp5) {
        let UInt64Value = wrappers.UInt64Value;
        obj.originalUserId = UInt64Value.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.originalUserId);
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
prototype18["internalBinaryWrite"] = function internalBinaryWrite(status, tag, writeUnknownFields) {
  if (0 !== status.status) {
    tag.tag(1, _mod1199.WireType.Varint).int32(status.status);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  if (status.anonUserId) {
    const UInt64Value = wrappers.UInt64Value;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined = UInt64Value.internalBinaryWrite(
      status.anonUserId,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = UInt64Value.internalBinaryWrite(
      status.anonUserId,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (status.originalUserCreatedAt) {
    const Timestamp = timestamp.Timestamp;
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined1 = Timestamp.internalBinaryWrite(
      status.originalUserCreatedAt,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = Timestamp.internalBinaryWrite(
      status.originalUserCreatedAt,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (status.originalUserId) {
    const UInt64Value2 = wrappers.UInt64Value;
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined2 = UInt64Value2.internalBinaryWrite(
      status.originalUserId,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = UInt64Value2.internalBinaryWrite(
      status.originalUserId,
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
    onWrite(this.typeName, status, tag);
  }
  return tag;
};
const items17 = [
  {
    no: 1,
    name: "status",
    kind: "enum",
    T() {
      items = ["discord_protos.users.v1.AnonymizationStatus", obj7, "ANONYMIZATION_STATUS_"];
      return items;
    },
  },
  {
    no: 2,
    name: "anon_user_id",
    kind: "message",
    T() {
      return require("wrappers").UInt64Value;
    },
  },
  {
    no: 3,
    name: "original_user_created_at",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
  {
    no: 4,
    name: "original_user_id",
    kind: "message",
    T() {
      return require("wrappers").UInt64Value;
    },
  },
];
const mediumUserType14 = new MediumUser$Type(
  "discord_protos.users.v1.AnonymizationInfo",
  items17,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType19 = fn(1199).MessageType;
class UserData$Type extends MessageType19 {
  constructor() {
    obj = {
      no: 1,
      name: "linked_users",
      kind: "map",
      K: 6,
      V: {
        kind: "message",
        T() {
          return closure_1_35;
        },
      },
    };
    items = [, , , , , , , , , , , , , , , , , , , , , , ,];
    items[0] = obj;
    obj1 = {
      no: 2,
      name: "safety_feature_limits",
      kind: "map",
      K: 13,
      V: {
        kind: "message",
        T() {
          return items201;
        },
      },
    };
    items[1] = obj1;
    obj6 = { no: 3, name: "safety_flags", kind: "map", K: 13, V: null };
    obj7 = { kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_38;
      }
    }
    obj7.T = T;
    obj6.V = obj7;
    items[2] = obj6;
    items[3] = {
      no: 4,
      name: "quest",
      kind: "message",
      T() {
        return guildShardingConfigType;
      },
    };
    items[4] = {
      no: 5,
      name: "primary_guild",
      kind: "message",
      T() {
        return mediumUserType6;
      },
    };
    items[5] = {
      no: 6,
      name: "cross_platform_restriction",
      kind: "message",
      T() {
        return mediumUserType9;
      },
    };
    items[6] = {
      no: 7,
      name: "collectibles",
      kind: "message",
      T() {
        return mediumUserType5;
      },
    };
    items[7] = {
      no: 8,
      name: "safety_state",
      kind: "message",
      T() {
        return require("safety_state").SafetyState;
      },
    };
    items[8] = {
      no: 9,
      name: "premium_state",
      kind: "message",
      T() {
        return guildShardingConfigType1;
      },
    };
    items[9] = {
      no: 10,
      name: "display_name_styles",
      kind: "message",
      T() {
        return mediumUserType2;
      },
    };
    items[10] = {
      no: 11,
      name: "store_country",
      kind: "message",
      T() {
        return guildShardingConfigType2;
      },
    };
    items[11] = {
      no: 12,
      name: "restricted_schedule",
      kind: "message",
      T() {
        return mediumUserType8;
      },
    };
    items[12] = {
      no: 13,
      name: "age_assurance_data",
      kind: "message",
      T() {
        return closure_1_34;
      },
    };
    items[13] = {
      no: 14,
      name: "perks",
      kind: "message",
      T() {
        return items341;
      },
    };
    items[14] = {
      no: 15,
      name: "badges",
      kind: "message",
      T() {
        return mediumUserType13;
      },
    };
    items[15] = {
      no: 16,
      name: "country_data",
      kind: "message",
      T() {
        return items342;
      },
    };
    items[16] = { no: 17, name: "is_pending_required_action", kind: "scalar", T: 8 };
    items[17] = {
      no: 18,
      name: "anonymization_info",
      kind: "message",
      T() {
        return mediumUserType14;
      },
    };
    items[18] = {
      no: 19,
      name: "typing_indicator_style",
      kind: "message",
      T() {
        return mediumUserType3;
      },
    };
    items[19] = { no: 20, name: "disable_staff_discount", kind: "scalar", T: 8 };
    items[20] = {
      no: 21,
      name: "vad_colors",
      kind: "message",
      T() {
        return userCountryDataType;
      },
    };
    items[21] = { no: 22, name: "hidden_flags", kind: "scalar", T: 4 };
    items[22] = { no: 23, name: "play_install_ids", kind: "scalar", repeat: 2, T: 9 };
    obj8 = {
      no: 24,
      name: "labs",
      kind: "map",
      K: 9,
      V: {
        kind: "message",
        T() {
          return items203;
        },
      },
    };
    items[23] = obj8;
    tmp1 = new tmp("discord_protos.users.v1.UserData", items, T);
    return tmp1;
  }
}
const prototype19 = UserData$Type.prototype;
prototype19["create"] = function create(partialSettings) {
  obj = {
    linkedUsers: {},
    safetyFeatureLimits: {},
    safetyFlags: {},
    isPendingRequiredAction: false,
    disableStaffDiscount: false,
    hiddenFlags: "0",
    playInstallIds: [],
    labs: {},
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  if (pos.pos < pos.pos + arg1) {
    [r10019, r10020] = pos.tag();
    const tmp3 = _slicedToArray(pos.tag(), 2);
  }
  return obj;
};
prototype19["binaryReadMap1"] = function binaryReadMap1(arg0, pos, arg2) {
  const sum = pos.pos + pos.uint32();
  obj = undefined;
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
        internalBinaryReadResult = closure_35.internalBinaryRead(pos, pos.uint32(), arg2);
      }
      tmp2 = internalBinaryReadResult;
      tmp3 = str1;
      obj = internalBinaryReadResult;
      str = str1;
    }
    const _globalThis = globalThis;
    const error = new Error("unknown map entry field for field discord_protos.users.v1.UserData.linked_users");
    throw error;
  }
  if (str == null) {
    str = "0";
  }
  if (obj == null) {
    obj = closure_35.create();
  }
  arg0[str] = obj;
};
prototype19["binaryReadMap2"] = function binaryReadMap2(arg0, pos, arg2) {
  const sum = pos.pos + pos.uint32();
  obj = undefined;
  let num;
  if (pos.pos < sum) {
    while (true) {
      let tmp6 = _slicedToArray(pos.tag(), 2);
      [tmp7, r10020] = tmp6;
      let uint32Result = tmp3;
      if (1 === tmp7) {
        uint32Result = pos.uint32();
        let internalBinaryReadResult = tmp2;
      } else if (2 !== tmp7) {
        break;
      } else {
        internalBinaryReadResult = items201.internalBinaryRead(pos, pos.uint32(), arg2);
      }
      tmp2 = internalBinaryReadResult;
      tmp3 = uint32Result;
      obj = internalBinaryReadResult;
      num = uint32Result;
    }
    const _globalThis = globalThis;
    const error = new Error("unknown map entry field for field discord_protos.users.v1.UserData.safety_feature_limits");
    throw error;
  }
  if (num == null) {
    num = 0;
  }
  if (obj == null) {
    obj = items201.create();
  }
  arg0[num] = obj;
};
prototype19["binaryReadMap3"] = function binaryReadMap3(arg0, pos, arg2) {
  const sum = pos.pos + pos.uint32();
  obj = undefined;
  let num;
  if (pos.pos < sum) {
    while (true) {
      let tmp6 = _slicedToArray(pos.tag(), 2);
      [tmp7, r10020] = tmp6;
      let uint32Result = tmp3;
      if (1 === tmp7) {
        uint32Result = pos.uint32();
        let internalBinaryReadResult = tmp2;
      } else if (2 !== tmp7) {
        break;
      } else {
        internalBinaryReadResult = items202.internalBinaryRead(pos, pos.uint32(), arg2);
      }
      tmp2 = internalBinaryReadResult;
      tmp3 = uint32Result;
      obj = internalBinaryReadResult;
      num = uint32Result;
    }
    const _globalThis = globalThis;
    const error = new Error("unknown map entry field for field discord_protos.users.v1.UserData.safety_flags");
    throw error;
  }
  if (num == null) {
    num = 0;
  }
  if (obj == null) {
    obj = items202.create();
  }
  arg0[num] = obj;
};
prototype19["binaryReadMap24"] = function binaryReadMap24(arg0, pos, arg2) {
  const sum = pos.pos + pos.uint32();
  obj = undefined;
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
        internalBinaryReadResult = items203.internalBinaryRead(pos, pos.uint32(), arg2);
      }
      tmp2 = internalBinaryReadResult;
      tmp3 = stringResult;
      obj = internalBinaryReadResult;
      str = stringResult;
    }
    const _globalThis = globalThis;
    const error = new Error("unknown map entry field for field discord_protos.users.v1.UserData.labs");
    throw error;
  }
  if (str == null) {
    str = "";
  }
  if (obj == null) {
    obj = items203.create();
  }
  arg0[str] = obj;
};
prototype19["internalBinaryWrite"] = function internalBinaryWrite(linkedUsers, tag, writeUnknownFields) {
  let length;
  const keys = Object.keys(linkedUsers.linkedUsers);
  const iter = keys[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    let forkResult = tagResult.fork();
    let tagResult1 = forkResult.tag(1, _mod1199.WireType.Bit64);
    let fixed64Result = tagResult1.fixed64(nextResult);
    let tagResult2 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    let forkResult1 = tagResult2.fork();
    let internalBinaryWriteResult = closure_35.internalBinaryWrite(
      linkedUsers.linkedUsers[nextResult],
      tag,
      writeUnknownFields,
    );
    let joined = tag.join();
    let joined1 = joined.join();
    continue;
  }
  const keys1 = Object.keys(linkedUsers.safetyFeatureLimits);
  for (const item10059 of keys1) {
    let tagResult3 = require("../../../../../../../_runtime/metro/00002__.js");
    let forkResult2 = tagResult3.fork();
    let tagResult4 = forkResult2.tag(1, _mod1199.WireType.Varint);
    let _parseInt = parseInt;
    let uint32Result = tagResult4.uint32(parseInt(item10059));
    let tagResult5 = require("../../../../../../../_runtime/metro/00002__.js");
    let forkResult3 = tagResult5.fork();
    let internalBinaryWriteResult1 = items201.internalBinaryWrite(arg0.safetyFeatureLimits[item10059], arg1, arg2);
    let joined2 = arg1.join();
    let joined3 = joined2.join();
    continue;
  }
  const keys2 = Object.keys(linkedUsers.safetyFlags);
  const iter2 = keys2[Symbol.iterator]();
  const nextResult1 = iter2.next();
  while (iter2 !== undefined) {
    let tagResult6 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    let forkResult4 = tagResult6.fork();
    let tagResult7 = forkResult4.tag(1, _mod1199.WireType.Varint);
    let _parseInt2 = parseInt;
    let uint32Result1 = tagResult7.uint32(parseInt(nextResult1));
    let tagResult8 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    let forkResult5 = tagResult8.fork();
    let internalBinaryWriteResult2 = items202.internalBinaryWrite(
      linkedUsers.safetyFlags[nextResult1],
      tag,
      writeUnknownFields,
    );
    let joined4 = tag.join();
    let joined5 = joined4.join();
    continue;
  }
  if (linkedUsers.quest) {
    const tagResult9 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined6 = guildShardingConfigType
      .internalBinaryWrite(linkedUsers.quest, tag.tag(4, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult3 = guildShardingConfigType.internalBinaryWrite(
      linkedUsers.quest,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (linkedUsers.primaryGuild) {
    const tagResult10 = tag.tag(5, _mod1199.WireType.LengthDelimited);
    const joined7 = mediumUserType6
      .internalBinaryWrite(
        linkedUsers.primaryGuild,
        tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult4 = mediumUserType6.internalBinaryWrite(
      linkedUsers.primaryGuild,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (linkedUsers.crossPlatformRestriction) {
    const tagResult11 = tag.tag(6, _mod1199.WireType.LengthDelimited);
    const joined8 = mediumUserType9
      .internalBinaryWrite(
        linkedUsers.crossPlatformRestriction,
        tag.tag(6, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult5 = mediumUserType9.internalBinaryWrite(
      linkedUsers.crossPlatformRestriction,
      tag.tag(6, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (linkedUsers.collectibles) {
    const tagResult12 = tag.tag(7, _mod1199.WireType.LengthDelimited);
    const joined9 = mediumUserType5
      .internalBinaryWrite(
        linkedUsers.collectibles,
        tag.tag(7, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult6 = mediumUserType5.internalBinaryWrite(
      linkedUsers.collectibles,
      tag.tag(7, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (linkedUsers.safetyState) {
    const SafetyState = safety_state.SafetyState;
    const tagResult13 = tag.tag(8, _mod1199.WireType.LengthDelimited);
    const joined10 = SafetyState.internalBinaryWrite(
      linkedUsers.safetyState,
      tag.tag(8, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult7 = SafetyState.internalBinaryWrite(
      linkedUsers.safetyState,
      tag.tag(8, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (linkedUsers.premiumState) {
    const tagResult14 = tag.tag(9, _mod1199.WireType.LengthDelimited);
    const joined11 = guildShardingConfigType1
      .internalBinaryWrite(
        linkedUsers.premiumState,
        tag.tag(9, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult8 = guildShardingConfigType1.internalBinaryWrite(
      linkedUsers.premiumState,
      tag.tag(9, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (linkedUsers.displayNameStyles) {
    const tagResult15 = tag.tag(10, _mod1199.WireType.LengthDelimited);
    const joined12 = mediumUserType2
      .internalBinaryWrite(
        linkedUsers.displayNameStyles,
        tag.tag(10, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult9 = mediumUserType2.internalBinaryWrite(
      linkedUsers.displayNameStyles,
      tag.tag(10, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (linkedUsers.storeCountry) {
    const tagResult16 = tag.tag(11, _mod1199.WireType.LengthDelimited);
    const joined13 = guildShardingConfigType2
      .internalBinaryWrite(
        linkedUsers.storeCountry,
        tag.tag(11, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult10 = guildShardingConfigType2.internalBinaryWrite(
      linkedUsers.storeCountry,
      tag.tag(11, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (linkedUsers.restrictedSchedule) {
    const tagResult17 = tag.tag(12, _mod1199.WireType.LengthDelimited);
    const joined14 = mediumUserType8
      .internalBinaryWrite(
        linkedUsers.restrictedSchedule,
        tag.tag(12, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult11 = mediumUserType8.internalBinaryWrite(
      linkedUsers.restrictedSchedule,
      tag.tag(12, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (linkedUsers.ageAssuranceData) {
    const tagResult18 = tag.tag(13, _mod1199.WireType.LengthDelimited);
    const joined15 = closure_34
      .internalBinaryWrite(
        linkedUsers.ageAssuranceData,
        tag.tag(13, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult12 = closure_34.internalBinaryWrite(
      linkedUsers.ageAssuranceData,
      tag.tag(13, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (linkedUsers.perks) {
    const tagResult19 = tag.tag(14, _mod1199.WireType.LengthDelimited);
    const joined16 = items341
      .internalBinaryWrite(linkedUsers.perks, tag.tag(14, _mod1199.WireType.LengthDelimited).fork(), writeUnknownFields)
      .join();
    const internalBinaryWriteResult13 = items341.internalBinaryWrite(
      linkedUsers.perks,
      tag.tag(14, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (linkedUsers.badges) {
    const tagResult20 = tag.tag(15, _mod1199.WireType.LengthDelimited);
    const joined17 = mediumUserType13
      .internalBinaryWrite(
        linkedUsers.badges,
        tag.tag(15, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult14 = mediumUserType13.internalBinaryWrite(
      linkedUsers.badges,
      tag.tag(15, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (linkedUsers.countryData) {
    const tagResult21 = tag.tag(16, _mod1199.WireType.LengthDelimited);
    const joined18 = items342
      .internalBinaryWrite(
        linkedUsers.countryData,
        tag.tag(16, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult15 = items342.internalBinaryWrite(
      linkedUsers.countryData,
      tag.tag(16, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (false !== linkedUsers.isPendingRequiredAction) {
    tag.tag(17, _mod1199.WireType.Varint).bool(linkedUsers.isPendingRequiredAction);
    const tagResult22 = tag.tag(17, _mod1199.WireType.Varint);
  }
  if (linkedUsers.anonymizationInfo) {
    const tagResult23 = tag.tag(18, _mod1199.WireType.LengthDelimited);
    const joined19 = mediumUserType14
      .internalBinaryWrite(
        linkedUsers.anonymizationInfo,
        tag.tag(18, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult16 = mediumUserType14.internalBinaryWrite(
      linkedUsers.anonymizationInfo,
      tag.tag(18, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (linkedUsers.typingIndicatorStyle) {
    const tagResult24 = tag.tag(19, _mod1199.WireType.LengthDelimited);
    const joined20 = mediumUserType3
      .internalBinaryWrite(
        linkedUsers.typingIndicatorStyle,
        tag.tag(19, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult17 = mediumUserType3.internalBinaryWrite(
      linkedUsers.typingIndicatorStyle,
      tag.tag(19, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (false !== linkedUsers.disableStaffDiscount) {
    tag.tag(20, _mod1199.WireType.Varint).bool(linkedUsers.disableStaffDiscount);
    const tagResult25 = tag.tag(20, _mod1199.WireType.Varint);
  }
  if (linkedUsers.vadColors) {
    const tagResult26 = tag.tag(21, _mod1199.WireType.LengthDelimited);
    const joined21 = userCountryDataType
      .internalBinaryWrite(
        linkedUsers.vadColors,
        tag.tag(21, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult18 = userCountryDataType.internalBinaryWrite(
      linkedUsers.vadColors,
      tag.tag(21, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("0" !== linkedUsers.hiddenFlags) {
    tag.tag(22, _mod1199.WireType.Varint).uint64(linkedUsers.hiddenFlags);
    const tagResult27 = tag.tag(22, _mod1199.WireType.Varint);
  }
  let num20 = 0;
  if (0 < linkedUsers.playInstallIds.length) {
    do {
      let tagResult28 = tag.tag(23, _mod1199.WireType.LengthDelimited);
      let stringResult = tagResult28.string(linkedUsers.playInstallIds[num20]);
      num20 = num20 + 1;
      length = linkedUsers.playInstallIds.length;
    } while (num20 < length);
  }
  const keys3 = Object.keys(linkedUsers.labs);
  const iter3 = keys3[Symbol.iterator]();
  const nextResult2 = iter3.next();
  while (iter3 !== undefined) {
    let tagResult29 = tag.tag(24, _mod1199.WireType.LengthDelimited);
    let forkResult6 = tagResult29.fork();
    let tagResult30 = forkResult6.tag(1, _mod1199.WireType.LengthDelimited);
    let stringResult1 = tagResult30.string(nextResult2);
    let tagResult31 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    let forkResult7 = tagResult31.fork();
    let internalBinaryWriteResult19 = items203.internalBinaryWrite(
      linkedUsers.labs[nextResult2],
      tag,
      writeUnknownFields,
    );
    let joined22 = tag.join();
    let joined23 = joined22.join();
    continue;
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, linkedUsers, tag);
  }
  return tag;
};
const userDataType = new UserData$Type();
const MessageType20 = fn(1199).MessageType;
class AgeAssuranceData$Type extends MessageType20 {
  constructor() {
    obj = {
      no: 1,
      name: "estimated_date_of_birth",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    items = [, , , , , , , ,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "method",
      kind: "enum",
      T() {
        items = ["discord_protos.users.v1.AgeAssuranceMethod", obj9, "AGE_ASSURANCE_METHOD_"];
        return items;
      },
    };
    items[2] = { no: 3, name: "method_version", kind: "scalar", T: 5 };
    items[3] = {
      no: 4,
      name: "vendor",
      kind: "enum",
      T() {
        items = ["discord_protos.users.v1.AgeAssuranceVendor", obj10, "AGE_ASSURANCE_VENDOR_"];
        return items;
      },
    };
    items[4] = {
      no: 5,
      name: "verified_at",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    items[5] = {
      no: 6,
      name: "estimated_age_group",
      kind: "enum",
      T() {
        items = ["discord_protos.users.v1.AgeAssuranceGroup", obj11];
        return items;
      },
    };
    items[6] = { no: 7, name: "is_regional_adult", kind: "scalar", T: 8 };
    obj1 = { no: 8, name: "cooldown_reset_at", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[4]).Timestamp;
      }
    }
    obj1.T = T;
    items[7] = obj1;
    items[8] = {
      no: 9,
      name: "excluded_from_prediction_since",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    tmp1 = new tmp("discord_protos.users.v1.AgeAssuranceData", items, T);
    return tmp1;
  }
}
const prototype20 = AgeAssuranceData$Type.prototype;
prototype20["create"] = function create(partialSettings) {
  obj = { method: 0, methodVersion: 0, vendor: 0, estimatedAgeGroup: 0, isRegionalAdult: false };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype20["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let Timestamp4 = timestamp.Timestamp;
        obj.estimatedDateOfBirth = Timestamp4.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.estimatedDateOfBirth,
        );
      } else if (2 === tmp5) {
        obj.method = pos.int32();
      } else if (3 === tmp5) {
        obj.methodVersion = pos.int32();
      } else if (4 === tmp5) {
        obj.vendor = pos.int32();
      } else if (5 === tmp5) {
        let Timestamp3 = timestamp.Timestamp;
        obj.verifiedAt = Timestamp3.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.verifiedAt);
      } else if (6 === tmp5) {
        obj.estimatedAgeGroup = pos.int32();
      } else if (7 === tmp5) {
        obj.isRegionalAdult = pos.bool();
      } else if (8 === tmp5) {
        let Timestamp2 = timestamp.Timestamp;
        obj.cooldownResetAt = Timestamp2.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.cooldownResetAt);
      } else if (9 === tmp5) {
        let Timestamp = timestamp.Timestamp;
        obj.excludedFromPredictionSince = Timestamp.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.excludedFromPredictionSince,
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
prototype20["internalBinaryWrite"] = function internalBinaryWrite(estimatedDateOfBirth, tag, writeUnknownFields) {
  if (estimatedDateOfBirth.estimatedDateOfBirth) {
    const Timestamp = timestamp.Timestamp;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = Timestamp.internalBinaryWrite(
      estimatedDateOfBirth.estimatedDateOfBirth,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = Timestamp.internalBinaryWrite(
      estimatedDateOfBirth.estimatedDateOfBirth,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (0 !== estimatedDateOfBirth.method) {
    tag.tag(2, _mod1199.WireType.Varint).int32(estimatedDateOfBirth.method);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Varint);
  }
  if (0 !== estimatedDateOfBirth.methodVersion) {
    tag.tag(3, _mod1199.WireType.Varint).int32(estimatedDateOfBirth.methodVersion);
    const tagResult2 = tag.tag(3, _mod1199.WireType.Varint);
  }
  if (0 !== estimatedDateOfBirth.vendor) {
    tag.tag(4, _mod1199.WireType.Varint).int32(estimatedDateOfBirth.vendor);
    const tagResult3 = tag.tag(4, _mod1199.WireType.Varint);
  }
  if (estimatedDateOfBirth.verifiedAt) {
    const Timestamp2 = timestamp.Timestamp;
    const tagResult4 = tag.tag(5, _mod1199.WireType.LengthDelimited);
    const joined1 = Timestamp2.internalBinaryWrite(
      estimatedDateOfBirth.verifiedAt,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = Timestamp2.internalBinaryWrite(
      estimatedDateOfBirth.verifiedAt,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (0 !== estimatedDateOfBirth.estimatedAgeGroup) {
    tag.tag(6, _mod1199.WireType.Varint).int32(estimatedDateOfBirth.estimatedAgeGroup);
    const tagResult5 = tag.tag(6, _mod1199.WireType.Varint);
  }
  if (false !== estimatedDateOfBirth.isRegionalAdult) {
    tag.tag(7, _mod1199.WireType.Varint).bool(estimatedDateOfBirth.isRegionalAdult);
    const tagResult6 = tag.tag(7, _mod1199.WireType.Varint);
  }
  if (estimatedDateOfBirth.cooldownResetAt) {
    const Timestamp3 = timestamp.Timestamp;
    const tagResult7 = tag.tag(8, _mod1199.WireType.LengthDelimited);
    const joined2 = Timestamp3.internalBinaryWrite(
      estimatedDateOfBirth.cooldownResetAt,
      tag.tag(8, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = Timestamp3.internalBinaryWrite(
      estimatedDateOfBirth.cooldownResetAt,
      tag.tag(8, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (estimatedDateOfBirth.excludedFromPredictionSince) {
    const Timestamp4 = timestamp.Timestamp;
    const tagResult8 = tag.tag(9, _mod1199.WireType.LengthDelimited);
    const joined3 = Timestamp4.internalBinaryWrite(
      estimatedDateOfBirth.excludedFromPredictionSince,
      tag.tag(9, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult3 = Timestamp4.internalBinaryWrite(
      estimatedDateOfBirth.excludedFromPredictionSince,
      tag.tag(9, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, estimatedDateOfBirth, tag);
  }
  return tag;
};
const items18 = [
  {
    no: 1,
    name: "estimated_date_of_birth",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
  {
    no: 2,
    name: "method",
    kind: "enum",
    T() {
      items = ["discord_protos.users.v1.AgeAssuranceMethod", obj9, "AGE_ASSURANCE_METHOD_"];
      return items;
    },
  },
  { no: 3, name: "method_version", kind: "scalar", T: 5 },
  {
    no: 4,
    name: "vendor",
    kind: "enum",
    T() {
      items = ["discord_protos.users.v1.AgeAssuranceVendor", obj10, "AGE_ASSURANCE_VENDOR_"];
      return items;
    },
  },
  {
    no: 5,
    name: "verified_at",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
  {
    no: 6,
    name: "estimated_age_group",
    kind: "enum",
    T() {
      items = ["discord_protos.users.v1.AgeAssuranceGroup", obj11];
      return items;
    },
  },
  { no: 7, name: "is_regional_adult", kind: "scalar", T: 8 },
  {
    no: 8,
    name: "cooldown_reset_at",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
  {
    no: 9,
    name: "excluded_from_prediction_since",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
];
let tmp27 = new "binaryReadMap24"(
  "discord_protos.users.v1.AgeAssuranceData",
  items18,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
let closure_34 = tmp27;
const MessageType21 = fn(1199).MessageType;
class LinkedUser$Type extends MessageType21 {
  constructor() {
    items = [, , , , ,];
    items[0] = { no: 1, name: "user_id", kind: "scalar", T: 6 };
    items[1] = {
      no: 2,
      name: "link_type",
      kind: "enum",
      T() {
        items = ["discord_protos.users.v1.UserLinkType", obj12];
        return items;
      },
    };
    items[2] = {
      no: 3,
      name: "link_status",
      kind: "enum",
      T() {
        items = ["discord_protos.users.v1.UserLinkStatus", obj13];
        return items;
      },
    };
    items[3] = { no: 4, name: "requestor_id", kind: "scalar", T: 6 };
    obj = { no: 5, name: "created_at", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[4]).Timestamp;
      }
    }
    obj.T = T;
    items[4] = obj;
    items[5] = {
      no: 6,
      name: "updated_at",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    tmp1 = new tmp("discord_protos.users.v1.LinkedUser", items, T);
    return tmp1;
  }
}
const prototype21 = LinkedUser$Type.prototype;
prototype21["create"] = function create(partialSettings) {
  obj = { userId: "0", linkType: 0, linkStatus: 0, requestorId: "0" };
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
  obj = arg3;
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
        obj.userId = str5.toString();
      } else if (2 === tmp5) {
        obj.linkType = pos.int32();
      } else if (3 === tmp5) {
        obj.linkStatus = pos.int32();
      } else if (4 === tmp5) {
        let str4 = pos.fixed64();
        obj.requestorId = str4.toString();
      } else if (5 === tmp5) {
        let Timestamp2 = timestamp.Timestamp;
        obj.createdAt = Timestamp2.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.createdAt);
      } else if (6 === tmp5) {
        let Timestamp = timestamp.Timestamp;
        obj.updatedAt = Timestamp.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.updatedAt);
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
prototype21["internalBinaryWrite"] = function internalBinaryWrite(userId, tag, writeUnknownFields) {
  if ("0" !== userId.userId) {
    tag.tag(1, _mod1199.WireType.Bit64).fixed64(userId.userId);
    const tagResult = tag.tag(1, _mod1199.WireType.Bit64);
  }
  if (0 !== userId.linkType) {
    tag.tag(2, _mod1199.WireType.Varint).int32(userId.linkType);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Varint);
  }
  if (0 !== userId.linkStatus) {
    tag.tag(3, _mod1199.WireType.Varint).int32(userId.linkStatus);
    const tagResult2 = tag.tag(3, _mod1199.WireType.Varint);
  }
  if ("0" !== userId.requestorId) {
    tag.tag(4, _mod1199.WireType.Bit64).fixed64(userId.requestorId);
    const tagResult3 = tag.tag(4, _mod1199.WireType.Bit64);
  }
  if (userId.createdAt) {
    const Timestamp = timestamp.Timestamp;
    const tagResult4 = tag.tag(5, _mod1199.WireType.LengthDelimited);
    const joined = Timestamp.internalBinaryWrite(
      userId.createdAt,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = Timestamp.internalBinaryWrite(
      userId.createdAt,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (userId.updatedAt) {
    const Timestamp2 = timestamp.Timestamp;
    const tagResult5 = tag.tag(6, _mod1199.WireType.LengthDelimited);
    const joined1 = Timestamp2.internalBinaryWrite(
      userId.updatedAt,
      tag.tag(6, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = Timestamp2.internalBinaryWrite(
      userId.updatedAt,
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
    onWrite(this.typeName, userId, tag);
  }
  return tag;
};
const items19 = [
  { no: 1, name: "user_id", kind: "scalar", T: 6 },
  {
    no: 2,
    name: "link_type",
    kind: "enum",
    T() {
      items = ["discord_protos.users.v1.UserLinkType", obj12];
      return items;
    },
  },
  {
    no: 3,
    name: "link_status",
    kind: "enum",
    T() {
      items = ["discord_protos.users.v1.UserLinkStatus", obj13];
      return items;
    },
  },
  { no: 4, name: "requestor_id", kind: "scalar", T: 6 },
  {
    no: 5,
    name: "created_at",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
  {
    no: 6,
    name: "updated_at",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
];
let tmp28 = new "binaryReadMap24"(
  "discord_protos.users.v1.LinkedUser",
  items19,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
let closure_35 = tmp28;
const MessageType22 = fn(1199).MessageType;
class RateLimitData$Type extends MessageType22 {
  constructor() {
    obj = {
      no: 1,
      name: "limit_expiry",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.users.v1.RateLimitData", items, new.target);
    return tmp1;
  }
}
const prototype22 = RateLimitData$Type.prototype;
prototype22["create"] = function create(partialSettings) {
  obj = {};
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let Timestamp = timestamp.Timestamp;
        obj.limitExpiry = Timestamp.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.limitExpiry);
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
prototype22["internalBinaryWrite"] = function internalBinaryWrite(limitExpiry, tag, writeUnknownFields) {
  if (limitExpiry.limitExpiry) {
    const Timestamp = timestamp.Timestamp;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = Timestamp.internalBinaryWrite(
      limitExpiry.limitExpiry,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = Timestamp.internalBinaryWrite(
      limitExpiry.limitExpiry,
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
    onWrite(this.typeName, limitExpiry, tag);
  }
  return tag;
};
const items20 = [
  {
    no: 1,
    name: "limit_expiry",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
];
let tmp29 = new "binaryReadMap24"(
  "discord_protos.users.v1.RateLimitData",
  items20,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
let closure_36 = tmp29;
const MessageType23 = fn(1199).MessageType;
class FeatureLimits$Type extends MessageType23 {
  constructor() {
    obj = {
      no: 1,
      name: "map",
      kind: "map",
      K: 13,
      V: {
        kind: "message",
        T() {
          return closure_1_36;
        },
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.users.v1.FeatureLimits", items, new.target);
    return tmp1;
  }
}
const prototype23 = FeatureLimits$Type.prototype;
prototype23["create"] = function create(partialSettings) {
  obj = { map: {} };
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp3 = _slicedToArray(pos.tag(), 2);
      [tmp4, tmp5] = tmp3;
      if (1 === tmp4) {
        let binaryReadMap1Result = self.binaryReadMap1(obj.map, pos, readUnknownField);
      } else {
        let onRead = readUnknownField.readUnknownField;
        if ("throw" === onRead) {
          let tmp14 = globalThis;
          let _globalThis = globalThis;
          let _HermesInternal = HermesInternal;
          let str = ") for ";
          let str2 = " (wire type ";
          let str3 = "Unknown field ";
          let tmp17 = new.target;
          let tmp18 = new.target;
          let error = new Error("Unknown field " + tmp4 + " (wire type " + tmp5 + ") for " + self.typeName);
          throw error;
        } else {
          let skipResult = pos.skip(tmp5);
          if (false !== onRead) {
            if (true === onRead) {
              onRead = _mod1199.UnknownFieldHandler.onRead;
            }
            let onReadResult = onRead(self.typeName, obj, tmp4, tmp5, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj;
};
prototype23["binaryReadMap1"] = function binaryReadMap1(arg0, pos, arg2) {
  const sum = pos.pos + pos.uint32();
  obj = undefined;
  let num;
  if (pos.pos < sum) {
    while (true) {
      let tmp6 = _slicedToArray(pos.tag(), 2);
      [tmp7, r10020] = tmp6;
      let uint32Result = tmp3;
      if (1 === tmp7) {
        uint32Result = pos.uint32();
        let internalBinaryReadResult = tmp2;
      } else if (2 !== tmp7) {
        break;
      } else {
        internalBinaryReadResult = closure_36.internalBinaryRead(pos, pos.uint32(), arg2);
      }
      tmp2 = internalBinaryReadResult;
      tmp3 = uint32Result;
      obj = internalBinaryReadResult;
      num = uint32Result;
    }
    const _globalThis = globalThis;
    const error = new Error("unknown map entry field for field discord_protos.users.v1.FeatureLimits.map");
    throw error;
  }
  if (num == null) {
    num = 0;
  }
  if (obj == null) {
    obj = closure_36.create();
  }
  arg0[num] = obj;
};
prototype23["internalBinaryWrite"] = function internalBinaryWrite(arg0, tag, writeUnknownFields) {
  const keys = Object.keys(arg0.map);
  const iter = keys[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    let forkResult = tagResult.fork();
    let tagResult1 = forkResult.tag(1, _mod1199.WireType.Varint);
    let _parseInt = parseInt;
    let uint32Result = tagResult1.uint32(parseInt(nextResult));
    let tagResult2 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    let forkResult1 = tagResult2.fork();
    let internalBinaryWriteResult = closure_36.internalBinaryWrite(arg0.map[nextResult], tag, writeUnknownFields);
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
    onWrite(this.typeName, arg0, tag);
  }
  return tag;
};
const items21 = [
  {
    no: 1,
    name: "map",
    kind: "map",
    K: 13,
    V: {
      kind: "message",
      T() {
        return closure_1_36;
      },
    },
  },
];
const items201 = new items20(
  "discord_protos.users.v1.FeatureLimits",
  items21,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType24 = fn(1199).MessageType;
class SafetyFlag$Type extends MessageType24 {
  constructor() {
    obj = {
      no: 1,
      name: "flag_expiry",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    items = [];
    items[0] = obj;
    tmp1 = new tmp("discord_protos.users.v1.SafetyFlag", items, new.target);
    return tmp1;
  }
}
const prototype24 = SafetyFlag$Type.prototype;
prototype24["create"] = function create(partialSettings) {
  obj = {};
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let Timestamp = timestamp.Timestamp;
        obj.flagExpiry = Timestamp.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.flagExpiry);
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
prototype24["internalBinaryWrite"] = function internalBinaryWrite(flagExpiry, tag, writeUnknownFields) {
  if (flagExpiry.flagExpiry) {
    const Timestamp = timestamp.Timestamp;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = Timestamp.internalBinaryWrite(
      flagExpiry.flagExpiry,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = Timestamp.internalBinaryWrite(
      flagExpiry.flagExpiry,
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
    onWrite(this.typeName, flagExpiry, tag);
  }
  return tag;
};
const items22 = [
  {
    no: 1,
    name: "flag_expiry",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
];
const items202 = new items20(
  "discord_protos.users.v1.SafetyFlag",
  items22,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType25 = fn(1199).MessageType;
class LabEnrollment$Type extends MessageType25 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "enabled", kind: "scalar", T: 8 };
    tmp1 = new tmp("discord_protos.users.v1.LabEnrollment", items, new.target);
    return tmp1;
  }
}
const prototype25 = LabEnrollment$Type.prototype;
prototype25["create"] = function create(partialSettings) {
  obj = { enabled: false };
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.enabled = pos.bool();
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
prototype25["internalBinaryWrite"] = function internalBinaryWrite(enabled, tag, writeUnknownFields) {
  if (false !== enabled.enabled) {
    tag.tag(1, _mod1199.WireType.Varint).bool(enabled.enabled);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, enabled, tag);
  }
  return tag;
};
const items23 = [{ no: 1, name: "enabled", kind: "scalar", T: 8 }];
const items203 = new items20(
  "discord_protos.users.v1.LabEnrollment",
  items23,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType26 = fn(1199).MessageType;
class GuildShardingConfig$Type extends MessageType26 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "shards", kind: "scalar", repeat: 1, T: 5 };
    tmp1 = new tmp("discord_protos.users.v1.GuildShardingConfig", items, new.target);
    return tmp1;
  }
}
const prototype26 = GuildShardingConfig$Type.prototype;
prototype26["create"] = function create(partialSettings) {
  obj = { shards: [] };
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
  obj = arg3;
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
              let shards = obj.shards;
              let arr = shards.push(pos.int32());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let shards1 = obj.shards;
          let arr2 = shards1.push(pos.int32());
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
prototype26["internalBinaryWrite"] = function internalBinaryWrite(shards, tag, writeUnknownFields) {
  let length;
  if (shards.shards.length) {
    tag.tag(1, _mod1199.WireType.LengthDelimited).fork();
    let num2 = 0;
    if (0 < shards.shards.length) {
      do {
        let int32Result = tag.int32(shards.shards[num2]);
        num2 = num2 + 1;
        length = shards.shards.length;
      } while (num2 < length);
    }
    const joined = tag.join();
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, shards, tag);
  }
  return tag;
};
const items24 = [{ no: 1, name: "shards", kind: "scalar", repeat: 1, T: 5 }];
const items231 = new items23(
  "discord_protos.users.v1.GuildShardingConfig",
  items24,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType27 = fn(1199).MessageType;
class QuestMetadata$Type extends MessageType27 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "quests_completed", kind: "scalar", T: 13 };
    tmp1 = new tmp("discord_protos.users.v1.QuestMetadata", items, new.target);
    return tmp1;
  }
}
const prototype27 = QuestMetadata$Type.prototype;
prototype27["create"] = function create(partialSettings) {
  obj = { questsCompleted: 0 };
  const _Object = Object;
  _Object.defineProperty(obj, _mod1199.MESSAGE_TYPE, { enumerable: false, value: this });
  if (undefined !== partialSettings) {
    const result = _mod1199.reflectionMergePartial(this, obj, partialSettings);
    const tmpResult = _mod1199;
  }
  return obj;
};
prototype27["internalBinaryRead"] = function internalBinaryRead(pos, arg1, readUnknownField, arg3) {
  const self = this;
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.questsCompleted = pos.uint32();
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
prototype27["internalBinaryWrite"] = function internalBinaryWrite(questsCompleted, tag, writeUnknownFields) {
  if (0 !== questsCompleted.questsCompleted) {
    tag.tag(1, _mod1199.WireType.Varint).uint32(questsCompleted.questsCompleted);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, questsCompleted, tag);
  }
  return tag;
};
const items25 = [{ no: 1, name: "quests_completed", kind: "scalar", T: 13 }];
const guildShardingConfigType = new GuildShardingConfig$Type(
  "discord_protos.users.v1.QuestMetadata",
  items25,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType28 = fn(1199).MessageType;
class PremiumState$Type extends MessageType28 {
  constructor() {
    obj = {
      no: 1,
      name: "premium_source",
      kind: "enum",
      T() {
        items = ["discord_protos.users.v1.PremiumSource", obj17, "PREMIUM_SOURCE_"];
        return items;
      },
    };
    items = [, , ,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "premium_subscription_type",
      kind: "enum",
      T() {
        items = ["discord_protos.users.v1.PremiumSubscriptionType", obj18, "PREMIUM_SUBSCRIPTION_TYPE_"];
        return items;
      },
    };
    obj1 = { no: 3, name: "premium_subscription_group_role", kind: "enum", T: null };
    class T {
      constructor() {
        items = ["discord_protos.users.v1.PremiumSubscriptionGroupRole"];
        items[1] = closure_1_16;
        items[2] = "PREMIUM_SUBSCRIPTION_GROUP_ROLE_";
        return items;
      }
    }
    obj1.T = T;
    items[2] = obj1;
    items[3] = {
      no: 4,
      name: "premium_trial_ends_at",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    tmp1 = new tmp("discord_protos.users.v1.PremiumState", items, T);
    return tmp1;
  }
}
const prototype28 = PremiumState$Type.prototype;
prototype28["create"] = function create(partialSettings) {
  obj = { premiumSource: 0, premiumSubscriptionType: 0, premiumSubscriptionGroupRole: 0 };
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.premiumSource = pos.int32();
      } else if (2 === tmp5) {
        obj.premiumSubscriptionType = pos.int32();
      } else if (3 === tmp5) {
        obj.premiumSubscriptionGroupRole = pos.int32();
      } else if (4 === tmp5) {
        let Timestamp = timestamp.Timestamp;
        obj.premiumTrialEndsAt = Timestamp.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj.premiumTrialEndsAt,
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
prototype28["internalBinaryWrite"] = function internalBinaryWrite(premiumSource, tag, writeUnknownFields) {
  if (0 !== premiumSource.premiumSource) {
    tag.tag(1, _mod1199.WireType.Varint).int32(premiumSource.premiumSource);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  if (0 !== premiumSource.premiumSubscriptionType) {
    tag.tag(2, _mod1199.WireType.Varint).int32(premiumSource.premiumSubscriptionType);
    const tagResult1 = tag.tag(2, _mod1199.WireType.Varint);
  }
  if (0 !== premiumSource.premiumSubscriptionGroupRole) {
    tag.tag(3, _mod1199.WireType.Varint).int32(premiumSource.premiumSubscriptionGroupRole);
    const tagResult2 = tag.tag(3, _mod1199.WireType.Varint);
  }
  if (premiumSource.premiumTrialEndsAt) {
    const Timestamp = timestamp.Timestamp;
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined = Timestamp.internalBinaryWrite(
      premiumSource.premiumTrialEndsAt,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = Timestamp.internalBinaryWrite(
      premiumSource.premiumTrialEndsAt,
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
    onWrite(this.typeName, premiumSource, tag);
  }
  return tag;
};
const items26 = [
  {
    no: 1,
    name: "premium_source",
    kind: "enum",
    T() {
      items = ["discord_protos.users.v1.PremiumSource", obj17, "PREMIUM_SOURCE_"];
      return items;
    },
  },
  {
    no: 2,
    name: "premium_subscription_type",
    kind: "enum",
    T() {
      items = ["discord_protos.users.v1.PremiumSubscriptionType", obj18, "PREMIUM_SUBSCRIPTION_TYPE_"];
      return items;
    },
  },
  {
    no: 3,
    name: "premium_subscription_group_role",
    kind: "enum",
    T() {
      items = ["discord_protos.users.v1.PremiumSubscriptionGroupRole", obj19, "PREMIUM_SUBSCRIPTION_GROUP_ROLE_"];
      return items;
    },
  },
  {
    no: 4,
    name: "premium_trial_ends_at",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
];
const guildShardingConfigType1 = new GuildShardingConfig$Type(
  "discord_protos.users.v1.PremiumState",
  items26,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType29 = fn(1199).MessageType;
class StoreCountry$Type extends MessageType29 {
  constructor() {
    items = [,];
    items[0] = { no: 1, name: "country", kind: "scalar", T: 9 };
    items[1] = {
      no: 2,
      name: "set_at",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    tmp1 = new tmp("discord_protos.users.v1.StoreCountry", items, new.target);
    return tmp1;
  }
}
const prototype29 = StoreCountry$Type.prototype;
prototype29["create"] = function create(partialSettings) {
  obj = { country: "" };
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.country = pos.string();
      } else if (2 === tmp5) {
        let Timestamp = timestamp.Timestamp;
        obj.setAt = Timestamp.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.setAt);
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
prototype29["internalBinaryWrite"] = function internalBinaryWrite(country, tag, writeUnknownFields) {
  if ("" !== country.country) {
    tag.tag(1, _mod1199.WireType.LengthDelimited).string(country.country);
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
  }
  if (country.setAt) {
    const Timestamp = timestamp.Timestamp;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined = Timestamp.internalBinaryWrite(
      country.setAt,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = Timestamp.internalBinaryWrite(
      country.setAt,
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
    onWrite(this.typeName, country, tag);
  }
  return tag;
};
const items27 = [
  { no: 1, name: "country", kind: "scalar", T: 9 },
  {
    no: 2,
    name: "set_at",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
];
const guildShardingConfigType2 = new GuildShardingConfig$Type(
  "discord_protos.users.v1.StoreCountry",
  items27,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType30 = fn(1199).MessageType;
class PerkConfig$Type extends MessageType30 {
  constructor() {
    obj = {
      no: 1,
      name: "source",
      kind: "enum",
      repeat: 1,
      T() {
        items = ["discord_protos.users.v1.PerkSource", obj21];
        return items;
      },
    };
    items = [, , , , , ,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "increased_file_upload_size",
      kind: "message",
      oneof: "kind",
      T() {
        return guildShardingConfigType4;
      },
    };
    items[2] = {
      no: 3,
      name: "increased_guild_limit",
      kind: "message",
      oneof: "kind",
      T() {
        return guildShardingConfigType5;
      },
    };
    items[3] = {
      no: 4,
      name: "display_name_styles",
      kind: "message",
      oneof: "kind",
      T() {
        return guildShardingConfigType6;
      },
    };
    items[4] = {
      no: 5,
      name: "client_themes",
      kind: "message",
      oneof: "kind",
      T() {
        return guildShardingConfigType7;
      },
    };
    obj1 = { no: 6, name: "app_icons", kind: "message", oneof: "kind", T: null };
    class T {
      constructor() {
        return closure_1_48;
      }
    }
    obj1.T = T;
    items[5] = obj1;
    items[6] = {
      no: 7,
      name: "cloud_clips",
      kind: "message",
      oneof: "kind",
      T() {
        return guildShardingConfigType9;
      },
    };
    tmp1 = new tmp("discord_protos.users.v1.PerkConfig", items, T);
    return tmp1;
  }
}
const prototype30 = PerkConfig$Type.prototype;
prototype30["create"] = function create(partialSettings) {
  obj = { source: [], kind: { oneofKind: "fileFinishedImporting" } };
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
  obj2 = arg3;
  if (arg3 == null) {
    obj2 = self.create();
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
              let source = obj2.source;
              let arr = source.push(pos.int32());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let source1 = obj2.source;
          let arr2 = source1.push(pos.int32());
        }
      } else if (2 === tmp5) {
        obj3 = { oneofKind: "increasedFileUploadSize", increasedFileUploadSize: null };
        obj3.increasedFileUploadSize = guildShardingConfigType4.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj2.kind.increasedFileUploadSize,
        );
        obj2.kind = obj3;
      } else if (3 === tmp5) {
        obj4 = { oneofKind: "increasedGuildLimit", increasedGuildLimit: null };
        obj4.increasedGuildLimit = guildShardingConfigType5.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj2.kind.increasedGuildLimit,
        );
        obj2.kind = obj4;
      } else if (4 === tmp5) {
        obj5 = { oneofKind: "displayNameStyles", displayNameStyles: null };
        obj5.displayNameStyles = guildShardingConfigType6.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj2.kind.displayNameStyles,
        );
        obj2.kind = obj5;
      } else if (5 === tmp5) {
        let obj6 = { oneofKind: "clientThemes", clientThemes: null };
        obj6.clientThemes = guildShardingConfigType7.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj2.kind.clientThemes,
        );
        obj2.kind = obj6;
      } else if (6 === tmp5) {
        obj12 = { oneofKind: "appIcons", appIcons: null };
        obj12.appIcons = guildShardingConfigType8.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj2.kind.appIcons,
        );
        obj2.kind = obj12;
      } else if (7 === tmp5) {
        let kind = { oneofKind: "cloudClips", cloudClips: null };
        kind.cloudClips = guildShardingConfigType9.internalBinaryRead(
          pos,
          pos.uint32(),
          readUnknownField,
          obj2.kind.cloudClips,
        );
        obj2.kind = kind;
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
            let onReadResult = onRead(self.typeName, obj2, tmp5, tmp6, skipResult);
          }
        }
      }
    } while (pos.pos < sum);
  }
  return obj2;
};
prototype30["internalBinaryWrite"] = function internalBinaryWrite(source, tag, writeUnknownFields) {
  let length;
  if (source.source.length) {
    tag.tag(1, _mod1199.WireType.LengthDelimited).fork();
    let num2 = 0;
    if (0 < source.source.length) {
      do {
        let int32Result = tag.int32(source.source[num2]);
        num2 = num2 + 1;
        length = source.source.length;
      } while (num2 < length);
    }
    const joined = tag.join();
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
  }
  if ("increasedFileUploadSize" === source.kind.oneofKind) {
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined1 = guildShardingConfigType4
      .internalBinaryWrite(
        source.kind.increasedFileUploadSize,
        tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult = guildShardingConfigType4.internalBinaryWrite(
      source.kind.increasedFileUploadSize,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("increasedGuildLimit" === source.kind.oneofKind) {
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined2 = guildShardingConfigType5
      .internalBinaryWrite(
        source.kind.increasedGuildLimit,
        tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult1 = guildShardingConfigType5.internalBinaryWrite(
      source.kind.increasedGuildLimit,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("displayNameStyles" === source.kind.oneofKind) {
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined3 = guildShardingConfigType6
      .internalBinaryWrite(
        source.kind.displayNameStyles,
        tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult2 = guildShardingConfigType6.internalBinaryWrite(
      source.kind.displayNameStyles,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("clientThemes" === source.kind.oneofKind) {
    const tagResult4 = tag.tag(5, _mod1199.WireType.LengthDelimited);
    const joined4 = guildShardingConfigType7
      .internalBinaryWrite(
        source.kind.clientThemes,
        tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult3 = guildShardingConfigType7.internalBinaryWrite(
      source.kind.clientThemes,
      tag.tag(5, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("appIcons" === source.kind.oneofKind) {
    const tagResult5 = tag.tag(6, _mod1199.WireType.LengthDelimited);
    const joined5 = guildShardingConfigType8
      .internalBinaryWrite(
        source.kind.appIcons,
        tag.tag(6, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult4 = guildShardingConfigType8.internalBinaryWrite(
      source.kind.appIcons,
      tag.tag(6, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if ("cloudClips" === source.kind.oneofKind) {
    const tagResult6 = tag.tag(7, _mod1199.WireType.LengthDelimited);
    const joined6 = guildShardingConfigType9
      .internalBinaryWrite(
        source.kind.cloudClips,
        tag.tag(7, _mod1199.WireType.LengthDelimited).fork(),
        writeUnknownFields,
      )
      .join();
    const internalBinaryWriteResult5 = guildShardingConfigType9.internalBinaryWrite(
      source.kind.cloudClips,
      tag.tag(7, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, source, tag);
  }
  return tag;
};
const items28 = [
  {
    no: 1,
    name: "source",
    kind: "enum",
    repeat: 1,
    T() {
      items = ["discord_protos.users.v1.PerkSource", obj21];
      return items;
    },
  },
  {
    no: 2,
    name: "increased_file_upload_size",
    kind: "message",
    oneof: "kind",
    T() {
      return guildShardingConfigType4;
    },
  },
  {
    no: 3,
    name: "increased_guild_limit",
    kind: "message",
    oneof: "kind",
    T() {
      return guildShardingConfigType5;
    },
  },
  {
    no: 4,
    name: "display_name_styles",
    kind: "message",
    oneof: "kind",
    T() {
      return guildShardingConfigType6;
    },
  },
  {
    no: 5,
    name: "client_themes",
    kind: "message",
    oneof: "kind",
    T() {
      return guildShardingConfigType7;
    },
  },
  {
    no: 6,
    name: "app_icons",
    kind: "message",
    oneof: "kind",
    T() {
      return guildShardingConfigType8;
    },
  },
  {
    no: 7,
    name: "cloud_clips",
    kind: "message",
    oneof: "kind",
    T() {
      return guildShardingConfigType9;
    },
  },
];
const guildShardingConfigType3 = new GuildShardingConfig$Type(
  "discord_protos.users.v1.PerkConfig",
  items28,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType31 = fn(1199).MessageType;
class PerkConfigIncreasedFileUploadSize$Type extends MessageType31 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "max_size", kind: "scalar", T: 4 };
    tmp1 = new tmp("discord_protos.users.v1.PerkConfigIncreasedFileUploadSize", items, new.target);
    return tmp1;
  }
}
const prototype31 = PerkConfigIncreasedFileUploadSize$Type.prototype;
prototype31["create"] = function create(partialSettings) {
  obj = { maxSize: "0" };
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
  obj = arg3;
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
        obj.maxSize = str4.toString();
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
prototype31["internalBinaryWrite"] = function internalBinaryWrite(maxSize, tag, writeUnknownFields) {
  if ("0" !== maxSize.maxSize) {
    tag.tag(1, _mod1199.WireType.Varint).uint64(maxSize.maxSize);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, maxSize, tag);
  }
  return tag;
};
const items29 = [{ no: 1, name: "max_size", kind: "scalar", T: 4 }];
const guildShardingConfigType4 = new GuildShardingConfig$Type(
  "discord_protos.users.v1.PerkConfigIncreasedFileUploadSize",
  items29,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType32 = fn(1199).MessageType;
class PerkConfigIncreasedGuildLimit$Type extends MessageType32 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "max_guilds", kind: "scalar", T: 13 };
    tmp1 = new tmp("discord_protos.users.v1.PerkConfigIncreasedGuildLimit", items, new.target);
    return tmp1;
  }
}
const prototype32 = PerkConfigIncreasedGuildLimit$Type.prototype;
prototype32["create"] = function create(partialSettings) {
  obj = { maxGuilds: 0 };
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.maxGuilds = pos.uint32();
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
prototype32["internalBinaryWrite"] = function internalBinaryWrite(maxGuilds, tag, writeUnknownFields) {
  if (0 !== maxGuilds.maxGuilds) {
    tag.tag(1, _mod1199.WireType.Varint).uint32(maxGuilds.maxGuilds);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, maxGuilds, tag);
  }
  return tag;
};
const items30 = [{ no: 1, name: "max_guilds", kind: "scalar", T: 13 }];
const guildShardingConfigType5 = new GuildShardingConfig$Type(
  "discord_protos.users.v1.PerkConfigIncreasedGuildLimit",
  items30,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType33 = fn(1199).MessageType;
class PerkConfigDisplayNameStyles$Type extends MessageType33 {
  constructor() {
    items = [,];
    items[0] = { no: 1, name: "is_restricted_to_allowed_options", kind: "scalar", T: 8 };
    items[1] = {
      no: 2,
      name: "allowed_styles",
      kind: "message",
      repeat: 1,
      T() {
        return mediumUserType2;
      },
    };
    tmp1 = new tmp("discord_protos.users.v1.PerkConfigDisplayNameStyles", items, new.target);
    return tmp1;
  }
}
const prototype33 = PerkConfigDisplayNameStyles$Type.prototype;
prototype33["create"] = function create(partialSettings) {
  obj = { isRestrictedToAllowedOptions: false, allowedStyles: [] };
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.isRestrictedToAllowedOptions = pos.bool();
      } else if (2 === tmp5) {
        let allowedStyles = obj.allowedStyles;
        let arr = allowedStyles.push(mediumUserType2.internalBinaryRead(pos, pos.uint32(), readUnknownField));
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
prototype33["internalBinaryWrite"] = function internalBinaryWrite(
  isRestrictedToAllowedOptions,
  tag,
  writeUnknownFields,
) {
  let length;
  if (false !== isRestrictedToAllowedOptions.isRestrictedToAllowedOptions) {
    tag.tag(1, _mod1199.WireType.Varint).bool(isRestrictedToAllowedOptions.isRestrictedToAllowedOptions);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  let num2 = 0;
  if (0 < isRestrictedToAllowedOptions.allowedStyles.length) {
    do {
      let tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
      let internalBinaryWriteResult = mediumUserType2.internalBinaryWrite(
        isRestrictedToAllowedOptions.allowedStyles[num2],
        tagResult1.fork(),
        writeUnknownFields,
      );
      let joined = internalBinaryWriteResult.join();
      num2 = num2 + 1;
      length = isRestrictedToAllowedOptions.allowedStyles.length;
    } while (num2 < length);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, isRestrictedToAllowedOptions, tag);
  }
  return tag;
};
const items31 = [
  { no: 1, name: "is_restricted_to_allowed_options", kind: "scalar", T: 8 },
  {
    no: 2,
    name: "allowed_styles",
    kind: "message",
    repeat: 1,
    T() {
      return mediumUserType2;
    },
  },
];
const guildShardingConfigType6 = new GuildShardingConfig$Type(
  "discord_protos.users.v1.PerkConfigDisplayNameStyles",
  items31,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType34 = fn(1199).MessageType;
class PerkConfigClientThemes$Type extends MessageType34 {
  constructor() {
    items = [,];
    items[0] = { no: 1, name: "is_restricted_to_allowed_options", kind: "scalar", T: 8 };
    items[1] = { no: 2, name: "allowed_preset_ids", kind: "scalar", repeat: 1, T: 13 };
    tmp1 = new tmp("discord_protos.users.v1.PerkConfigClientThemes", items, new.target);
    return tmp1;
  }
}
const prototype34 = PerkConfigClientThemes$Type.prototype;
prototype34["create"] = function create(partialSettings) {
  obj = { isRestrictedToAllowedOptions: false, allowedPresetIds: [] };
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.isRestrictedToAllowedOptions = pos.bool();
      } else if (2 === tmp5) {
        if (tmp6 === _mod1199.WireType.LengthDelimited) {
          let sum1 = pos.int32() + pos.pos;
          if (pos.pos < sum1) {
            do {
              let allowedPresetIds = obj.allowedPresetIds;
              let arr = allowedPresetIds.push(pos.uint32());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let allowedPresetIds1 = obj.allowedPresetIds;
          let arr2 = allowedPresetIds1.push(pos.uint32());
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
prototype34["internalBinaryWrite"] = function internalBinaryWrite(
  isRestrictedToAllowedOptions,
  tag,
  writeUnknownFields,
) {
  let length;
  if (false !== isRestrictedToAllowedOptions.isRestrictedToAllowedOptions) {
    tag.tag(1, _mod1199.WireType.Varint).bool(isRestrictedToAllowedOptions.isRestrictedToAllowedOptions);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  if (isRestrictedToAllowedOptions.allowedPresetIds.length) {
    tag.tag(2, _mod1199.WireType.LengthDelimited).fork();
    let num3 = 0;
    if (0 < isRestrictedToAllowedOptions.allowedPresetIds.length) {
      do {
        let uint32Result = tag.uint32(isRestrictedToAllowedOptions.allowedPresetIds[num3]);
        num3 = num3 + 1;
        length = isRestrictedToAllowedOptions.allowedPresetIds.length;
      } while (num3 < length);
    }
    const joined = tag.join();
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, isRestrictedToAllowedOptions, tag);
  }
  return tag;
};
const items32 = [
  { no: 1, name: "is_restricted_to_allowed_options", kind: "scalar", T: 8 },
  { no: 2, name: "allowed_preset_ids", kind: "scalar", repeat: 1, T: 13 },
];
const guildShardingConfigType7 = new GuildShardingConfig$Type(
  "discord_protos.users.v1.PerkConfigClientThemes",
  items32,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType35 = fn(1199).MessageType;
class PerkConfigAppIcons$Type extends MessageType35 {
  constructor() {
    items = [,];
    items[0] = { no: 1, name: "is_restricted_to_allowed_options", kind: "scalar", T: 8 };
    items[1] = { no: 2, name: "allowed_icon_ids", kind: "scalar", repeat: 2, T: 9 };
    tmp1 = new tmp("discord_protos.users.v1.PerkConfigAppIcons", items, new.target);
    return tmp1;
  }
}
const prototype35 = PerkConfigAppIcons$Type.prototype;
prototype35["create"] = function create(partialSettings) {
  obj = { isRestrictedToAllowedOptions: false, allowedIconIds: [] };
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.isRestrictedToAllowedOptions = pos.bool();
      } else if (2 === tmp5) {
        let allowedIconIds = obj.allowedIconIds;
        let arr = allowedIconIds.push(pos.string());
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
prototype35["internalBinaryWrite"] = function internalBinaryWrite(
  isRestrictedToAllowedOptions,
  tag,
  writeUnknownFields,
) {
  let length;
  if (false !== isRestrictedToAllowedOptions.isRestrictedToAllowedOptions) {
    tag.tag(1, _mod1199.WireType.Varint).bool(isRestrictedToAllowedOptions.isRestrictedToAllowedOptions);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  let num2 = 0;
  if (0 < isRestrictedToAllowedOptions.allowedIconIds.length) {
    do {
      let tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
      let stringResult = tagResult1.string(isRestrictedToAllowedOptions.allowedIconIds[num2]);
      num2 = num2 + 1;
      length = isRestrictedToAllowedOptions.allowedIconIds.length;
    } while (num2 < length);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, isRestrictedToAllowedOptions, tag);
  }
  return tag;
};
const items33 = [
  { no: 1, name: "is_restricted_to_allowed_options", kind: "scalar", T: 8 },
  { no: 2, name: "allowed_icon_ids", kind: "scalar", repeat: 2, T: 9 },
];
const guildShardingConfigType8 = new GuildShardingConfig$Type(
  "discord_protos.users.v1.PerkConfigAppIcons",
  items33,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType36 = fn(1199).MessageType;
class PerkConfigCloudClips$Type extends MessageType36 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "quota_bytes", kind: "scalar", T: 4 };
    tmp1 = new tmp("discord_protos.users.v1.PerkConfigCloudClips", items, new.target);
    return tmp1;
  }
}
const prototype36 = PerkConfigCloudClips$Type.prototype;
prototype36["create"] = function create(partialSettings) {
  obj = { quotaBytes: "0" };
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
  obj = arg3;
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
        obj.quotaBytes = str4.toString();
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
prototype36["internalBinaryWrite"] = function internalBinaryWrite(quotaBytes, tag, writeUnknownFields) {
  if ("0" !== quotaBytes.quotaBytes) {
    tag.tag(1, _mod1199.WireType.Varint).uint64(quotaBytes.quotaBytes);
    const tagResult = tag.tag(1, _mod1199.WireType.Varint);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, quotaBytes, tag);
  }
  return tag;
};
const items34 = [{ no: 1, name: "quota_bytes", kind: "scalar", T: 4 }];
const guildShardingConfigType9 = new GuildShardingConfig$Type(
  "discord_protos.users.v1.PerkConfigCloudClips",
  items34,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  tmp3,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType37 = fn(1199).MessageType;
class Perks$Type extends MessageType37 {
  constructor() {
    items = [, , ,];
    items[0] = { no: 1, name: "active_perks_bitmask", kind: "scalar", repeat: 1, T: 4 };
    obj = { no: 2, name: "config_by_perk", kind: "map", K: 13, V: null };
    obj1 = { kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_43;
      }
    }
    obj1.T = T;
    obj.V = obj1;
    items[1] = obj;
    items[2] = { no: 3, name: "rules_version", kind: "scalar", T: 13 };
    items[3] = {
      no: 4,
      name: "updated_at",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    tmp1 = new tmp("discord_protos.users.v1.Perks", items, T);
    return tmp1;
  }
}
const prototype37 = Perks$Type.prototype;
prototype37["create"] = function create(partialSettings) {
  obj = { activePerksBitmask: [], configByPerk: {}, rulesVersion: 0 };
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
  obj = arg3;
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
              let activePerksBitmask = obj.activePerksBitmask;
              let str5 = pos.uint64();
              let arr = activePerksBitmask.push(str5.toString());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let activePerksBitmask1 = obj.activePerksBitmask;
          let str4 = pos.uint64();
          let arr2 = activePerksBitmask1.push(str4.toString());
        }
      } else if (2 === tmp5) {
        let binaryReadMap2Result = self.binaryReadMap2(obj.configByPerk, pos, readUnknownField);
      } else if (3 === tmp5) {
        obj.rulesVersion = pos.uint32();
      } else if (4 === tmp5) {
        let Timestamp = timestamp.Timestamp;
        obj.updatedAt = Timestamp.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.updatedAt);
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
prototype37["binaryReadMap2"] = function binaryReadMap2(arg0, pos, arg2) {
  const sum = pos.pos + pos.uint32();
  obj = undefined;
  let num;
  if (pos.pos < sum) {
    while (true) {
      let tmp6 = _slicedToArray(pos.tag(), 2);
      [tmp7, r10020] = tmp6;
      let uint32Result = tmp3;
      if (1 === tmp7) {
        uint32Result = pos.uint32();
        let internalBinaryReadResult = tmp2;
      } else if (2 !== tmp7) {
        break;
      } else {
        internalBinaryReadResult = guildShardingConfigType3.internalBinaryRead(pos, pos.uint32(), arg2);
      }
      tmp2 = internalBinaryReadResult;
      tmp3 = uint32Result;
      obj = internalBinaryReadResult;
      num = uint32Result;
    }
    const _globalThis = globalThis;
    const error = new Error("unknown map entry field for field discord_protos.users.v1.Perks.config_by_perk");
    throw error;
  }
  if (num == null) {
    num = 0;
  }
  if (obj == null) {
    obj = guildShardingConfigType3.create();
  }
  arg0[num] = obj;
};
prototype37["internalBinaryWrite"] = function internalBinaryWrite(activePerksBitmask, tag, writeUnknownFields) {
  let length;
  if (activePerksBitmask.activePerksBitmask.length) {
    tag.tag(1, _mod1199.WireType.LengthDelimited).fork();
    let num2 = 0;
    if (0 < activePerksBitmask.activePerksBitmask.length) {
      do {
        let uint64Result = tag.uint64(activePerksBitmask.activePerksBitmask[num2]);
        num2 = num2 + 1;
        length = activePerksBitmask.activePerksBitmask.length;
      } while (num2 < length);
    }
    const joined = tag.join();
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
  }
  const keys = Object.keys(activePerksBitmask.configByPerk);
  const iter = keys[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    let forkResult1 = tagResult1.fork();
    let tagResult2 = forkResult1.tag(1, _mod1199.WireType.Varint);
    let _parseInt = parseInt;
    let uint32Result = tagResult2.uint32(parseInt(nextResult));
    let tagResult3 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    let forkResult2 = tagResult3.fork();
    let internalBinaryWriteResult = guildShardingConfigType3.internalBinaryWrite(
      activePerksBitmask.configByPerk[nextResult],
      tag,
      writeUnknownFields,
    );
    let joined1 = tag.join();
    let joined2 = joined1.join();
    continue;
  }
  if (0 !== activePerksBitmask.rulesVersion) {
    tag.tag(3, _mod1199.WireType.Varint).uint32(activePerksBitmask.rulesVersion);
    const tagResult4 = tag.tag(3, _mod1199.WireType.Varint);
  }
  if (activePerksBitmask.updatedAt) {
    const Timestamp = timestamp.Timestamp;
    const tagResult5 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined3 = Timestamp.internalBinaryWrite(
      activePerksBitmask.updatedAt,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = Timestamp.internalBinaryWrite(
      activePerksBitmask.updatedAt,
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
    onWrite(this.typeName, activePerksBitmask, tag);
  }
  return tag;
};
const items35 = [{ no: 1, name: "active_perks_bitmask", kind: "scalar", repeat: 1, T: 4 }, , ,];
const obj39 = { no: 2, name: "config_by_perk", kind: "map", K: 13, V: null };
const obj40 = { kind: "message", T: null };
class T {
  constructor() {
    return closure_1_43;
  }
}
obj40.T = T;
obj39.V = obj40;
items35[1] = obj39;
items35[2] = { no: 3, name: "rules_version", kind: "scalar", T: 13 };
items35[3] = {
  no: 4,
  name: "updated_at",
  kind: "message",
  T() {
    return require("timestamp").Timestamp;
  },
};
const items341 = new items34(
  "discord_protos.users.v1.Perks",
  items35,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  T,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
);
const MessageType38 = fn(1199).MessageType;
class UserCountryData$Type extends MessageType38 {
  constructor() {
    items = [, , , , , , ,];
    items[0] = { no: 1, name: "calculated_country", kind: "scalar", T: 9 };
    items[1] = {
      no: 2,
      name: "last_calculated_at",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    obj = { no: 3, name: "country_override", kind: "message", T: null };
    class T {
      constructor() {
        return closure_1_0(closure_1_1[2]).StringValue;
      }
    }
    obj.T = T;
    items[2] = obj;
    items[3] = {
      no: 4,
      name: "override_set_at",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    items[4] = { no: 5, name: "country_scores", kind: "map", K: 9, V: { kind: "scalar", T: 2 } };
    items[5] = { no: 6, name: "calculated_subdivision", kind: "scalar", T: 9 };
    items[6] = { no: 7, name: "subdivision_override", kind: "scalar", T: 9 };
    items[7] = { no: 8, name: "subdivision_scores", kind: "map", K: 9, V: { kind: "scalar", T: 2 } };
    tmp1 = new tmp("discord_protos.users.v1.UserCountryData", items, T);
    return tmp1;
  }
}
const prototype38 = UserCountryData$Type.prototype;
prototype38["create"] = function create(partialSettings) {
  obj = {
    calculatedCountry: "",
    countryScores: {},
    calculatedSubdivision: "",
    subdivisionOverride: "",
    subdivisionScores: {},
  };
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        obj.calculatedCountry = pos.string();
      } else if (2 === tmp5) {
        let Timestamp2 = timestamp.Timestamp;
        obj.lastCalculatedAt = Timestamp2.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.lastCalculatedAt);
      } else if (3 === tmp5) {
        let StringValue = wrappers.StringValue;
        obj.countryOverride = StringValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.countryOverride);
      } else if (4 === tmp5) {
        let Timestamp = timestamp.Timestamp;
        obj.overrideSetAt = Timestamp.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.overrideSetAt);
      } else if (5 === tmp5) {
        let binaryReadMap5Result = self.binaryReadMap5(obj.countryScores, pos, readUnknownField);
      } else if (6 === tmp5) {
        obj.calculatedSubdivision = pos.string();
      } else if (7 === tmp5) {
        obj.subdivisionOverride = pos.string();
      } else if (8 === tmp5) {
        let binaryReadMap8Result = self.binaryReadMap8(obj.subdivisionScores, pos, readUnknownField);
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
prototype38["binaryReadMap5"] = function binaryReadMap5(countryScores, pos) {
  const sum = pos.pos + pos.uint32();
  let num;
  let str;
  if (pos.pos < sum) {
    while (true) {
      let tmp5 = _slicedToArray(pos.tag(), 2);
      [tmp6, r10019] = tmp5;
      let stringResult = tmp3;
      if (1 === tmp6) {
        stringResult = pos.string();
        let floatResult = tmp2;
      } else if (2 !== tmp6) {
        break;
      } else {
        floatResult = pos.float();
      }
      tmp2 = floatResult;
      tmp3 = stringResult;
      num = floatResult;
      str = stringResult;
    }
    const _globalThis = globalThis;
    const error = new Error("unknown map entry field for field discord_protos.users.v1.UserCountryData.country_scores");
    throw error;
  }
  if (str == null) {
    str = "";
  }
  if (num == null) {
    num = 0;
  }
  countryScores[str] = num;
};
prototype38["binaryReadMap8"] = function binaryReadMap8(subdivisionScores, pos) {
  const sum = pos.pos + pos.uint32();
  let num;
  let str;
  if (pos.pos < sum) {
    while (true) {
      let tmp5 = _slicedToArray(pos.tag(), 2);
      [tmp6, r10019] = tmp5;
      let stringResult = tmp3;
      if (1 === tmp6) {
        stringResult = pos.string();
        let floatResult = tmp2;
      } else if (2 !== tmp6) {
        break;
      } else {
        floatResult = pos.float();
      }
      tmp2 = floatResult;
      tmp3 = stringResult;
      num = floatResult;
      str = stringResult;
    }
    const _globalThis = globalThis;
    const error = new Error(
      "unknown map entry field for field discord_protos.users.v1.UserCountryData.subdivision_scores",
    );
    throw error;
  }
  if (str == null) {
    str = "";
  }
  if (num == null) {
    num = 0;
  }
  subdivisionScores[str] = num;
};
prototype38["internalBinaryWrite"] = function internalBinaryWrite(calculatedCountry, tag, writeUnknownFields) {
  if ("" !== calculatedCountry.calculatedCountry) {
    tag.tag(1, _mod1199.WireType.LengthDelimited).string(calculatedCountry.calculatedCountry);
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
  }
  if (calculatedCountry.lastCalculatedAt) {
    const Timestamp = timestamp.Timestamp;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined = Timestamp.internalBinaryWrite(
      calculatedCountry.lastCalculatedAt,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = Timestamp.internalBinaryWrite(
      calculatedCountry.lastCalculatedAt,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (calculatedCountry.countryOverride) {
    const StringValue = wrappers.StringValue;
    const tagResult2 = tag.tag(3, _mod1199.WireType.LengthDelimited);
    const joined1 = StringValue.internalBinaryWrite(
      calculatedCountry.countryOverride,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = StringValue.internalBinaryWrite(
      calculatedCountry.countryOverride,
      tag.tag(3, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (calculatedCountry.overrideSetAt) {
    const Timestamp2 = timestamp.Timestamp;
    const tagResult3 = tag.tag(4, _mod1199.WireType.LengthDelimited);
    const joined2 = Timestamp2.internalBinaryWrite(
      calculatedCountry.overrideSetAt,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult2 = Timestamp2.internalBinaryWrite(
      calculatedCountry.overrideSetAt,
      tag.tag(4, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  const keys = Object.keys(calculatedCountry.countryScores);
  const iter = keys[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tagResult4 = tag.tag(5, _mod1199.WireType.LengthDelimited);
    let forkResult = tagResult4.fork();
    let tagResult5 = forkResult.tag(1, _mod1199.WireType.LengthDelimited);
    let stringResult1 = tagResult5.string(nextResult);
    let tagResult6 = stringResult1.tag(2, _mod1199.WireType.Bit32);
    let floatResult = tagResult6.float(calculatedCountry.countryScores[nextResult]);
    let joined3 = floatResult.join();
    continue;
  }
  if ("" !== calculatedCountry.calculatedSubdivision) {
    tag.tag(6, _mod1199.WireType.LengthDelimited).string(calculatedCountry.calculatedSubdivision);
    const tagResult7 = tag.tag(6, _mod1199.WireType.LengthDelimited);
  }
  if ("" !== calculatedCountry.subdivisionOverride) {
    tag.tag(7, _mod1199.WireType.LengthDelimited).string(calculatedCountry.subdivisionOverride);
    const tagResult8 = tag.tag(7, _mod1199.WireType.LengthDelimited);
  }
  const keys1 = Object.keys(calculatedCountry.subdivisionScores);
  const iter2 = keys1[Symbol.iterator]();
  const nextResult1 = iter2.next();
  while (iter2 !== undefined) {
    let tagResult9 = tag.tag(8, _mod1199.WireType.LengthDelimited);
    let forkResult1 = tagResult9.fork();
    let tagResult10 = forkResult1.tag(1, _mod1199.WireType.LengthDelimited);
    let stringResult4 = tagResult10.string(nextResult1);
    let tagResult11 = stringResult4.tag(2, _mod1199.WireType.Bit32);
    let floatResult1 = tagResult11.float(calculatedCountry.subdivisionScores[nextResult1]);
    let joined4 = floatResult1.join();
    continue;
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, calculatedCountry, tag);
  }
  return tag;
};
const items36 = [
  { no: 1, name: "calculated_country", kind: "scalar", T: 9 },
  {
    no: 2,
    name: "last_calculated_at",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
  {
    no: 3,
    name: "country_override",
    kind: "message",
    T() {
      return require("wrappers").StringValue;
    },
  },
  {
    no: 4,
    name: "override_set_at",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
  { no: 5, name: "country_scores", kind: "map", K: 9, V: { kind: "scalar", T: 2 } },
  { no: 6, name: "calculated_subdivision", kind: "scalar", T: 9 },
  { no: 7, name: "subdivision_override", kind: "scalar", T: 9 },
];
const obj41 = { no: 8, name: "subdivision_scores", kind: "map", K: 9, V: { kind: "scalar", T: 2 } };
items36[7] = obj41;
const items342 = new items34(
  "discord_protos.users.v1.UserCountryData",
  items36,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  tmp4,
  "internalBinaryWrite",
  UserCountryData$Type,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
  tmp8,
  new.target,
  items40,
  new.target,
  items41,
  mediumUserType,
  mediumUserType1,
  mediumUserType2,
  mediumUserType3,
  mediumUserType4,
  mediumUserType5,
  mediumUserType6,
  mediumUserType7,
  mediumUserType8,
  mediumUserType9,
  mediumUserType10,
  mediumUserType11,
  mediumUserType12,
  mediumUserType13,
  mediumUserType14,
  userDataType,
  tmp27,
  tmp28,
  tmp29,
  items201,
  items202,
  items203,
  new.target,
  items231,
  guildShardingConfigType,
  guildShardingConfigType1,
  guildShardingConfigType2,
  guildShardingConfigType3,
  guildShardingConfigType4,
  guildShardingConfigType5,
  guildShardingConfigType6,
  guildShardingConfigType7,
  guildShardingConfigType8,
  guildShardingConfigType9,
  items341,
  items34,
  items36,
  new.target,
  tmp,
  exports,
  obj41,
  undefined,
  4,
  3,
  2,
  1,
  0,
  16,
  15,
  14,
  13,
);
const MessageType39 = fn(1199).MessageType;
class VadColors$Type extends MessageType39 {
  constructor() {
    items = [];
    items[0] = { no: 1, name: "colors", kind: "scalar", repeat: 1, T: 13 };
    tmp1 = new tmp("discord_protos.users.v1.VadColors", items, new.target);
    return tmp1;
  }
}
const prototype39 = VadColors$Type.prototype;
prototype39["create"] = function create(partialSettings) {
  obj = { colors: [] };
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
  obj = arg3;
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
              colors = obj.colors;
              let arr = colors.push(pos.uint32());
              pos = pos.pos;
            } while (pos < sum1);
          }
        } else {
          let colors1 = obj.colors;
          let arr2 = colors1.push(pos.uint32());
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
prototype39["internalBinaryWrite"] = function internalBinaryWrite(colors, tag, writeUnknownFields) {
  let length;
  if (colors.colors.length) {
    tag.tag(1, _mod1199.WireType.LengthDelimited).fork();
    let num2 = 0;
    if (0 < colors.colors.length) {
      do {
        let uint32Result = tag.uint32(colors.colors[num2]);
        num2 = num2 + 1;
        length = colors.colors.length;
      } while (num2 < length);
    }
    const joined = tag.join();
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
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
const items37 = [];
const obj42 = { no: 1, name: "colors", kind: "scalar", repeat: 1, T: 13 };
items37[0] = obj42;
const userCountryDataType = new UserCountryData$Type(
  "discord_protos.users.v1.VadColors",
  items37,
  tmp6,
  tmp5,
  "create",
  "internalBinaryRead",
  VadColors$Type,
  "internalBinaryWrite",
  UserCountryData$Type,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
  tmp8,
  new.target,
  items40,
  new.target,
  items41,
  mediumUserType,
  mediumUserType1,
  mediumUserType2,
  mediumUserType3,
  mediumUserType4,
  mediumUserType5,
  mediumUserType6,
  mediumUserType7,
  mediumUserType8,
  mediumUserType9,
  mediumUserType10,
  mediumUserType11,
  mediumUserType12,
  mediumUserType13,
  mediumUserType14,
  userDataType,
  tmp27,
  tmp28,
  tmp29,
  items201,
  items202,
  items203,
  new.target,
  items231,
  guildShardingConfigType,
  guildShardingConfigType1,
  guildShardingConfigType2,
  guildShardingConfigType3,
  guildShardingConfigType4,
  guildShardingConfigType5,
  guildShardingConfigType6,
  guildShardingConfigType7,
  guildShardingConfigType8,
  guildShardingConfigType9,
  items341,
  items342,
  items37,
  new.target,
  tmp,
  exports,
  obj42,
  undefined,
  4,
  3,
  2,
  1,
  0,
  16,
  15,
  14,
  13,
  12,
  11,
);
const MessageType40 = fn(1199).MessageType;
class AgreementAcceptance$Type extends MessageType40 {
  constructor() {
    obj = {
      no: 1,
      name: "accepted_at",
      kind: "message",
      T() {
        return require("timestamp").Timestamp;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "version",
      kind: "message",
      T() {
        return require("wrappers").StringValue;
      },
    };
    tmp1 = new tmp("discord_protos.users.v1.AgreementAcceptance", items, new.target);
    return tmp1;
  }
}
const prototype40 = AgreementAcceptance$Type.prototype;
prototype40["create"] = function create(partialSettings) {
  obj = {};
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let Timestamp = timestamp.Timestamp;
        obj.acceptedAt = Timestamp.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.acceptedAt);
      } else if (2 === tmp5) {
        let StringValue = wrappers.StringValue;
        obj.version = StringValue.internalBinaryRead(pos, pos.uint32(), readUnknownField, obj.version);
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
prototype40["internalBinaryWrite"] = function internalBinaryWrite(acceptedAt, tag, writeUnknownFields) {
  if (acceptedAt.acceptedAt) {
    const Timestamp = timestamp.Timestamp;
    const tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
    const joined = Timestamp.internalBinaryWrite(
      acceptedAt.acceptedAt,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult = Timestamp.internalBinaryWrite(
      acceptedAt.acceptedAt,
      tag.tag(1, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    );
  }
  if (acceptedAt.version) {
    const StringValue = wrappers.StringValue;
    const tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
    const joined1 = StringValue.internalBinaryWrite(
      acceptedAt.version,
      tag.tag(2, _mod1199.WireType.LengthDelimited).fork(),
      writeUnknownFields,
    ).join();
    const internalBinaryWriteResult1 = StringValue.internalBinaryWrite(
      acceptedAt.version,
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
    onWrite(this.typeName, acceptedAt, tag);
  }
  return tag;
};
const items38 = [
  {
    no: 1,
    name: "accepted_at",
    kind: "message",
    T() {
      return require("timestamp").Timestamp;
    },
  },
];
const obj44 = {
  no: 2,
  name: "version",
  kind: "message",
  T() {
    return require("wrappers").StringValue;
  },
};
items38[1] = obj44;
const vadColorsType = new VadColors$Type(
  "discord_protos.users.v1.AgreementAcceptance",
  items38,
  tmp6,
  AgreementAcceptance$Type,
  "create",
  "internalBinaryRead",
  VadColors$Type,
  "internalBinaryWrite",
  items38,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
  tmp8,
  new.target,
  items40,
  new.target,
  items41,
  mediumUserType,
  mediumUserType1,
  mediumUserType2,
  mediumUserType3,
  mediumUserType4,
  mediumUserType5,
  mediumUserType6,
  mediumUserType7,
  mediumUserType8,
  mediumUserType9,
  mediumUserType10,
  mediumUserType11,
  mediumUserType12,
  mediumUserType13,
  mediumUserType14,
  userDataType,
  tmp27,
  tmp28,
  tmp29,
  items201,
  items202,
  items203,
  new.target,
  items231,
  guildShardingConfigType,
  guildShardingConfigType1,
  guildShardingConfigType2,
  guildShardingConfigType3,
  guildShardingConfigType4,
  guildShardingConfigType5,
  guildShardingConfigType6,
  guildShardingConfigType7,
  guildShardingConfigType8,
  guildShardingConfigType9,
  items341,
  items342,
  userCountryDataType,
  new.target,
  tmp,
  exports,
  obj44,
  undefined,
  4,
  3,
  2,
  1,
  0,
  16,
  15,
  14,
  13,
  12,
  11,
  10,
  9,
  8,
);
const MessageType41 = fn(1199).MessageType;
class AgreementsHistory$Type extends MessageType41 {
  constructor() {
    obj = {
      no: 1,
      name: "terms",
      kind: "message",
      repeat: 1,
      T() {
        return vadColorsType;
      },
    };
    items = [,];
    items[0] = obj;
    items[1] = {
      no: 2,
      name: "privacy",
      kind: "message",
      repeat: 1,
      T() {
        return vadColorsType;
      },
    };
    tmp1 = new tmp("discord_protos.users.v1.AgreementsHistory", items, new.target);
    return tmp1;
  }
}
const prototype41 = AgreementsHistory$Type.prototype;
prototype41["create"] = function create(partialSettings) {
  obj = { terms: [], privacy: [] };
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
  obj = arg3;
  if (arg3 == null) {
    obj = self.create();
  }
  const sum = pos.pos + arg1;
  if (pos.pos < sum) {
    do {
      let tmp4 = _slicedToArray(pos.tag(), 2);
      [tmp5, tmp6] = tmp4;
      if (1 === tmp5) {
        let terms = obj.terms;
        let arr = terms.push(vadColorsType.internalBinaryRead(pos, pos.uint32(), readUnknownField));
      } else if (2 === tmp5) {
        let privacy = obj.privacy;
        let arr2 = privacy.push(vadColorsType.internalBinaryRead(pos, pos.uint32(), readUnknownField));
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
prototype41["internalBinaryWrite"] = function internalBinaryWrite(terms, tag, writeUnknownFields) {
  let length;
  let length2;
  let num = 0;
  if (0 < terms.terms.length) {
    do {
      let tagResult = tag.tag(1, _mod1199.WireType.LengthDelimited);
      let internalBinaryWriteResult = vadColorsType.internalBinaryWrite(
        terms.terms[num],
        tagResult.fork(),
        writeUnknownFields,
      );
      let joined = internalBinaryWriteResult.join();
      num = num + 1;
      length = terms.terms.length;
    } while (num < length);
  }
  let num2 = 0;
  if (0 < terms.privacy.length) {
    do {
      let tagResult1 = tag.tag(2, _mod1199.WireType.LengthDelimited);
      let internalBinaryWriteResult1 = vadColorsType.internalBinaryWrite(
        terms.privacy[num2],
        tagResult1.fork(),
        writeUnknownFields,
      );
      let joined1 = internalBinaryWriteResult1.join();
      num2 = num2 + 1;
      length2 = terms.privacy.length;
    } while (num2 < length2);
  }
  let onWrite = writeUnknownFields.writeUnknownFields;
  if (false !== onWrite) {
    if (1 == onWrite) {
      onWrite = _mod1199.UnknownFieldHandler.onWrite;
    }
    const self = this;
    onWrite(this.typeName, terms, tag);
  }
  return tag;
};
const items39 = [
  {
    no: 1,
    name: "terms",
    kind: "message",
    repeat: 1,
    T() {
      return vadColorsType;
    },
  },
];
const obj46 = {
  no: 2,
  name: "privacy",
  kind: "message",
  repeat: 1,
  T() {
    return vadColorsType;
  },
};
items39[1] = obj46;
const size = fn(2);
let result = size.fileFinishedImporting("../discord_common/js/packages/protos/discord_protos/users/v1/user.tsx");

export { DayOfWeek };
export const DisplayNameFont = obj2;
export const DisplayNameEffect = obj3;
export const TypingIndicatorAnimation = obj4;
export const TypingSuggestion = obj5;
export const BadgeType = obj6;
export const AnonymizationStatus = obj7;
export const AgeAssuranceTier = obj8;
export const AgeAssuranceMethod = obj9;
export const AgeAssuranceVendor = obj10;
export const AgeAssuranceGroup = obj11;
export const UserLinkType = obj12;
export const UserLinkStatus = obj13;
export const RateLimitTier = obj14;
export const FeatureLimitName = obj15;
export const SafetyFlagType = obj16;
export const PremiumSource = obj17;
export const PremiumSubscriptionType = obj18;
export const PremiumSubscriptionGroupRole = obj19;
export const Perk = obj20;
export const PerkSource = obj21;
export const TimeOfDay = tmp8;
export const User = items40;
export const MediumUser = items41;
export const UserAvatarDecoration = mediumUserType;
export const UserNameplate = mediumUserType1;
export const DisplayNameStyles = mediumUserType2;
export const UserTypingIndicatorStyle = mediumUserType3;
export const TypingIndicatorEmoji = mediumUserType4;
export const UserCollectibles = mediumUserType5;
export const UserPrimaryGuild = mediumUserType6;
export const ScheduleRule = mediumUserType7;
export const RestrictedSchedule = mediumUserType8;
export const CrossPlatformRestriction = mediumUserType9;
export const BadgeCommon = mediumUserType10;
export const AprilFools2026Badge = mediumUserType11;
export const Badge = mediumUserType12;
export const UserBadges = mediumUserType13;
export const AnonymizationInfo = mediumUserType14;
export const UserData = userDataType;
export const AgeAssuranceData = tmp27;
export const LinkedUser = tmp28;
export const RateLimitData = tmp29;
export const FeatureLimits = items201;
export const SafetyFlag = items202;
export const LabEnrollment = items203;
export const GuildShardingConfig = items231;
export const QuestMetadata = guildShardingConfigType;
export const PremiumState = guildShardingConfigType1;
export const StoreCountry = guildShardingConfigType2;
export const PerkConfig = guildShardingConfigType3;
export const PerkConfigIncreasedFileUploadSize = guildShardingConfigType4;
export const PerkConfigIncreasedGuildLimit = guildShardingConfigType5;
export const PerkConfigDisplayNameStyles = guildShardingConfigType6;
export const PerkConfigClientThemes = guildShardingConfigType7;
export const PerkConfigAppIcons = guildShardingConfigType8;
export const PerkConfigCloudClips = guildShardingConfigType9;
export const Perks = items341;
export const UserCountryData = items342;
export const VadColors = userCountryDataType;
export const AgreementAcceptance = vadColorsType;
export const AgreementsHistory = new "internalBinaryWrite"(
  "discord_protos.users.v1.AgreementsHistory",
  items39,
  tmp6,
  AgreementAcceptance$Type,
  "create",
  "internalBinaryRead",
  AgreementsHistory$Type,
  "internalBinaryWrite",
  items39,
  undefined,
  fn,
  dependencyMap,
  DayOfWeek,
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
  tmp8,
  new.target,
  items40,
  new.target,
  items41,
  mediumUserType,
  mediumUserType1,
  mediumUserType2,
  mediumUserType3,
  mediumUserType4,
  mediumUserType5,
  mediumUserType6,
  mediumUserType7,
  mediumUserType8,
  mediumUserType9,
  mediumUserType10,
  mediumUserType11,
  mediumUserType12,
  mediumUserType13,
  mediumUserType14,
  userDataType,
  tmp27,
  tmp28,
  tmp29,
  items201,
  items202,
  items203,
  new.target,
  items231,
  guildShardingConfigType,
  guildShardingConfigType1,
  guildShardingConfigType2,
  guildShardingConfigType3,
  guildShardingConfigType4,
  guildShardingConfigType5,
  guildShardingConfigType6,
  guildShardingConfigType7,
  guildShardingConfigType8,
  guildShardingConfigType9,
  items341,
  items342,
  userCountryDataType,
  vadColorsType,
  new.target,
  exports,
  obj46,
  undefined,
  4,
  3,
  2,
  1,
  0,
  16,
  15,
  14,
  13,
  12,
  11,
);
