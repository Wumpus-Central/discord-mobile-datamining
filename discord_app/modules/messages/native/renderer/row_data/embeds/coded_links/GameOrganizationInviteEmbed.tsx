// discord_app/modules/messages/native/renderer/row_data/embeds/coded_links/GameOrganizationInviteEmbed.tsx
import nativeDefault from "../../../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../../../intl/index.native.tsx";
import _modDef2683 from "../../../../../../game_organization_invites/GameOrganizationInvitesUntranslated.messages.js";
import ColorUtils from "../../../../../../../utils/ColorUtils.tsx";
import _modDef6755 from "../../../../../../../../_runtime/metro/06755__.js";
import _modDef7446 from "../../../../../../../../_runtime/metro/07446__.js";
import RowGeneratorStyleSheet from "../../../RowGeneratorStyleSheet.tsx";
import getEmbedThemeColorsDefault from "../getEmbedThemeColors.tsx";
import renderer_EmbedUtils from "../../../EmbedUtils.tsx";
import getGameOrganizationInviteCtaStateDefault from "../../../../../../game_organization_invites/getGameOrganizationInviteCtaState.tsx";
import canGoToGameOrganizationGuildDefault from "../../../../../../game_organization_invites/canGoToGameOrganizationGuild.tsx";
import isGameOrganizationFullDefault from "../../../../../../game_organizations/isGameOrganizationFull.tsx";
import _modDef12180 from "../../../../../../../../discord_assets/assets/mana/asset-library/generated/GuildFallbackAbstractUI-2x.png.js";
import GameOrganizationInviteStore from "../../../../../../game_organization_invites/GameOrganizationInviteStore.tsx";
import GameOrganizationApplicationConfigStore from "../../../../../../game_organizations/GameOrganizationApplicationConfigStore.tsx";
import GuildStore from "../../../../../../../stores/GuildStore.tsx";

require = fn;
const CodedLinkExtendedType = fn(12927).CodedLinkExtendedType;
const GameOrganizationInviteConstants = fn(11555);
({ GameOrganizationDisplayNouns: metroImportDefault, GameOrganizationInviteStates: closure_8 } =
  GameOrganizationInviteConstants);
const InviteTypes = fn(5870).InviteTypes;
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
    if (invite.state !== constants2.RESOLVING) {
      if (invite.state === tmp13.ERROR) {
        const obj4 = {};
        const merged1 = Object.assign(obj3);
        const intl2 = util.intl;
        const obj5 = { displayNoun: constants.GUILD };
        obj4.headerText = intl2.formatToPlainString(_modDef2683["jKi+kc"], obj5);
        const intl3 = util.intl;
        obj4.titleText = intl3.string(_modDef2683["2/aTr2"]);
        const intl4 = util.intl;
        const obj6 = { displayNoun: constants.GUILD };
        obj4.subtitle = intl4.formatToPlainString(_modDef2683["L/fHgw"], obj6);
        const internal3 = nativeDefault.internal;
        obj4.titleColor = RowGeneratorStyleSheet.processColorOrThrow(
          internal3.resolveSemanticColor(theme, nativeDefault.colors.TEXT_FEEDBACK_CRITICAL),
        );
        obj4.showInvalidIcon = true;
        obj4.invalidIconUrl = renderer_EmbedUtils.getAssetUriForEmbed(_modDef7446);
        obj4.embedCanBeTapped = false;
        obj4.canBeAccepted = false;
        return obj4;
      } else {
        ({ organization, application } = invite);
        ({ accepted, inviterId } = invite);
        const displayNoun = GameOrganizationApplicationConfigStore.getConfig(application.id).displayNoun;
        ({ memberCount, maxMembers } = organization);
        const obj7 = {
          accepted,
          isInviter: id1 === inviterId,
          canGoToGuild: null,
          displayNoun: null,
          isGameOrganizationFull: null,
        };
        const tmpResult = getGameOrganizationInviteCtaStateDefault;
        obj7.canGoToGuild = canGoToGameOrganizationGuildDefault(
          invite,
          id1,
          null != GuildStore.getGuild(invite.guildId),
        );
        obj7.displayNoun = displayNoun;
        obj7.isGameOrganizationFull = isGameOrganizationFullDefault(organization);
        const tmpResult2 = canGoToGameOrganizationGuildDefault;
        const obj8 = {};
        const merged2 = Object.assign(obj3);
        const intl6 = util.intl;
        const obj9 = { displayNoun };
        obj8.headerText = intl6.formatToPlainString(_modDef2683["jKi+kc"], obj9);
        ({ name: obj14.titleText, iconUrl } = organization);
        if (iconUrl == null) {
          iconUrl = _modDef12180;
        }
        obj8.thumbnailUrl = iconUrl;
        obj8.thumbnailBackgroundColor = colors.thumbnailBackgroundColor;
        ({ name: obj14.gameName, iconUrl: iconUrl2 } = application);
        obj8.gameIconUrl = iconUrl2;
        let formatToPlainStringResult;
        if (null != memberCount) {
          if (null != maxMembers) {
            const intl = util.intl;
            const obj13 = { count: memberCount, max: maxMembers };
            formatToPlainStringResult = intl.formatToPlainString(_modDef2683.VuENGl, obj13);
          }
        }
        obj8.memberCountText = formatToPlainStringResult;
        const tmpResultResult = tmpResult(obj7);
        obj8.memberCountIconUrl = renderer_EmbedUtils.getAssetUriForEmbed(_modDef6755);
        const description = organization.description;
        obj8.bodyText = description;
        const tmp23Result = renderer_EmbedUtils;
        const internal = nativeDefault.internal;
        items = [
          ColorUtils.hexToRgba(
            internal.resolveSemanticColor(theme, nativeDefault.colors.EXPRESSIVE_GRADIENT_PURPLE_START),
          ),
        ];
        const tmp23Result3 = ColorUtils;
        const internal2 = nativeDefault.internal;
        items[1] = ColorUtils.hexToRgba(
          internal2.resolveSemanticColor(theme, nativeDefault.colors.EXPRESSIVE_GRADIENT_PURPLE_END),
        );
        obj8.gradientColors = items;
        ({
          label: obj14.acceptLabelText,
          actionable: obj14.canBeAccepted,
          actionable: obj14.embedCanBeTapped,
        } = tmpResultResult);
        obj8.isCtaLoading = GameOrganizationInviteStore.isJoinFlowPending(code);
        return obj8;
      }
    }
  }
  const obj15 = {};
  const merged3 = Object.assign(obj3);
  const intl5 = util.intl;
  obj15.headerText = intl5.string(util.t["N/g9Z4"]).toUpperCase();
  ({ resolvingGradientStart: obj12.resolvingGradientStart, resolvingGradientEnd: obj12.resolvingGradientEnd } = colors);
  obj15.embedCanBeTapped = false;
  obj15.canBeAccepted = false;
  return obj15;
}
