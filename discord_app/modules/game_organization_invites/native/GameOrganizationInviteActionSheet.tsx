// discord_app/modules/game_organization_invites/native/GameOrganizationInviteActionSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef2681 from "../GameOrganizationInvitesUntranslated.messages.js";
import useTrackImpressionDefault from "../../app_analytics/useTrackImpression.tsx";
import UserPlaceholderRowDefault from "../../main_tabs_v2/native/shared_components/user_list/UserPlaceholderRow.tsx";
import useLinkedGameOrganizationDisplayNounDefault from "../../game_organizations/useLinkedGameOrganizationDisplayNoun.tsx";
import useGameOrganizationInviteSuggestionsDefault from "../useGameOrganizationInviteSuggestions.tsx";
import useLinkedGameOrganizationInviteSenderDefault from "../useLinkedGameOrganizationInviteSender.tsx";
import GameOrganizationInviteNoFriendsDefault from "GameOrganizationInviteNoFriends.tsx";
import GameOrganizationInviteListDefault from "GameOrganizationInviteList.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../stores/GuildStore.tsx";

const require = fn;
function Loading() {
  const children = [];
  let num = 0;
  do {
    let obj = { row: num };
    let arr = children.push(hasOwnProperty(UserPlaceholderRowDefault, obj, num));
    num = num + 1;
  } while (num < 10);
  return hasOwnProperty(View, { children });
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5204);
let obj2 = { header: { paddingTop: nativeDefault.space.PX_16 }, centeredText: { textAlign: "center" } };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/native/GameOrganizationInviteActionSheet.tsx",
);

export default function GameOrganizationInviteActionSheet(guildId) {
  guildId = guildId.guildId;
  const source = guildId.source;
  const tmp = closure_7();
  ({ users, isLoading, hasNoFriends, search } = useGameOrganizationInviteSuggestionsDefault());
  const tmp4 = useGameOrganizationInviteSuggestionsDefault();
  ({ getSendState, handleInvite } = useLinkedGameOrganizationInviteSenderDefault(guildId, source));
  const tmp5 = useLinkedGameOrganizationInviteSenderDefault(guildId, source);
  items = [GuildStore];
  const stateFromStores = guildId(504).useStateFromStores(items, () => {
    const guild = GuildStore.getGuild(guildId);
    let prop;
    if (guild != null) {
      prop = guild.linkedGameOrganization;
    }
    if (prop == null) {
      prop = null;
    }
    return prop;
  });
  const obj2 = { name: null, type: null, properties: null };
  const obj = guildId(504);
  obj2.name = guildId(1266).ImpressionNames.GAME_ORGANIZATION_INVITE_ACTION_SHEET;
  obj2.type = guildId(1266).ImpressionTypes.HALFSHEET;
  const obj3 = { source, application_id: null, game_organization_id: null, linked_guild_id: null };
  let applicationId;
  if (stateFromStores != null) {
    applicationId = stateFromStores.applicationId;
  }
  obj3.application_id = applicationId;
  let gameOrganizationId;
  if (stateFromStores != null) {
    gameOrganizationId = stateFromStores.gameOrganizationId;
  }
  obj3.game_organization_id = gameOrganizationId;
  obj3.linked_guild_id = guildId;
  obj2.properties = obj3;
  useTrackImpressionDefault(obj2);
  const data = guildId(15360).useLinkedGameOrganization(guildId).data;
  const tmp12 = useLinkedGameOrganizationDisplayNounDefault(guildId);
  if (null != data) {
    const intl2 = tmp6(1113).intl;
    const obj4 = { orgName: data.name, displayNoun: tmp12 };
    let formatToPlainStringResult = intl2.formatToPlainString(_modDef2681.VGOQ4v, obj4);
  } else {
    const intl = tmp6(1113).intl;
    const obj5 = { displayNoun: tmp12 };
    formatToPlainStringResult = intl.formatToPlainString(_modDef2681.BBk7Qw, obj5);
  }
  const obj6 = { scrollable: true, startExpanded: true, dismissAccessibilityLabel: null, header: null, children: null };
  const intl3 = tmp6(1113).intl;
  obj6.dismissAccessibilityLabel = intl3.string(guildId(1113).t.cpT0Cq);
  const obj7 = { spacing: nativeDefault.space.PX_16, style: tmp.header, children: null };
  const obj8 = { spacing: nativeDefault.space.PX_4, children: null };
  const obj9 = {
    variant: "heading-lg/semibold",
    color: "mobile-text-heading-primary",
    style: tmp.centeredText,
    children: null,
  };
  const intl4 = tmp6(1113).intl;
  obj9.children = intl4.formatToPlainString(_modDef2681.EnTIIr, { displayNoun: tmp12 });
  const items1 = [
    closure_5(guildId(5725).Heading, obj9),
    closure_5(guildId(5725).Text, {
      variant: "body-sm/medium",
      color: "text-muted",
      style: tmp.centeredText,
      children: formatToPlainStringResult,
    }),
  ];
  obj8.children = items1;
  const items2 = [closure_6(guildId(5724).Stack, obj8)];
  const obj11 = { size: "md", round: true, onChange: search, placeholder: null };
  const intl5 = tmp6(1113).intl;
  obj11.placeholder = intl5.formatToPlainString(_modDef2681.cRK6SQ, { displayNoun: tmp12 });
  items2[1] = closure_5(guildId(7381).SearchBar, obj11);
  obj7.children = items2;
  obj6.header = closure_6(guildId(5724).Stack, obj7);
  if (isLoading) {
    let tmp14Result = closure_5(Loading, {});
  } else if (hasNoFriends) {
    const obj12 = { displayNoun: tmp12 };
    tmp14Result = closure_5(GameOrganizationInviteNoFriendsDefault, obj12);
  } else {
    const obj13 = { users, getSendState, onInvite: handleInvite };
    tmp14Result = closure_5(GameOrganizationInviteListDefault, obj13);
  }
  obj6.children = tmp14Result;
  return closure_5(guildId(7669).ActionSheet, obj6);
}
