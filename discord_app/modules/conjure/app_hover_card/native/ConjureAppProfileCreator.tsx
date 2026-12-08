// discord_app/modules/conjure/app_hover_card/native/ConjureAppProfileCreator.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4340 from "../../intl/ConjureUntranslated.messages.js";
import showUserProfileActionSheetDefault from "../../../user_profile/native/showUserProfileActionSheet.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
get_ActivityIndicator = fn(17);
({ Pressable: c3, View: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5189);
let obj2 = {
  footer: {
    marginTop: nativeDefault.space.PX_16,
    borderTopWidth: 1,
    borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  },
  creator: null,
  text: null,
};
let obj3 = {
  marginTop: nativeDefault.space.PX_16,
  borderTopWidth: 1,
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.creator = {
  flexDirection: "row",
  alignItems: "center",
  gap: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_12,
};
obj2.text = { flexShrink: 1 };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/app_hover_card/native/ConjureAppProfileCreator.tsx");

export default function ConjureAppProfileCreator(creator) {
  creator = creator.creator;
  ({ guildId, onClose: importDefault } = creator);
  const tmp = closure_7();
  const name = creator(5245).getName(creator);
  const obj2 = { style: tmp.footer, children: null };
  const obj3 = {
    style: tmp.creator,
    accessibilityRole: "button",
    accessibilityLabel: null,
    onPress: null,
    children: null,
  };
  const intl = creator(1113).intl;
  obj3.accessibilityLabel = intl.formatToPlainString(_modDef4340.ThorDA, { name });
  obj3.onPress = function onPress() {
    closure_1_1();
    showUserProfileActionSheetDefault({ userId: creator.id });
  };
  const obj4 = { user: creator, guildId, size: creator(1188).AvatarSizes.XSMALL, accessible: false };
  items = [closure_5(creator(1188).Avatar, obj4)];
  const obj5 = { variant: "body-sm/normal", color: "text-subtle", lineClamp: 1, style: tmp.text, children: null };
  const intl2 = tmp2(1113).intl;
  const obj = creator(5245);
  obj5.children = intl2.format(_modDef4340.ThorDA, {
    name: closure_5(creator(5711).Text, { variant: "body-sm/normal", color: "text-strong", children: name }, "name"),
  });
  items[1] = closure_5(creator(5711).Text, obj5);
  obj3.children = items;
  obj2.children = closure_6(closure_3, obj3);
  return closure_5(closure_4, obj2);
}
