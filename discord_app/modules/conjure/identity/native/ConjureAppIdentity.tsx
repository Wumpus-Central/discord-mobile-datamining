// discord_app/modules/conjure/identity/native/ConjureAppIdentity.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import ConjureProjectTypes from "../../projects/ConjureProjectTypes.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import TrashIcon from "../../../../design/components/Icon/native/redesign/generated/TrashIcon.tsx";
import ImagePickerDefault from "../../../image/native/ImagePicker.tsx";
import ActivityIndicator_ActivityIndicator from "../../../../design/components/ActivityIndicator/native/ActivityIndicator.native.tsx";
import ImageIcon from "../../../../design/components/Icon/native/redesign/generated/ImageIcon.tsx";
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
      return { value: "Icon", done: null };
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
function useConjureAppImagePicker(onChange) {
  onChange = onChange.onChange;
  const onError = onChange.onError;
  const onConjure = onChange.onConjure;
  const onScreenshot = onChange.onScreenshot;
  const onRemove = onChange.onRemove;
  let stringResult = arg1;
  if (arg1 === undefined) {
    let intl = onChange(onConjure[10]).intl;
    stringResult = intl.string(onError(onConjure[11]).vrKnie);
  }
  noop = stringResult;
  items = [onChange, onError];
  const pick = noop.useCallback(onRemove(function*() {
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
        return { value: "Icon", done: null };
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
          return { value: "Icon", done: null };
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
  const items1 = [onError, onRemove];
  const callback1 = noop.useCallback(() => {
    onError(null);
    if (onRemove != null) {
      onRemove();
    }
  }, items1);
  const items2 = [stringResult, callback1, onConjure, onRemove, onScreenshot, pick];
  return {
    pick,
    menuItems: noop.useMemo(() => {
      if (null == onConjure) {
        if (null == onScreenshot) {
          if (null == onRemove) {
            return [];
          }
        }
      }
      const obj = { label: null, IconComponent: null, action: null };
      const intl = util.intl;
      obj.label = intl.string(util.t["MsUY/S"]);
      obj.IconComponent = UploadIcon.UploadIcon;
      obj.action = action;
      items = [obj];
      if (null != onConjure) {
        const obj2 = { label: stringResult, IconComponent: MagicWandIcon.MagicWandIcon, action: onConjure };
        items.push(obj2);
      }
      if (null != onScreenshot) {
        const obj3 = { label: null, IconComponent: null, action: null };
        const intl2 = util.intl;
        obj3.label = intl2.string(_modDef4499.oNaz83);
        obj3.IconComponent = ImageIcon.ImageIcon;
        obj3.action = tmp8;
        items.push(obj3);
      }
      if (null != onRemove) {
        const obj4 = { label: null, IconComponent: null, variant: "destructive", action: null };
        const intl3 = util.intl;
        obj4.label = intl3.string(_modDef4499.GY3j4h);
        obj4.IconComponent = TrashIcon.TrashIcon;
        obj4.action = callback1;
        items.push(obj4);
      }
      return items;
    }, items2)
  };
}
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
    onRemove = global.onRemove;
    onError = global.onError;
    closure_6 = undefined;
    pick = undefined;
    menuItems = undefined;
    closure_9 = undefined;
    ({ onChange, onConjure } = global);
    tmp = closure_10();
    tmp2 = null == iconURL;
    closure_6 = tmp2;
    tmp3 = useConjureAppImagePicker({ onChange, onError, onConjure });
    pick = tmp3.pick;
    menuItems = tmp3.menuItems;
    items = [, ];
    items[0] = onError;
    items[1] = onRemove;
    callback = onError.useCallback(() => {
      onError(null);
      if (onRemove != null) {
        onRemove();
      }
    }, items);
    closure_9 = callback;
    items1 = [, , , , ];
    items1[0] = menuItems;
    items1[1] = tmp2;
    items1[2] = callback;
    items1[3] = onRemove;
    items1[4] = pick;
    memo = onError.useMemo(() => {
      if (!closure_6) {
        if (null != onRemove) {
          let tmp13 = menuItems;
          if (menuItems.length <= 0) {
            const obj2 = { label: null, IconComponent: null, action: null };
            const intl2 = util.intl;
            obj2.label = intl2.string(_modDef4499.iwCCor);
            obj2.IconComponent = UploadIcon.UploadIcon;
            obj2.action = pick;
            items = [obj2];
            tmp13 = items;
          }
          let items1 = [];
          const obj = { label: null, IconComponent: null, variant: "destructive", action: null };
          const intl = util.intl;
          obj.label = intl.string(_modDef4499.gqtFOS);
          obj.IconComponent = TrashIcon.TrashIcon;
          obj.action = action;
          items1[HermesBuiltin.arraySpread(tmp13, 0)] = obj;
          const arraySpreadResult = HermesBuiltin.arraySpread(tmp13, 0);
        }
        return items1;
      }
      items1 = menuItems;
    }, items1);
    obj = { style: tmp.tileFrame, children: null };
    tmp5 = menuItems;
    tmp6 = closure_6;
    if (0 === memo.length) {
      tmp12 = pick;
      tmp13 = IconTileCard;
      obj1 = { iconURL: null, size: null, radius: null, disabled: null, onPress: null };
      obj1.iconURL = iconURL;
      obj1.size = size;
      obj1.radius = num;
      obj1.disabled = disabled;
      obj1.onPress = pick;
      tmp11 = pick(IconTileCard, obj1);
      tmp10 = pick;
    } else {
      tmp7 = pick;
      tmp8 = iconURL;
      tmp9 = c2;
      obj5 = { items: null, triggerOnTap: true, enabled: null, align: "below", children: null };
      obj5.items = memo;
      obj5.enabled = !disabled;
      obj5.children = function children(ref) {
        const obj = { ref: ref.ref, accessibilityActions: ref.accessibilityActions, onAccessibilityAction: ref.onAccessibilityAction, children: metroImportDefault(IconTileCard, { iconURL, size, radius: num, disabled, onPress: ref.onPress }) };
        return metroImportDefault(View, obj);
      };
      tmp10 = pick;
      tmp11 = pick(iconURL(c2[18]).ContextMenu, obj5);
    }
    items2 = [, ];
    items2[0] = tmp11;
    tmp10Result = null;
    if (!tmp2) {
      tmp10Result = null;
      if (!disabled) {
        tmp15 = size;
        tmp16 = c2;
        obj6 = { style: null };
        obj6.style = tmp.editIcon;
        tmp10Result = tmp10(size(c2[19]), obj6);
      }
    }
    items2[1] = tmp10Result;
    obj.children = items2;
    return tmp5(tmp6, obj);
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
class ConjureAppCoverTile {
  constructor(arg0) {
    coverURL = global.coverURL;
    disabled = global.disabled;
    flag = global.loading;
    if (flag === undefined) {
      flag = false;
    }
    onScreenshotCover = global.onScreenshotCover;
    onCaptureCover = global.onCaptureCover;
    onError = global.onError;
    closure_5 = undefined;
    closure_6 = undefined;
    c7 = undefined;
    menuItems = undefined;
    emptyCard = undefined;
    ({ onChange, onConjure, onRemove } = global);
    tmp = closure_10();
    closure_5 = tmp;
    tmp2 = null == coverURL;
    tmp3 = closure_5;
    tmp4 = onCaptureCover(closure_5.useState(false), 2);
    [tmp5, closure_6] = tmp4;
    if (!tmp5) {
      tmp5 = flag;
    }
    c7 = tmp5;
    items = [, , ];
    items[0] = onCaptureCover;
    items[1] = onError;
    items[2] = onScreenshotCover;
    obj = { onChange, onError, onConjure, onScreenshot: null, onRemove: null };
    tmp8 = undefined;
    tmp7 = useConjureAppImagePicker;
    if (null != onCaptureCover) {
      if (null != onScreenshotCover) {
        tmp8 = tmp6;
      }
    }
    obj.onScreenshot = tmp8;
    tmp9 = undefined;
    if (!tmp2) {
      tmp9 = onRemove;
    }
    obj.onRemove = tmp9;
    tmp7Result = tmp7(obj);
    menuItems = tmp7Result.menuItems;
    if (tmp2) {
      emptyCard = function emptyCard(onPress, accessibilityActions, onAccessibilityAction) {
        const obj = { variant: "secondary", border: "strong", padding: "none", radius: 16, style: null, accessibilityLabel: null, accessibilityActions: null, onAccessibilityAction: null, accessibilityHint: null, disabled: null, onPress: null, children: null };
        items = [, ];
        ({ coverTile: arr[0], tileEmpty: arr[1] } = closure_5);
        obj.style = items;
        const intl = util.intl;
        obj.accessibilityLabel = intl.string(_modDef4499.HX14dX);
        obj.accessibilityActions = accessibilityActions;
        obj.onAccessibilityAction = onAccessibilityAction;
        let stringResult;
        if (menuItems.length > 0) {
          if (!disabled) {
            if (!flag) {
              const intl2 = util.intl;
              stringResult = intl2.string(util.t.X2x0MF);
            }
          }
        }
        obj.accessibilityHint = stringResult;
        let tmp8 = disabled;
        if (!disabled) {
          tmp8 = flag;
        }
        obj.disabled = tmp8;
        obj.onPress = onPress;
        if (flag) {
          let tmpResult = metroImportDefault(ActivityIndicator_ActivityIndicator.ActivityIndicator, {});
        } else {
          const obj2 = { children: null };
          const obj3 = { size: "md", color: nativeDefault.colors.ICON_MUTED };
          const items1 = [metroImportDefault(ImagePlusIcon.ImagePlusIcon, obj3), ];
          const obj4 = { variant: "body-sm/medium", color: "text-subtle", children: null };
          const intl3 = util.intl;
          obj4.children = intl3.string(_modDef4499.HX14dX);
          items1[1] = metroImportDefault(Text_Text.Text, obj4);
          obj2.children = items1;
          tmpResult = React5(React6, obj2);
        }
        obj.children = tmpResult;
        return metroImportDefault(Card.Card, obj);
      };
      tmp20 = c7;
      obj1 = { style: null, children: null };
      obj1.style = tmp.coverFrame;
      num = 0;
      tmp21 = closure_6;
      if (0 === menuItems.length) {
        emptyCardResult = emptyCard(tmp11);
      } else {
        tmp22 = coverURL;
        tmp23 = onScreenshotCover;
        obj7 = { items: null, triggerOnTap: true, enabled: null, keyboardShouldPersistTaps: "handled", children: null };
        obj7.items = menuItems;
        tmp24 = !disabled;
        if (!disabled) {
          tmp24 = !tmp5;
        }
        obj7.enabled = tmp24;
        obj7.children = function children(ref) {
          return metroImportDefault(View, { ref: ref.ref, children: emptyCard(ref.onPress, ref.accessibilityActions, ref.onAccessibilityAction) });
        };
        emptyCardResult = tmp20(coverURL(onScreenshotCover[18]).ContextMenu, obj7);
      }
      obj1.children = emptyCardResult;
      return tmp20(tmp21, obj1);
    } else {
      obj8 = { style: null, children: null };
      obj8.style = tmp.coverFrame;
      tmp14 = c7;
      tmp15 = coverURL;
      tmp12 = menuItems;
      tmp13 = closure_6;
      tmp16 = onScreenshotCover;
      obj9 = { items: null, triggerOnTap: true, enabled: null, keyboardShouldPersistTaps: "handled", children: null };
      obj9.items = menuItems;
      tmp17 = !disabled;
      if (!disabled) {
        tmp17 = !tmp5;
      }
      obj9.enabled = tmp17;
      obj9.children = function children(ref) {
        const obj = { ref: ref.ref, children: null };
        ({ onPress, accessibilityActions, onAccessibilityAction } = ref);
        const obj2 = { variant: "secondary", border: "subtle", padding: "none", radius: 16, style: coverTile.coverTile, accessibilityLabel: null, accessibilityActions: null, onAccessibilityAction: null, accessibilityHint: null, disabled: null, onPress: null, children: null };
        const intl = util.intl;
        obj2.accessibilityLabel = intl.string(_modDef4499.hWGi2y);
        obj2.accessibilityActions = accessibilityActions;
        obj2.onAccessibilityAction = onAccessibilityAction;
        let tmp8 = disabled;
        let stringResult;
        if (!disabled) {
          if (!flag) {
            const intl2 = util.intl;
            stringResult = intl2.string(util.t.X2x0MF);
          }
        }
        obj2.accessibilityHint = stringResult;
        if (!tmp8) {
          tmp8 = flag;
        }
        obj2.disabled = tmp8;
        obj2.onPress = onPress;
        const obj3 = { source: { uri: coverURL }, style: coverTile.tileImage, resizeMode: "cover", accessible: false };
        items = [metroImportDefault(FastImageDefault, obj3), ];
        let tmpResult = null;
        if (flag) {
          const obj5 = { style: coverTile.coverBusy, children: metroImportDefault(ActivityIndicator_ActivityIndicator.ActivityIndicator, {}) };
          tmpResult = metroImportDefault(View, obj5);
        }
        items[1] = tmpResult;
        obj2.children = items;
        obj.children = React5(Card.Card, obj2);
        return metroImportDefault(View, obj);
      };
      items1 = [, ];
      items1[0] = tmp14(coverURL(onScreenshotCover[18]).ContextMenu, obj9);
      tmp14Result = null;
      if (!disabled) {
        tmp14Result = null;
        if (!tmp5) {
          tmp19 = disabled;
          obj10 = { style: null };
          obj10.style = tmp.editIcon;
          tmp14Result = tmp14(disabled(tmp16[19]), obj10);
        }
      }
      items1[1] = tmp14Result;
      obj8.children = items1;
      return tmp12(tmp13, obj8);
    }
  }
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8, Fragment: closure_9 } = jsxProd);
const createStyles = fn(5398);
let obj2 = { tileFrame: { alignSelf: "flex-start" }, tile: { padding: 0, alignItems: "center", justifyContent: "center", overflow: "hidden" }, tileEmpty: { borderStyle: "dashed" }, tileImage: { width: "100%", height: "100%" }, editIcon: null, mediaSection: null, mediaStage: null, coverFrame: null, coverTile: null, coverBusy: null, iconRow: null, iconCutout: null, coverHint: null };
const rect = { position: "absolute", top: -nativeDefault.space.PX_4, right: -nativeDefault.space.PX_4, pointerEvents: "none" };
obj2.editIcon = rect;
obj2.mediaSection = { gap: nativeDefault.space.PX_8 };
obj2.mediaStage = { width: "100%", maxWidth: 400 };
obj2.coverFrame = { width: "100%" };
let obj3 = { gap: nativeDefault.space.PX_8 };
obj2.coverTile = { width: "100%", aspectRatio: 1.7777777777777777, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, overflow: "hidden" };
let obj4 = { width: "100%", aspectRatio: 1.7777777777777777, alignItems: "center", justifyContent: "center", gap: nativeDefault.space.PX_8, overflow: "hidden" };
obj2.coverBusy = { position: "absolute", inset: 0, alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM };
let obj5 = { position: "absolute", inset: 0, alignItems: "center", justifyContent: "center", backgroundColor: nativeDefault.colors.BACKGROUND_SCRIM };
obj2.iconRow = { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", gap: nativeDefault.space.PX_8, marginTop: -nativeDefault.space.PX_32, paddingHorizontal: nativeDefault.space.PX_12 };
let obj6 = { flexDirection: "row", alignItems: "flex-end", justifyContent: "space-between", gap: nativeDefault.space.PX_8, marginTop: -nativeDefault.space.PX_32, paddingHorizontal: nativeDefault.space.PX_12 };
obj2.iconCutout = { padding: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
let obj7 = { padding: nativeDefault.space.PX_4, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
obj2.coverHint = { paddingBottom: nativeDefault.space.PX_6 };
const refs = createStyles.createStyles(obj2);
let size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/identity/native/ConjureAppIdentity.tsx");

export { useConjureAppImagePicker };
export { ConjureAppIconTile };
export { ConjureAppCoverTile };
export function ConjureAppIdentitySection(coverFromScreenshot) {
  let flag = coverFromScreenshot.coverFromScreenshot;
  ({ iconURL, onIconChange, onIconRemove, coverURL } = coverFromScreenshot);
  if (flag === undefined) {
    flag = false;
  }
  ({ nameError, disabled, onCoverChange, onScreenshotCover, onCaptureCover, onCoverRemove, name, onNameChange, description, onDescriptionChange } = coverFromScreenshot);
  if (disabled === undefined) {
    disabled = false;
  }
  const tmp = closure_10();
  [tmp3, tmp4] = noop.useState(null);
  const obj = { style: tmp.mediaSection, children: null };
  const obj2 = { variant: "body-sm/semibold", color: "text-subtle", children: null };
  const intl = util.intl;
  obj2.children = intl.string(_modDef4499["6ZNmn9"]);
  items = [metroImportDefault(Text_Text.Text, obj2), , , ];
  const obj3 = { style: tmp.mediaStage, children: null };
  const items1 = [metroImportDefault(ConjureAppCoverTile, { coverURL, disabled, onChange: onCoverChange, onScreenshotCover, onCaptureCover, onRemove: onCoverRemove, onError: tmp4 }), ];
  const obj4 = { style: tmp.iconRow, children: null };
  const tmp2 = _slicedToArray(noop.useState(null), 2);
  const items2 = [metroImportDefault(View, { style: tmp.iconCutout, children: metroImportDefault(ConjureAppIconTile, { iconURL, size: 56, radius: 12, disabled, onChange: onIconChange, onRemove: onIconRemove, onError: tmp4 }) }), ];
  const obj6 = { style: tmp.coverHint, variant: "body-xs/medium", color: "text-muted", children: null };
  const intl2 = util.intl;
  obj6.children = intl2.string(_modDef4499.mG9jDA);
  items2[1] = metroImportDefault(Text_Text.Text, obj6);
  obj4.children = items2;
  items1[1] = React5(View, obj4);
  obj3.children = items1;
  items[1] = React5(View, obj3);
  let tmp8Result = null;
  if (flag) {
    const obj7 = { variant: "body-xs/normal", color: "text-subtle", children: null };
    const intl3 = util.intl;
    obj7.children = intl3.string(_modDef4499.eQFG7M);
    tmp8Result = metroImportDefault(Text_Text.Text, obj7);
  }
  items[2] = tmp8Result;
  let tmp8Result2 = null;
  if (null != tmp3) {
    const obj8 = { accessibilityLiveRegion: "polite", children: null };
    const obj9 = { variant: "body-xs/normal", color: "text-feedback-critical", children: tmp3 };
    obj8.children = metroImportDefault(Text_Text.Text, obj9);
    tmp8Result2 = metroImportDefault(View, obj8);
  }
  items[3] = tmp8Result2;
  obj.children = items;
  const items3 = [React5(View, obj), , ];
  const obj10 = { label: null, value: null, onChange: null, maxLength: null, disabled: null, errorMessage: null };
  const intl4 = util.intl;
  obj10.label = intl4.string(_modDef4499.GWBCF9);
  obj10.value = name;
  obj10.onChange = onNameChange;
  obj10.maxLength = ConjureProjectTypes.MAX_PROJECT_NAME_LENGTH;
  obj10.disabled = disabled;
  const obj11 = { children: null };
  obj10.errorMessage = nameError;
  items3[1] = metroImportDefault(TextInput.TextInput, obj10);
  const obj12 = { label: null, placeholder: null, value: null, onChange: null, maxLength: null, disabled: null };
  const intl5 = util.intl;
  obj12.label = intl5.string(_modDef4499.ynaGa1);
  const intl6 = util.intl;
  obj12.placeholder = intl6.string(_modDef4499["I+3UTL"]);
  obj12.value = description;
  obj12.onChange = onDescriptionChange;
  obj12.maxLength = ConjureProjectTypes.MAX_APP_DESCRIPTION_LENGTH;
  obj12.disabled = disabled;
  items3[2] = metroImportDefault(TextArea.TextArea, obj12);
  obj11.children = items3;
  return React5(React6, obj11);
}