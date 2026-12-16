// discord_app/modules/premium/PremiumConstants.tsx
import FractionalPremiumSKUs from "../../../discord_common/js/shared/shared-constants/FractionalPremiumSKUs.tsx";
import util from "../../intl/index.native.tsx";
import EmojiConstants from "../emojis/EmojiConstants.tsx";
import BadgeRarity from "../../../discord_common/js/shared/shared-constants/BadgeRarity.tsx";
import gift_intent_type from "../../../discord_common/js/packages/protos/discord_protos/premium_marketing/v1/gift_intent_type.tsx";
import Constants from "../../Constants.tsx";
import size from "../../../_runtime/metro/00002__.js";

({
  BoostedGuildTiers,
  MAX_ATTACHMENT_SIZE,
  GuildFeatures,
  MAX_STAGE_VIDEO_USER_LIMIT_TIER01,
  BITRATE_MAX,
  MAX_STAGE_VIDEO_USER_LIMIT_TIER2,
  MAX_STAGE_VIDEO_USER_LIMIT_TIER3,
} = Constants);
const obj = { TIER_1: 1, [1]: "TIER_1", TIER_2: 2, [2]: "TIER_2", TIER_0: 3, [3]: "TIER_0" };
const items = [
  { id: "non-nitro", value: null, label: "Non-Nitro" },
  { id: "tier-0", value: obj.TIER_0, label: "Basic" },
  { id: "tier-1", value: obj.TIER_1, label: "Classic" },
  { id: "tier-2", value: obj.TIER_2, label: "Standard" },
];
const obj2 = {
  NONE: "628379670982688768",
  TIER_0: "978380684370378762",
  TIER_1: "521846918637420545",
  TIER_2: "521847234246082599",
  GUILD: "590663762298667008",
  LEGACY: "521842865731534868",
};
const items1 = [,];
({ TIER_0: arr2[0], TIER_2: arr2[1] } = obj2);
const items2 = [, , , ,];
({ NONE: arr3[0], TIER_0: arr3[1], TIER_1: arr3[2], TIER_2: arr3[3], GUILD: arr3[4] } = obj2);
const frozen = Object.freeze({ [obj.TIER_0]: 0, [obj.TIER_1]: 1, [obj.TIER_2]: 2 });
const frozen1 = Object.freeze({
  [obj2.TIER_0]: obj.TIER_0,
  [obj2.TIER_1]: obj.TIER_1,
  [obj2.TIER_2]: obj.TIER_2,
  [obj2.NONE]: obj.TIER_2,
  [obj2.LEGACY]: obj.TIER_2,
});
const obj5 = {
  NONE_MONTH: "628379151761408000",
  NONE_YEAR: "628381571568631808",
  PREMIUM_MONTH_TIER_0: "978380692553465866",
  PREMIUM_YEAR_TIER_0: "1024422698568122368",
  PREMIUM_MONTH_TIER_1: "511651871736201216",
  PREMIUM_YEAR_TIER_1: "511651876987469824",
  PREMIUM_MONTH_TIER_2: "511651880837840896",
  PREMIUM_YEAR_TIER_2: "511651885459963904",
  PREMIUM_MONTH_GUILD: "590665532894740483",
  PREMIUM_YEAR_GUILD: "590665538238152709",
  NONE_3_MONTH: "944265614527037440",
  NONE_6_MONTH: "944265636643602432",
  PREMIUM_3_MONTH_TIER_2: "642251038925127690",
  PREMIUM_6_MONTH_TIER_2: "944037208325619722",
  PREMIUM_3_MONTH_GUILD: "944037355453415424",
  PREMIUM_6_MONTH_GUILD: "944037391444738048",
  PREMIUM_MONTH_LEGACY: "511651856145973248",
  PREMIUM_YEAR_LEGACY: "511651860671627264",
  PREMIUM_GROUP_MONTH: "1432523012455792640",
};
const frozen2 = Object.freeze({ [obj.TIER_0]: obj2.TIER_0, [obj.TIER_1]: obj2.TIER_1, [obj.TIER_2]: obj2.TIER_2 });
const items3 = [, , , , , , , , , ,];
({
  PREMIUM_MONTH_TIER_0: arr4[0],
  PREMIUM_YEAR_TIER_0: arr4[1],
  PREMIUM_MONTH_TIER_1: arr4[2],
  PREMIUM_YEAR_TIER_1: arr4[3],
  PREMIUM_MONTH_TIER_2: arr4[4],
  PREMIUM_3_MONTH_TIER_2: arr4[5],
  PREMIUM_6_MONTH_TIER_2: arr4[6],
  PREMIUM_YEAR_TIER_2: arr4[7],
  PREMIUM_GROUP_MONTH: arr4[8],
  PREMIUM_MONTH_LEGACY: arr4[9],
  PREMIUM_YEAR_LEGACY: arr4[10],
} = obj5);
const frozen3 = Object.freeze({
  PREMIUM_GIFT_MONTH_TIER_2: "1557530423154966550",
  PREMIUM_GIFT_YEAR_TIER_2: "1557530423154966551",
});
const items4 = [, , ,];
({
  PREMIUM_MONTH_TIER_2: arr5[0],
  PREMIUM_3_MONTH_TIER_2: arr5[1],
  PREMIUM_6_MONTH_TIER_2: arr5[2],
  PREMIUM_YEAR_TIER_2: arr5[3],
} = obj5);
const obj3 = {
  [obj2.TIER_0]: obj.TIER_0,
  [obj2.TIER_1]: obj.TIER_1,
  [obj2.TIER_2]: obj.TIER_2,
  [obj2.NONE]: obj.TIER_2,
  [obj2.LEGACY]: obj.TIER_2,
};
const obj4 = { [obj.TIER_0]: obj2.TIER_0, [obj.TIER_1]: obj2.TIER_1, [obj.TIER_2]: obj2.TIER_2 };
const set = new Set(items3);
const items5 = [, , ,];
({
  PREMIUM_MONTH_GUILD: arr6[0],
  PREMIUM_3_MONTH_GUILD: arr6[1],
  PREMIUM_6_MONTH_GUILD: arr6[2],
  PREMIUM_YEAR_GUILD: arr6[3],
} = obj5);
const set1 = new Set(items4);
const items6 = [, ,];
({ PREMIUM_MONTH_TIER_0: arr7[0], PREMIUM_MONTH_TIER_1: arr7[1], PREMIUM_MONTH_TIER_2: arr7[2] } = obj5);
const set2 = new Set(items5);
const items7 = [, , ,];
({ NONE_MONTH: arr8[0], NONE_3_MONTH: arr8[1], NONE_6_MONTH: arr8[2], NONE_YEAR: arr8[3] } = obj5);
const set3 = new Set(items6);
const frozen4 = Object.freeze({
  [obj2.TIER_0]: obj5.PREMIUM_MONTH_TIER_0,
  [obj2.TIER_1]: obj5.PREMIUM_MONTH_TIER_1,
  [obj2.TIER_2]: obj5.PREMIUM_MONTH_TIER_2,
  [obj2.NONE]: undefined,
  [obj2.GUILD]: undefined,
  [obj2.LEGACY]: undefined,
});
const obj8 = { MONTH: 1, [1]: "MONTH", YEAR: 2, [2]: "YEAR", DAY: 3, [3]: "DAY" };
const obj9 = {};
const frozen5 = Object.freeze({
  [obj2.TIER_0]: obj5.PREMIUM_YEAR_TIER_0,
  [obj2.TIER_1]: obj5.PREMIUM_YEAR_TIER_1,
  [obj2.TIER_2]: obj5.PREMIUM_YEAR_TIER_2,
  [obj2.NONE]: undefined,
  [obj2.GUILD]: undefined,
  [obj2.LEGACY]: undefined,
});
obj9[obj.TIER_0] = util.t["t9uG/o"];
obj9[obj.TIER_1] = util.t.FSOz78;
obj9[obj.TIER_2] = util.t.lG6a5x;
const frozen6 = Object.freeze(obj9);
const items8 = [obj5.PREMIUM_MONTH_TIER_2];
const frozen7 = Object.freeze({
  [obj5.NONE_MONTH]: {
    id: obj5.NONE_MONTH,
    name: "None Monthly",
    skuId: obj2.NONE,
    interval: obj8.MONTH,
    intervalCount: 1,
  },
  [obj5.NONE_YEAR]: {
    id: obj5.NONE_YEAR,
    name: "None Yearly",
    skuId: obj2.NONE,
    interval: obj8.YEAR,
    intervalCount: 1,
  },
  [obj5.PREMIUM_MONTH_TIER_0]: {
    id: obj5.PREMIUM_MONTH_TIER_0,
    name: "Nitro Basic Monthly",
    premiumType: obj.TIER_0,
    skuId: obj2.TIER_0,
    interval: obj8.MONTH,
    intervalCount: 1,
  },
  [obj5.PREMIUM_YEAR_TIER_0]: {
    id: obj5.PREMIUM_YEAR_TIER_0,
    name: "Nitro Basic Yearly",
    premiumType: obj.TIER_0,
    skuId: obj2.TIER_0,
    interval: obj8.YEAR,
    intervalCount: 1,
  },
  [obj5.PREMIUM_MONTH_TIER_1]: {
    id: obj5.PREMIUM_MONTH_TIER_1,
    name: "Nitro Classic Monthly",
    premiumType: obj.TIER_1,
    skuId: obj2.TIER_1,
    interval: obj8.MONTH,
    intervalCount: 1,
  },
  [obj5.PREMIUM_YEAR_TIER_1]: {
    id: obj5.PREMIUM_YEAR_TIER_1,
    name: "Nitro Classic Yearly",
    premiumType: obj.TIER_1,
    skuId: obj2.TIER_1,
    interval: obj8.YEAR,
    intervalCount: 1,
  },
  [obj5.PREMIUM_MONTH_TIER_2]: {
    id: obj5.PREMIUM_MONTH_TIER_2,
    name: "Nitro Monthly",
    premiumType: obj.TIER_2,
    skuId: obj2.TIER_2,
    interval: obj8.MONTH,
    intervalCount: 1,
  },
  [obj5.PREMIUM_YEAR_TIER_2]: {
    id: obj5.PREMIUM_YEAR_TIER_2,
    name: "Nitro Yearly",
    premiumType: obj.TIER_2,
    skuId: obj2.TIER_2,
    interval: obj8.YEAR,
    intervalCount: 1,
  },
  [obj5.PREMIUM_MONTH_GUILD]: {
    id: obj5.PREMIUM_MONTH_GUILD,
    name: "Nitro Server Boost Monthly",
    skuId: obj2.GUILD,
    interval: obj8.MONTH,
    intervalCount: 1,
  },
  [obj5.PREMIUM_YEAR_GUILD]: {
    id: obj5.PREMIUM_YEAR_GUILD,
    name: "Nitro Server Boost Yearly",
    skuId: obj2.GUILD,
    interval: obj8.YEAR,
    intervalCount: 1,
  },
  [obj5.PREMIUM_3_MONTH_TIER_2]: {
    id: obj5.PREMIUM_3_MONTH_TIER_2,
    name: "Nitro Three Month",
    premiumType: obj.TIER_2,
    skuId: obj2.TIER_2,
    interval: obj8.MONTH,
    intervalCount: 3,
  },
  [obj5.PREMIUM_6_MONTH_TIER_2]: {
    id: obj5.PREMIUM_6_MONTH_TIER_2,
    name: "Nitro Six Month",
    premiumType: obj.TIER_2,
    skuId: obj2.TIER_2,
    interval: obj8.MONTH,
    intervalCount: 6,
  },
  [obj5.PREMIUM_3_MONTH_GUILD]: {
    id: obj5.PREMIUM_3_MONTH_GUILD,
    name: "Nitro Server Boost Three Month",
    skuId: obj2.GUILD,
    interval: obj8.MONTH,
    intervalCount: 3,
  },
  [obj5.PREMIUM_6_MONTH_GUILD]: {
    id: obj5.PREMIUM_6_MONTH_GUILD,
    name: "Nitro Server Boost Six Month",
    skuId: obj2.GUILD,
    interval: obj8.MONTH,
    intervalCount: 6,
  },
  [obj5.NONE_3_MONTH]: {
    id: obj5.NONE_3_MONTH,
    name: "None Three Month",
    skuId: obj2.NONE,
    interval: obj8.MONTH,
    intervalCount: 3,
  },
  [obj5.NONE_6_MONTH]: {
    id: obj5.NONE_6_MONTH,
    name: "None Six Month",
    skuId: obj2.NONE,
    interval: obj8.MONTH,
    intervalCount: 6,
  },
  [obj5.PREMIUM_MONTH_LEGACY]: {
    id: obj5.PREMIUM_MONTH_LEGACY,
    name: "Nitro Monthly (Legacy)",
    premiumType: obj.TIER_2,
    skuId: obj2.LEGACY,
    interval: obj8.MONTH,
    intervalCount: 1,
  },
  [obj5.PREMIUM_YEAR_LEGACY]: {
    id: obj5.PREMIUM_YEAR_LEGACY,
    name: "Nitro Classic Yearly (Legacy)",
    premiumType: obj.TIER_2,
    skuId: obj2.LEGACY,
    interval: obj8.YEAR,
    intervalCount: 1,
  },
  [obj5.PREMIUM_GROUP_MONTH]: {
    id: obj5.PREMIUM_GROUP_MONTH,
    name: "Nitro Squad Monthly",
    premiumType: obj.TIER_2,
    skuId: obj2.TIER_2,
    interval: obj8.MONTH,
    intervalCount: 1,
  },
});
const obj10 = { id: obj5.NONE_MONTH, name: "None Monthly", skuId: obj2.NONE, interval: obj8.MONTH, intervalCount: 1 };
const obj11 = { id: obj5.NONE_YEAR, name: "None Yearly", skuId: obj2.NONE, interval: obj8.YEAR, intervalCount: 1 };
const obj12 = {
  id: obj5.PREMIUM_MONTH_TIER_0,
  name: "Nitro Basic Monthly",
  premiumType: obj.TIER_0,
  skuId: obj2.TIER_0,
  interval: obj8.MONTH,
  intervalCount: 1,
};
const obj13 = {
  id: obj5.PREMIUM_YEAR_TIER_0,
  name: "Nitro Basic Yearly",
  premiumType: obj.TIER_0,
  skuId: obj2.TIER_0,
  interval: obj8.YEAR,
  intervalCount: 1,
};
const obj14 = {
  id: obj5.PREMIUM_MONTH_TIER_1,
  name: "Nitro Classic Monthly",
  premiumType: obj.TIER_1,
  skuId: obj2.TIER_1,
  interval: obj8.MONTH,
  intervalCount: 1,
};
const obj15 = {
  id: obj5.PREMIUM_YEAR_TIER_1,
  name: "Nitro Classic Yearly",
  premiumType: obj.TIER_1,
  skuId: obj2.TIER_1,
  interval: obj8.YEAR,
  intervalCount: 1,
};
const obj16 = {
  id: obj5.PREMIUM_MONTH_TIER_2,
  name: "Nitro Monthly",
  premiumType: obj.TIER_2,
  skuId: obj2.TIER_2,
  interval: obj8.MONTH,
  intervalCount: 1,
};
const obj17 = {
  id: obj5.PREMIUM_YEAR_TIER_2,
  name: "Nitro Yearly",
  premiumType: obj.TIER_2,
  skuId: obj2.TIER_2,
  interval: obj8.YEAR,
  intervalCount: 1,
};
const obj18 = {
  id: obj5.PREMIUM_MONTH_GUILD,
  name: "Nitro Server Boost Monthly",
  skuId: obj2.GUILD,
  interval: obj8.MONTH,
  intervalCount: 1,
};
const obj19 = {
  id: obj5.PREMIUM_YEAR_GUILD,
  name: "Nitro Server Boost Yearly",
  skuId: obj2.GUILD,
  interval: obj8.YEAR,
  intervalCount: 1,
};
const obj20 = {
  id: obj5.PREMIUM_3_MONTH_TIER_2,
  name: "Nitro Three Month",
  premiumType: obj.TIER_2,
  skuId: obj2.TIER_2,
  interval: obj8.MONTH,
  intervalCount: 3,
};
const obj21 = {
  id: obj5.PREMIUM_6_MONTH_TIER_2,
  name: "Nitro Six Month",
  premiumType: obj.TIER_2,
  skuId: obj2.TIER_2,
  interval: obj8.MONTH,
  intervalCount: 6,
};
const obj22 = {
  id: obj5.PREMIUM_3_MONTH_GUILD,
  name: "Nitro Server Boost Three Month",
  skuId: obj2.GUILD,
  interval: obj8.MONTH,
  intervalCount: 3,
};
const obj23 = {
  id: obj5.PREMIUM_6_MONTH_GUILD,
  name: "Nitro Server Boost Six Month",
  skuId: obj2.GUILD,
  interval: obj8.MONTH,
  intervalCount: 6,
};
const obj24 = {
  id: obj5.NONE_3_MONTH,
  name: "None Three Month",
  skuId: obj2.NONE,
  interval: obj8.MONTH,
  intervalCount: 3,
};
const obj25 = {
  id: obj5.NONE_6_MONTH,
  name: "None Six Month",
  skuId: obj2.NONE,
  interval: obj8.MONTH,
  intervalCount: 6,
};
const obj26 = {
  id: obj5.PREMIUM_MONTH_LEGACY,
  name: "Nitro Monthly (Legacy)",
  premiumType: obj.TIER_2,
  skuId: obj2.LEGACY,
  interval: obj8.MONTH,
  intervalCount: 1,
};
const obj27 = {
  id: obj5.PREMIUM_YEAR_LEGACY,
  name: "Nitro Classic Yearly (Legacy)",
  premiumType: obj.TIER_2,
  skuId: obj2.LEGACY,
  interval: obj8.YEAR,
  intervalCount: 1,
};
const obj28 = {
  id: obj5.PREMIUM_GROUP_MONTH,
  name: "Nitro Squad Monthly",
  premiumType: obj.TIER_2,
  skuId: obj2.TIER_2,
  interval: obj8.MONTH,
  intervalCount: 1,
};
const obj6 = {
  [obj2.TIER_0]: obj5.PREMIUM_MONTH_TIER_0,
  [obj2.TIER_1]: obj5.PREMIUM_MONTH_TIER_1,
  [obj2.TIER_2]: obj5.PREMIUM_MONTH_TIER_2,
  [obj2.NONE]: undefined,
  [obj2.GUILD]: undefined,
  [obj2.LEGACY]: undefined,
};
const obj7 = {
  [obj2.TIER_0]: obj5.PREMIUM_YEAR_TIER_0,
  [obj2.TIER_1]: obj5.PREMIUM_YEAR_TIER_1,
  [obj2.TIER_2]: obj5.PREMIUM_YEAR_TIER_2,
  [obj2.NONE]: undefined,
  [obj2.GUILD]: undefined,
  [obj2.LEGACY]: undefined,
};
const set4 = new Set(items7);
const items9 = [
  "520373071933079552",
  "902329034132684800",
  "983601860436819968",
  "983601860436819969",
  "984244797441048577",
  "1004850445463584768",
  "1073698058383917056",
  "1070132870233980928",
  "1267968635301789696",
  "1267969164312576000",
  "1268347360493174784",
  "1271484512081285191",
  "1161363847311785984",
];
const items10 = [
  "1204865493622587392",
  "1552063009336066098",
  "1552063020560154694",
  "1204867673024888832",
  "1565485890367913984",
];
const items11 = ["1223319122125783040", "1223380890109870080"];
const items12 = ["1503844767820152833", "1503844767820152834"];
const items13 = ["1161363847311785984"];
const obj29 = {
  "520373071933079552": null,
  "902329034132684800": null,
  "983601860436819968": null,
  "983601860436819969": null,
  "984244797441048577": null,
  "1004850445463584768": null,
  "1070132870233980928": null,
  "1073698058383917056": null,
  "1268347360493174784": null,
  "1161363847311785984": null,
};
const obj30 = { id: "520373071933079552", skus: null };
const items14 = [obj2.TIER_2];
obj30.skus = items14;
obj29["520373071933079552"] = obj30;
const obj31 = { id: "902329034132684800", skus: null };
const items15 = [obj2.TIER_2];
obj31.skus = items15;
obj29["902329034132684800"] = obj31;
const obj32 = { id: "983601860436819968", skus: null };
const items16 = [obj2.TIER_2];
obj32.skus = items16;
obj29["983601860436819968"] = obj32;
const obj33 = { id: "983601860436819969", skus: null };
const items17 = [obj2.TIER_2];
obj33.skus = items17;
obj29["983601860436819969"] = obj33;
const obj34 = { id: "984244797441048577", skus: null };
const items18 = [obj2.TIER_2];
obj34.skus = items18;
obj29["984244797441048577"] = obj34;
const obj35 = { id: "1004850445463584768", skus: null };
const items19 = [obj2.TIER_2];
obj35.skus = items19;
obj29["1004850445463584768"] = obj35;
const obj36 = { id: "1070132870233980928", skus: null };
const items20 = [obj2.TIER_0];
obj36.skus = items20;
obj29["1070132870233980928"] = obj36;
const obj37 = { id: "1073698058383917056", skus: null };
const items21 = [obj2.TIER_2];
obj37.skus = items21;
obj29["1073698058383917056"] = obj37;
const obj38 = { id: "1268347360493174784", skus: null };
const items22 = [obj2.TIER_2];
obj38.skus = items22;
obj29["1268347360493174784"] = obj38;
const obj39 = { id: "1161363847311785984", skus: null };
const items23 = [obj2.TIER_2];
obj39.skus = items23;
obj29["1161363847311785984"] = obj39;
const obj40 = {
  PREMIUM_TIER_1: 1,
  [1]: "PREMIUM_TIER_1",
  PREMIUM_TIER_2: 2,
  [2]: "PREMIUM_TIER_2",
  GUILD_BOOST: 4,
  [4]: "GUILD_BOOST",
  PREMIUM_TIER_0: 8,
  [8]: "PREMIUM_TIER_0",
};
const frozen8 = Object.freeze(obj29);
const obj42 = {
  [BoostedGuildTiers.NONE]: 5,
  [BoostedGuildTiers.TIER_1]: 10,
  [BoostedGuildTiers.TIER_2]: 15,
  [BoostedGuildTiers.TIER_3]: 30,
};
const obj43 = {
  [BoostedGuildTiers.NONE]: obj42[BoostedGuildTiers.NONE],
  [BoostedGuildTiers.TIER_1]: obj42[BoostedGuildTiers.NONE] + obj42[BoostedGuildTiers.TIER_1],
  [BoostedGuildTiers.TIER_2]:
    obj42[BoostedGuildTiers.NONE] + obj42[BoostedGuildTiers.TIER_1] + obj42[BoostedGuildTiers.TIER_2],
  [BoostedGuildTiers.TIER_3]:
    obj42[BoostedGuildTiers.NONE] +
    obj42[BoostedGuildTiers.TIER_1] +
    obj42[BoostedGuildTiers.TIER_2] +
    obj42[BoostedGuildTiers.TIER_3],
};
const obj44 = {
  [BoostedGuildTiers.NONE]: 8,
  [BoostedGuildTiers.TIER_1]: 24,
  [BoostedGuildTiers.TIER_2]: 36,
  [BoostedGuildTiers.TIER_3]: 48,
};
const obj41 = {
  [obj2.TIER_0]: obj40.PREMIUM_TIER_0,
  [obj2.TIER_1]: obj40.PREMIUM_TIER_1,
  [obj2.TIER_2]: obj40.PREMIUM_TIER_2,
  [obj2.GUILD]: obj40.GUILD_BOOST,
};
const set5 = new Set(items8);
const obj46 = {
  features: null,
  limits: {
    emoji: 100,
    bitrate: 128000,
    fileSize: MAX_ATTACHMENT_SIZE,
    screenShareQualityFramerate: 60,
    screenShareQualityResolution: "720p",
    soundboardSounds: obj44[BoostedGuildTiers.TIER_1],
    stickers: obj43[BoostedGuildTiers.TIER_1],
    stageVideoUsers: MAX_STAGE_VIDEO_USER_LIMIT_TIER01,
  },
};
const items24 = [,];
({ INVITE_SPLASH: arr25[0], ANIMATED_ICON: arr25[1] } = GuildFeatures);
obj46.features = items24;
const obj47 = {
  features: null,
  limits: {
    emoji: 150,
    bitrate: 256000,
    fileSize: 52428800,
    screenShareQualityFramerate: 60,
    screenShareQualityResolution: "1080p",
    soundboardSounds: obj44[BoostedGuildTiers.TIER_2],
    stickers: obj43[BoostedGuildTiers.TIER_2],
    stageVideoUsers: MAX_STAGE_VIDEO_USER_LIMIT_TIER2,
  },
};
const items25 = [, , ,];
({ INVITE_SPLASH: arr26[0], ANIMATED_ICON: arr26[1], BANNER: arr26[2], ROLE_ICONS: arr26[3] } = GuildFeatures);
obj47.features = items25;
const obj48 = {
  features: null,
  limits: {
    emoji: 250,
    bitrate: 384000,
    fileSize: 104857600,
    screenShareQualityFramerate: 60,
    screenShareQualityResolution: "1080p",
    soundboardSounds: obj44[BoostedGuildTiers.TIER_3],
    stickers: obj43[BoostedGuildTiers.TIER_3],
    stageVideoUsers: MAX_STAGE_VIDEO_USER_LIMIT_TIER3,
  },
};
const items26 = [, , , , ,];
({
  INVITE_SPLASH: arr27[0],
  ANIMATED_ICON: arr27[1],
  BANNER: arr27[2],
  ANIMATED_BANNER: arr27[3],
  VANITY_URL: arr27[4],
  ROLE_ICONS: arr27[5],
} = GuildFeatures);
obj48.features = items26;
const frozen9 = Object.freeze(obj41);
const items27 = [, , , , , , , ,];
({
  PREMIUM_MONTH_TIER_0: arr28[0],
  PREMIUM_YEAR_TIER_0: arr28[1],
  PREMIUM_MONTH_TIER_1: arr28[2],
  PREMIUM_YEAR_TIER_1: arr28[3],
  PREMIUM_MONTH_TIER_2: arr28[4],
  PREMIUM_3_MONTH_TIER_2: arr28[5],
  PREMIUM_6_MONTH_TIER_2: arr28[6],
  PREMIUM_YEAR_TIER_2: arr28[7],
  PREMIUM_GROUP_MONTH: arr28[8],
} = obj5);
const items28 = [, , ,];
({
  PREMIUM_MONTH_GUILD: arr29[0],
  PREMIUM_3_MONTH_GUILD: arr29[1],
  PREMIUM_6_MONTH_GUILD: arr29[2],
  PREMIUM_YEAR_GUILD: arr29[3],
} = obj5);
const obj49 = { HIGH_STREAMING_QUALITY: "high_streaming_quality", MID_STREAMING_QUALITY: "mid_streaming_quality" };
const frozen10 = Object.freeze({
  [BoostedGuildTiers.NONE]: {
    features: [],
    limits: {
      emoji: EmojiConstants.DEFAULT_EMOJI_SLOTS,
      bitrate: BITRATE_MAX,
      fileSize: MAX_ATTACHMENT_SIZE,
      screenShareQualityFramerate: 30,
      screenShareQualityResolution: "720p",
      soundboardSounds: obj44[BoostedGuildTiers.NONE],
      stickers: obj43[BoostedGuildTiers.NONE],
      stageVideoUsers: MAX_STAGE_VIDEO_USER_LIMIT_TIER01,
    },
  },
  [BoostedGuildTiers.TIER_1]: obj46,
  [BoostedGuildTiers.TIER_2]: obj47,
  [BoostedGuildTiers.TIER_3]: obj48,
});
const obj51 = {
  SNOWGLOBE: 1,
  [1]: "SNOWGLOBE",
  BOX: 2,
  [2]: "BOX",
  CUP: 3,
  [3]: "CUP",
  STANDARD_BOX: 4,
  [4]: "STANDARD_BOX",
  CAKE: 5,
  [5]: "CAKE",
  CHEST: 6,
  [6]: "CHEST",
  COFFEE: 7,
  [7]: "COFFEE",
  SEASONAL_STANDARD_BOX: 8,
  [8]: "SEASONAL_STANDARD_BOX",
  SEASONAL_CAKE: 9,
  [9]: "SEASONAL_CAKE",
  SEASONAL_CHEST: 10,
  [10]: "SEASONAL_CHEST",
  SEASONAL_COFFEE: 11,
  [11]: "SEASONAL_COFFEE",
  NITROWEEN_STANDARD: 12,
  [12]: "NITROWEEN_STANDARD",
};
const frozen11 = Object.freeze({
  [obj49.HIGH_STREAMING_QUALITY]: obj.TIER_2,
  [obj49.MID_STREAMING_QUALITY]: obj.TIER_1,
});
const frozen12 = Object.freeze({
  IS_BLOCKED_IOS: 32,
  IS_OUTBOUND_REDEEMABLE_BY_TRIAL_USERS: 64,
  SUPPRESS_NOTIFICATION: 128,
});
const frozen13 = Object.freeze({
  [obj.TIER_0]: { fileSize: 52428800 },
  [obj.TIER_1]: { fileSize: 52428800 },
  [obj.TIER_2]: { fileSize: 524288000 },
});
const obj45 = {
  features: [],
  limits: {
    emoji: EmojiConstants.DEFAULT_EMOJI_SLOTS,
    bitrate: BITRATE_MAX,
    fileSize: MAX_ATTACHMENT_SIZE,
    screenShareQualityFramerate: 30,
    screenShareQualityResolution: "720p",
    soundboardSounds: obj44[BoostedGuildTiers.NONE],
    stickers: obj43[BoostedGuildTiers.NONE],
    stageVideoUsers: MAX_STAGE_VIDEO_USER_LIMIT_TIER01,
  },
};
const obj50 = { [obj49.HIGH_STREAMING_QUALITY]: obj.TIER_2, [obj49.MID_STREAMING_QUALITY]: obj.TIER_1 };
const items29 = [, ,];
({ SNOWGLOBE: arr30[0], BOX: arr30[1], CUP: arr30[2] } = obj51);
const items30 = [, , ,];
({ STANDARD_BOX: arr31[0], CAKE: arr31[1], COFFEE: arr31[2], CHEST: arr31[3] } = obj51);
const items31 = [, , ,];
({ NITROWEEN_STANDARD: arr32[0], CAKE: arr32[1], COFFEE: arr32[2], CHEST: arr32[3] } = obj51);
const items32 = [, , ,];
({
  SEASONAL_STANDARD_BOX: arr33[0],
  SEASONAL_CAKE: arr33[1],
  SEASONAL_COFFEE: arr33[2],
  SEASONAL_CHEST: arr33[3],
} = obj51);
const obj52 = {
  PREMIUM_TENURE_1_MONTH: "premium_tenure_1_month_v2",
  PREMIUM_TENURE_3_MONTH: "premium_tenure_3_month_v2",
  PREMIUM_TENURE_6_MONTH: "premium_tenure_6_month_v2",
  PREMIUM_TENURE_12_MONTH: "premium_tenure_12_month_v2",
  PREMIUM_TENURE_24_MONTH: "premium_tenure_24_month_v2",
  PREMIUM_TENURE_36_MONTH: "premium_tenure_36_month_v2",
  PREMIUM_TENURE_60_MONTH: "premium_tenure_60_month_v2",
  PREMIUM_TENURE_72_MONTH: "premium_tenure_72_month_v2",
};
const items33 = [, , , , , , ,];
({
  PREMIUM_TENURE_1_MONTH: arr34[0],
  PREMIUM_TENURE_3_MONTH: arr34[1],
  PREMIUM_TENURE_6_MONTH: arr34[2],
  PREMIUM_TENURE_12_MONTH: arr34[3],
  PREMIUM_TENURE_24_MONTH: arr34[4],
  PREMIUM_TENURE_36_MONTH: arr34[5],
  PREMIUM_TENURE_60_MONTH: arr34[6],
  PREMIUM_TENURE_72_MONTH: arr34[7],
} = obj52);
const obj53 = {};
const obj54 = {
  id: obj52.PREMIUM_TENURE_1_MONTH,
  nameUnformatted: null,
  nameUnformattedNitro: null,
  tenureReqNumMonths: 1,
  hasWideArt: false,
  glowColor: "#b54913",
  rarity: null,
};
const combined = items32.concat(items29);
obj54.nameUnformatted = util.t.LR1C0a;
obj54.nameUnformattedNitro = util.t.tx9Fvw;
obj54.rarity = BadgeRarity.BadgeRarity.COMMON;
obj53[obj52.PREMIUM_TENURE_1_MONTH] = obj54;
const set6 = new Set(["PL", "TR"]);
obj53[obj52.PREMIUM_TENURE_3_MONTH] = {
  id: obj52.PREMIUM_TENURE_3_MONTH,
  nameUnformatted: util.t["rI1/3H"],
  nameUnformattedNitro: util.t.xJNb5C,
  tenureReqNumMonths: 3,
  hasWideArt: false,
  glowColor: "#9e9e9e",
  rarity: BadgeRarity.BadgeRarity.COMMON,
};
const obj55 = {
  id: obj52.PREMIUM_TENURE_3_MONTH,
  nameUnformatted: util.t["rI1/3H"],
  nameUnformattedNitro: util.t.xJNb5C,
  tenureReqNumMonths: 3,
  hasWideArt: false,
  glowColor: "#9e9e9e",
  rarity: BadgeRarity.BadgeRarity.COMMON,
};
obj53[obj52.PREMIUM_TENURE_6_MONTH] = {
  id: obj52.PREMIUM_TENURE_6_MONTH,
  nameUnformatted: util.t.VkhVKS,
  nameUnformattedNitro: util.t["4scBFY"],
  tenureReqNumMonths: 6,
  hasWideArt: false,
  glowColor: "#ffa813",
  rarity: BadgeRarity.BadgeRarity.RARE,
};
const obj56 = {
  id: obj52.PREMIUM_TENURE_6_MONTH,
  nameUnformatted: util.t.VkhVKS,
  nameUnformattedNitro: util.t["4scBFY"],
  tenureReqNumMonths: 6,
  hasWideArt: false,
  glowColor: "#ffa813",
  rarity: BadgeRarity.BadgeRarity.RARE,
};
obj53[obj52.PREMIUM_TENURE_12_MONTH] = {
  id: obj52.PREMIUM_TENURE_12_MONTH,
  nameUnformatted: util.t.gzUfNS,
  nameUnformattedNitro: util.t["83Jw2B"],
  tenureReqNumMonths: 12,
  hasWideArt: false,
  glowColor: "#5eacc2",
  rarity: BadgeRarity.BadgeRarity.RARE,
};
const obj57 = {
  id: obj52.PREMIUM_TENURE_12_MONTH,
  nameUnformatted: util.t.gzUfNS,
  nameUnformattedNitro: util.t["83Jw2B"],
  tenureReqNumMonths: 12,
  hasWideArt: false,
  glowColor: "#5eacc2",
  rarity: BadgeRarity.BadgeRarity.RARE,
};
obj53[obj52.PREMIUM_TENURE_24_MONTH] = {
  id: obj52.PREMIUM_TENURE_24_MONTH,
  nameUnformatted: util.t.fuwTPm,
  nameUnformattedNitro: util.t.vRSCKv,
  tenureReqNumMonths: 24,
  hasWideArt: false,
  glowColor: "#6d5cf2",
  rarity: BadgeRarity.BadgeRarity.EPIC,
};
const obj58 = {
  id: obj52.PREMIUM_TENURE_24_MONTH,
  nameUnformatted: util.t.fuwTPm,
  nameUnformattedNitro: util.t.vRSCKv,
  tenureReqNumMonths: 24,
  hasWideArt: false,
  glowColor: "#6d5cf2",
  rarity: BadgeRarity.BadgeRarity.EPIC,
};
obj53[obj52.PREMIUM_TENURE_36_MONTH] = {
  id: obj52.PREMIUM_TENURE_36_MONTH,
  nameUnformatted: util.t.qNhNk4,
  nameUnformattedNitro: util.t.mV86tk,
  tenureReqNumMonths: 36,
  hasWideArt: false,
  glowColor: "#32c102",
  rarity: BadgeRarity.BadgeRarity.EPIC,
};
const obj59 = {
  id: obj52.PREMIUM_TENURE_36_MONTH,
  nameUnformatted: util.t.qNhNk4,
  nameUnformattedNitro: util.t.mV86tk,
  tenureReqNumMonths: 36,
  hasWideArt: false,
  glowColor: "#32c102",
  rarity: BadgeRarity.BadgeRarity.EPIC,
};
obj53[obj52.PREMIUM_TENURE_60_MONTH] = {
  id: obj52.PREMIUM_TENURE_60_MONTH,
  nameUnformatted: util.t["wvX+eD"],
  nameUnformattedNitro: util.t.WcsLxW,
  tenureReqNumMonths: 60,
  hasWideArt: true,
  glowColor: "#f29cc3",
  rarity: BadgeRarity.BadgeRarity.MYTHIC,
};
const obj60 = {
  id: obj52.PREMIUM_TENURE_60_MONTH,
  nameUnformatted: util.t["wvX+eD"],
  nameUnformattedNitro: util.t.WcsLxW,
  tenureReqNumMonths: 60,
  hasWideArt: true,
  glowColor: "#f29cc3",
  rarity: BadgeRarity.BadgeRarity.MYTHIC,
};
obj53[obj52.PREMIUM_TENURE_72_MONTH] = {
  id: obj52.PREMIUM_TENURE_72_MONTH,
  nameUnformatted: util.t["/menIw"],
  nameUnformattedNitro: util.t["Z/qgMK"],
  tenureReqNumMonths: 72,
  hasWideArt: true,
  glowColor: "#078292",
  rarity: BadgeRarity.BadgeRarity.MYTHIC,
};
const obj62 = { HOUR: 1, [1]: "HOUR", DAY: 2, [2]: "DAY" };
const items34 = [obj62.HOUR, 1];
const items35 = [obj62.DAY, 1];
const items36 = [obj62.DAY, 3];
const result = size.fileFinishedImporting("modules/premium/PremiumConstants.tsx");

export const GiftIntentType = gift_intent_type.GiftIntentType;
export const PremiumOfferTypes = {
  PREMIUM_TRIAL: 0,
  [0]: "PREMIUM_TRIAL",
  PREMIUM_DISCOUNT: 1,
  [1]: "PREMIUM_DISCOUNT",
};
export const HighIntentNudgeType = {
  LARGE_FILE_UPLOADS: 1,
  [1]: "LARGE_FILE_UPLOADS",
  CROSS_SERVER_EMOJI: 2,
  [2]: "CROSS_SERVER_EMOJI",
};
export const HIGH_INTENT_NUDGE_DISMISSIBLE_CONTENT_VERSION = 1;
export const PremiumTypes = obj;
export const PREMIUM_TYPE_OVERRIDE_OPTIONS = items;
export const PremiumTypeOrder = frozen;
export const PREMIUM_SUBSCRIPTION_APPLICATION = "521842831262875670";
export const PremiumSubscriptionSKUs = obj2;
export const ACTIVE_MARKETING_PREMIUM_SKUS = items1;
export const ACTIVE_PREMIUM_SKUS = items2;
export const PremiumSubscriptionSKUToPremiumType = frozen1;
export const PremiumTypeToActivePremiumSubscriptionSKU = frozen2;
export const SubscriptionPlans = obj5;
export const GIFT_SUBSCRIPTION_SKU_ID = "1557530423154966548";
export const GiftSubscriptionPlans = frozen3;
export const PREMIUM_PLANS = set;
export const PREMIUM_TIER_2_PLANS = set1;
export const PREMIUM_GUILD_SUBSCRIPTION_PLANS = set2;
export const PREMIUM_MONTHLY_PLANS = set3;
export const NONE_PLANS = set4;
export const PREMIUM_SKU_TO_MONTHLY_PLAN = frozen4;
export const PREMIUM_SKU_TO_YEARLY_PLAN = frozen5;
export const SubscriptionIntervalTypes = obj8;
export const DiscountUserUsageLimitIntervalTypes = {
  DAY: 1,
  [1]: "DAY",
  WEEK: 2,
  [2]: "WEEK",
  MONTH: 3,
  [3]: "MONTH",
  YEAR: 4,
  [4]: "YEAR",
};
export const PREMIUM_TYPE_DISPLAY_NAME = frozen6;
export const SubscriptionPlanInfo = frozen7;
export const PAUSE_ELIGIBLE_PLANS = set5;
export const PREMIUM_YEARLY_DISCOUNT_PERCENT = 16;
export const PREMIUM_6_MONTH_DISCOUNT_PERCENT = 8;
export const PREMIUM_3_MONTH_DISCOUNT_PERCENT = 5;
export const GUILD_BOOST_COST_FOR_PREMIUM_USER_DISCOUNT_PERCENT = 30;
export const STICKER_PACK_FOR_PREMIUM_USER_DISCOUNT_PERCENT = 33;
export const NUM_FREE_GUILD_BOOSTS_WITH_PREMIUM = 2;
export const LEGAL_TERMS_FLASH_DURATION = 500;
export const DEFAULT_MAX_GRACE_PERIOD_DAYS = 3;
export const DEFAULT_MAX_BILLING_RETRY_DAYS = 3;
export const DEFAULT_APPLE_GRACE_PERIOD_DAYS = 28;
export const DEFAULT_GOOGLE_GRACE_PERIOD_DAYS = 30;
export const PAID_SUBSCRIPTION_MAX_GRACE_PERIOD_DAYS = 30;
export const PAID_SUBSCRIPTION_MAX_BILLING_RETRY_DAYS = 7;
export const MAX_ACCOUNT_HOLD_DAYS = 30;
export const BLACK_FRIDAY_2020_GIFT_CODE_BATCH_ID = "775514091874680832";
export const STICKERS_GIFT_CODE_BATCH_ID = "845031178288889946";
export const USER_PREMIUM_OFFER_EXPIRES_APPROACHING_7_DAY_THRESHOLD = 604800000;
export const USER_PREMIUM_OFFER_EXPIRES_APPROACHING_4_DAY_THRESHOLD = 345600000;
export const TRIAL_FOR_EVERYONE_OFFER_EXPIRES_APPROACHING_THRESHOLD = 280800000;
export const MAX_PAYMENT_PROCESSING_TIME_DAYS = 14;
export const PREMIUM_TIER_2_LIKELIHOOD_TRIAL_ID = "520373071933079552";
export const PREMIUM_TIER_2_REACTIVATION_TRIAL_ID = "902329034132684800";
export const PREMIUM_TIER_2_HFU_ONE_WEEK_TRIAL_ID = "983601860436819968";
export const PREMIUM_TIER_2_HFU_TWO_WEEK_TRIAL_ID = "983601860436819969";
export const PREMIUM_TIER_2_HFU_ONE_MONTH_TRIAL_ID = "984244797441048577";
export const PREMIUM_TIER_2_AUTH3_TRIAL_ID = "1004850445463584768";
export const PREMIUM_TIER_2_REFERRAL_TRIAL_ID = "1073698058383917056";
export const PREMIUM_TIER_0_LIKELIHOOD_TRIAL_ID = "1070132870233980928";
export const PREMIUM_TIER_2_ONE_WEEK_REVERSE_TRIAL = "1267968635301789696";
export const PREMIUM_TIER_2_TWO_WEEK_REVERSE_TRIAL = "1267969164312576000";
export const PREMIUM_TIER_2_REVERSE_FOLLOWUP_TRIAL_ID = "1268347360493174784";
export const PREMIUM_TIER_2_QUEST_REWARD_REVERSE_TRIAL_ID = "1271484512081285191";
export const PREMIUM_TIER_2_TRIAL_FOR_EVERYONE_TRIAL_ID = "1161363847311785984";
export const PREMIUM_TIER_2_GOOGLE_PLAY_SIX_MONTH_TRIAL_ID = "1149009610275815424";
export const PREMIUM_TRIAL_IDS_ALL = items9;
export const PREMIUM_TIER_2_3P_ONE_MONTH_TRIAL_ID = "844502143447597056";
export const PREMIUM_TIER_2_LIKELIHOOD_DISCOUNT_ID = "1150904354090532864";
export const PREMIUM_TIER_2_REACTIVATION_DISCOUNT_ID = "1199128659810582528";
export const PREMIUM_TIER_2_CHURN_1_MONTH_DISCOUNT_ID = "1204865493622587392";
export const PREMIUM_TIER_2_CHURN_1_MONTH_10_PERCENT_DISCOUNT_ID = "1552063009336066098";
export const PREMIUM_TIER_2_CHURN_1_MONTH_50_PERCENT_DISCOUNT_ID = "1552063020560154694";
export const PREMIUM_TIER_2_CHURN_3_MONTH_DISCOUNT_ID = "1204867673024888832";
export const PREMIUM_GROUP_TIER_2_1_MONTH_40_PERCENT_DISCOUNT_ID = "1565485890367913984";
export const CHURN_DISCOUNT_IDS = items10;
export const PREMIUM_TIER_2_LIKELIHOOD_1_MONTH_30_PERCENT_DISCOUNT_ID = "1215346678383509504";
export const PREMIUM_TIER_2_LIKELIHOOD_1_MONTH_40_PERCENT_DISCOUNT_ID = "1215366184820539392";
export const PREMIUM_TIER_2_REENGAGEMENT_1_MONTH_40_PERCENT_DISCOUNT_ID = "1488790996522238054";
export const PREMIUM_TIER_2_ANNUAL_25_PERCENT_DISCOUNT_ID = "1223319122125783040";
export const PREMIUM_TIER_2_ANNUAL_20_PERCENT_DISCOUNT_ID = "1223380890109870080";
export const ANNUAL_DISCOUNT_IDS = items11;
export const PREMIUM_TIER_2_ANNUAL_V2_20_PERCENT_DISCOUNT_ID = "1503844767820152833";
export const PREMIUM_TIER_2_ANNUAL_V2_30_PERCENT_DISCOUNT_ID = "1503844767820152834";
export const ANNUAL_V2_DISCOUNT_IDS = items12;
export const PREMIUM_TIER_2_REFERRAL_INCENTIVE_DISCOUNT_ID = "1542641936282681344";
export const TRIAL_OFFERS_REQUIRES_REMINDER_ROLLOUT = items13;
export const DISCOUNT_OFFERS_REQUIRES_REMINDER_ROLLOUT = [];
export const DEFAULT_SOUND_SLOTS = 8;
export const MORE_SOUNDBOARD_SOUNDS = 200;
export const SubscriptionTrials = frozen8;
export const PremiumUpsellTypes = {
  ANIMATED_GUILD_BANNER_TOOLTIP: "animated_guild_banner_tooltip",
  EMOJI_PICKER_SEARCH: "emoji_picker_search",
  EMOJI_PICKER_EMOJI_CLICKED: "emoji_picker_emoji_clicked",
  EMOJI_PICKER_STICKER_CLICKED: "emoji_picker_sticker_clicked",
  EMOJI_PICKER_REACTION_EMOJI_CLICKED: "emoji_picker_reaction_emoji_clicked",
  EMOJI_PICKER_SUPER_REACTION_EMOJI_CLICKED: "emoji_picker_super_reaction_emoji_clicked",
  EMOJI_PICKER_STATUS_EMOJI_CLICKED: "emoji_picker_status_emoji_clicked",
  EMOJI_PICKER_TOP_SERVER_EMOJI_CLICKED: "emoji_picker_top_server_emoji_clicked",
  EMOJI_PICKER_NEWLY_ADDED_EMOJI_CLICKED: "emoji_picker_newly_added_emoji_clicked",
  EMOJI_AUTOSUGGEST_CLICKED: "emoji_autosuggest_clicked",
  EMOJI_AUTOCOMPLETE_INLINE: "emoji_autocomplete_inline",
  EMOJI_AUTOCOMPLETE_MODAL: "emoji_autocomplete_modal",
  EMOJI_IN_MESSAGE_HOVER: "emoji_in_message_hover",
  EMOJI_IN_REACTION_HOVER: "emoji_in_reaction_hover",
  EMOJI_IN_BURST_REACTION_HOVER: "emoji_in_burst_reaction_hover",
  EMOJI_IN_BURST_REACTION_HOVER_UPSELL: "emoji_in_burst_reaction_hover_upsell",
  DEFAULT_EMOJI_MESSAGE_POPOUT: "default_emoji_message_popout",
  DEFAULT_EMOJI_PICKER: "default_emoji_picker",
  DEFAULT_EMOJI_REACTION_POPOUT: "default_emoji_reaction_popout",
  EMOJI_PICKER_FLOATING_UPSELL: "emoji_picker_floating_upsell",
  STICKER_PICKER_FLOATING_UPSELL: "sticker_picker_floating_upsell",
  STICKER_IN_MESSAGE_HOVER: "sticker_in_message_hover",
  EMPTY_STICKER_PICKER_UPSELL: "empty_sticker_picker_upsell",
  STREAM_QUALITY_INDICATOR: "stream_quality_indicator",
  GIFT_STREAM_QUALITY_INDICATOR: "gift_stream_quality_indicator",
  MESSAGE_LENGTH_UPSELL: "message_length_upsell",
  MESSAGE_LENGTH_IN_EDITOR_UPSELL: "message_length_in_editor_upsell",
  CUSTOM_PROFILE_UPSELL: "custom profiles upsell modal",
  CUSTOM_PROFILE_TRY_OUT_UPSELL: "try out custom profile in settings upsell",
  VIDEO_BACKGROUNDS_MODAL: "video backgrounds modal",
  VIDEO_BACKGROUNDS_INLINE: "video backgrounds inline",
  GUILD_CAP_INLINE_SERVER_LIST: "guild_cap_inline_server_list",
  GUILD_PREMIUM_UPSELL_MODAL: "premium guild premium upsell modal",
  GUILD_CAP_INLINE_INVITE_MODAL: "guild_cap_inline_invite_modal",
  GUILD_CAP_MODAL_UPSELL: "guild_cap_modal_upsell",
  PREMIUM_GUILD_IDENTITY_MODAL: "premium guild identity upsell alert",
  CUSTOM_PROFILE_SETTINGS_BANNER_BUTTON: "custom profiles settings banner upsell",
  STICKER_PICKER_UPSELL: "sticker_picker_upsell",
  ANIMATED_AVATAR_PREVIEW_GIF_MODAL: "animated avatar preview gif modal",
  ANIMATED_USER_AVATAR_MODAL: "animated user avatar upsell modal",
  UPLOAD_ERROR_UPSELL: "upload error upsell",
  PREMIUM_GUILD_MEMBER_PROFILE_UPSELL_INLINE: "premium guild member profile upsell inline",
  CONCURRENT_ACTIVITIES: "Concurrent Activities",
  PREMIUM_UNCANCEL_WINBACK_MODAL_VIEWED: "premium_uncancel_winback_modal_viewed",
  ANIMATED_VIDEO_BACKGROUND_NEW_PRESET: "animated_video_background_new_preset",
  LOW_PRICE_EXPERIMENT_TOOLTIP: "low_price_experiment_tooltip",
  PREMIUM_PROFILE_BADGE_UPSELL: "premium_profile_badge_upsell",
  AGGREGATE_PREMIUM_UPSELL_MODAL_FEATURE_EMOJI: "emoji",
  AGGREGATE_PREMIUM_UPSELL_MODAL_FEATURE_PROFILE_CUSTOMIZATION: "profile customization",
  AGGREGATE_PREMIUM_UPSELL_MODAL_FEATURE_HD_STREAMING: "hd streaming",
  AGGREGATE_PREMIUM_UPSELL_MODAL_FEATURE_LARGER_FILE_UPLOADS: "larger file uploads",
  AGGREGATE_PREMIUM_UPSELL_MODAL_FEATURE_BOGO: "bogo",
  VOICE_CHANNEL_EFFECTS_UPSELL: "voice_channel_effects_upsell",
  VOICE_CHANNEL_EFFECTS_BAR_EMOJI_UPSELL: "Voice Channel Effect Bar Emoji Upsell",
  VOICE_CHANNEL_EFFECTS_TOGGLE_CLICKED: "voice_channel_effects_toggle_clicked",
  VOICE_CHANNEL_EFFECTS_TOGGLE_CLICKED_EXPANDED: "voice_channel_effects_toggle_clicked_expanded",
  PROFILE_EFFECTS_INLINE_SETTINGS: "profile_effects_inline_settings",
  PROFILE_EFFECTS_INLINE_SETTINGS_MOBILE: "profile_effects_inline_settings_mobile",
  HIGH_VIDEO_QUALITY_UPSELL: "high_video_quality_upsell",
  PREMIUM_PROFILE_TRY_IT_OUT: "premium_profile_try_it_out",
  BURST_REACTION_RAIL_UPSELL: "burst_reaction_rail_upsell",
  BURST_REACTION_UPSELL: "burst_reaction_upsell",
  BURST_REACTION_QUICK_ACTION_UPSELL: "burst_reaction_quick_action_upsell",
  BURST_REACTION_CONTEXT_MENU_UPSELL: "burst_reaction_context_menu_upsell",
  PREMIUM_CLIENT_THEME_TRY_IT_OUT: "premium_client_theme_try_it_out",
  PREMIUM_CLIENT_THEME_SETTINGS_UPSELL: "premium_client_theme_settings_upsell",
  VIDEO_STAGE_LIMIT: "video_stage_limit",
  SOUND_PICKER_SOUND_CLICKED: "sound_picker_sound_clicked",
  SOUND_QUICK_ACCESS_PICKER_SOUND_CLICKED: "sound_quick_access_picker_sound_clicked",
  SOUNDBOARD_QUICK_ACCESS_PICKER_UPSELL: "soundboard_quick_access_picker_upsell",
  SOUNDBOARD_PICKER_FLOATING_UPSELL: "soundboard_picker_floating_upsell",
  SOUNDBOARD_ECHO_SOUND_DETAILS_UPSELL: "soundboard_echo_sound_details_upsell",
  SOUNDBOARD_NITRO_SOUNDS_CAROUSEL: "soundboard_nitro_sounds_carousel",
  SOUNDBOARD_PREMIUM_DEFAULT_SOUND_CLICKED: "soundboard_premium_default_sound_clicked",
  APP_ICON_UPSELL: "app_icon_upsell",
  COLLECTIBLES_SHOP: "collectibles_shop",
  COLLECTIBLES_PROFILE_SETTINGS_UPSELL: "collectibles_profile_settings_upsell",
  COLLECTIBLES_PREMIUM_MARKETING_PAGE_UPSELL: "collectibles_premium_marketing_page_upsell",
  CLIPS_GUILD_SIDEBAR_COACHMARK_PREMIUM_EARLY_ACCESS_UPSELL:
    "clips_guild_sidebar_coachmark_premium_early_access_upsell",
  CLIPS_GO_LIVE_PREMIUM_EARLY_ACCESS_ROADBLOCK_UPSELL: "clips_go_live_premium_early_access_roadblock_upsell",
  AUTOCLIPS_EA_LAUNCH_ANNOUNCEMENT_UPSELL: "autoclips_ea_launch_announcement_upsell",
  AUTOCLIPS_EA_NITRO_TAB_UPSELL: "autoclips_ea_nitro_tab_upsell",
  AUTOCLIPS_EA_NITRO_MARKETING_CARD_UPSELL: "autoclips_ea_nitro_marketing_card_upsell",
  AUTOCLIPS_EA_CHAT_UPSELL: "autoclips_ea_chat_upsell",
  AUTOCLIPS_EA_CAPTURE_MODE_ROADBLOCK_UPSELL: "autoclips_ea_capture_mode_roadblock_upsell",
  AUTOCLIPS_EA_POST_SESSION_UPSELL: "autoclips_ea_post_session_upsell",
  CUSTOM_NOTIFICATION_SOUNDS_UPSELL: "custom_notification_sounds_upsell",
  CUSTOM_NOTIFICATION_SOUNDS_SETTINGS_UPSELL: "custom_notification_sounds_settings_inline_upsell",
  HD_STREAMING_VIEWER_UPSELL: "hd_streaming_viewer_upsell",
  SCHEDULED_MESSAGES_MODAL_UPSELL: "scheduled_messages_modal_upsell",
  TRY_IT_OUT_MODAL_UPSELL: "try_it_out_modal_upsell",
  ANIMATED_BANNER_MODAL_UPSELL: "animated_banner_modal_upsell",
  ANIMATED_AVATAR_MODAL_UPSELL: "animated_avatar_modal_upsell",
  PROFILE_EFFECT_MODAL_UPSELL: "profile_effect_modal_upsell",
  AVATAR_DECORATION_MODAL_UPSELL: "avatar_decoration_modal_upsell",
  NAMEPLATE_MODAL_UPSELL: "nameplate_modal_upsell",
  RECENT_AVATARS_ROADBLOCK_UPSELL: "recent_avatars_roadblock_upsell",
  BADGE_REORDERING_UPSELL: "badge_reordering_upsell",
  NITRO_UPLOAD_BADGE_UPSELL: "nitro_upload_badge_upsell",
  EMOJI_EVERYWHERE_INLINE_UPSELL: "emoji_everywhere_inline_upsell",
  EMOJI_EVERYWHERE_UPSELL: "emoji_everywhere_upsell",
  STICKERS_EVERYWHERE_INLINE_UPSELL: "stickers_everywhere_inline_upsell",
  STICKERS_EVERYWHERE_UPSELL: "stickers_everywhere_upsell",
  SOUNDBOARD_EVERYWHERE_INLINE_UPSELL: "soundboard_everywhere_inline_upsell",
  SOUNDBOARD_EVERYWHERE_UPSELL: "soundboard_everywhere_upsell",
  LARGER_FILE_UPLOAD_INLINE_UPSELL: "larger_file_upload_inline_upsell",
  LARGER_FILE_UPLOAD_UPSELL: "larger_file_upload_upsell",
  ANIMATED_EMOJI_UPSELL: "animated_emoji_upsell",
  CLIENT_THEMES_UPSELL: "client_themes_upsell",
  CUSTOM_THEMES_UPSELL: "custom_themes_upsell",
  APP_ICON_INLINE_UPSELL: "app_icons_inline_upsell",
  STREAM_QUALITY_UPSELL: "stream_quality_upsell",
  CUSTOM_TYPING_INDICATOR_VIEWER_POPOUT: "custom_typing_indicator_viewer_popout",
};
export const PurchasedFlags = obj40;
export const SKU_ID_PURCHASED_FLAGS = frozen9;
export const MAX_PREMIUM_TIER_0_ATTACHMENT_SIZE = 52428800;
export const MAX_ECLAIR_SIZE = 104857600;
export const MAX_PREMIUM_TIER_1_ATTACHMENT_SIZE = 52428800;
export const MAX_PREMIUM_TIER_2_ATTACHMENT_SIZE = 524288000;
export const MAX_PREMIUM_TIER_2_ATTACHMENT_SIZE_1GB = 1073741824;
export const MAX_BOOSTED_GUILD_TIER_2_ATTACHMENT_SIZE = 52428800;
export const MAX_BOOSTED_GUILD_TIER_3_ATTACHMENT_SIZE = 104857600;
export const MAX_GUILD_FILE_SIZE_50_MB = 52428800;
export const MAX_GUILD_FILE_SIZE_100_MB = 104857600;
export const MAX_GUILD_FILE_SIZE_250_MB = 262144000;
export const DEFAULT_STICKER_SLOTS = 5;
export const IncrementalStickerCountsByTier = obj42;
export const TotalStickerCountsByTier = obj43;
export const TotalSoundboardSoundCountsByTier = obj44;
export const PerkIcons = {
  EMOJI: 1,
  [1]: "EMOJI",
  AUDIO: 2,
  [2]: "AUDIO",
  ANIMATED: 3,
  [3]: "ANIMATED",
  CUSTOMIZATION: 4,
  [4]: "CUSTOMIZATION",
  UPLOAD: 5,
  [5]: "UPLOAD",
  VANITY: 6,
  [6]: "VANITY",
  STREAM: 7,
  [7]: "STREAM",
  STICKER: 8,
  [8]: "STICKER",
  CUSTOM_ROLE_ICON: 11,
  [11]: "CUSTOM_ROLE_ICON",
  STAGE_VIDEO: 12,
  [12]: "STAGE_VIDEO",
  SOUNDBOARD: 13,
  [13]: "SOUNDBOARD",
};
export const BoostedGuildFeatures = frozen10;
export const ORDERED_PREMIUM_SUBSCRIPTION_PLANS = items27;
export const ORDERED_PREMIUM_GUILD_SUBSCRIPTION_PLANS = items28;
export const AnalyticsPremiumFeatureNames = {
  SOUNDBOARD_PLAY: "soundboard play",
  PROFILE_THEME_COLOR: "profile_theme_color",
  PROFILE_BANNER: "profile_banner",
  ANIMATED_AVATAR: "animated_avatar",
  AVATAR_DECORATION: "avatar_decoration",
  CLIENT_THEME: "client_theme",
  PROFILE_EFFECT: "profile_effect",
  DISPLAY_NAME_STYLES: "display_name_styles",
  TYPING_INDICATOR: "typing_indicator",
  PRESET: "preset",
};
export const AnalyticsPremiumFeatureTiers = { FREE: "free", PREMIUM_STANDARD: "premium-standard" };
export const DISCOUNTS = {
  [obj5.PREMIUM_YEAR_TIER_0]: 16,
  [obj5.PREMIUM_YEAR_TIER_1]: 16,
  [obj5.PREMIUM_YEAR_TIER_2]: 16,
  [obj5.PREMIUM_6_MONTH_TIER_2]: 8,
  [obj5.PREMIUM_3_MONTH_TIER_2]: 5,
};
export const StreamQualities = obj49;
export const StreamQualitiesToPremiumType = frozen11;
export const PremiumMarketingEntrypoints = {
  UserSettings: 0,
  [0]: "UserSettings",
  ApplicationStoreHome: 1,
  [1]: "ApplicationStoreHome",
};
export const PremiumGiftStyles = obj51;
export const InboundPromotionErrorCodes = {
  USER_NOT_VERIFIED: "user_not_verified",
  NO_CODE_BODY: "no_code_body",
  NO_PROMOTION: "no_promotion",
  CODE_CLAIMED: "code_claimed",
  EXISTING_SUBSCRIBER: "existing_subscriber",
  PREVIOUS_SUBSCRIBER: "previous_subscriber",
  BLOCKED_PAYMENT: "blocked_payment",
};
export const PromotionFlags = frozen12;
export const PremiumUserLimits = frozen13;
export const PremiumFeatureHelperActions = {
  EXPLORE_ALL_PERKS_CLICKED: "explore_all_perks_clicked",
  HELPER_COLLAPSED: "helper_collapsed",
  HELPER_UNCOLLAPSED: "helper_uncollapsed",
  UNLOCK_EMOJI_CLICKED: "unlock_emoji_clicked",
  CUSTOM_PROFILES_CLICKED: "custom_profiles_clicked",
  SERVER_BOOSTS_CLICKED: "server_boosts_clicked",
  HELPER_DISMISSED: "premium_feature_helper_dismissed",
  HELPER_RENDERED: "premium_feature_helper_rendered",
};
export const PremiumFeatureHelperSteps = {
  EMOJI_TUTORIAL_STARTED: "emoji_tutorial_started",
  EMOJI_INTRO_VIEWED: "emoji_intro_viewed",
  EMOJI_PROMPT_VIEWED: "emoji_prompt_viewed",
  CUSTOM_PROFILE_TUTORIAL_STARTED: "custom_profile_tutorial_started",
  CUSTOM_PROFILE_AVATAR_INTRO_VIEWED: "custom_profile_avatar_intro_viewed",
  CUSTOM_PROFILE_AVATAR_DECORATIONS_VIEWED: "custom_profile_avatar_decorations_viewed",
  CUSTOM_PROFILE_BANNER_INTRO_VIEWED: "custom_profile_banner_intro_viewed",
  CUSTOM_PROFILE_THEME_INTRO_VIEWED: "custom_profile_theme_intro_viewed",
  SERVER_PROFILE_INTRO_VIEWED: "server_profile_intro_viewed",
  SERVER_BOOST_TUTORIAL_STARTED: "server_boost_tutorial_started",
  BOOST_INTRO_VIEWED: "boost_intro_viewed",
  BOOST_PROMPT_VIEWED: "boost_prompt_viewed",
};
export const BoostingUpsellAction = { BOOST: "boost", DISMISS: "dismiss" };
export const ReferralTrialsAnalyticSteps = {
  BADGE_TOOLTIP_VIEWED: "share_nitro_bagde_tooltip_viewed",
  BADGE_CLICKED: "share_nitro_badge_clicked",
  FLOW_STARTED: "share_nitro_flow_started",
  FLOW_COMPLETED: "share_nitro_flow_completed",
};
export const LegacyPricingCountries = set6;
export const LegacySeasonalGiftStyles = items29;
export const STANDARD_GIFT_OPTIONS = items30;
export const NITROWEEN_GIFT_OPTIONS = items31;
export const SEASONAL_GIFT_OPTIONS = items32;
export const AllSeasonalGiftStyles = combined;
export const CUSTOM_GIFT_MESSAGE_MAX_LENGTH = 190;
export const GiftIntentSecondaryAction = { VIEW_ALL: "view_all", SEND_MESSAGE: "send_message" };
export const GiftingOrigin = {
  DM_CHANNEL: 0,
  [0]: "DM_CHANNEL",
  SHOP_PAGE: 1,
  [1]: "SHOP_PAGE",
  USER_PROFILE_WISHLIST: 2,
  [2]: "USER_PROFILE_WISHLIST",
  DM_CHANNEL_WISHLIST: 3,
  [3]: "DM_CHANNEL_WISHLIST",
  GUILD_CHANNEL: 4,
  [4]: "GUILD_CHANNEL",
  BADGE_DIRECTORY: 5,
  [5]: "BADGE_DIRECTORY",
};
export const DISCOUNT_DURATION_FALLBACK = 1;
export const DISCOUNT_PERCENTAGE_FALLBACK = 30;
export const ANNUAL_DISCOUNT_PERCENTAGE_FALLBACK = 20;
export const PRICE_PLACEHOLDER = "$...";
export const TieredTenureBadge = obj52;
export const TIERED_TENURE_BADGE_ORDER = items33;
export const TENURE_BADGES = obj53;
export const FractionalPremiumStates = {
  NONE: 0,
  [0]: "NONE",
  FP_ONLY: 1,
  [1]: "FP_ONLY",
  FP_SUB_PAUSED: 2,
  [2]: "FP_SUB_PAUSED",
};
export const FractionalPremiumIntervalTypes = obj62;
export const FRACTIONAL_PREMIUM_SKU_INTERVAL_COUNTS = {
  [FractionalPremiumSKUs.FractionalPremiumSKUs.PREMIUM_TIER_2_1_HOUR]: items34,
  [FractionalPremiumSKUs.FractionalPremiumSKUs.PREMIUM_TIER_2_1_DAY]: items35,
  [FractionalPremiumSKUs.FractionalPremiumSKUs.PREMIUM_TIER_2_3_DAY]: items36,
};
export const NAMESPACE_SNOWFLAKE_UUID = "8e884ace-bee4-12e4-8dfc-aa07a5b093db";
export const PREMIUM_PLAN_SELECTION_ACTION_SHEET_KEY = "PremiumPlanSelectionActionSheetWithOrderCTX";
