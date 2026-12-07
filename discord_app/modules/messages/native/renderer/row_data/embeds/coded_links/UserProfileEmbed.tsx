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
      const tmp27 = getEmbedThemeColorsDefault(theme);
      const obj2 = { headerText: null, resolvingGradientEnd: null, resolvingGradientStart: null, type: null };
      const intl9 = util.intl;
      obj2.headerText = intl9.string(util.t.ZTNur7).toUpperCase();
      ({ resolvingGradientEnd: obj11.resolvingGradientEnd, resolvingGradientStart: obj11.resolvingGradientStart } =
        tmp27.colors);
      obj2.type = InviteTypes.GUILD;
      const merged = Object.assign(tmp27.baseColors);
      return obj2;
    } else if ("hidden" === type) {
      return null;
    } else if ("restricted" === type) {
      ({ speedBumpType, displayName, avatarUri: avatarUri3 } = userProfileEmbedCard);
      const tmp21 = getEmbedThemeColorsDefault(theme);
      const colors2 = tmp21.colors;
      const obj3 = {};
      const merged1 = Object.assign(tmp21.baseColors);
      obj3.thumbnailCornerRadius = 25;
      obj3.thumbnailUrl = avatarUri3;
      const intl5 = util.intl;
      obj3.headerText = intl5.string(util.t.JxM9jQ).toUpperCase();
      const intl6 = util.intl;
      obj3.titleText = intl6.string(util.t.b33pLD);
      obj3.titleColor = colors2.titleColor;
      const intl7 = util.intl;
      if ("block" === speedBumpType) {
        let prop = util.t["8F+WNz"];
      } else {
        prop = util.t["/cZp5s"];
      }
      const obj4 = { username: displayName };
      obj3.subtitle = intl7.formatToPlainString(prop, obj4);
      obj3.subtitleColor = colors2.subtitleColor;
      const intl8 = util.intl;
      obj3.acceptLabelText = intl8.string(util.t.iXAna6);
      ({
        acceptLabelGreenColor: obj9.acceptLabelColor,
        acceptLabelGreenBackgroundColor: obj9.acceptLabelBackgroundColor,
      } = colors2);
      obj3.canBeAccepted = true;
      obj3.embedCanBeTapped = true;
      obj3.type = InviteTypes.GUILD;
      return obj3;
    } else if ("card" === type) {
      ({ username, pronouns } = userProfileEmbedCard);
      ({ title: title2, avatarUri: avatarUri2, isPrivate } = userProfileEmbedCard);
      ({ colors, baseColors } = getEmbedThemeColorsDefault(theme));
      let formatToPlainStringResult = username;
      if ("" !== pronouns) {
        const intl2 = util.intl;
        const obj5 = { username, pronouns };
        formatToPlainStringResult = intl2.formatToPlainString(util.t["lD2bO/"], obj5);
      }
      const obj6 = {};
      const merged2 = Object.assign(baseColors);
      obj6.thumbnailCornerRadius = 25;
      obj6.thumbnailUrl = avatarUri2;
      const intl3 = util.intl;
      const t = util.t;
      const tmp14 = getEmbedThemeColorsDefault(theme);
      obj6.headerText = intl3.string(isPrivate ? t.KPnd2O : t.JxM9jQ).toUpperCase();
      obj6.titleText = title2;
      obj6.titleColor = colors.titleColor;
      obj6.subtitle = formatToPlainStringResult;
      obj6.subtitleColor = colors.subtitleColor;
      const intl4 = util.intl;
      obj6.acceptLabelText = intl4.string(util.t.iXAna6);
      ({
        acceptLabelGreenColor: obj8.acceptLabelColor,
        acceptLabelGreenBackgroundColor: obj8.acceptLabelBackgroundColor,
      } = colors);
      obj6.canBeAccepted = true;
      obj6.embedCanBeTapped = true;
      obj6.type = InviteTypes.GUILD;
      return obj6;
    } else if ("native_card" === type) {
      const title = userProfileEmbedCard.title;
      const obj7 = {};
      ({ displayNameStyles, avatarUri, bannerUri, bannerColor } = userProfileEmbedCard);
      const merged3 = Object.assign(getEmbedThemeColorsDefault(theme).baseColors);
      obj7.headerText = null;
      obj7.type = null;
      obj7.extendedType = CodedLinkExtendedType.USER_PROFILE_EMBED;
      obj7.embedCanBeTapped = true;
      obj7.displayName = title;
      obj7.displayNameStyles = displayNameStyles;
      obj7.avatarUrl = avatarUri;
      obj7.bannerUrl = bannerUri;
      const tmpResult3 = RowGeneratorStyleSheet;
      obj7.bannerColor = tmpResult3.processColorOrThrow(utils_ColorUtils.int2hex(bannerColor));
      const intl = util.intl;
      const obj10 = { name: title };
      obj7.accessibilityLabel = intl.formatToPlainString(util.t["8yRya1"], obj10);
      return obj7;
    }
    const tmpResult = UserProfileEmbedCard;
  } else {
    return null;
  }
  obj = UserProfileEmbedRenderingMobileExperiment;
}
