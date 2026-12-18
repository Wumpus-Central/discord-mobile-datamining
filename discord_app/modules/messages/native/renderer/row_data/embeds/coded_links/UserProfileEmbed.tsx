// discord_app/modules/messages/native/renderer/row_data/embeds/coded_links/UserProfileEmbed.tsx
import utils_ColorUtils from "../../../../../../../../discord_common/js/shared/utils/ColorUtils.tsx";
import util from "../../../../../../../intl/index.native.tsx";
import Constants from "../../../../../../instant_invite/Constants.tsx";
import RowGeneratorStyleSheet from "../../../RowGeneratorStyleSheet.tsx";
import getEmbedThemeColorsDefault from "../getEmbedThemeColors.tsx";
import UserProfileEmbedCard from "../../../../../../user_profile/native/UserProfileEmbedCard.tsx";
import UserProfileEmbedRenderingMobileExperiment from "../../../../../../user_profile/experiments/UserProfileEmbedRenderingMobileExperiment.tsx";
import CodedLinksConstants from "CodedLinksConstants.tsx";
import size from "../../../../../../../../_runtime/metro/00002__.js";

const CodedLinkExtendedType = CodedLinksConstants.CodedLinkExtendedType;
const InviteTypes = Constants.InviteTypes;
const result = size.fileFinishedImporting(
  "modules/messages/native/renderer/row_data/embeds/coded_links/UserProfileEmbed.tsx",
);

export function createUserProfileEmbed(code, guild_id, theme) {
  if (obj.getIsUserProfileEmbedRenderingMobileEnabled("UserProfileEmbed")) {
    guild_id = undefined;
    if (guild_id != null) {
      guild_id = guild_id.guild_id;
    }
    let id;
    if (guild_id != null) {
      id = guild_id.id;
    }
    const userProfileEmbedCard = UserProfileEmbedCard.readUserProfileEmbedCard(code, guild_id, id);
    const type = userProfileEmbedCard.type;
    if ("loading" === type) {
      const tmp35 = getEmbedThemeColorsDefault(theme);
      const obj2 = { headerText: null, resolvingGradientEnd: null, resolvingGradientStart: null, type: null };
      const intl10 = util.intl;
      obj2.headerText = intl10.string(util.t.ZTNur7).toUpperCase();
      ({ resolvingGradientEnd: obj12.resolvingGradientEnd, resolvingGradientStart: obj12.resolvingGradientStart } =
        tmp35.colors);
      obj2.type = InviteTypes.GUILD;
      const merged = Object.assign(tmp35.baseColors);
      return obj2;
    } else if ("hidden" === type) {
      return null;
    } else if ("restricted" === type) {
      ({ speedBumpType, displayName, avatarUri: avatarUri3 } = userProfileEmbedCard);
      const tmp29 = getEmbedThemeColorsDefault(theme);
      const colors2 = tmp29.colors;
      const obj3 = {};
      const merged1 = Object.assign(tmp29.baseColors);
      obj3.thumbnailCornerRadius = 25;
      obj3.thumbnailUrl = avatarUri3;
      const intl6 = util.intl;
      obj3.headerText = intl6.string(util.t.JxM9jQ).toUpperCase();
      const intl7 = util.intl;
      obj3.titleText = intl7.string(util.t.b33pLD);
      obj3.titleColor = colors2.titleColor;
      const intl8 = util.intl;
      if ("block" === speedBumpType) {
        let prop = util.t["8F+WNz"];
      } else {
        prop = util.t["/cZp5s"];
      }
      const obj4 = { username: displayName };
      obj3.subtitle = intl8.formatToPlainString(prop, obj4);
      obj3.subtitleColor = colors2.subtitleColor;
      const intl9 = util.intl;
      obj3.acceptLabelText = intl9.string(util.t.iXAna6);
      ({
        acceptLabelGreenColor: obj10.acceptLabelColor,
        acceptLabelGreenBackgroundColor: obj10.acceptLabelBackgroundColor,
      } = colors2);
      obj3.canBeAccepted = true;
      obj3.embedCanBeTapped = true;
      obj3.type = InviteTypes.GUILD;
      return obj3;
    } else if ("card" === type) {
      ({ username: username2, pronouns: pronouns2 } = userProfileEmbedCard);
      ({ title: title2, avatarUri: avatarUri2, isPrivate } = userProfileEmbedCard);
      ({ colors, baseColors } = getEmbedThemeColorsDefault(theme));
      let formatToPlainStringResult = username2;
      if ("" !== pronouns2) {
        const intl3 = util.intl;
        const obj5 = { username: username2, pronouns: pronouns2 };
        formatToPlainStringResult = intl3.formatToPlainString(util.t["lD2bO/"], obj5);
      }
      const obj6 = {};
      const merged2 = Object.assign(baseColors);
      obj6.thumbnailCornerRadius = 25;
      obj6.thumbnailUrl = avatarUri2;
      const intl4 = util.intl;
      const t = util.t;
      const tmp22 = getEmbedThemeColorsDefault(theme);
      obj6.headerText = intl4.string(isPrivate ? t.KPnd2O : t.JxM9jQ).toUpperCase();
      obj6.titleText = title2;
      obj6.titleColor = colors.titleColor;
      obj6.subtitle = formatToPlainStringResult;
      obj6.subtitleColor = colors.subtitleColor;
      const intl5 = util.intl;
      obj6.acceptLabelText = intl5.string(util.t.iXAna6);
      ({
        acceptLabelGreenColor: obj9.acceptLabelColor,
        acceptLabelGreenBackgroundColor: obj9.acceptLabelBackgroundColor,
      } = colors);
      obj6.canBeAccepted = true;
      obj6.embedCanBeTapped = true;
      obj6.type = InviteTypes.GUILD;
      return obj6;
    } else if ("native_card" === type) {
      ({ title, username, pronouns, viewProfileButtonColor, mutuals } = userProfileEmbedCard);
      const obj7 = {};
      ({ displayNameStyles, avatarUri, bannerUri, bannerColor, frame } = userProfileEmbedCard);
      const merged3 = Object.assign(getEmbedThemeColorsDefault(theme).baseColors);
      obj7.headerText = null;
      obj7.type = null;
      obj7.extendedType = CodedLinkExtendedType.USER_PROFILE_EMBED;
      obj7.embedCanBeTapped = true;
      const intl = util.intl;
      obj7.acceptLabelText = intl.string(util.t.iXAna6);
      let processColorOrThrowResult;
      if (null != viewProfileButtonColor) {
        processColorOrThrowResult = RowGeneratorStyleSheet.processColorOrThrow(viewProfileButtonColor);
        const tmpResult4 = RowGeneratorStyleSheet;
      }
      obj7.acceptLabelBackgroundColor = processColorOrThrowResult;
      obj7.displayName = title;
      obj7.displayNameStyles = displayNameStyles;
      obj7.username = username;
      obj7.pronouns = pronouns;
      obj7.avatarUrl = avatarUri;
      obj7.bannerUrl = bannerUri;
      const tmpResult5 = RowGeneratorStyleSheet;
      obj7.bannerColor = tmpResult5.processColorOrThrow(utils_ColorUtils.int2hex(bannerColor));
      obj7.mutuals = mutuals;
      obj7.frame = frame;
      const intl2 = util.intl;
      const obj8 = { name: title };
      items = [intl2.formatToPlainString(util.t["8yRya1"], obj8)];
      let tmp14 = null != username;
      if (tmp14) {
        tmp14 = "" !== username;
      }
      if (tmp14) {
        items.push(username);
      }
      if ("" !== pronouns) {
        items.push(pronouns);
      }
      let mutualFriendsLabel;
      if (mutuals != null) {
        mutualFriendsLabel = mutuals.mutualFriendsLabel;
      }
      if (null != mutualFriendsLabel) {
        items.push(mutuals.mutualFriendsLabel);
      }
      let mutualGuildsLabel;
      if (mutuals != null) {
        mutualGuildsLabel = mutuals.mutualGuildsLabel;
      }
      if (null != mutualGuildsLabel) {
        items.push(mutuals.mutualGuildsLabel);
      }
      obj7.accessibilityLabel = items.join(", ");
      return obj7;
    }
    const tmpResult = UserProfileEmbedCard;
  } else {
    return null;
  }
  obj = UserProfileEmbedRenderingMobileExperiment;
}
