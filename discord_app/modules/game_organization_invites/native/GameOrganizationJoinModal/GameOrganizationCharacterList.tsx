// discord_app/modules/game_organization_invites/native/GameOrganizationJoinModal/GameOrganizationCharacterList.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef2680 from "../../GameOrganizationInvitesUntranslated.messages.js";
import useA11yRolesNative from "../../../../../discord_common/js/packages/design/hooks/useA11yRolesNative.tsx";
import useToken from "../../../../design/tokens/native/useToken.tsx";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import Card from "../../../../design/components/Card/native/Card.native.tsx";
import CircleErrorIcon from "../../../../design/components/Icon/native/redesign/generated/CircleErrorIcon.tsx";
import GameOrganizationIconDefault from "../GameOrganizationIcon.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function CharacterSubLabel(children) {
  const obj = { direction: "horizontal", spacing: nativeDefault.space.PX_4, align: "center", children: null };
  items = [
    hasOwnProperty(CircleErrorIcon.CircleErrorIcon, { size: "xs", color: nativeDefault.colors.ICON_MUTED }),
    hasOwnProperty(Text_Text.Text, { variant: "body-sm/medium", color: "text-muted", children: children.text }),
  ];
  obj.children = items;
  return timestampProducer(Stack_Stack.Stack, obj);
}
get_ActivityIndicator = fn(17);
({ StyleSheet, View: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5189);
let obj = {
  card: {
    padding: 0,
    borderTopStartRadius: nativeDefault.radii.lg,
    borderTopEndRadius: nativeDefault.radii.lg,
    borderBottomStartRadius: nativeDefault.radii.lg,
    borderBottomEndRadius: nativeDefault.radii.lg,
    overflow: "hidden",
  },
  cardContent: null,
  disabledCard: null,
  selectedCardContent: null,
  selectedCardTint: null,
  cardBorder: null,
  selectedCard: null,
  labels: null,
  cards: null,
  title: null,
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
obj.disabledCard = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
let obj5 = { backgroundColor: nativeDefault.colors.BACKGROUND_MOD_MUTED };
obj.selectedCardContent = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let obj7 = {};
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj7.borderRadius = nativeDefault.radii.lg;
obj7.backgroundColor = nativeDefault.colors.TOGGLEBUTTON_BACKGROUND_SELECTED;
obj.selectedCardTint = obj7;
let obj8 = {};
const merged1 = Object.assign(StyleSheet.absoluteFillObject);
obj8.borderRadius = nativeDefault.radii.lg;
obj8.borderWidth = 1;
obj8.borderColor = nativeDefault.colors.BORDER_SUBTLE;
obj.cardBorder = obj8;
let obj6 = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj.selectedCard = { borderWidth: 2, borderColor: nativeDefault.colors.BACKGROUND_BRAND };
obj.labels = { flex: 1 };
let obj9 = { borderWidth: 2, borderColor: nativeDefault.colors.BACKGROUND_BRAND };
obj.cards = { gap: nativeDefault.space.PX_12 };
obj.title = { alignSelf: "center" };
let closure_7 = createStyles.createStyles(obj);
let closure_9 = noop.memo(function CharacterCard(character) {
  character = character.character;
  ({ selected, onSelect: importDefault, displayNoun } = character);
  const tmp = closure_7();
  const eligible = character.eligible;
  const token = useToken.useToken(nativeDefault.modules.mobile.TABLE_ROW_LABEL_TEXT_STYLE);
  const radioA11yNative = useA11yRolesNative.useRadioA11yNative({ selected, disabled: tmp6 });
  let formatToPlainStringResult = null;
  ({ accessibilityRole, accessibilityState } = radioA11yNative);
  if (!eligible) {
    const intl = util.intl;
    if (displayNoun == null) {
      displayNoun = "other";
    }
    const obj3 = { displayNoun };
    formatToPlainStringResult = intl.formatToPlainString(_modDef2680.VNY3C1, obj3);
  }
  let fn;
  if (eligible) {
    fn = () => importDefault(character.id);
  }
  const obj4 = {
    onPress: fn,
    disabled: !eligible,
    border: "none",
    style: null,
    accessible: true,
    accessibilityRole: null,
    accessibilityState: null,
    accessibilityLabel: null,
    children: null,
  };
  items = [tmp.card];
  let disabledCard = tmp6;
  if (!eligible) {
    disabledCard = tmp.disabledCard;
  }
  items[1] = disabledCard;
  obj4.style = items;
  obj4.accessibilityRole = accessibilityRole;
  obj4.accessibilityState = accessibilityState;
  if (null != formatToPlainStringResult) {
    const _HermesInternal = HermesInternal;
    let name = "" + character.name + ", " + formatToPlainStringResult;
  } else {
    name = character.name;
  }
  obj4.accessibilityLabel = name;
  const obj5 = {
    direction: "horizontal",
    spacing: nativeDefault.space.PX_16,
    align: "center",
    style: null,
    children: null,
  };
  const items1 = [tmp.cardContent];
  let selectedCardContent = selected;
  if (selected) {
    selectedCardContent = tmp.selectedCardContent;
  }
  items1[1] = selectedCardContent;
  obj5.style = items1;
  let tmp9Result = selected;
  if (selected) {
    const obj6 = { pointerEvents: "none", style: tmp.selectedCardTint };
    tmp9Result = hasOwnProperty(React4, obj6);
  }
  const items2 = [tmp9Result, , ,];
  const obj7 = { iconUrl: character.iconUrl, size: 48, borderRadius: null, fallback: "character", dimmed: null };
  obj7.borderRadius = nativeDefault.radii.md;
  obj7.dimmed = !eligible;
  items2[1] = hasOwnProperty(GameOrganizationIconDefault, obj7);
  const obj8 = { spacing: nativeDefault.space.PX_4, style: tmp.labels, children: null };
  const obj9 = { variant: token, color: null, children: null };
  let str3 = "text-default";
  if (!eligible) {
    str3 = "text-muted";
  }
  obj9.color = str3;
  obj9.children = character.name;
  const items3 = [hasOwnProperty(Text_Text.Text, obj9)];
  let tmp9Result3 = null != formatToPlainStringResult;
  if (tmp9Result3) {
    const obj10 = { text: formatToPlainStringResult };
    tmp9Result3 = hasOwnProperty(CharacterSubLabel, obj10);
  }
  items3[1] = tmp9Result3;
  obj8.children = items3;
  items2[2] = timestampProducer(Stack_Stack.Stack, obj8);
  let tmp9Result4 = !tmp6;
  if (eligible) {
    const items4 = [tmp.cardBorder];
    if (selected) {
      selected = tmp.selectedCard;
    }
    const obj11 = { pointerEvents: "none", style: null };
    items4[1] = selected;
    obj11.style = items4;
    tmp9Result4 = hasOwnProperty(React4, obj11);
  }
  items2[3] = tmp9Result4;
  obj5.children = items2;
  obj4.children = timestampProducer(Stack_Stack.Stack, obj5);
  return hasOwnProperty(Card.Card, obj4);
});
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/native/GameOrganizationJoinModal/GameOrganizationCharacterList.tsx",
);

export default function GameOrganizationCharacterList(characters) {
  characters = characters.characters;
  ({ selectedCharacterId: importDefault, onSelect: dependencyMap, displayNoun } = characters);
  const tmp = closure_7();
  items = [characters];
  const memo = displayNoun.useMemo(() => {
    items = [...characters];
    return items.sort((eligible, eligible2) => Number(eligible2.eligible) - Number(eligible.eligible));
  }, items);
  let someResult = characters.some((eligible) => !eligible.eligible);
  const obj = { spacing: nativeDefault.space.PX_12, children: null };
  const obj2 = { style: tmp.title, title: null };
  const intl = characters(1113).intl;
  let str = displayNoun;
  if (displayNoun == null) {
    str = "other";
  }
  obj2.title = intl.formatToPlainString(_modDef2680["Xm+emB"], { displayNoun: str });
  const items1 = [
    closure_5(characters(6894).TableRowGroupTitle, obj2),
    closure_5(closure_4, {
      accessibilityRole: "radiogroup",
      style: tmp.cards,
      children: memo.map((character) =>
        hasOwnProperty(
          closure_9,
          { character, selected: character.id === importDefault, onSelect, displayNoun },
          character.id,
        ),
      ),
    }),
  ];
  if (someResult) {
    const intl2 = tmp4(1113).intl;
    if (displayNoun == null) {
      displayNoun = "other";
    }
    const obj4 = { variant: "body-md/normal", color: "text-muted", children: null };
    const obj5 = { displayNoun };
    obj4.children = intl2.formatToPlainString(_modDef2680.ybJIQJ, obj5);
    someResult = closure_5(tmp4(5711).Text, obj4);
  }
  items1[2] = someResult;
  obj.children = items1;
  return closure_6(characters(5710).Stack, obj);
}
