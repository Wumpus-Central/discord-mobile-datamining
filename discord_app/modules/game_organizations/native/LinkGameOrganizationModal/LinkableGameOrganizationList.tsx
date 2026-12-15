// discord_app/modules/game_organizations/native/LinkGameOrganizationModal/LinkableGameOrganizationList.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef2685 from "../../../game_organization_invites/GameOrganizationInvitesUntranslated.messages.js";
import useA11yRolesNative from "../../../../../discord_common/js/packages/design/hooks/useA11yRolesNative.tsx";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import GroupIcon from "../../../../design/components/Icon/native/redesign/generated/GroupIcon.tsx";
import Card from "../../../../design/components/Card/native/Card.native.tsx";
import GameOrganizationIconDefault from "../../../game_organization_invites/native/GameOrganizationIcon.tsx";
import getGameOrganizationNotLinkableReasonDefault from "../../getGameOrganizationNotLinkableReason.tsx";
import sortGameOrganizationsByLinkabilityDefault from "../../sortGameOrganizationsByLinkability.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet, View: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5307);
let obj = {
  card: {
    padding: 0,
    borderTopStartRadius: nativeDefault.radii.lg,
    borderTopEndRadius: nativeDefault.radii.lg,
    borderBottomStartRadius: nativeDefault.radii.lg,
    borderBottomEndRadius: nativeDefault.radii.lg,
    overflow: "hidden",
  },
  disabledCard: { opacity: 0.5 },
  cardContent: null,
  selectedCardContent: null,
  selectedCardTint: null,
  cardBorder: null,
  selectedCard: null,
  labels: null,
  cards: null,
};
let obj3 = {
  padding: 0,
  borderTopStartRadius: nativeDefault.radii.lg,
  borderTopEndRadius: nativeDefault.radii.lg,
  borderBottomStartRadius: nativeDefault.radii.lg,
  borderBottomEndRadius: nativeDefault.radii.lg,
  overflow: "hidden",
};
obj.cardContent = {
  paddingVertical: nativeDefault.space.PX_12,
  paddingHorizontal: nativeDefault.space.PX_12,
  borderRadius: nativeDefault.radii.lg,
};
let obj4 = {
  paddingVertical: nativeDefault.space.PX_12,
  paddingHorizontal: nativeDefault.space.PX_12,
  borderRadius: nativeDefault.radii.lg,
};
obj.selectedCardContent = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let obj6 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj6.borderRadius = nativeDefault.radii.lg;
obj6.backgroundColor = nativeDefault.colors.TOGGLEBUTTON_BACKGROUND_SELECTED;
obj.selectedCardTint = obj6;
let obj7 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj7.borderRadius = nativeDefault.radii.lg;
obj7.borderWidth = 1;
obj7.borderColor = nativeDefault.colors.BORDER_SUBTLE;
obj.cardBorder = obj7;
let obj5 = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj.selectedCard = { borderWidth: 2, borderColor: nativeDefault.colors.BACKGROUND_BRAND };
obj.labels = { flex: 1 };
let obj8 = { borderWidth: 2, borderColor: nativeDefault.colors.BACKGROUND_BRAND };
obj.cards = { gap: nativeDefault.space.PX_12 };
let closure_7 = createStyles.createStyles(obj);
let closure_8 = noop.memo(function LinkableGameOrganizationCard(gameOrganization) {
  gameOrganization = gameOrganization.gameOrganization;
  ({ selected, onSelect: importDefault } = gameOrganization);
  const tmp = closure_7();
  const tmp4 = getGameOrganizationNotLinkableReasonDefault(gameOrganization);
  const radioA11yNative = useA11yRolesNative.useRadioA11yNative({ selected, disabled: tmp5 });
  ({ memberCount, maxMembers } = gameOrganization);
  if (null == memberCount) {
    items = [null];
    let formatToPlainStringResult = null;
    if (null != tmp4) {
      const intl2 = util.intl;
      const obj2 = { displayNoun: gameOrganization.displayNoun };
      formatToPlainStringResult = intl2.formatToPlainString(tmp4, obj2);
    }
    items[1] = formatToPlainStringResult;
    const found = items.filter((item) => null != item);
    const joined = found.join(" \u2022 ");
    let fn;
    if (!tmp5) {
      fn = () => importDefault(gameOrganization);
    }
    const obj3 = {
      onPress: fn,
      disabled: tmp5,
      border: "none",
      style: null,
      accessible: true,
      accessibilityRole: null,
      accessibilityState: null,
      children: null,
    };
    const items1 = [tmp.card];
    let disabledCard = tmp5;
    if (tmp5) {
      disabledCard = tmp.disabledCard;
    }
    items1[1] = disabledCard;
    obj3.style = items1;
    obj3.accessibilityRole = tmp8;
    obj3.accessibilityState = tmp9;
    const obj4 = {
      direction: "horizontal",
      spacing: nativeDefault.space.PX_16,
      align: "center",
      style: null,
      children: null,
    };
    const items2 = [tmp.cardContent];
    let selectedCardContent = selected;
    if (selected) {
      selectedCardContent = tmp.selectedCardContent;
    }
    items2[1] = selectedCardContent;
    obj4.style = items2;
    let tmp15Result = selected;
    if (selected) {
      const obj5 = { pointerEvents: "none", style: tmp.selectedCardTint };
      tmp15Result = hasOwnProperty(React4, obj5);
    }
    const items3 = [tmp15Result, , ,];
    const obj6 = {
      iconUrl: gameOrganization.iconUrl,
      size: 48,
      borderRadius: nativeDefault.radii.md,
      fallback: "guild",
    };
    items3[1] = hasOwnProperty(GameOrganizationIconDefault, obj6);
    const obj7 = { spacing: nativeDefault.space.PX_4, style: tmp.labels, children: null };
    const obj8 = { variant: "body-md/semibold", color: "text-strong", children: gameOrganization.name };
    const items4 = [hasOwnProperty(Text_Text.Text, obj8)];
    let tmp16Result = "" !== joined;
    if (tmp16Result) {
      const obj9 = { direction: "horizontal", spacing: nativeDefault.space.PX_4, align: "center", children: null };
      let tmp15Result3 = null != null;
      if (tmp15Result3) {
        const obj10 = { size: "xs", color: nativeDefault.colors.ICON_SUBTLE, accessible: false };
        tmp15Result3 = hasOwnProperty(GroupIcon.GroupIcon, obj10);
      }
      const items5 = [tmp15Result3];
      const obj11 = { variant: "body-sm/medium", color: "text-subtle", children: joined };
      items5[1] = hasOwnProperty(Text_Text.Text, obj11);
      obj9.children = items5;
      tmp16Result = timestampProducer(Stack_Stack.Stack, obj9);
    }
    items4[1] = tmp16Result;
    obj7.children = items4;
    items3[2] = timestampProducer(Stack_Stack.Stack, obj7);
    let tmp15Result4 = !tmp5;
    if (!tmp5) {
      const items6 = [tmp.cardBorder];
      if (selected) {
        selected = tmp.selectedCard;
      }
      const obj12 = { pointerEvents: "none", style: null };
      items6[1] = selected;
      obj12.style = items6;
      tmp15Result4 = hasOwnProperty(React4, obj12);
    }
    items3[3] = tmp15Result4;
    obj4.children = items3;
    obj3.children = timestampProducer(Stack_Stack.Stack, obj4);
    return hasOwnProperty(Card.Card, obj3);
  } else if (null == maxMembers) {
    const _String = String;
    let StringResult = String(memberCount);
  } else {
    const intl = util.intl;
    const obj13 = { count: memberCount, max: maxMembers };
    StringResult = intl.formatToPlainString(_modDef2685.VuENGl, obj13);
  }
});
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/LinkGameOrganizationModal/LinkableGameOrganizationList.tsx",
);

export default function LinkableGameOrganizationList(gameOrganizations) {
  gameOrganizations = gameOrganizations.gameOrganizations;
  ({ selectedGameOrganizationId: importDefault, onSelect: dependencyMap, displayNoun: noop } = gameOrganizations);
  items = [gameOrganizations];
  const memo = noop.useMemo(() => sortGameOrganizationsByLinkabilityDefault(gameOrganizations), items);
  const tmp = closure_7();
  return closure_5(closure_4, {
    accessibilityRole: "radiogroup",
    style: closure_7().cards,
    children: memo.map((gameOrganization) =>
      hasOwnProperty(
        closure_8,
        { gameOrganization, selected: gameOrganization.id === importDefault, onSelect, displayNoun },
        gameOrganization.id,
      ),
    ),
  });
}
