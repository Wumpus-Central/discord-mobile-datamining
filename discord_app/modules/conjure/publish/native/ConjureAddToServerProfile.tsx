// discord_app/modules/conjure/publish/native/ConjureAddToServerProfile.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import ToastActionCreatorsDefault from "../../../toast/native/ToastActionCreators.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import ActivityIndicator_ActivityIndicator from "../../../../design/components/ActivityIndicator/native/ActivityIndicator.native.tsx";
import Card from "../../../../design/components/Card/native/Card.native.tsx";
import ImagePlusIcon from "../../../../design/components/Icon/native/redesign/generated/ImagePlusIcon.tsx";
import ConjureNativeCardSurface from "../../shared/native/ConjureNativeCardSurface.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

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
  ({ loading, editable } = cover);
  if (loading === undefined) {
    loading = false;
  }
  const notice = cover.notice;
  let accessibilityLabel;
  ({ onChange, onConjure, onScreenshot, onRemove } = cover);
  const tmp = closure_10();
  const tile = tmp;
  flag(disabled[9]);
  let intl = flag(disabled[10]).intl;
  const tmp7 = flag ? tmp.cover : tmp.icon;
  const style = tmp7;
  if (editable) {
    const intl2 = tmp2(tmp3[10]).intl;
    const tmp5Result = tmp5(tmp3[11]);
    accessibilityLabel = intl2.string(flag ? tmp5Result.kk9GNC : tmp5Result["5dLHWp"]);
    let obj2 = { items: tmp6, triggerOnTap: true, enabled: null, keyboardShouldPersistTaps: "handled", children: null };
    let tmp14 = !disabled;
    if (!disabled) {
      tmp14 = !loading;
    }
    obj2.enabled = tmp14;
    obj2.children = function children(ref) {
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
      let tmp8 = disabled;
      if (!disabled) {
        tmp8 = loading;
      }
      obj2.disabled = tmp8;
      obj2.onPress = onPress;
      if (null != url) {
        const obj3 = { source: null, style: null, resizeMode: "cover", accessible: false };
        const obj4 = { uri: url };
        obj3.source = obj4;
        obj3.style = tile.image;
        let tmpResult = metroImportDefault(FastImageDefault, obj3);
      } else if (loading) {
        tmpResult = metroImportDefault(ActivityIndicator_ActivityIndicator.ActivityIndicator, {});
      } else {
        const obj5 = { size: "md", color: nativeDefault.colors.ICON_MUTED };
        tmpResult = metroImportDefault(ImagePlusIcon.ImagePlusIcon, obj5);
      }
      items = [tmpResult, ,];
      let tmpResult3 = null;
      if (null != url) {
        tmpResult3 = null;
        if (loading) {
          const obj6 = {
            style: tile.coverBusy,
            children: metroImportDefault(ActivityIndicator_ActivityIndicator.ActivityIndicator, {}),
          };
          tmpResult3 = metroImportDefault(View, obj6);
        }
      }
      items[1] = tmpResult3;
      let tmpResult4 = null;
      if (flag) {
        tmpResult4 = null;
        if (!loading) {
          const obj7 = { style: tile.editCover, children: null };
          const obj8 = { variant: "footnote/semibold", color: "text-overlay-light", children: accessibilityLabel };
          obj7.children = metroImportDefault(Text_Text.Text, obj8);
          tmpResult4 = metroImportDefault(View, obj7);
        }
      }
      items[2] = tmpResult4;
      obj2.children = items;
      obj.children = React5(Card.Card, obj2);
      return metroImportDefault(View, obj);
    };
    let coverColumn;
    if (flag) {
      coverColumn = tmp.coverColumn;
    }
    let obj3 = { style: coverColumn, children: null };
    items = [closure_7(tmp2(tmp3[13]).ContextMenu, obj2)];
    let tmp13Result2 = null;
    if (null != notice) {
      let obj4 = { variant: "body-xs/normal", color: "text-subtle", children: notice };
      tmp13Result2 = closure_7(tmp2(tmp3[7]).Text, obj4);
    }
    items[1] = tmp13Result2;
    obj3.children = items;
    return closure_8(accessibilityLabel, obj3);
  } else {
    let tmp9Result = null;
    if (null != url) {
      let coverColumn1;
      if (flag) {
        coverColumn1 = tmp.coverColumn;
      }
      let obj = { style: coverColumn1, children: null };
      let obj5 = { source: null, style: null, resizeMode: "cover", accessible: false };
      let obj6 = { uri: url };
      obj5.source = obj6;
      obj5.style = tmp7;
      obj.children = closure_7(tmp5(tmp3[12]), obj5);
      tmp9Result = closure_7(accessibilityLabel, obj);
    }
    return tmp9Result;
  }
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8, Fragment: closure_9 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  coverColumn: { alignSelf: "center", width: "100%", maxWidth: 400, gap: nativeDefault.space.PX_8 },
  cover: null,
  coverBusy: null,
  icon: null,
  tile: null,
  image: null,
  editCover: null,
  profile: null,
  text: null,
  name: null,
  description: null,
};
let obj3 = { alignSelf: "center", width: "100%", maxWidth: 400, gap: nativeDefault.space.PX_8 };
obj2.cover = { width: "100%", aspectRatio: 1.7777777777777777, borderRadius: nativeDefault.radii.md };
let obj4 = { width: "100%", aspectRatio: 1.7777777777777777, borderRadius: nativeDefault.radii.md };
obj2.coverBusy = {
  position: "absolute",
  inset: 0,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM,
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
let obj5 = {
  position: "absolute",
  inset: 0,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM,
};
obj2.editCover = {
  position: "absolute",
  bottom: nativeDefault.space.PX_8,
  start: nativeDefault.space.PX_8,
  backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM,
  borderRadius: nativeDefault.radii.round,
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_4,
};
let obj6 = {
  position: "absolute",
  bottom: nativeDefault.space.PX_8,
  start: nativeDefault.space.PX_8,
  backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM,
  borderRadius: nativeDefault.radii.round,
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_4,
};
obj2.profile = { gap: nativeDefault.space.PX_16 };
let obj7 = { gap: nativeDefault.space.PX_16 };
obj2.text = { gap: nativeDefault.space.PX_8 };
let obj9 = {};
const merged = Object.assign(fn(5926).TextStyleSheet["heading-lg/semibold"]);
obj9.color = nativeDefault.colors.TEXT_STRONG;
obj9.alignSelf = "stretch";
obj9.padding = 0;
obj2.name = obj9;
const obj10 = {};
const merged1 = Object.assign(fn(5926).TextStyleSheet["body-sm/normal"]);
obj10.color = nativeDefault.colors.TEXT_SUBTLE;
obj10.alignSelf = "stretch";
obj10.padding = 0;
obj2.description = obj10;
let closure_10 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjureAddToServerProfile.tsx");

export default function ConjureAddToServerProfile(onConjure) {
  const review = onConjure.review;
  importDefault = onConjure.onDescriptionSelectionChange;
  const tmp = closure_10();
  const identity = review.identity;
  ({ editable, saving, autoCoverLoading } = review);
  const tmp2 = _slicedToArray(noop.useState(false), 2);
  asyncGeneratorStep = tmp2[1];
  items = [identity, review.projectId];
  let obj = {
    cover: true,
    url: identity.coverURL,
    editable,
    disabled: saving,
    loading: null,
    onChange: null,
    onScreenshot: null,
    onRemove: null,
    notice: null,
  };
  const callback = noop.useCallback(
    asyncGeneratorStep(async () => {
      if (c5 === 2) {
        c5 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp7 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "Icon", done: null };
        }
      } else {
        try {
          c5 = 2;
          if (0 === c4) {
            if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 === 2) {
              c5 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_0 = tmp8;
              closure_128_0 = undefined;
              v0(true);
              c3 = 2;
              c4 = 3;
              c5 = 1;
              const obj4 = {
                value: tmp4(tmp44[18])(review.projectId, { refresh: true, skipClientCapture: true }),
                done: false,
              };
              return obj4;
            }
          } else if (1 === tmp8) {
            c3 = 0;
            closure_129_3(false);
            throw tmp44;
          } else {
            if (2 === tmp8) {
              c3 = 1;
              const intl2 = closure_0(tmp44[10]).intl;
              showImageError(intl2.string(tmp4(tmp44[11])["/SoEe4"]));
              c3 = 0;
              closure_129_3(false);
              c5 = 3;
            } else if (arg0 === 1) {
              c5 = 3;
              throw value;
            } else if (arg0 !== 2) {
              closure_128_0 = value;
              if (null != closure_128_0) {
                closure_129_2.setScreenshotCover(closure_128_0);
              } else {
                const intl = closure_0(tmp44[10]).intl;
                showImageError(intl.string(tmp4(tmp44[11]).KW9Lbz));
              }
              c3 = 1;
            }
            c3 = 0;
            closure_129_3(false);
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          }
        } catch (tmp44) {
          if (tmp5 === c3) {
            c5 = tmp3;
            throw tmp44;
          } else if (tmp2 === tmp46) {
            c4 = tmp2;
          } else {
            c4 = tmp;
          }
        }
      }
    }),
    items,
  );
  if (!autoCoverLoading) {
    autoCoverLoading = tmp2[0];
  }
  obj.loading = autoCoverLoading;
  obj.onChange = identity.setCover;
  obj.onScreenshot = callback;
  let clearCover;
  if (null != identity.coverURL) {
    clearCover = identity.clearCover;
  }
  obj.onRemove = clearCover;
  let stringResult = null;
  if (identity.coverFromScreenshot) {
    let intl = review(identity[10]).intl;
    stringResult = intl.string(require("../../intl/ConjureUntranslated.messages.js").eQFG7M);
  }
  obj.notice = stringResult;
  const items1 = [closure_7(ProfileImage, obj)];
  let obj2 = { style: tmp.profile, children: null };
  const items2 = [
    closure_7(ProfileImage, {
      url: identity.iconURL,
      editable,
      disabled: saving,
      onChange: identity.setIcon,
      onConjure: onConjure.onConjureIcon,
    }),
  ];
  let obj4 = { style: tmp.text, children: null };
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
    let intl2 = tmp14(tmp15[10]).intl;
    obj6.accessibilityLabel = intl2.string(require("../../intl/ConjureUntranslated.messages.js").knevPu);
    const intl3 = tmp14(tmp15[10]).intl;
    obj6.placeholder = intl3.string(require("../../intl/ConjureUntranslated.messages.js")["BC/eIO"]);
    ({ name: obj8.value, setName: obj8.onChangeText } = review);
    obj6.maxLength = tmp14(tmp15[20]).MAX_PROJECT_NAME_LENGTH;
    obj6.editable = !saving;
    const items3 = [closure_7(tmp14(tmp15[19]).BottomSheetTextInput, obj6), ,];
    let tmp6Result = null;
    if (null != review.nameError) {
      const obj7 = {
        variant: "body-sm/normal",
        color: "text-feedback-critical",
        accessibilityRole: "alert",
        children: review.nameError,
      };
      tmp6Result = closure_7(tmp14(tmp15[7]).Text, obj7);
    }
    items3[1] = tmp6Result;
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
    const intl4 = tmp14(tmp15[10]).intl;
    obj9.accessibilityLabel = intl4.string(require("../../intl/ConjureUntranslated.messages.js").ynaGa1);
    const intl5 = tmp14(tmp15[10]).intl;
    obj9.placeholder = intl5.string(require("../../intl/ConjureUntranslated.messages.js")["I+3UTL"]);
    ({ description: obj10.value, setDescription: obj10.onChangeText } = identity);
    obj9.onSelectionChange = function onSelectionChange(nativeEvent) {
      let tmpResult;
      if (closure_1 != null) {
        tmpResult = tmp(nativeEvent.nativeEvent.selection.end);
      }
      return tmpResult;
    };
    obj9.maxLength = tmp14(tmp15[20]).MAX_APP_DESCRIPTION_LENGTH;
    obj9.editable = !saving;
    items3[2] = closure_7(tmp14(tmp15[19]).BottomSheetTextInput, obj9);
    obj5.children = items3;
    let tmp17 = obj5;
  } else {
    const obj11 = { variant: "heading-lg/semibold", color: "text-strong", children: review.name };
    const items4 = [closure_7(tmp14(tmp15[7]).Text, obj11)];
    let tmp6Result2 = null;
    if ("" !== identity.description) {
      const obj21 = { variant: "body-sm/normal", color: "text-subtle", children: identity.description };
      tmp6Result2 = closure_7(tmp14(tmp15[7]).Text, obj21);
    }
    items4[1] = tmp6Result2;
    obj5.children = items4;
    tmp17 = obj5;
  }
  const obj22 = { children: null };
  obj4.children = closure_8(closure_9, tmp17);
  items2[1] = closure_7(View, obj4);
  obj2.children = items2;
  items1[1] = closure_8(View, obj2);
  obj22.children = items1;
  return closure_8(closure_9, obj22);
}
