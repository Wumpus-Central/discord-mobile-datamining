// discord_app/modules/messages/native/renderer/row_data/embeds/coded_links/GameOrganizationInviteEmbed.tsx
import nativeDefault from "../../../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../../../intl/index.native.tsx";
import _modDef2680 from "../../../../../../game_organization_invites/GameOrganizationInvitesUntranslated.messages.js";
import ColorUtils from "../../../../../../../utils/ColorUtils.tsx";
import _modDef6707 from "../../../../../../../../_runtime/metro/06707__.js";
import _modDef7398 from "../../../../../../../../_runtime/metro/07398__.js";
import RowGeneratorStyleSheet from "../../../RowGeneratorStyleSheet.tsx";
import getEmbedThemeColorsDefault from "../getEmbedThemeColors.tsx";
import renderer_EmbedUtils from "../../../EmbedUtils.tsx";
import getGameOrganizationInviteCtaStateDefault from "../../../../../../game_organization_invites/getGameOrganizationInviteCtaState.tsx";
import canGoToGameOrganizationGuildDefault from "../../../../../../game_organization_invites/canGoToGameOrganizationGuild.tsx";
import isGameOrganizationFullDefault from "../../../../../../game_organizations/isGameOrganizationFull.tsx";
import _modDef12102 from "../../../../../../../../discord_assets/assets/mana/asset-library/generated/GuildFallbackAbstractUI-2x.png.js";
import GameOrganizationInviteStore from "../../../../../../game_organization_invites/GameOrganizationInviteStore.tsx";
import GuildStore from "../../../../../../../stores/GuildStore.tsx";

require = fn;
const CodedLinkExtendedType = fn(12858).CodedLinkExtendedType;
const constants = fn(11498).GameOrganizationInviteStates;
const InviteTypes = fn(5822).InviteTypes;
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/messages/native/renderer/row_data/embeds/coded_links/GameOrganizationInviteEmbed.tsx",
);

export function createGameOrganizationInviteEmbed(code, theme, id1) {
  const tmp3 = getEmbedThemeColorsDefault(theme);
  colors = tmp3.colors;
  const invite = GameOrganizationInviteStore.getInvite(code);
  const obj3 = {};
  const merged = Object.assign(tmp3.baseColors);
  obj3.extendedType = CodedLinkExtendedType.GAME_ORGANIZATION_INVITE;
  obj3.type = InviteTypes.GUILD;
  ({ titleColor: obj2.titleColor, bodyTextColor: obj2.bodyTextColor } = colors);
  if (null != invite) {
    if (invite.state !== constants.RESOLVING) {
      if (invite.state === tmp12.ERROR) {
        const obj4 = {};
        const merged1 = Object.assign(obj3);
        const intl2 = util.intl;
        obj4.headerText = intl2.formatToPlainString(_modDef2680["jKi+kc"], { displayNoun: "other" });
        const intl3 = util.intl;
        obj4.titleText = intl3.string(_modDef2680["2/aTr2"]);
        const intl4 = util.intl;
        obj4.subtitle = intl4.formatToPlainString(_modDef2680["L/fHgw"], { displayNoun: "other" });
        const internal3 = nativeDefault.internal;
        obj4.titleColor = RowGeneratorStyleSheet.processColorOrThrow(
          internal3.resolveSemanticColor(theme, nativeDefault.colors.TEXT_FEEDBACK_CRITICAL),
        );
        obj4.showInvalidIcon = true;
        obj4.invalidIconUrl = renderer_EmbedUtils.getAssetUriForEmbed(_modDef7398);
        obj4.embedCanBeTapped = false;
        obj4.canBeAccepted = false;
        return obj4;
      } else {
        ({ organization, application, displayNoun } = invite);
        ({ memberCount, maxMembers } = organization);
        ({ accepted, inviterId } = invite);
        const obj5 = {
          accepted,
          isInviter: id1 === inviterId,
          canGoToGuild: null,
          displayNoun: null,
          isGameOrganizationFull: null,
        };
        const tmpResult = getGameOrganizationInviteCtaStateDefault;
        obj5.canGoToGuild = canGoToGameOrganizationGuildDefault(
          invite,
          id1,
          null != GuildStore.getGuild(invite.guildId),
        );
        obj5.displayNoun = displayNoun;
        obj5.isGameOrganizationFull = isGameOrganizationFullDefault(organization);
        const tmpResult2 = canGoToGameOrganizationGuildDefault;
        const obj6 = {};
        const merged2 = Object.assign(obj3);
        const intl6 = util.intl;
        if (displayNoun == null) {
          displayNoun = "other";
        }
        const obj7 = { displayNoun };
        obj6.headerText = intl6.formatToPlainString(_modDef2680["jKi+kc"], obj7);
        ({ name: obj13.titleText, iconUrl } = organization);
        if (iconUrl == null) {
          iconUrl = _modDef12102;
        }
        obj6.thumbnailUrl = iconUrl;
        obj6.thumbnailBackgroundColor = colors.thumbnailBackgroundColor;
        ({ name: obj13.gameName, iconUrl: iconUrl2 } = application);
        obj6.gameIconUrl = iconUrl2;
        let formatToPlainStringResult;
        if (null != memberCount) {
          if (null != maxMembers) {
            const intl = util.intl;
            const obj8 = { count: memberCount, max: maxMembers };
            formatToPlainStringResult = intl.formatToPlainString(_modDef2680.VuENGl, obj8);
          }
        }
        obj6.memberCountText = formatToPlainStringResult;
        const tmpResultResult = tmpResult(obj5);
        obj6.memberCountIconUrl = renderer_EmbedUtils.getAssetUriForEmbed(_modDef6707);
        const description = organization.description;
        obj6.bodyText = description;
        const tmp21Result = renderer_EmbedUtils;
        const internal = nativeDefault.internal;
        items = [
          ColorUtils.hexToRgba(
            internal.resolveSemanticColor(theme, nativeDefault.colors.EXPRESSIVE_GRADIENT_PURPLE_START),
          ),
        ];
        const tmp21Result3 = ColorUtils;
        const internal2 = nativeDefault.internal;
        items[1] = ColorUtils.hexToRgba(
          internal2.resolveSemanticColor(theme, nativeDefault.colors.EXPRESSIVE_GRADIENT_PURPLE_END),
        );
        obj6.gradientColors = items;
        ({
          label: obj13.acceptLabelText,
          actionable: obj13.canBeAccepted,
          actionable: obj13.embedCanBeTapped,
        } = tmpResultResult);
        obj6.isCtaLoading = GameOrganizationInviteStore.isJoinFlowPending(code);
        return obj6;
      }
    }
  }
  const obj12 = {};
  const merged3 = Object.assign(obj3);
  const intl5 = util.intl;
  obj12.headerText = intl5.string(util.t["N/g9Z4"]).toUpperCase();
  ({ resolvingGradientStart: obj11.resolvingGradientStart, resolvingGradientEnd: obj11.resolvingGradientEnd } = colors);
  obj12.embedCanBeTapped = false;
  obj12.canBeAccepted = false;
  return obj12;
}
