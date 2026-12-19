// discord_app/modules/game_organizations/native/GameOrganizationCard.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef2706 from "../../game_organization_invites/GameOrganizationInvitesUntranslated.messages.js";
import Stack_Stack from "../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import GroupIcon from "../../../design/components/Icon/native/redesign/generated/GroupIcon.tsx";
import Card from "../../../design/components/Card/native/Card.native.tsx";
import _modDef7748 from "../../../../_runtime/metro/07748__.js";
import getGameOrganizationGameDisplay from "../getGameOrganizationGameDisplay.tsx";
import GameOrganizationIconDefault from "../../game_organization_invites/native/GameOrganizationIcon.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const PX_16 = nativeDefault.space.PX_16;
const createStyles = fn(5299);
let obj2 = { details: { flex: 1 }, gameIcon: null };
let size = { width: PX_16, height: PX_16, borderRadius: nativeDefault.radii.xs };
obj2.gameIcon = size;
let closure_6 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationCard.tsx");

export default function GameOrganizationCard(trailing) {
  ({ gameOrganization, application, game } = trailing);
  let Text = closure_6();
  ({ memberCount, maxMembers } = gameOrganization);
  let name;
  if (game != null) {
    name = game.name;
  }
  if (name == null) {
    let name1;
    if (application != null) {
      name1 = application.name;
    }
    name = name1;
  }
  let iconURL;
  if (application != null) {
    iconURL = application.getIconURL(PX_16);
  }
  if (iconURL == null) {
    iconURL = null;
  }
  const gameOrganizationGameIconURL = getGameOrganizationGameDisplay.getGameOrganizationGameIconURL(
    { iconUrl: iconURL },
    game,
    PX_16,
  );
  const obj2 = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_16, children: null };
  const obj3 = { iconUrl: gameOrganization.iconUrl, size: 64, borderRadius: null, fallback: "guild" };
  obj3.borderRadius = nativeDefault.radii.md;
  items = [React3(GameOrganizationIconDefault, obj3), ,];
  const obj4 = { spacing: nativeDefault.space.PX_4, style: Text.details, children: null };
  const items1 = [
    React3(Text_Text.Text, { variant: "body-md/semibold", color: "text-strong", children: gameOrganization.name }),
    ,
  ];
  if (null == name) {
    items1[1] = null;
    let tmp9Result = null;
    if (null != memberCount) {
      const obj6 = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_4, children: null };
      const obj7 = { size: "xxs", color: nativeDefault.colors.ICON_MUTED };
      const items2 = [React3(GroupIcon.GroupIcon, obj7)];
      let formatToPlainStringResult = memberCount;
      if (null != maxMembers) {
        const intl = util.intl;
        const obj8 = { count: memberCount, max: maxMembers };
        formatToPlainStringResult = intl.formatToPlainString(_modDef2706.VuENGl, obj8);
      }
      const obj9 = { variant: "body-sm/medium", color: "text-subtle", children: formatToPlainStringResult };
      items2[1] = React3(Text_Text.Text, obj9);
      obj6.children = items2;
      tmp9Result = React4(Stack_Stack.Stack, obj6);
    }
    const obj10 = { children: null };
    items1[2] = tmp9Result;
    obj4.children = items1;
    items[1] = React4(Stack_Stack.Stack, obj4);
    items[2] = trailing.trailing;
    obj2.children = items;
    obj10.children = React4(Stack_Stack.Stack, obj2);
    return React3(Card.Card, obj10);
  } else {
    const obj11 = { direction: "horizontal", align: "center", spacing: nativeDefault.space.PX_4, children: null };
    let tmp8Result = FastImageDefault;
    if (null != gameOrganizationGameIconURL) {
      const obj12 = { uri: gameOrganizationGameIconURL };
      let tmp10Result2 = obj12;
    } else {
      tmp10Result2 = _modDef7748;
    }
    const obj13 = { source: tmp10Result2, style: Text.gameIcon };
    const items3 = [React3(tmp8Result, obj13)];
    Text = Text_Text.Text;
    const obj14 = { variant: "body-sm/medium", color: "text-subtle", children: name };
    tmp8Result = React3(Text, obj14);
    items3[1] = tmp8Result;
    obj11.children = items3;
    React4(Stack_Stack.Stack, obj11);
  }
  const obj5 = { variant: "body-md/semibold", color: "text-strong", children: gameOrganization.name };
}
