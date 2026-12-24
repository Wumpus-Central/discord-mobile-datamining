// discord_app/modules/user_settings/design_system/native/UserSettingsDesignSystemSheets.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef5149 from "UserSettingsDesignSystemSheets.messages.js";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import Stack_Stack from "../../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import components_Button_Button from "../../../../design/components/Button/native/Button.native.tsx";
import Card from "../../../../design/components/Card/native/Card.native.tsx";
import TextInput from "../../../../design/components/TextInput/native/TextInput.native.tsx";
import BottomSheetTitleHeader from "../../../../design/components/Sheet/native/BottomSheetTitleHeader.native.tsx";
import ActionSheet from "../../../../design/components/Sheet/native/ActionSheet.native.tsx";
import ActionSheetRow from "../../../../design/components/Sheet/native/ActionSheetRow.native.tsx";
import PromoSheet from "../../../../design/components/Sheet/native/PromoSheet.native.tsx";
import _modDef18476 from "../../../../../discord_assets/assets/mana/asset-library/generated/BugSpotIllustration-2x.png.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function showDemoScrollingPickerSheet() {
  ActionSheetActionCreatorsDefault.openLazy(() => Promise.resolve(DemoScrollingPickerSheet), c12);
}
function DemoScrollingPickerSheet() {
  const tmp2 = _slicedToArray(noop.useState(), 2);
  _require = tmp2[1];
  const tmp3 = _slicedToArray(noop.useState(0), 2);
  importDefault = tmp3[1];
  const tmp = closure_10();
  const callback = noop.useCallback((nativeEvent) => {
    closure_1(nativeEvent.nativeEvent.layout.height);
  }, []);
  const obj = {
    scrollable: true,
    scrollableAtStartHeight: true,
    dismissAccessibilityLabel: null,
    header: null,
    footer: null,
    children: null,
  };
  const intl = require("util").intl;
  obj.dismissAccessibilityLabel = intl.string(_modDef5149.VBcSLi);
  obj.header = closure_8(require("BottomSheetTitleHeader").BottomSheetTitleHeader, { title: "Pick an option" });
  const obj2 = { style: tmp.scrollingPickerFooter, onLayout: callback, children: null };
  const obj3 = {
    bottom: true,
    children: closure_8(require("components/Button/Button").Button, {
      size: "lg",
      text: "Apply",
      disabled: null == tmp2[0],
      onPress() {
        return closure_1(5834).hideActionSheet(closure_1_12);
      },
    }),
  };
  obj2.children = closure_8(require("common/SafeAreaView").SafeAreaPaddingView, obj3);
  obj.footer = closure_8(closure_6, obj2);
  const obj5 = { contentContainerStyle: closure_11(tmp3[0]).content, children: null };
  const obj4 = {
    size: "lg",
    text: "Apply",
    disabled: null == tmp2[0],
    onPress() {
      return closure_1(5834).hideActionSheet(closure_1_12);
    },
  };
  const tmp4 = closure_11(tmp3[0]);
  obj5.children = closure_8(require("TableRadioGroup").TableRadioGroup, {
    hasIcons: false,
    onChange(arg0) {
      return closure_0(String(arg0));
    },
    accessibilityLabel: "Pick an option",
    children: closure_13.map((value) => closure_1_8(closure_0(7114).TableRadioRow, { value, label: value }, value)),
  });
  obj.children = closure_8(require("Sheet/BottomSheetScrollView").BottomSheetScrollView, obj5);
  return closure_8(require("ActionSheet").ActionSheet, obj);
}
function DemoActionSheet() {
  [tmp2, tmp3] = noop.useState(false);
  const tmp4 = _slicedToArray(noop.useState(false), 2);
  const first = tmp4[0];
  const tmp6 = _slicedToArray(noop.useState("Header title"), 2);
  const first1 = tmp6[0];
  const tmp = _slicedToArray(noop.useState(false), 2);
  [tmp9, tmp10] = noop.useState("Header subtitle");
  const require = tmp10;
  const tmp8 = _slicedToArray(noop.useState("Header subtitle"), 2);
  [tmp12, tmp13] = noop.useState("Reset");
  importDefault = tmp13;
  const obj = { title: first1, subtitle: null, leading: null, trailing: null };
  let tmp17;
  if ("" !== tmp9) {
    tmp17 = tmp9;
  }
  obj.subtitle = tmp17;
  let tmp14Result = first;
  if (first) {
    const obj2 = { onPress: NOOP, label: tmp12 };
    tmp14Result = React5(tmp15(9382).ActionSheetHeaderPressableText, obj2);
  }
  obj.leading = tmp14Result;
  let tmp14Result2 = tmp2;
  if (tmp2) {
    const obj3 = { onPress: NOOP };
    tmp14Result2 = React5(tmp15(7877).ActionSheetCloseButton, obj3);
  }
  const obj4 = { header: React5(BottomSheetTitleHeader.BottomSheetTitleHeader, obj), children: null };
  obj.trailing = tmp14Result2;
  const obj5 = { spacing: 24, children: null };
  const obj6 = { children: null };
  items = [
    React5(TextInput.TextInput, { value: first1, onChange: tmp6[1], label: "Title" }),
    React5(TextInput.TextInput, {
      value: tmp9,
      onChange: tmp10,
      label: "Subtitle",
      maxLength: 100,
      clearable: true,
      onClear() {
        return tmp10("");
      },
    }),
  ];
  obj6.children = items;
  const items1 = [React6(Stack_Stack.Stack, obj6), ,];
  const obj8 = { hasIcons: false, children: null };
  const items2 = [
    React5(ActionSheetRow.ActionSheetSwitchRow, { value: first, onValueChange: tmp4[1], label: "Show Leading" }),
    React5(ActionSheetRow.ActionSheetSwitchRow, { value: tmp2, onValueChange: tmp3, label: "Show Trailing" }),
  ];
  obj8.children = items2;
  items1[1] = React6(ActionSheetRow.ActionSheetRow.Group, obj8);
  items1[2] = React5(TextInput.TextInput, {
    value: tmp12,
    onChange: tmp13,
    label: "Leading",
    disabled: !first,
    clearable: true,
    onClear() {
      return tmp13("");
    },
  });
  obj5.children = items1;
  obj4.children = React6(Stack_Stack.Stack, obj5);
  return React5(ActionSheet.ActionSheet, obj4);
}
function showDemoPromoSheet() {
  ActionSheetActionCreatorsDefault.openLazy(() => Promise.resolve(DemoPromoSheet), "promo-sheet-demo");
}
function DemoPromoSheet() {
  const obj = {
    size: "lg",
    onPress() {
      return ActionSheetActionCreatorsDefault.hideActionSheet("promo-sheet-demo");
    },
    text: null,
  };
  const intl = util.intl;
  obj.text = intl.string(util.t.BddRzS);
  const obj2 = {
    graphic: null,
    gradientColor: "purple",
    title: "Here's a Promo Sheet",
    description: "You can use this to promote new features, products, or anything else you'd like!",
    actions: null,
  };
  const obj3 = { type: "image", src: null, aspectRatio: "16/9" };
  const tmp = React5(components_Button_Button.Button, obj);
  obj3.src = { uri: _modDef18476 };
  obj2.graphic = obj3;
  obj2.actions = tmp;
  return React5(PromoSheet.PromoSheet, obj2);
}
get_ActivityIndicator = fn(17);
({ ScrollView: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const NOOP = fn(1071).NOOP;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
let createStyles = fn(5398);
let obj2 = {
  container: { padding: 16, alignItems: "center" },
  scrollingPickerFooter: {
    paddingHorizontal: nativeDefault.space.PX_16,
    paddingTop: nativeDefault.space.PX_12,
    backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  },
};
let closure_10 = createStyles.createStyles(obj2);
createStyles = fn(5398);
let closure_11 = createStyles.createStyles((paddingBottom) => {
  const obj = { content: { paddingBottom } };
  return obj;
});
let c12 = "scrolling-picker-sheet-demo";
let closure_13 = Array.from({ length: 40 }, (arg0, arg1) => "Option " + arg1 + 1);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_settings/design_system/native/UserSettingsDesignSystemSheets.tsx",
);

export default function UserSettingsDesignSystemSheets() {
  const obj = { contentContainerStyle: closure_10().container, children: null };
  const obj2 = { children: null };
  const obj3 = { children: null };
  const obj4 = { children: null };
  items = [
    React5(Text_Text.Text, { variant: "body-lg/semibold", children: "Action Sheet with Title Header" }),
    React5(Text_Text.Text, {
      variant: "body-md/medium",
      color: "text-subtle",
      children: "An action sheet with a centered title and subtitle, with optional leading and Trailing elements.",
    }),
    React5(components_Button_Button.Button, {
      onPress() {
        ActionSheetActionCreatorsDefault.openLazy(() => Promise.resolve(closure_1_16), "demo-sheet");
      },
      text: "Show Action Sheet",
    }),
  ];
  obj4.children = items;
  obj3.children = React6(Stack_Stack.Stack, obj4);
  const items1 = [React5(Card.Card, obj3), ,];
  const obj6 = { children: null };
  const obj7 = { children: null };
  const items2 = [
    React5(Text_Text.Text, { variant: "body-lg/semibold", children: "Promo Sheet" }),
    React5(Text_Text.Text, {
      variant: "body-md/medium",
      color: "text-subtle",
      children: "A sheet with an illustration, title, description, and actions.",
    }),
    React5(components_Button_Button.Button, { onPress: showDemoPromoSheet, text: "Show Promo Sheet" }),
  ];
  obj7.children = items2;
  obj6.children = React6(Stack_Stack.Stack, obj7);
  items1[1] = React5(Card.Card, obj6);
  const obj9 = { children: null };
  const items3 = [
    React5(Text_Text.Heading, { variant: "body-lg/semibold", children: "Scrolling picker sheet" }),
    React5(Card.Card, {
      onPress: showDemoScrollingPickerSheet,
      children: React5(Text_Text.Text, {
        variant: "body-md/medium",
        color: "text-subtle",
        children:
          "Opens a long list that scrolls at half height. Drag the handle or the title to resize the sheet. Apply stays in view.",
      }),
    }),
  ];
  obj9.children = items3;
  items1[2] = React6(Stack_Stack.Stack, obj9);
  obj2.children = items1;
  obj.children = React6(Stack_Stack.Stack, obj2);
  return React5(hasOwnProperty, obj);
}
