// === Module 8016: SafetyToastsUtils ===

// Module 8016 (SafetyToastsUtils)
import util from "util" /* 1113 */;
import _modDef2881 from "module_2881" /* 2881 */;
import _modDef3085 from "module_3085" /* 3085 */;
import _modDef3603 from "module_3603" /* 3603 */;
import _modDef4989 from "module_4989" /* 4989 */;
import UserUtilsDefault from "UserUtils" /* 5299 */;
import NicknameUtilsDefault from "NicknameUtils" /* 5857 */;
import CopyRefreshV3Split from "CopyRefreshV3Split" /* 6683 */;
import ChannelStore from "ChannelStore" /* 5093 */;
import UserStore from "UserStore" /* 1389 */;

require = fn;
const SafetyToastType = fn(8010).SafetyToastType;
const size = fn(2);
const result = size.fileFinishedImporting("modules/safety_common/SafetyToastsUtils.tsx");

export function getSafetyToastTypeContent(BLOCK_SUCCESS, id, channelId) {
  const user = UserStore.getUser(id);
  const channel = ChannelStore.getChannel(channelId);
  let guild_id;
  if (channel != null) {
    guild_id = channel.guild_id;
  }
  id = undefined;
  if (channel != null) {
    id = channel.id;
  }
  let name = NicknameUtilsDefault.getName(guild_id, id, user);
  if (name == null) {
    name = UserUtilsDefault.getGlobalName(user);
    const tmp3Result = UserUtilsDefault;
  }
  if (SafetyToastType.IGNORE_SUCCESS === BLOCK_SUCCESS) {
    const intl20 = util.intl;
    const obj2 = { username: name };
    return intl20.formatToPlainString(util.t["+joqrP"], obj2);
  } else if (SafetyToastType.UNIGNORE_SUCCESS === BLOCK_SUCCESS) {
    const intl19 = util.intl;
    const obj4 = { username: name };
    return intl19.formatToPlainString(util.t.THExKa, obj4);
  } else if (SafetyToastType.BLOCK_SUCCESS === BLOCK_SUCCESS) {
    const intl18 = util.intl;
    const obj5 = { username: name };
    return intl18.formatToPlainString(util.t.XXPrIs, obj5);
  } else if (SafetyToastType.UNBLOCK_SUCCESS === BLOCK_SUCCESS) {
    const intl17 = util.intl;
    const obj6 = { username: name };
    return intl17.formatToPlainString(util.t.uExcGX, obj6);
  } else if (SafetyToastType.MUTE_SUCCESS === BLOCK_SUCCESS) {
    const intl16 = util.intl;
    const obj7 = { username: name };
    return intl16.formatToPlainString(util.t.X4NtYb, obj7);
  } else if (SafetyToastType.UNMUTE_SUCCESS === BLOCK_SUCCESS) {
    const intl15 = util.intl;
    const obj8 = { username: name };
    return intl15.formatToPlainString(util.t.tRaBfY, obj8);
  } else if (SafetyToastType.REPORT_SUCCESS === BLOCK_SUCCESS) {
    const intl14 = util.intl;
    const obj9 = { username: name };
    return intl14.formatToPlainString(util.t.FOptFU, obj9);
  } else if (SafetyToastType.AGE_VERIFICATION_ERROR === BLOCK_SUCCESS) {
    const intl13 = util.intl;
    return intl13.string(CopyRefreshV3Split.pickCopyRefreshV3Split(util.t.c6kn6F, _modDef4989.IK9rxE));
  } else if (SafetyToastType.AGE_VERIFICATION_FAE_FAILED === BLOCK_SUCCESS) {
    const intl12 = util.intl;
    return intl12.string(_modDef3603["9F2y52"]);
  } else if (SafetyToastType.AGE_VERIFICATION_ID_FAILED === BLOCK_SUCCESS) {
    const intl11 = util.intl;
    return intl11.string(_modDef3603["40UKek"]);
  } else if (SafetyToastType.AGE_VERIFICATION_UNDERAGE === BLOCK_SUCCESS) {
    const intl10 = util.intl;
    return intl10.string(_modDef3603.XBGt7g);
  } else if (SafetyToastType.AGE_VERIFICATION_VERIFIED === BLOCK_SUCCESS) {
    const intl9 = util.intl;
    return intl9.string(util.t["7nKAXx"]);
  } else if (SafetyToastType.GENERIC_ERROR === BLOCK_SUCCESS) {
    const intl8 = util.intl;
    return intl8.string(util.t.zBpoc7);
  } else if (SafetyToastType.REPORT_TO_MOD_SUCCESS === BLOCK_SUCCESS) {
    const intl7 = util.intl;
    return intl7.string(_modDef3085.iBypeZ);
  } else if (SafetyToastType.SAFETY_FEEDBACK_SUCCESS === BLOCK_SUCCESS) {
    const intl6 = util.intl;
    return intl6.string(util.t.TcFR5k);
  } else if (SafetyToastType.EXISTING_USER_AGE_GATE_SUCCESS === BLOCK_SUCCESS) {
    const intl5 = util.intl;
    return intl5.string(util.t["susqq/"]);
  } else if (SafetyToastType.AGE_VERIFICATION_METHOD_UNAVAILABLE === BLOCK_SUCCESS) {
    const intl4 = util.intl;
    return intl4.string(_modDef3603.vVwFCK);
  } else if (SafetyToastType.FAMILY_CENTER_TEEN_SETTINGS_SAVE_ERROR === BLOCK_SUCCESS) {
    const intl3 = util.intl;
    return intl3.string(_modDef2881.fZG8IY);
  } else if (SafetyToastType.FAMILY_CENTER_TEEN_SETTINGS_LOAD_ERROR === BLOCK_SUCCESS) {
    const intl2 = util.intl;
    return intl2.string(_modDef2881.onKDuP);
  } else {
    const intl = util.intl;
    return intl.string(util.t["+c5xtT"]);
  }
}