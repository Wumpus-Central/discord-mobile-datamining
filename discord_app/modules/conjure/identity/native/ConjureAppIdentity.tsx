// discord_app/modules/conjure/identity/native/ConjureAppIdentity.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4434 from "../../intl/ConjureUntranslated.messages.js";
import ConjureProjectTypes from "../../projects/ConjureProjectTypes.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import TrashIcon from "../../../../design/components/Icon/native/redesign/generated/TrashIcon.tsx";
import ImagePickerDefault from "../../../image/native/ImagePicker.tsx";
import Card from "../../../../design/components/Card/native/Card.native.tsx";
import TextInput from "../../../../design/components/TextInput/native/TextInput.native.tsx";
import TextArea from "../../../../design/components/TextInput/native/TextArea.native.tsx";
import UploadIcon from "../../../../design/components/Icon/native/redesign/generated/UploadIcon.tsx";
import MagicWandIcon from "../../../../design/components/Icon/native/redesign/generated/MagicWandIcon.tsx";
import ImagePlusIcon from "../../../../design/components/Icon/native/redesign/generated/ImagePlusIcon.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
let closure_11 = async function _pickConjureAppImage() {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp5 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "JSON", done: null };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_2 = tmp2;
          closure_1 = tmp3;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          closure_129_2 = undefined;
          closure_129_3 = undefined;
          c3 = 1;
          c4 = 1;
          const obj5 = { value: ImagePickerDefault.launchImageLibraryAsync({ mediaType: "photo", selectionLimit: 1, includeBase64: true }), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        const obj7 = { value, done: true };
        return obj7;
      } else {
        closure_129_0 = value;
        let tmp10 = null;
        if (!closure_129_0.didCancel) {
          const assets = closure_129_0.assets;
          let first;
          if (assets != null) {
            first = assets[0];
          }
          tmp10 = first;
        }
        closure_129_1 = tmp10;
        let base64;
        if (closure_129_1 != null) {
          base64 = closure_129_1.base64;
        }
        if (null == base64) {
          c4 = 3;
          return { value: null, done: true };
        } else {
          closure_129_2 = (function pickedImageType(arg0) {
            items = [, , ];
            ({ mimeType: arr[0], fileType: arr[1], type: arr[2] } = arg0);
            const str = items.find((arr) => {
              let hasItem;
              if (arr != null) {
                hasItem = arr.includes("/");
              }
              return true === hasItem;
            });
            if (null != str) {
              let str3 = "image/jpeg";
              if ("image/jpg" !== str.toLowerCase()) {
                str3 = str.toLowerCase();
              }
              return str3;
            } else {
              ({ uri: obj2.uri, fileName: obj2.overrideFilename } = arg0);
              const type = closure_1_0(closure_1_2[7]).getFile({ uri: null, overrideFilename: null }).type;
              let tmp3 = null;
              if ("unknown" !== type) {
                tmp3 = type;
              }
              return tmp3;
            }
          })(closure_129_1);
          if (null != closure_129_2) {
            const CONJURE_VIEWABLE_IMAGE_TYPES = closure_130_0(closure_130_2[9]).CONJURE_VIEWABLE_IMAGE_TYPES;
            if (!CONJURE_VIEWABLE_IMAGE_TYPES.has(closure_129_2)) {
              const obj = { error: null };
              const intl = closure_130_0(closure_130_2[10]).intl;
              obj.error = intl.string(closure_130_1(closure_130_2[11]).TWrjpi);
              c4 = 3;
              const obj8 = { value: obj, done: true };
              return obj8;
            }
          }
          c0 = closure_129_2;
          if (closure_129_2 == null) {
            c0 = "image/png";
          }
          const _HermesInternal = HermesInternal;
          closure_129_3 = "data:" + c0 + ";base64," + closure_129_1.base64;
          const obj3 = closure_130_0(closure_130_2[12]);
          if (dataUriFileSizeResult > closure_130_0(closure_130_2[13]).MAX_CONJURE_APP_ICON_BYTES) {
            const obj9 = { error: null };
            const intl2 = closure_130_0(closure_130_2[10]).intl;
            obj9.error = intl2.string(closure_130_1(closure_130_2[11]).ZTAAMc);
          } else {
            { image: null }[0] = closure_129_3;
          }
          c4 = 3;
          dataUriFileSizeResult = closure_130_0(closure_130_2[12]).dataUriFileSize(closure_129_3);
        }
      }
    } catch (tmp41) {
      c4 = tmp;
      throw tmp41;
    }
  }
};
class ConjureAppIconTile {
  constructor(arg0) {
    iconURL = global.iconURL;
    size = global.size;
    num = global.radius;
    if (num === undefined) {
      num = 16;
    }
    c2 = num;
    disabled = global.disabled;
    ({ onChange, onRemove } = global);
    onError = global.onError;
    onConjure = global.onConjure;
    closure_6 = undefined;
    closure_7 = undefined;
    closure_8 = undefined;
    closure_9 = undefined;
    tmp = closure_10();
    tmp2 = null == iconURL;
    closure_6 = tmp2;
    closure_129_3 = undefined;
    closure_129_0 = onChange;
    closure_129_1 = onError;
    closure_129_2 = onConjure;
    tmp4 = c2;
    tmp3 = iconURL;
    intl = iconURL(c2[10]).intl;
    tmp5 = size;
    stringResult = intl.string(size(c2[11]).vrKnie);
    closure_129_3 = stringResult;
    closure_129_4 = undefined;
    items = [, ];
    items[0] = onChange;
    items[1] = onError;
    callback = onError.useCallback(onRemove(async () => {
      if (c4 === 2) {
        c4 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c4 = 2;
          if (0 === c3) {
            if (arg0 === 1) {
              c4 = 3;
              throw value;
            } else if (arg0 === 2) {
              c4 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_1 = tmp3;
              closure_0 = tmp7;
              closure_128_0 = undefined;
              c2 = 1;
              c3 = 2;
              c4 = 1;
              const obj4 = {
                value: (function pickConjureAppImage() {
                          const self = this;
                          const apply = closure_1_11.apply;
                          if (typeof apply === "unknown") {
                            let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                          } else {
                            applyArgumentsResult = apply(self, arguments);
                          }
                          return applyArgumentsResult;
                        })(),
                done: false
              };
              return obj4;
            }
          } else if (1 === tmp7) {
            c2 = 0;
            c4 = 3;
            return { value: "JSON", done: null };
          } else if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 0;
            c4 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_128_0 = value;
            c2 = 0;
            if (null == closure_128_0) {
              c4 = 3;
            } else {
              let tmp14 = closure_129_1;
              if (!("error" in closure_128_0)) {
                tmp14(null);
                closure_129_0(closure_128_0.image);
              }
            }
            tmp14(closure_128_0.error);
          }
        } catch (tmp21) {
          tmp14 = c2;
          if (tmp4 === c2) {
            c4 = tmp2;
            throw tmp21;
          } else {
            c3 = tmp;
          }
        }
      }
    }), items);
    closure_129_4 = callback;
    items1 = [, , ];
    items1[0] = stringResult;
    items1[1] = onConjure;
    items1[2] = callback;
    memo = onError.useMemo(() => {
      if (null == onRemove) {
        items = [];
      } else {
        const obj = { label: null, IconComponent: null, action: null };
        const intl = util.intl;
        obj.label = intl.string(util.t["MsUY/S"]);
        obj.IconComponent = UploadIcon.UploadIcon;
        obj.action = action;
        items = [obj, ];
        const obj2 = { label: onError, IconComponent: MagicWandIcon.MagicWandIcon, action: tmp };
        items[1] = obj2;
      }
      return items;
    }, items1);
    closure_7 = callback;
    closure_8 = memo;
    items2 = [, ];
    items2[0] = onError;
    items2[1] = onRemove;
    callback1 = onError.useCallback(() => {
      onError(null);
      if (onRemove != null) {
        onRemove();
      }
    }, items2);
    closure_9 = callback1;
    items3 = [, , , , ];
    items3[0] = memo;
    items3[1] = tmp2;
    items3[2] = callback1;
    items3[3] = onRemove;
    items3[4] = callback;
    memo1 = onError.useMemo(() => {
      if (!closure_6) {
        if (null != onRemove) {
          let tmp13 = memo;
          if (memo.length <= 0) {
            const obj2 = { label: null, IconComponent: null, action: null };
            const intl2 = util.intl;
            obj2.label = intl2.string(_modDef4434.iwCCor);
            obj2.IconComponent = UploadIcon.UploadIcon;
            obj2.action = action;
            items = [obj2];
            tmp13 = items;
          }
          let items1 = [];
          const obj = { label: null, IconComponent: null, variant: "destructive", action: null };
          const intl = util.intl;
          obj.label = intl.string(_modDef4434.gqtFOS);
          obj.IconComponent = TrashIcon.TrashIcon;
          obj.action = callback1;
          items1[HermesBuiltin.arraySpread(tmp13, 0)] = obj;
          const arraySpreadResult = HermesBuiltin.arraySpread(tmp13, 0);
        }
        return items1;
      }
      items1 = memo;
    }, items3);
    obj = { style: tmp.tileFrame, children: null };
    tmp10 = closure_8;
    tmp11 = closure_6;
    if (0 === memo1.length) {
      tmp14 = closure_7;
      tmp15 = IconTileCard;
      obj1 = { iconURL: null, size: null, radius: null, disabled: null, onPress: null };
      obj1.iconURL = iconURL;
      obj1.size = size;
      obj1.radius = num;
      obj1.disabled = disabled;
      obj1.onPress = callback;
      tmp13 = closure_7(IconTileCard, obj1);
      tmp12 = closure_7;
    } else {
      tmp12 = closure_7;
      obj5 = { items: null, triggerOnTap: true, enabled: null, align: "below", children: null };
      obj5.items = memo1;
      obj5.enabled = !disabled;
      obj5.children = function children(ref) {
        const obj = { ref: ref.ref, accessibilityActions: ref.accessibilityActions, onAccessibilityAction: ref.onAccessibilityAction, children: metroImportDefault(IconTileCard, { iconURL, size, radius: num, disabled, onPress: ref.onPress }) };
        return metroImportDefault(View, obj);
      };
      tmp13 = closure_7(tmp3(tmp4[17]).ContextMenu, obj5);
    }
    items4 = [, ];
    items4[0] = tmp13;
    tmp12Result = null;
    if (!tmp2) {
      tmp12Result = null;
      if (!disabled) {
        obj6 = { style: null };
        obj6.style = tmp.editIcon;
        tmp12Result = tmp12(tmp5(tmp4[18]), obj6);
      }
    }
    items4[1] = tmp12Result;
    obj.children = items4;
    return tmp10(tmp11, obj);
  }
}
function IconTileCard(arg0) {
  ({ iconURL, size } = arg0);
  ({ radius, disabled, onPress } = arg0);
  const tmp = closure_10();
  let str = "subtle";
  if (null == iconURL) {
    str = "strong";
  }
  const obj = { variant: "secondary", border: str, radius, style: null, accessibilityLabel: null, disabled: null, onPress: null, children: null };
  items = [tmp.tile, { width: size, height: size }, ];
  let tileEmpty = tmp2;
  if (null == iconURL) {
    tileEmpty = tmp.tileEmpty;
  }
  items[2] = tileEmpty;
  obj.style = items;
  const intl = util.intl;
  const t = util.t;
  obj.accessibilityLabel = intl.string(null == iconURL ? t["MsUY/S"] : t.VATxfe);
  obj.disabled = disabled;
  obj.onPress = onPress;
  if (null == iconURL) {
    const obj2 = { size: "md", color: nativeDefault.colors.ICON_MUTED };
    let tmp3Result = metroImportDefault(ImagePlusIcon.ImagePlusIcon, obj2);
  } else {
    const obj3 = { source: null, style: null, resizeMode: "cover" };
    const obj4 = { uri: iconURL };
    obj3.source = obj4;
    obj3.style = tmp.tileImage;
    tmp3Result = metroImportDefault(FastImageDefault, obj3);
  }
  obj.children = tmp3Result;
  return metroImportDefault(Card.Card, obj);
}
function ConjureAppCoverTile(coverURL) {
  coverURL = coverURL.coverURL;
  const disabled = coverURL.disabled;
  const onRemove = coverURL.onRemove;
  const onError = coverURL.onError;
  let onPress;
  const tmp = closure_10();
  asyncGeneratorStep = tmp;
  let obj = { onChange: coverURL.onChange, onError };
  const onChange = obj.onChange;
  closure_129_0 = onChange;
  const onError2 = obj.onError;
  closure_129_1 = onError2;
  const onConjure = obj.onConjure;
  closure_129_2 = onConjure;
  let intl = coverURL(onRemove[10]).intl;
  let stringResult = intl.string(disabled(onRemove[11]).vrKnie);
  closure_129_3 = stringResult;
  items = [onChange, onError2];
  onPress = onPress.useCallback(asyncGeneratorStep(async () => {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_1 = tmp3;
            closure_0 = tmp7;
            closure_128_0 = undefined;
            c2 = 1;
            c3 = 2;
            c4 = 1;
            const obj4 = {
              value: (function pickConjureAppImage() {
                        const self = this;
                        const apply = closure_1_11.apply;
                        if (typeof apply === "unknown") {
                          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                        } else {
                          applyArgumentsResult = apply(self, arguments);
                        }
                        return applyArgumentsResult;
                      })(),
              done: false
            };
            return obj4;
          }
        } else if (1 === tmp7) {
          c2 = 0;
          c4 = 3;
          return { value: "JSON", done: null };
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 0;
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_128_0 = value;
          c2 = 0;
          if (null == closure_128_0) {
            c4 = 3;
          } else {
            let tmp14 = closure_129_1;
            if (!("error" in closure_128_0)) {
              tmp14(null);
              closure_129_0(closure_128_0.image);
            }
          }
          tmp14(closure_128_0.error);
        }
      } catch (tmp21) {
        tmp14 = c2;
        if (tmp4 === c2) {
          c4 = tmp2;
          throw tmp21;
        } else {
          c3 = tmp;
        }
      }
    }
  }), items);
  closure_129_4 = onPress;
  const items1 = [stringResult, onConjure, onPress];
  const memo = onPress.useMemo(() => {
    if (null == onRemove) {
      items = [];
    } else {
      const obj = { label: null, IconComponent: null, action: null };
      const intl = util.intl;
      obj.label = intl.string(util.t["MsUY/S"]);
      obj.IconComponent = UploadIcon.UploadIcon;
      obj.action = action;
      items = [obj, ];
      const obj2 = { label: onError, IconComponent: MagicWandIcon.MagicWandIcon, action: tmp };
      items[1] = obj2;
    }
    return items;
  }, items1);
  const items2 = [onError, onRemove];
  const callback1 = onPress.useCallback(() => {
    onError(null);
    onRemove();
  }, items2);
  const items3 = [callback1, onPress];
  if (null == coverURL) {
    let obj2 = { style: tmp.coverFrame, children: null };
    let obj3 = { variant: "secondary", border: "strong", padding: "none", radius: 16, style: null, accessibilityLabel: null, disabled: null, onPress: null, children: null };
    const items4 = [, ];
    ({ coverTile: arr5[0], tileEmpty: arr5[1] } = tmp);
    obj3.style = items4;
    let intl2 = tmp2(tmp3[10]).intl;
    obj3.accessibilityLabel = intl2.string(tmp4(tmp3[11]).HX14dX);
    obj3.disabled = disabled;
    obj3.onPress = onPress;
    let obj4 = { size: "md", color: tmp4(tmp3[6]).colors.ICON_MUTED };
    const items5 = [closure_7(tmp2(tmp3[20]).ImagePlusIcon, obj4), ];
    const obj5 = { variant: "body-sm/medium", color: "text-subtle", children: null };
    const intl3 = tmp2(tmp3[10]).intl;
    obj5.children = intl3.string(tmp4(tmp3[11]).HX14dX);
    items5[1] = closure_7(tmp2(tmp3[22]).Text, obj5);
    obj3.children = items5;
    obj2.children = closure_8(tmp2(tmp3[19]).Card, obj3);
    let tmp15Result = closure_7(callback1, obj2);
  } else {
    const obj6 = { style: tmp.coverFrame, children: null };
    const obj7 = {
      items: tmp9,
      triggerOnTap: true,
      enabled: !disabled,
      keyboardShouldPersistTaps: "handled",
      children(ref) {
          const obj = { ref: ref.ref, children: null };
          ({ onPress, accessibilityActions, onAccessibilityAction } = ref);
          const obj2 = { variant: "secondary", border: "subtle", padding: "none", radius: 16, style: action.coverTile, accessibilityLabel: null, accessibilityActions: null, onAccessibilityAction: null, accessibilityHint: null, disabled: null, onPress: null, children: null };
          const intl = util.intl;
          obj2.accessibilityLabel = intl.string(_modDef4434.hWGi2y);
          obj2.accessibilityActions = accessibilityActions;
          obj2.onAccessibilityAction = onAccessibilityAction;
          let stringResult;
          if (!disabled) {
            const intl2 = util.intl;
            stringResult = intl2.string(util.t.X2x0MF);
          }
          obj2.accessibilityHint = stringResult;
          obj2.disabled = disabled;
          obj2.onPress = onPress;
          const obj3 = { source: { uri: coverURL }, style: action.tileImage, resizeMode: "cover", accessible: false };
          obj2.children = metroImportDefault(FastImageDefault, obj3);
          obj.children = metroImportDefault(Card.Card, obj2);
          return metroImportDefault(View, obj);
        }
    };
    const items6 = [closure_7(tmp2(tmp3[17]).ContextMenu, obj7), ];
    let tmp17Result = null;
    if (!disabled) {
      const obj8 = { style: tmp.editIcon };
      tmp17Result = closure_7(tmp4(tmp3[18]), obj8);
    }
    items6[1] = tmp17Result;
    obj6.children = items6;
    tmp15Result = closure_8(callback1, obj6);
  }
  return tmp15Result;
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8, Fragment: closure_9 } = jsxProd);
const createStyles = fn(5299);
let obj2 = { tileFrame: { alignSelf: "flex-start" }, tile: { padding: 0, alignItems: "center", justifyContent: "center", overflow: "hidden" }, tileEmpty: { borderStyle: "dashed" }, tileImage: { width: "100%", height: "100%" }, editIcon: null, mediaSection: null, mediaStage: null, coverFrame: null, coverTile: null, iconRow: null, iconCutout: null, coverHint: null };
const rect = { position: "absolute", top: -nativeDefault.space.PX_4, right: -nativeDefault.space.PX_4, pointerEvents: "none" };
obj2.editIcon = rect;
obj2.mediaSection = { gap: nativeDefault.space.PX_8 };
obj2.mediaStage = { width: "100%", maxWidth: 400 };
obj2.coverFrame = { width: "100%" };
let obj3 = { gap: nativeDefault.space.PX_8 };
obj2.coverTile = { width: "100%", aspectRatio: 1.7777777777777777, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, overflow: "hidden" };
let obj4 = { width: "100%", aspectRatio: 1.7777777777777777, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, overflow: "hidden" };
obj2.iconRow = { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", gap: nativeDefault.space.PX_8, marginTop: -nativeDefault.space.PX_32, paddingHorizontal: nativeDefault.space.PX_12 };
let obj5 = { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", gap: nativeDefault.space.PX_8, marginTop: -nativeDefault.space.PX_32, paddingHorizontal: nativeDefault.space.PX_12 };
obj2.iconCutout = { padding: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let obj6 = { padding: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj2.coverHint = { paddingBottom: nativeDefault.space.PX_6 };
const refs = createStyles.createStyles(obj2);
let size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/identity/native/ConjureAppIdentity.tsx");

export function useConjureAppImagePicker(onChange) {
  onChange = onChange.onChange;
  const onError = onChange.onError;
  const onConjure = onChange.onConjure;
  let stringResult = arg1;
  if (arg1 === undefined) {
    const intl = onChange(onConjure[10]).intl;
    stringResult = intl.string(onError(onConjure[11]).vrKnie);
  }
  _slicedToArray = stringResult;
  let pick;
  items = [onChange, onError];
  pick = noop.useCallback(pick(async () => {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp6 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: null };
      }
    } else {
      try {
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_1 = tmp3;
            closure_0 = tmp7;
            closure_128_0 = undefined;
            c2 = 1;
            c3 = 2;
            c4 = 1;
            const obj4 = {
              value: (function pickConjureAppImage() {
                        const self = this;
                        const apply = closure_1_11.apply;
                        if (typeof apply === "unknown") {
                          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
                        } else {
                          applyArgumentsResult = apply(self, arguments);
                        }
                        return applyArgumentsResult;
                      })(),
              done: false
            };
            return obj4;
          }
        } else if (1 === tmp7) {
          c2 = 0;
          c4 = 3;
          return { value: "JSON", done: null };
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 0;
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          closure_128_0 = value;
          c2 = 0;
          if (null == closure_128_0) {
            c4 = 3;
          } else {
            let tmp14 = closure_129_1;
            if (!("error" in closure_128_0)) {
              tmp14(null);
              closure_129_0(closure_128_0.image);
            }
          }
          tmp14(closure_128_0.error);
        }
      } catch (tmp21) {
        tmp14 = c2;
        if (tmp4 === c2) {
          c4 = tmp2;
          throw tmp21;
        } else {
          c3 = tmp;
        }
      }
    }
  }), items);
  const items1 = [stringResult, onConjure, pick];
  return {
    pick,
    menuItems: noop.useMemo(() => {
      if (null == onRemove) {
        items = [];
      } else {
        const obj = { label: null, IconComponent: null, action: null };
        const intl = util.intl;
        obj.label = intl.string(util.t["MsUY/S"]);
        obj.IconComponent = UploadIcon.UploadIcon;
        obj.action = action;
        items = [obj, ];
        const obj2 = { label: onError, IconComponent: MagicWandIcon.MagicWandIcon, action: tmp };
        items[1] = obj2;
      }
      return items;
    }, items1)
  };
}
export { ConjureAppIconTile };
export function ConjureAppIdentitySection(arg0) {
  ({ nameError, disabled } = arg0);
  ({ iconURL, onIconChange, onIconRemove, coverURL, onCoverChange, onCoverRemove, name, onNameChange, description, onDescriptionChange } = arg0);
  if (disabled === undefined) {
    disabled = false;
  }
  const tmp = closure_10();
  [tmp3, tmp4] = noop.useState(null);
  const obj = { style: tmp.mediaSection, children: null };
  const obj2 = { variant: "body-sm/semibold", color: "text-subtle", children: null };
  const intl = util.intl;
  obj2.children = intl.string(_modDef4434["6ZNmn9"]);
  items = [metroImportDefault(Text_Text.Text, obj2), , ];
  const obj3 = { style: tmp.mediaStage, children: null };
  const items1 = [metroImportDefault(ConjureAppCoverTile, { coverURL, disabled, onChange: onCoverChange, onRemove: onCoverRemove, onError: tmp4 }), ];
  const obj4 = { style: tmp.iconRow, children: null };
  const tmp2 = _slicedToArray(noop.useState(null), 2);
  const items2 = [metroImportDefault(View, { style: tmp.iconCutout, children: metroImportDefault(ConjureAppIconTile, { iconURL, size: 56, radius: 12, disabled, onChange: onIconChange, onRemove: onIconRemove, onError: tmp4 }) }), ];
  const obj6 = { style: tmp.coverHint, variant: "body-xs/medium", color: "text-muted", children: null };
  const intl2 = util.intl;
  obj6.children = intl2.string(_modDef4434.mG9jDA);
  items2[1] = metroImportDefault(Text_Text.Text, obj6);
  obj4.children = items2;
  items1[1] = React5(View, obj4);
  obj3.children = items1;
  items[1] = React5(View, obj3);
  let tmp8Result = null;
  if (null != tmp3) {
    const obj7 = { accessibilityLiveRegion: "polite", children: null };
    const obj8 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp3 };
    obj7.children = metroImportDefault(Text_Text.Text, obj8);
    tmp8Result = metroImportDefault(View, obj7);
  }
  items[2] = tmp8Result;
  obj.children = items;
  const items3 = [React5(View, obj), , ];
  const obj9 = { label: null, value: null, onChange: null, maxLength: null, disabled: null, errorMessage: null };
  const intl3 = util.intl;
  obj9.label = intl3.string(_modDef4434.GWBCF9);
  obj9.value = name;
  obj9.onChange = onNameChange;
  obj9.maxLength = ConjureProjectTypes.MAX_PROJECT_NAME_LENGTH;
  obj9.disabled = disabled;
  const obj10 = { children: null };
  obj9.errorMessage = nameError;
  items3[1] = metroImportDefault(TextInput.TextInput, obj9);
  const obj11 = { label: null, placeholder: null, value: null, onChange: null, maxLength: null, disabled: null };
  const intl4 = util.intl;
  obj11.label = intl4.string(_modDef4434.ynaGa1);
  const intl5 = util.intl;
  obj11.placeholder = intl5.string(_modDef4434["I+3UTL"]);
  obj11.value = description;
  obj11.onChange = onDescriptionChange;
  obj11.maxLength = ConjureProjectTypes.MAX_APP_DESCRIPTION_LENGTH;
  obj11.disabled = disabled;
  items3[2] = metroImportDefault(TextArea.TextArea, obj11);
  obj10.children = items3;
  return React5(React6, obj10);
}