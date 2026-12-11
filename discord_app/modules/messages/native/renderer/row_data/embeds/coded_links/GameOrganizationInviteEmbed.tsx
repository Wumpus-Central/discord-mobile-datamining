// discord_app/modules/messages/native/renderer/row_data/embeds/coded_links/GameOrganizationInviteEmbed.tsx
import nativeDefault from "../../../../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../../../../intl/index.native.tsx";
import _modDef2685 from "../../../../../../game_organization_invites/GameOrganizationInvitesUntranslated.messages.js";
import ColorUtils from "../../../../../../../utils/ColorUtils.tsx";
import _modDef6760 from "../../../../../../../../_runtime/metro/06760__.js";
import _modDef7451 from "../../../../../../../../_runtime/metro/07451__.js";
import RowGeneratorStyleSheet from "../../../RowGeneratorStyleSheet.tsx";
import getEmbedThemeColorsDefault from "../getEmbedThemeColors.tsx";
import renderer_EmbedUtils from "../../../EmbedUtils.tsx";
import getGameOrganizationInviteCtaStateDefault from "../../../../../../game_organization_invites/getGameOrganizationInviteCtaState.tsx";
import canGoToGameOrganizationGuildDefault from "../../../../../../game_organization_invites/canGoToGameOrganizationGuild.tsx";
import isGameOrganizationFullDefault from "../../../../../../game_organizations/isGameOrganizationFull.tsx";
import getGameOrganizationGameDisplay from "../../../../../../game_organizations/getGameOrganizationGameDisplay.tsx";
import _modDef12197 from "../../../../../../../../discord_assets/assets/mana/asset-library/generated/GuildFallbackAbstractUI-2x.png.js";
import GameOrganizationInviteStore from "../../../../../../game_organization_invites/GameOrganizationInviteStore.tsx";
import GameOrganizationApplicationConfigStore from "../../../../../../game_organizations/GameOrganizationApplicationConfigStore.tsx";
import GameOrganizationGameStore from "../../../../../../game_organizations/GameOrganizationGameStore.tsx";
import GuildStore from "../../../../../../../stores/GuildStore.tsx";

require = fn;
const CodedLinkExtendedType = fn(12944).CodedLinkExtendedType;
const GameOrganizationInviteConstants = fn(11567);
({ GameOrganizationDisplayNouns: closure_8, GameOrganizationInviteStates: closure_9 } =
  GameOrganizationInviteConstants);
const InviteTypes = fn(5873).InviteTypes;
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
      if (invite.state === tmp14.ERROR) {
        const obj4 = {};
        const merged1 = Object.assign(obj3);
        const intl2 = util.intl;
        const obj5 = { displayNoun: constants.GUILD };
        obj4.headerText = intl2.formatToPlainString(_modDef2685["jKi+kc"], obj5);
        const intl3 = util.intl;
        obj4.titleText = intl3.string(_modDef2685["2/aTr2"]);
        const intl4 = util.intl;
        const obj6 = { displayNoun: constants.GUILD };
        obj4.subtitle = intl4.formatToPlainString(_modDef2685["L/fHgw"], obj6);
        const internal3 = nativeDefault.internal;
        obj4.titleColor = RowGeneratorStyleSheet.processColorOrThrow(
          internal3.resolveSemanticColor(theme, nativeDefault.colors.TEXT_FEEDBACK_CRITICAL),
        );
        obj4.showInvalidIcon = true;
        obj4.invalidIconUrl = renderer_EmbedUtils.getAssetUriForEmbed(_modDef7451);
        obj4.embedCanBeTapped = false;
        obj4.canBeAccepted = false;
        return obj4;
      } else {
        ({ organization, application } = invite);
        ({ accepted, inviterId } = invite);
        const displayNoun = GameOrganizationApplicationConfigStore.getConfig(application.id).displayNoun;
        const game = GameOrganizationGameStore.getGame(application.id);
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
        obj8.headerText = intl6.formatToPlainString(_modDef2685["jKi+kc"], obj9);
        ({ name: obj16.titleText, iconUrl } = organization);
        if (iconUrl == null) {
          iconUrl = _modDef12197;
        }
        obj8.thumbnailUrl = iconUrl;
        obj8.thumbnailBackgroundColor = colors.thumbnailBackgroundColor;
        const tmpResultResult = tmpResult(obj7);
        obj8.gameName = getGameOrganizationGameDisplay.getGameOrganizationGameName(application, game);
        const tmp26Result = getGameOrganizationGameDisplay;
        const gameOrganizationGameIconURL = getGameOrganizationGameDisplay.getGameOrganizationGameIconURL(
          application,
          game,
          16,
        );
        obj8.gameIconUrl = gameOrganizationGameIconURL;
        let formatToPlainStringResult;
        if (null != memberCount) {
          if (null != maxMembers) {
            const intl = util.intl;
            const obj10 = { count: memberCount, max: maxMembers };
            formatToPlainStringResult = intl.formatToPlainString(_modDef2685.VuENGl, obj10);
          }
        }
        obj8.memberCountText = formatToPlainStringResult;
        const tmp26Result5 = getGameOrganizationGameDisplay;
        obj8.memberCountIconUrl = renderer_EmbedUtils.getAssetUriForEmbed(_modDef6760);
        const description = organization.description;
        obj8.bodyText = description;
        const tmp26Result6 = renderer_EmbedUtils;
        const internal = nativeDefault.internal;
        items = [
          ColorUtils.hexToRgba(
            internal.resolveSemanticColor(theme, nativeDefault.colors.EXPRESSIVE_GRADIENT_PURPLE_START),
          ),
        ];
        const tmp26Result7 = ColorUtils;
        const internal2 = nativeDefault.internal;
        items[1] = ColorUtils.hexToRgba(
          internal2.resolveSemanticColor(theme, nativeDefault.colors.EXPRESSIVE_GRADIENT_PURPLE_END),
        );
        obj8.gradientColors = items;
        ({
          label: obj16.acceptLabelText,
          actionable: obj16.canBeAccepted,
          actionable: obj16.embedCanBeTapped,
        } = tmpResultResult);
        obj8.isCtaLoading = GameOrganizationInviteStore.isJoinFlowPending(code);
        return obj8;
      }
    }
  }
  const obj11 = {};
  const merged3 = Object.assign(obj3);
  const intl5 = util.intl;
  obj11.headerText = intl5.string(util.t["N/g9Z4"]).toUpperCase();
  ({ resolvingGradientStart: obj14.resolvingGradientStart, resolvingGradientEnd: obj14.resolvingGradientEnd } = colors);
  obj11.embedCanBeTapped = false;
  obj11.canBeAccepted = false;
  return obj11;
}
