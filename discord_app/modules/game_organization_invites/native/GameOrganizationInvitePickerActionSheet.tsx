// discord_app/modules/game_organization_invites/native/GameOrganizationInvitePickerActionSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import Stack_Stack from "../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import useTrackImpressionDefault from "../../app_analytics/useTrackImpression.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import TableRowGroup from "../../../design/components/TableRow/native/TableRowGroup.native.tsx";
import _modDef7681 from "../../../../_runtime/metro/07681__.js";
import useGameOrganizationGameDefault from "../../game_organizations/useGameOrganizationGame.tsx";
import getGameOrganizationGameDisplay from "../../game_organizations/getGameOrganizationGameDisplay.tsx";
import GameOrganizationInvitePickerRowDefault from "GameOrganizationInvitePickerRow.tsx";
import useGameOrganizationInvitePickerDefault from "../useGameOrganizationInvitePicker.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function GameSection(arg0) {
  ({ group, userId: require, onInvite: importDefault } = arg0);
  const application = group.application;
  const tmp4 = useGameOrganizationGameDefault(application.id);
  const tmp = closure_7();
  const gameOrganizationGameIconURL = getGameOrganizationGameDisplay.getGameOrganizationGameIconURL(
    application,
    tmp4,
    nativeDefault.space.PX_16,
  );
  const obj2 = { spacing: nativeDefault.space.PX_8, children: null };
  const obj3 = { direction: "horizontal", spacing: nativeDefault.space.PX_4, align: "center", children: null };
  if (null != gameOrganizationGameIconURL) {
    const obj4 = { uri: gameOrganizationGameIconURL };
    let tmp2Result = obj4;
  } else {
    tmp2Result = _modDef7681;
  }
  items = [closure_5(FastImageDefault, { source: tmp2Result, style: tmp.gameIcon })];
  const obj6 = { accessibilityRole: "header", variant: "body-sm/medium", color: "text-muted", children: null };
  const obj5 = { source: tmp2Result, style: tmp.gameIcon };
  obj6.children = getGameOrganizationGameDisplay.getGameOrganizationGameName(application, tmp4);
  items[1] = closure_5(Text_Text.Text, obj6);
  obj3.children = items;
  const items1 = [closure_6(Stack_Stack.Stack, obj3)];
  const obj7 = { hasIcons: true, children: null };
  const gameOrganizations = group.gameOrganizations;
  obj7.children = gameOrganizations.map((organization) => {
    organization = organization.organization;
    return hasOwnProperty(GameOrganizationInvitePickerRowDefault, { organization, userId, onInvite }, organization.id);
  });
  items1[1] = closure_5(TableRowGroup.TableRowGroup, obj7);
  obj2.children = items1;
  return closure_6(Stack_Stack.Stack, obj2);
}
const ActivityIndicator = fn(17).ActivityIndicator;
const days = fn(11582).GAME_ORGANIZATION_INVITE_EXPIRY_DAYS;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5244);
let obj2 = {
  header: { paddingTop: nativeDefault.space.PX_8 },
  centeredText: { textAlign: "center" },
  gameIcon: null,
  sections: null,
  status: null,
};
let size = {
  width: nativeDefault.space.PX_16,
  height: nativeDefault.space.PX_16,
  borderRadius: nativeDefault.radii.xs,
};
obj2.gameIcon = size;
let obj3 = { paddingTop: nativeDefault.space.PX_8 };
obj2.sections = { paddingTop: nativeDefault.space.PX_16 };
let obj4 = { paddingTop: nativeDefault.space.PX_16 };
obj2.status = { paddingVertical: nativeDefault.space.PX_24 };
let closure_7 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/native/GameOrganizationInvitePickerActionSheet.tsx",
);

export default function GameOrganizationInvitePickerActionSheet(userId) {
  userId = userId.userId;
  const source = userId.source;
  importDefault = undefined;
  const tmp = closure_7();
  ({ groups, handleInvite: c1, user, error } = useGameOrganizationInvitePickerDefault(userId, source));
  const obj = { name: null, type: null, properties: null };
  const tmp4 = useGameOrganizationInvitePickerDefault(userId, source);
  obj.name = userId(1266).ImpressionNames.GAME_ORGANIZATION_INVITE_ACTION_SHEET;
  obj.type = userId(1266).ImpressionTypes.HALFSHEET;
  obj.properties = { source };
  useTrackImpressionDefault(obj);
  if (null == groups) {
    if (null != error) {
      const obj2 = { variant: "body-sm/medium", color: "text-muted", style: null, children: null };
      items = [,];
      ({ centeredText: arr2[0], status: arr2[1] } = tmp);
      obj2.style = items;
      const intl2 = tmp6(1113).intl;
      obj2.children = intl2.string(tmp6(1113).t.fEptJP);
      let tmp13 = closure_5(tmp6(5762).Text, obj2);
    } else {
      const obj3 = { style: tmp.status };
      tmp13 = closure_5(ActivityIndicator, obj3);
    }
  } else {
    if (0 === groups.length) {
      const obj4 = { variant: "body-sm/medium", color: "text-muted", style: null, children: null };
      const items1 = [,];
      ({ centeredText: arr[0], status: arr[1] } = tmp);
      obj4.style = items1;
      const intl = tmp6(1113).intl;
      obj4.children = intl.string(tmp2(2685).v7A3HG);
      let tmp9 = closure_5(tmp6(5762).Text, obj4);
      let tmp8 = closure_5;
    } else {
      tmp8 = closure_5;
      const obj5 = {
        spacing: tmp2(575).space.PX_24,
        style: tmp.sections,
        children: groups.map((group) => hasOwnProperty(GameSection, { group, userId, onInvite }, group.application.id)),
      };
      tmp9 = closure_5(tmp6(5761).Stack, obj5);
    }
    const obj6 = { scrollable: true, dismissAccessibilityLabel: null, header: null, children: null };
    const intl3 = tmp6(1113).intl;
    obj6.dismissAccessibilityLabel = intl3.string(tmp6(1113).t.cpT0Cq);
    const obj7 = { spacing: tmp2(575).space.PX_4, style: tmp.header, children: null };
    const obj8 = {
      variant: "heading-lg/semibold",
      color: "mobile-text-heading-primary",
      style: tmp.centeredText,
      children: null,
    };
    const intl4 = tmp6(1113).intl;
    obj8.children = intl4.string(tmp2(2685)["v5/qxX"]);
    const items2 = [tmp8(tmp6(5762).Heading, obj8)];
    const obj9 = { variant: "body-sm/medium", color: "text-muted", style: tmp.centeredText, children: null };
    const intl5 = tmp6(1113).intl;
    let str = tmp2(5299).getName(user);
    if (str == null) {
      str = "";
    }
    const obj10 = { username: str, days };
    obj9.children = intl5.formatToPlainString(tmp2(2685).txHfjn, obj10);
    items2[1] = tmp8(tmp6(5762).Text, obj9);
    obj7.children = items2;
    obj6.header = closure_6(tmp6(5761).Stack, obj7);
    obj6.children = tmp9;
    return tmp8(tmp6(7709).ActionSheet, obj6);
  }
}
