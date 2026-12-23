// discord_app/modules/application_widget/native/UserProfileApplicationWidgetBottomCollectionLayout.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import resolvedValuesFromUserApplicationIdentityProfile from "../../../../discord_common/js/packages/application-widget-renderer/src/index.tsx";
import UserProfileApplicationWidgetFieldUtils from "../../user_profile/native/UserProfileApplicationWidgetFieldUtils.tsx";
import UserProfileApplicationWidgetSkeletons from "../../user_profile/native/UserProfileApplicationWidgetSkeletons.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function CollectionItem(arg0) {
  ({ componentConfig, resolveFieldValue } = arg0);
  const tmp = closure_6();
  const emojiOverflowStyle = UserProfileApplicationWidgetFieldUtils.useEmojiOverflowStyle("body-xs/medium");
  let image;
  const emojiOverflowStyle1 = UserProfileApplicationWidgetFieldUtils.useEmojiOverflowStyle("footnote/medium");
  if (componentConfig != null) {
    image = componentConfig.fields.image;
  }
  items = [resolvedValuesFromUserApplicationIdentityProfile.ResolvedValueType.MEDIA];
  const fieldValue = resolveFieldValue(image, items);
  const singleStringOrSkeleton = resolvedValuesFromUserApplicationIdentityProfile.resolveSingleStringOrSkeleton(
    componentConfig,
    "name",
    resolveFieldValue,
  );
  const tmp2Result = resolvedValuesFromUserApplicationIdentityProfile;
  const singleStringOrSkeleton1 = resolvedValuesFromUserApplicationIdentityProfile.resolveSingleStringOrSkeleton(
    componentConfig,
    "description",
    resolveFieldValue,
    false,
  );
  const obj3 = { style: tmp.item, children: null };
  if (null != fieldValue) {
    const obj4 = { source: null, style: null, resizeMode: "contain" };
    const obj5 = { uri: fieldValue.media.url };
    obj4.source = obj5;
    obj4.style = tmp.itemImage;
    let tmp13 = React4(FastImageDefault, obj4);
    let tmp12 = React4;
  } else {
    tmp12 = React4;
    const obj6 = { style: tmp.itemImage };
    tmp13 = React4(UserProfileApplicationWidgetSkeletons.ImageSkeleton, obj6);
  }
  const items1 = [tmp13];
  const obj7 = { style: tmp.itemContent, children: null };
  if ("value" === singleStringOrSkeleton.status) {
    const obj8 = {
      variant: "body-xs/medium",
      lineClamp: 2,
      style: emojiOverflowStyle,
      children: singleStringOrSkeleton.text,
    };
    let tmp12Result = tmp12(Text_Text.Text, obj8);
  } else {
    tmp12Result = tmp12(UserProfileApplicationWidgetSkeletons.TextSkeleton, {
      variant: "body-xs/medium",
      widthChars: 6,
    });
  }
  const items2 = [tmp12Result];
  if ("value" === singleStringOrSkeleton1.status) {
    const obj9 = {
      variant: "footnote/medium",
      color: "text-subtle",
      lineClamp: 2,
      style: emojiOverflowStyle1,
      children: singleStringOrSkeleton1.text,
    };
    let tmp12Result2 = tmp12(Text_Text.Text, obj9);
  } else {
    tmp12Result2 = null;
    if ("skeleton" === singleStringOrSkeleton1.status) {
      tmp12Result2 = tmp12(UserProfileApplicationWidgetSkeletons.TextSkeleton, {
        variant: "footnote/medium",
        widthChars: 10,
      });
    }
  }
  items2[1] = tmp12Result2;
  obj7.children = items2;
  items1[1] = hasOwnProperty(View, obj7);
  obj3.children = items1;
  return hasOwnProperty(View, obj3);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    rowGap: nativeDefault.space.PX_16,
    columnGap: nativeDefault.space.PX_16,
  },
  item: null,
  itemImage: null,
  itemContent: null,
};
let obj3 = {
  flexDirection: "row",
  flexWrap: "wrap",
  rowGap: nativeDefault.space.PX_16,
  columnGap: nativeDefault.space.PX_16,
};
obj2.item = { width: "47%", flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
let size = {
  width: 48,
  height: 48,
  borderRadius: nativeDefault.radii.sm,
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.itemImage = size;
let obj4 = { width: "47%", flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj2.itemContent = { flex: 1, gap: nativeDefault.space.PX_4, minWidth: 0 };
let closure_6 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting(
  "modules/application_widget/native/UserProfileApplicationWidgetBottomCollectionLayout.tsx",
);

export default function UserProfileApplicationWidgetBottomCollectionLayout(arg0) {
  ({ bottomConfig, resolveFieldValue } = arg0);
  const obj = { style: closure_6().grid, children: null };
  items = [
    React4(CollectionItem, { componentConfig: bottomConfig.components.item_1, resolveFieldValue }),
    React4(CollectionItem, { componentConfig: bottomConfig.components.item_2, resolveFieldValue }),
    React4(CollectionItem, { componentConfig: bottomConfig.components.item_3, resolveFieldValue }),
    React4(CollectionItem, { componentConfig: bottomConfig.components.item_4, resolveFieldValue }),
  ];
  obj.children = items;
  return hasOwnProperty(View, obj);
}
