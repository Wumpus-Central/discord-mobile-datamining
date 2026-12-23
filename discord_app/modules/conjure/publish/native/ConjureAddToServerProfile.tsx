// discord_app/modules/conjure/publish/native/ConjureAddToServerProfile.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4497 from "../../intl/ConjureUntranslated.messages.js";
import ConjureProjectTypes from "../../projects/ConjureProjectTypes.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import Card from "../../../../design/components/Card/native/Card.native.tsx";
import BottomSheetTextInput from "../../../../design/components/Sheet/native/BottomSheetTextInput.native.tsx";
import ImagePlusIcon from "../../../../design/components/Icon/native/redesign/generated/ImagePlusIcon.tsx";
import ConjureNativeCardSurface from "../../shared/native/ConjureNativeCardSurface.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function showImageError(text) {
  if (null != text) {
    const obj2 = { text, variant: "critical" };
    ToastActionCreatorsDefault.open("CONJURE_PUBLISH_SHEET_ERROR", obj2);
  }
}
function ProfileImage(cover) {
  let flag = cover.cover;
  if (flag === undefined) {
    flag = false;
  }
  const url = cover.url;
  const disabled = cover.disabled;
  let accessibilityLabel;
  ({ editable, onChange, onConjure } = cover);
  const tmp = closure_7();
  const tile = tmp;
  flag(disabled[7]);
  let intl = flag(disabled[8]).intl;
  const tmp7 = flag ? tmp.cover : tmp.icon;
  const style = tmp7;
  if (editable) {
    const intl2 = tmp2(tmp3[8]).intl;
    const tmp5Result = tmp5(tmp3[9]);
    accessibilityLabel = intl2.string(flag ? tmp5Result.kk9GNC : tmp5Result["5dLHWp"]);
    let obj2 = {
      items: tmp6,
      triggerOnTap: true,
      enabled: !disabled,
      keyboardShouldPersistTaps: "handled",
      children(ref) {
        const obj = { ref: ref.ref, style, children: null };
        ({ onPress, accessibilityActions, onAccessibilityAction } = ref);
        const obj2 = {
          variant: "secondary",
          border: "none",
          padding: "none",
          radius: ConjureNativeCardSurface.CONJURE_NATIVE_CARD_RADIUS,
          style: tile.tile,
          accessibilityLabel,
          accessibilityActions,
          onAccessibilityAction,
          accessibilityHint: null,
          disabled: null,
          onPress: null,
          children: null,
        };
        const intl = util.intl;
        obj2.accessibilityHint = intl.string(util.t.X2x0MF);
        obj2.disabled = disabled;
        obj2.onPress = onPress;
        if (null != url) {
          const obj3 = { source: null, style: null, resizeMode: "cover", accessible: false };
          const obj4 = { uri: tmp8 };
          obj3.source = obj4;
          obj3.style = tile.image;
          let tmpResult = React4(FastImageDefault, obj3);
        } else {
          const obj5 = { size: "md", color: nativeDefault.colors.ICON_MUTED };
          tmpResult = React4(ImagePlusIcon.ImagePlusIcon, obj5);
        }
        items = [tmpResult];
        let tmpResult2 = null;
        if (flag) {
          const obj6 = { style: tile.editCover, children: null };
          const obj7 = { variant: "footnote/semibold", color: "text-overlay-light", children: accessibilityLabel };
          obj6.children = React4(Text_Text.Text, obj7);
          tmpResult2 = React4(View, obj6);
        }
        items[1] = tmpResult2;
        obj2.children = items;
        obj.children = hasOwnProperty(Card.Card, obj2);
        return React4(View, obj);
      },
    };
    let coverColumn;
    if (flag) {
      coverColumn = tmp.coverColumn;
    }
    let obj3 = { style: coverColumn, children: style(tmp2(tmp3[11]).ContextMenu, obj2) };
    return style(tile, obj3);
  } else {
    let tmp9Result = null;
    if (null != url) {
      let coverColumn1;
      if (flag) {
        coverColumn1 = tmp.coverColumn;
      }
      let obj = { style: coverColumn1, children: null };
      let obj4 = { source: null, style: null, resizeMode: "cover", accessible: false };
      let obj5 = { uri: url };
      obj4.source = obj5;
      obj4.style = tmp7;
      obj.children = style(tmp5(tmp3[10]), obj4);
      tmp9Result = tmp9(tile, obj);
    }
    return tmp9Result;
  }
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty, Fragment: closure_6 } = jsxProd);
const createStyles = fn(5396);
let obj2 = {
  coverColumn: { alignSelf: "center", width: "100%", maxWidth: 400 },
  cover: { width: "100%", aspectRatio: 1.7777777777777777, borderRadius: nativeDefault.radii.md },
  icon: null,
  tile: null,
  image: null,
  editCover: null,
  profile: null,
  text: null,
  name: null,
  description: null,
};
let size = {
  alignSelf: "flex-start",
  width: nativeDefault.space.PX_48,
  height: nativeDefault.space.PX_48,
  borderRadius: nativeDefault.radii.md,
};
obj2.icon = size;
obj2.tile = { overflow: "hidden", alignItems: "center", justifyContent: "center", height: "100%", width: "100%" };
obj2.image = { width: "100%", height: "100%" };
let obj3 = { width: "100%", aspectRatio: 1.7777777777777777, borderRadius: nativeDefault.radii.md };
obj2.editCover = {
  position: "absolute",
  bottom: nativeDefault.space.PX_8,
  start: nativeDefault.space.PX_8,
  backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM,
  borderRadius: nativeDefault.radii.round,
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_4,
};
let obj4 = {
  position: "absolute",
  bottom: nativeDefault.space.PX_8,
  start: nativeDefault.space.PX_8,
  backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM,
  borderRadius: nativeDefault.radii.round,
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_4,
};
obj2.profile = { gap: nativeDefault.space.PX_16 };
let obj5 = { gap: nativeDefault.space.PX_16 };
obj2.text = { gap: nativeDefault.space.PX_8 };
let obj7 = {};
const merged = Object.assign(fn(5923).TextStyleSheet["heading-lg/semibold"]);
obj7.color = nativeDefault.colors.TEXT_STRONG;
obj7.alignSelf = "stretch";
obj7.padding = 0;
obj2.name = obj7;
const obj8 = {};
const merged1 = Object.assign(fn(5923).TextStyleSheet["body-sm/normal"]);
obj8.color = nativeDefault.colors.TEXT_SUBTLE;
obj8.alignSelf = "stretch";
obj8.padding = 0;
obj2.description = obj8;
let closure_7 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjureAddToServerProfile.tsx");

export default function ConjureAddToServerProfile(arg0) {
  ({ review, onDescriptionSelectionChange: require } = arg0);
  ({ onConjureIcon, onConjureCover } = arg0);
  const tmp = closure_7();
  ({ identity, editable, saving } = review);
  items = [
    React4(ProfileImage, {
      cover: true,
      url: identity.coverURL,
      editable,
      disabled: saving,
      onChange: identity.setCover,
      onConjure: onConjureCover,
    }),
  ];
  const obj2 = { style: tmp.profile, children: null };
  const items1 = [
    React4(ProfileImage, {
      url: identity.iconURL,
      editable,
      disabled: saving,
      onChange: identity.setIcon,
      onConjure: onConjureIcon,
    }),
  ];
  const obj4 = { style: tmp.text, children: null };
  const obj5 = { children: null };
  if (editable) {
    const obj6 = {
      style: tmp.name,
      accessibilityLabel: null,
      placeholder: null,
      value: null,
      onChangeText: null,
      autoCorrect: false,
      spellCheck: false,
      maxLength: null,
      editable: null,
    };
    const intl = util.intl;
    obj6.accessibilityLabel = intl.string(_modDef4497.knevPu);
    const intl2 = util.intl;
    obj6.placeholder = intl2.string(_modDef4497["BC/eIO"]);
    ({ name: obj8.value, setName: obj8.onChangeText } = review);
    obj6.maxLength = ConjureProjectTypes.MAX_PROJECT_NAME_LENGTH;
    obj6.editable = !saving;
    const items2 = [React4(BottomSheetTextInput.BottomSheetTextInput, obj6), ,];
    let tmp4Result = null;
    if (null != review.nameError) {
      const obj7 = {
        variant: "body-sm/normal",
        color: "text-feedback-critical",
        accessibilityRole: "alert",
        children: review.nameError,
      };
      tmp4Result = React4(Text_Text.Text, obj7);
    }
    items2[1] = tmp4Result;
    const obj9 = {
      style: tmp.description,
      accessibilityLabel: null,
      placeholder: null,
      value: null,
      onChangeText: null,
      onSelectionChange: null,
      maxLength: null,
      multiline: true,
      scrollEnabled: false,
      editable: null,
    };
    const intl3 = util.intl;
    obj9.accessibilityLabel = intl3.string(_modDef4497.ynaGa1);
    const intl4 = util.intl;
    obj9.placeholder = intl4.string(_modDef4497["I+3UTL"]);
    ({ description: obj10.value, setDescription: obj10.onChangeText } = identity);
    obj9.onSelectionChange = function onSelectionChange(nativeEvent) {
      let tmpResult;
      if (require != null) {
        tmpResult = tmp(nativeEvent.nativeEvent.selection.end);
      }
      return tmpResult;
    };
    obj9.maxLength = ConjureProjectTypes.MAX_APP_DESCRIPTION_LENGTH;
    obj9.editable = !saving;
    items2[2] = React4(BottomSheetTextInput.BottomSheetTextInput, obj9);
    obj5.children = items2;
    let tmp9 = obj5;
  } else {
    const obj11 = { variant: "heading-lg/semibold", color: "text-strong", children: review.name };
    const items3 = [React4(Text_Text.Text, obj11)];
    let tmp4Result2 = null;
    if ("" !== identity.description) {
      const obj21 = { variant: "body-sm/normal", color: "text-subtle", children: identity.description };
      tmp4Result2 = React4(Text_Text.Text, obj21);
    }
    items3[1] = tmp4Result2;
    obj5.children = items3;
    tmp9 = obj5;
  }
  const obj22 = { children: null };
  obj4.children = hasOwnProperty(timestampProducer, tmp9);
  items1[1] = React4(View, obj4);
  obj2.children = items1;
  items[1] = hasOwnProperty(View, obj2);
  obj22.children = items;
  return hasOwnProperty(timestampProducer, obj22);
}
