// discord_app/modules/game_organization_invites/native/GameOrganizationJoinModal/GameOrganizationInviteSummary.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef2683 from "../../GameOrganizationInvitesUntranslated.messages.js";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import GroupIcon from "../../../../design/components/Icon/native/redesign/generated/GroupIcon.tsx";
import GameOrganizationIconDefault from "../GameOrganizationIcon.tsx";
import useGameOrganizationApplicationConfigDefault from "../../../game_organizations/useGameOrganizationApplicationConfig.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const createStyles = fn(5238);
let closure_5 = createStyles.createStyles({ text: { textAlign: "center" } });
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/native/GameOrganizationJoinModal/GameOrganizationInviteSummary.tsx",
);

export default function GameOrganizationInviteSummary(invite) {
  invite = invite.invite;
  const organization = invite.organization;
  const displayNoun = useGameOrganizationApplicationConfigDefault(invite.application.id).displayNoun;
  ({ memberCount, maxMembers } = organization);
  const obj = { spacing: nativeDefault.space.PX_16, align: "center", children: null };
  items = [React3(GameOrganizationIconDefault, { iconUrl: organization.iconUrl, size: 64, fallback: "guild" })];
  const obj3 = { spacing: nativeDefault.space.PX_8, align: "center", children: null };
  const obj4 = { variant: "body-md/medium", color: "text-subtle", children: null };
  const intl = util.intl;
  obj4.children = intl.formatToPlainString(_modDef2683["jKi+kc"], { displayNoun });
  const items1 = [React3(Text_Text.Text, obj4), ,];
  const obj5 = { variant: "heading-xl/semibold", color: "text-subtle", style: closure_5().text, children: null };
  const intl2 = util.intl;
  obj5.children = intl2.format(_modDef2683.gptW7Y, {
    displayNoun,
    orgName: organization.name,
    gameName: invite.application.name,
    orgNameHook(children, arg1) {
      return closure_1_3(Text_Text.Text, { variant: "heading-xl/semibold", color: "text-strong", children }, arg1);
    },
  });
  items1[1] = React3(Text_Text.Heading, obj5);
  let tmp4Result = null != memberCount && null != maxMembers;
  if (tmp4Result) {
    const obj7 = {
      spacing: nativeDefault.space.PX_4,
      direction: "horizontal",
      align: "center",
      justify: "center",
      children: null,
    };
    const obj8 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
    const items2 = [React3(GroupIcon.GroupIcon, obj8)];
    const obj9 = { variant: "heading-sm/medium", color: "text-subtle", children: null };
    const intl3 = util.intl;
    const obj10 = { count: memberCount, max: maxMembers };
    obj9.children = intl3.formatToPlainString(_modDef2683.VuENGl, obj10);
    items2[1] = React3(Text_Text.Text, obj9);
    obj7.children = items2;
    tmp4Result = React4(Stack_Stack.Stack, obj7);
  }
  items1[2] = tmp4Result;
  obj3.children = items1;
  items[1] = React4(Stack_Stack.Stack, obj3);
  obj.children = items;
  return React4(Stack_Stack.Stack, obj);
}
