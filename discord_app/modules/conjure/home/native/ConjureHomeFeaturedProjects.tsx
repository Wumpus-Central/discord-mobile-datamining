// discord_app/modules/conjure/home/native/ConjureHomeFeaturedProjects.tsx
import applyDefault from "../../../../../_runtime/00012_apply.js";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4381 from "../../intl/ConjureUntranslated.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import Card from "../../../../design/components/Card/native/Card.native.tsx";
import LocalSvgDefault from "../../../svg/native/LocalSvg.tsx";
import conjureHomeCategoryIconsDefault from "conjureHomeCategoryIcons.tsx";
import conjureHomeInspirationArt from "conjureHomeInspirationArt.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

const conjureHomeInspirationArtDefault = conjureHomeInspirationArt;

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_4, jsxs: hasOwnProperty, Fragment: closure_6 } = jsxProd);
const createStyles = fn(5244);
let obj = {
  grid: { gap: nativeDefault.space.PX_12 },
  row: null,
  cell: null,
  card: null,
  thumbnail: null,
  backdrop: null,
  content: null,
  icon: null,
  body: null,
};
let obj3 = { gap: nativeDefault.space.PX_12 };
obj.row = { flexDirection: "row", gap: nativeDefault.space.PX_12 };
obj.cell = { flex: 1 };
obj.card = { flex: 1 };
let obj4 = { flexDirection: "row", gap: nativeDefault.space.PX_12 };
obj.thumbnail = {
  aspectRatio: 1.8962962962962964,
  overflow: "hidden",
  borderTopStartRadius: 15,
  borderTopEndRadius: 15,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj.backdrop = { position: "absolute", top: 0, left: 0 };
const obj5 = {
  aspectRatio: 1.8962962962962964,
  overflow: "hidden",
  borderTopStartRadius: 15,
  borderTopEndRadius: 15,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj.content = { gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_12 };
let size = {
  width: nativeDefault.space.PX_32,
  height: nativeDefault.space.PX_32,
  borderRadius: nativeDefault.radii.sm,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj.icon = size;
let obj6 = { gap: nativeDefault.space.PX_8, padding: nativeDefault.space.PX_12 };
obj.body = { gap: nativeDefault.space.PX_4 };
let closure_7 = createStyles.createStyles(obj);
let closure_8 = noop.memo(function FeaturedProject(inspiration) {
  inspiration = inspiration.inspiration;
  const onCopyPrompt = inspiration.onCopyPrompt;
  const tmp = closure_7();
  const obj = { children: null };
  const obj2 = {
    style: tmp.thumbnail,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const size = {
    asset: conjureHomeInspirationArt.CONJURE_HOME_INSPIRATION_BACKDROP,
    width: "100%",
    height: "100%",
    preserveAspectRatio: "xMidYMid slice",
    style: tmp.backdrop,
  };
  items = [React4(LocalSvgDefault, size)];
  const size1 = { asset: null, width: "100%", height: "100%", preserveAspectRatio: "xMidYMid slice" };
  size1.asset = conjureHomeInspirationArtDefault[inspiration.id];
  items[1] = React4(LocalSvgDefault, size1);
  obj2.children = items;
  const items1 = [hasOwnProperty(View, obj2)];
  const obj3 = { style: tmp.content, children: null };
  const obj4 = {
    style: tmp.icon,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  obj4.children = React4(conjureHomeCategoryIconsDefault[inspiration.category], {
    size: "sm",
    color: nativeDefault.colors.ICON_STRONG,
  });
  const items2 = [React4(View, obj4)];
  const obj6 = { style: tmp.body, children: null };
  const items3 = [
    React4(Text_Text.Text, {
      variant: "body-sm/medium",
      color: "text-default",
      lineClamp: 1,
      children: inspiration.name,
    }),
    React4(Text_Text.Text, {
      variant: "body-xs/normal",
      color: "text-subtle",
      lineClamp: 2,
      children: inspiration.shortPrompt,
    }),
  ];
  obj6.children = items3;
  items2[1] = hasOwnProperty(View, obj6);
  obj3.children = items2;
  items1[1] = hasOwnProperty(View, obj3);
  obj.children = items1;
  const tmp8 = hasOwnProperty(timestampProducer, obj);
  if (null == onCopyPrompt) {
    const obj9 = { padding: "none", radius: 16, style: tmp.card, children: tmp8 };
    let obj10 = obj9;
  } else {
    obj10 = {
      padding: "none",
      radius: 16,
      style: tmp.card,
      onPress() {
        return onCopyPrompt(inspiration.fullPrompt);
      },
      accessibilityLabel: null,
      accessibilityHint: null,
      children: null,
    };
    const _HermesInternal = HermesInternal;
    obj10.accessibilityLabel = "" + inspiration.name + ", " + inspiration.shortPrompt;
    const intl = util.intl;
    obj10.accessibilityHint = intl.string(_modDef4381["6CQjTy"]);
    obj10.children = tmp8;
  }
  return React4(Card.Card, obj10);
});
const obj7 = { gap: nativeDefault.space.PX_4 };
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomeFeaturedProjects.tsx");

export default noop.memo(function ConjureHomeFeaturedProjects(onCopyPrompt) {
  onCopyPrompt = onCopyPrompt.onCopyPrompt;
  const tmp = closure_7();
  importDefault = tmp;
  let obj = { style: tmp.grid, children: null };
  obj.children = applyDefault.chunk(onCopyPrompt.inspirations, 2).map((arr) => {
    let obj = { style: row.row, children: null };
    items = [
      arr.map((inspiration) => {
        const obj = { style: cell.cell, children: closure_2_4(closure_2_8, { inspiration, onCopyPrompt }) };
        return closure_2_4(View, obj, inspiration.id);
      }),
    ];
    let tmp4 = null;
    if (arr.length < 2) {
      const obj2 = { style: row.cell };
      tmp4 = React4(View, obj2);
    }
    items[1] = tmp4;
    obj.children = items;
    return hasOwnProperty(View, obj, arr[0].id);
  });
  return closure_4(View, obj);
});
