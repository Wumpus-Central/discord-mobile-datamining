// discord_app/modules/premium/native/components/PremiumGiftPromotionDetails.tsx
import initialize from "../../../../../discord_common/js/packages/flux/index.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import CollectiblesItemType from "../../../../../discord_common/js/shared/shared-constants/CollectiblesItemType.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import SKUPreview from "../../../skus/native/SKUPreview.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import AccessibilityStore from "../../../a11y/AccessibilityStore.tsx";

require = fn;
function PremiumGiftPromotionDetailsBase(arg0) {
  ({ titleVariant, titleColor, subtitleVariant, subtitleColor } = arg0);
  ({ style, graphic, topContent, title, subtitle } = arg0);
  const tmp = closure_10();
  const obj = { style: null, children: null };
  items = [tmp.container, style];
  obj.style = items;
  const items1 = [graphic];
  const obj2 = { style: tmp.textContainer, children: null };
  const items2 = [topContent, ,];
  if (titleVariant == null) {
    titleVariant = "body-md/semibold";
  }
  const obj3 = { variant: titleVariant, color: null, children: null };
  if (titleColor == null) {
    titleColor = "text-default";
  }
  obj3.color = titleColor;
  obj3.children = title;
  items2[1] = metroImportDefault(Text_Text.Text, obj3);
  if (subtitleVariant == null) {
    subtitleVariant = "body-sm/medium";
  }
  const obj4 = { variant: subtitleVariant, color: null, children: null };
  if (subtitleColor == null) {
    subtitleColor = "text-subtle";
  }
  obj4.color = subtitleColor;
  obj4.children = subtitle;
  items2[2] = metroImportDefault(Text_Text.Text, obj4);
  obj2.children = items2;
  items1[1] = React5(hasOwnProperty, obj2);
  obj.children = items1;
  return React5(hasOwnProperty, obj);
}
function AnimatedImage(shouldAnimate) {
  let flag = shouldAnimate.shouldAnimate;
  ({ imageUrl, style } = shouldAnimate);
  if (flag === undefined) {
    flag = true;
  }
  items = [AccessibilityStore];
  const stateFromStores = initialize.useStateFromStores(items, () => useReducedMotion.useReducedMotion);
  const obj2 = { style, resizeMode: "contain", source: { uri: imageUrl }, enableAnimation: null };
  if (flag) {
    flag = !stateFromStores;
  }
  obj2.enableAnimation = flag;
  return metroImportDefault(FastImageDefault, obj2);
}
get_ActivityIndicator = fn(17);
({ StyleSheet: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: metroImportDefault, jsxs: closure_8 } = jsxProd);
const PX_40 = nativeDefault.space.PX_40;
let createStyles = fn(5244);
let closure_10 = createStyles.createStyles(() => {
  const obj = {
    container: { flexDirection: "row", alignItems: "flex-start", gap: nativeDefault.space.PX_12 },
    image: null,
    textContainer: null,
  };
  const size = { width: 64, height: 64, borderRadius: nativeDefault.radii.xs };
  obj.image = size;
  obj.textContainer = { flex: 1, alignSelf: "center" };
  return obj;
});
createStyles = fn(5244);
let closure_13 = createStyles.createStyles((width) => {
  const obj = { preview: null, lockedOverlay: null };
  const size = {
    width,
    height: width,
    borderRadius: nativeDefault.radii.xs,
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
    border: { borderBottomColor: nativeDefault.colors.BORDER_SUBTLE, borderBottomWidth: 1 },
    overflow: "hidden",
  };
  obj.preview = size;
  const obj3 = {};
  const merged = Object.assign(absoluteFillObject.absoluteFillObject);
  obj3.alignItems = "center";
  obj3.justifyContent = "center";
  obj3.backgroundColor = nativeDefault.colors.BACKGROUND_SCRIM;
  obj.lockedOverlay = obj3;
  return obj;
});
let size = fn(2);
const result = size.fileFinishedImporting("modules/premium/native/components/PremiumGiftPromotionDetails.tsx");

export default function PremiumGiftPromotionDetails(imageUrl) {
  imageUrl = imageUrl.imageUrl;
  const merged = Object.assign(imageUrl, Object.assign({ imageUrl: 0, shouldAnimate: 0 }));
  let tmp3Result = null != imageUrl;
  if (tmp3Result) {
    const obj = { style: tmp2.image, imageUrl, shouldAnimate: imageUrl.shouldAnimate };
    tmp3Result = metroImportDefault(AnimatedImage, obj);
  }
  const merged1 = Object.assign(merged);
  return metroImportDefault(PremiumGiftPromotionDetailsBase, { graphic: tmp3Result });
}
export function PremiumGiftPromotionCollectibleRewardDetails(product) {
  product = product.product;
  require = product;
  let previewSize = product.previewSize;
  if (previewSize === undefined) {
    previewSize = PX_40;
  }
  let flag = product.isLocked;
  if (flag === undefined) {
    flag = false;
  }
  const merged = Object.assign(product, Object.assign({ product: 0, previewSize: 0, isLocked: 0 }));
  const tmp2 = closure_13(previewSize);
  items = [product];
  const memo = noop.useMemo(() => {
    if (null != product) {
      if (0 !== product.items.length) {
        if (product.type === CollectiblesItemType.CollectiblesItemType.BUNDLE) {
          ({ items: obj2.items, previewAssets: obj2.previewAssets } = product);
          let obj = { type: "bundle", items: null, previewAssets: null };
          const obj3 = { type: "bundle", items: null, previewAssets: null };
        } else {
          obj = { type: "single", item: product.items[0] };
        }
        return obj;
      }
    }
  }, items);
  let tmp7Result = null != memo;
  if (tmp7Result) {
    let obj = { style: tmp2.preview, children: null };
    const obj2 = { collectiblesItemData: memo, size: null };
    if ("bundle" === memo.type) {
      const _Math2 = Math;
      let rounded = Math.floor(1.2 * previewSize);
    } else {
      rounded = previewSize;
      if (memo.item.type === tmp9(2118).CollectiblesItemType.AVATAR_DECORATION) {
        const _Math = Math;
        rounded = Math.floor(1.5 * previewSize);
      }
    }
    obj2.size = rounded;
    const items1 = [closure_7(SKUPreview.CollectiblesPreview, obj2)];
    if (flag) {
      let obj3 = { style: tmp2.lockedOverlay, children: null };
      const obj4 = { size: "xs", color: nativeDefault.colors.ICON_OVERLAY_LIGHT };
      obj3.children = closure_7(tmp9(6820).LockIcon, obj4);
      flag = closure_7(closure_5, obj3);
    }
    items1[1] = flag;
    obj.children = items1;
    tmp7Result = closure_8(closure_5, obj);
  }
  const merged1 = Object.assign(merged);
  return closure_7(PremiumGiftPromotionDetailsBase, { graphic: tmp7Result });
}
