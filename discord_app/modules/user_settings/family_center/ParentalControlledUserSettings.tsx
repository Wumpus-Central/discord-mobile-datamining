// === Module 16885: ParentalControlledUserSettings ===

// Module 16885 (ParentalControlledUserSettings)
import discord_common_shallowEqualDefault from "discord_common/shallowEqual" /* 558 */;
import Constants from "Constants" /* 1071 */;
import preloaded_user_settings from "preloaded_user_settings" /* 1197 */;
import wrappers from "wrappers" /* 1228 */;
import UserSettings from "UserSettings" /* 5068 */;
import DMSafetyConstants from "DMSafetyConstants" /* 5070 */;
import SpendingLimitUtils from "SpendingLimitUtils" /* 16887 */;
import ParentalControlledUserSettingsDefinitions_mod from "ParentalControlledUserSettingsDefinitions" /* 16886 */;
import size from "module_2" /* 2 */;

const constants = DMSafetyConstants.ExplicitContentFilterTypes;
const AllFriendSourceFlags = Constants.AllFriendSourceFlags;
let ParentalControlledUserSettingsDefinitions = ParentalControlledUserSettingsDefinitions_mod;
const result = ParentalControlledUserSettingsDefinitions.defineParentalControlledSetting("textAndImages", "explicitContentSettings", UserSettings.explicitContentFromProto, UserSettings.explicitContentToProto, { comparator: discord_common_shallowEqualDefault });
let ParentalControlledUserSettingsDefinitions = ParentalControlledUserSettingsDefinitions_mod;
const result1 = ParentalControlledUserSettingsDefinitions.defineParentalControlledSetting("textAndImages", "explicitContentFilter", (value) => {
  let NON_FRIENDS;
  if (value != null) {
    NON_FRIENDS = value.value;
  }
  if (NON_FRIENDS == null) {
    NON_FRIENDS = constants.NON_FRIENDS;
  }
  return NON_FRIENDS;
}, (value) => {
  const UInt32Value = wrappers.UInt32Value;
  return UInt32Value.create({ value });
});
let ParentalControlledUserSettingsDefinitions = ParentalControlledUserSettingsDefinitions_mod;
let obj = { comparator: discord_common_shallowEqualDefault };
const result2 = ParentalControlledUserSettingsDefinitions.defineParentalControlledSetting("textAndImages", "goreContentSettings", UserSettings.goreContentFromProto, UserSettings.goreContentToProto, { comparator: discord_common_shallowEqualDefault });
let ParentalControlledUserSettingsDefinitions = ParentalControlledUserSettingsDefinitions_mod;
const result3 = ParentalControlledUserSettingsDefinitions.defineParentalControlledSetting("privacy", "defaultMessageRequestRestricted", (value) => {
  value = undefined;
  if (value != null) {
    value = value.value;
  }
  return value;
}, (value) => {
  const BoolValue = wrappers.BoolValue;
  return BoolValue.create({ value });
});
let ParentalControlledUserSettingsDefinitions = ParentalControlledUserSettingsDefinitions_mod;
const result4 = ParentalControlledUserSettingsDefinitions.defineParentalControlledSetting("privacy", "defaultGuildsRestricted", (arg0) => {
  let flag = arg0;
  if (arg0 == null) {
    flag = false;
  }
  return flag;
}, (arg0) => arg0);
let ParentalControlledUserSettingsDefinitions = ParentalControlledUserSettingsDefinitions_mod;
const result5 = ParentalControlledUserSettingsDefinitions.defineParentalControlledSetting("privacy", "defaultGuildsRestrictedV2", (value) => {
  value = undefined;
  if (value != null) {
    value = value.value;
  }
  return value;
}, (value) => {
  const BoolValue = wrappers.BoolValue;
  return BoolValue.create({ value });
});
let ParentalControlledUserSettingsDefinitions = ParentalControlledUserSettingsDefinitions_mod;
const result6 = ParentalControlledUserSettingsDefinitions.defineParentalControlledSetting("privacy", "friendSourceFlags", (value) => {
  value = undefined;
  if (value != null) {
    value = value.value;
  }
  if (value == null) {
    value = AllFriendSourceFlags;
  }
  return value;
}, (value) => {
  const UInt32Value = wrappers.UInt32Value;
  return UInt32Value.create({ value });
});
let ParentalControlledUserSettingsDefinitions = ParentalControlledUserSettingsDefinitions_mod;
const result7 = ParentalControlledUserSettingsDefinitions.defineParentalControlledSetting("privacy", "dropsOptedOut", (value) => {
  let flag;
  if (value != null) {
    flag = value.value;
  }
  if (flag == null) {
    flag = false;
  }
  return flag;
}, (value) => {
  const BoolValue = wrappers.BoolValue;
  return BoolValue.create({ value });
});
let ParentalControlledUserSettingsDefinitions = ParentalControlledUserSettingsDefinitions_mod;
const result8 = ParentalControlledUserSettingsDefinitions.defineParentalControlledSetting("privacy", "quests3PDataOptedOut", (value) => {
  let flag;
  if (value != null) {
    flag = value.value;
  }
  if (flag == null) {
    flag = false;
  }
  return flag;
}, (value) => {
  const BoolValue = wrappers.BoolValue;
  return BoolValue.create({ value });
});
let ParentalControlledUserSettingsDefinitions = ParentalControlledUserSettingsDefinitions_mod;
let obj2 = { comparator: discord_common_shallowEqualDefault };
const result9 = ParentalControlledUserSettingsDefinitions.defineParentalControlledSetting("safetySettings", "spendingLimitSettings", (oneTimePurchaseLimit) => {
  oneTimePurchaseLimit = undefined;
  if (oneTimePurchaseLimit != null) {
    oneTimePurchaseLimit = oneTimePurchaseLimit.oneTimePurchaseLimit;
  }
  let tmp2 = null;
  if (null != oneTimePurchaseLimit) {
    const obj = { amount: null, currency: null };
    const _Number = Number;
    obj.amount = Number(oneTimePurchaseLimit.amount);
    obj.currency = oneTimePurchaseLimit.currency;
    tmp2 = obj;
  }
  return tmp2;
}, (arg0) => {
  if (null == arg0) {
    const SpendingLimitSettings2 = preloaded_user_settings.SpendingLimitSettings;
    return SpendingLimitSettings2.create({});
  } else {
    ({ amount, currency } = arg0);
    const SpendingLimitSettings = preloaded_user_settings.SpendingLimitSettings;
    const obj = { oneTimePurchaseLimit: null };
    const SpendingLimit = preloaded_user_settings.SpendingLimit;
    const obj2 = { amount: null, currency: null };
    const _String = String;
    obj2.amount = String(amount);
    obj2.currency = currency;
    obj.oneTimePurchaseLimit = SpendingLimit.create(obj2);
    return SpendingLimitSettings.create(obj);
  }
}, { comparator: SpendingLimitUtils.spendingLimitEqual });
let ParentalControlledUserSettingsDefinitions = ParentalControlledUserSettingsDefinitions_mod;
const result10 = ParentalControlledUserSettingsDefinitions.defineParentalControlledSetting("safetySettings", "subscriptionPurchasesAllowed", (value) => {
  value = undefined;
  if (value != null) {
    value = value.value;
  }
  return value;
}, (value) => {
  const BoolValue = wrappers.BoolValue;
  return BoolValue.create({ value });
});
const result11 = size.fileFinishedImporting("modules/user_settings/family_center/ParentalControlledUserSettings.tsx");

export const ParentalControlledExplicitContent = result;
export const ParentalControlledLegacyExplicitContent = result1;
export const ParentalControlledGoreContent = result2;
export const ParentalControlledDefaultMessageRequestRestricted = result3;
export const ParentalControlledDefaultGuildsRestricted = result4;
export const ParentalControlledDefaultGuildsRestrictedV2 = result5;
export const ParentalControlledFriendSourceFlags = result6;
export const ParentalControlledDropsOptedOut = result7;
export const ParentalControlledQuests3PDataOptedOut = result8;
export const ParentalControlledSpendingLimit = result9;
export const ParentalControlledSubscriptionPurchasesAllowed = result10;