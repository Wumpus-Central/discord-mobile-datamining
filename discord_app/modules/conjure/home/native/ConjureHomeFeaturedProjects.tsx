// discord_app/modules/conjure/home/native/ConjureHomeFeaturedProjects.tsx
import applyDefault from "../../../../../_runtime/00012_apply.js";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import Card from "../../../../design/components/Card/native/Card.native.tsx";
import _modDef7091 from "../../../../../_runtime/metro/07091__.js";
import LocalSvgDefault from "../../../svg/native/LocalSvg.tsx";
import conjureHomeCategoryIconsDefault from "conjureHomeCategoryIcons.tsx";
import conjureHomeInspirationArt from "conjureHomeInspirationArt.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import inlineStyles from "../../../../../_runtime/08277_inlineStyles.js";

const conjureHomeInspirationArtDefault = conjureHomeInspirationArt;

require = fn;
get_ActivityIndicator = fn(17);
({ StyleSheet: c3, View: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
const jsx = jsxProd.jsx;
const jsxs = jsxProd.jsxs;
const Fragment = jsxProd.Fragment;
const PX_12 = nativeDefault.space.PX_12;
const PX_40 = nativeDefault.space.PX_40;
const PX_4 = nativeDefault.space.PX_4;
const sum = PX_40 + 2 * PX_4;
let size = { width: "100%", height: "100%", children: null };
let obj = { children: null };
let size1 = { id: "cover", x: "0", y: "0", width: "100%", height: "100%", children: null };
let items = [jsx(fn(8277).Rect, { width: "100%", height: "100%", fill: "white" })];
const size2 = {
  x: PX_12 - PX_4,
  y: "100%",
  translateY: -sum / 2,
  width: sum,
  height: sum,
  rx: nativeDefault.radii.sm + PX_4,
  fill: "black",
};
items[1] = jsx(fn(8277).Rect, {
  x: PX_12 - PX_4,
  y: "100%",
  translateY: -sum / 2,
  width: sum,
  height: sum,
  rx: nativeDefault.radii.sm + PX_4,
  fill: "black",
});
size1.children = items;
obj.children = jsxs(fn(8277).Mask, { id: "cover", x: "0", y: "0", width: "100%", height: "100%", children: null });
let items1 = [
  jsx(fn(8277).Defs, { children: null }),
  jsx(fn(8277).Rect, { width: "100%", height: "100%", mask: "url(#cover)" }),
];
size.children = items1;
const maskElement = (
  <inlineStyles width="100%" height="100%">
    {null}
  </inlineStyles>
);
const createStyles = fn(5398);
let obj2 = {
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
obj2.row = { flexDirection: "row", gap: nativeDefault.space.PX_12 };
obj2.cell = { flex: 1 };
obj2.card = { flex: 1 };
obj2.thumbnail = {
  aspectRatio: 1.8962962962962964,
  overflow: "hidden",
  borderTopStartRadius: 15,
  borderTopEndRadius: 15,
};
const rect = { position: "absolute", top: 0, left: 0, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE };
obj2.backdrop = rect;
let obj4 = { flexDirection: "row", gap: nativeDefault.space.PX_12 };
obj2.content = { gap: nativeDefault.space.PX_8, marginTop: -PX_40 / 2, paddingHorizontal: PX_12, paddingBottom: PX_12 };
const size3 = {
  width: PX_40,
  height: PX_40,
  borderRadius: nativeDefault.radii.sm,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
};
obj2.icon = size3;
let obj5 = { gap: nativeDefault.space.PX_8, marginTop: -PX_40 / 2, paddingHorizontal: PX_12, paddingBottom: PX_12 };
obj2.body = { gap: nativeDefault.space.PX_4 };
let closure_9 = createStyles.createStyles(obj2);
let closure_10 = noop.memo(function FeaturedProject(inspiration) {
  inspiration = inspiration.inspiration;
  const onCopyPrompt = inspiration.onCopyPrompt;
  const tmp = closure_9();
  const obj = { children: null };
  const obj2 = {
    style: tmp.thumbnail,
    maskElement,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  const obj3 = { style: absoluteFill.absoluteFill, collapsable: false, children: null };
  const size = { asset: null, width: "100%", height: "100%", preserveAspectRatio: "xMidYMid slice", style: null };
  size.asset = conjureHomeInspirationArt.CONJURE_HOME_INSPIRATION_BACKDROP;
  size.style = tmp.backdrop;
  items = [
    jsx(LocalSvgDefault, {
      asset: null,
      width: "100%",
      height: "100%",
      preserveAspectRatio: "xMidYMid slice",
      style: null,
    }),
  ];
  const size1 = { asset: null, width: "100%", height: "100%", preserveAspectRatio: "xMidYMid slice" };
  size1.asset = conjureHomeInspirationArtDefault[inspiration.id];
  items[1] = jsx(LocalSvgDefault, {
    asset: null,
    width: "100%",
    height: "100%",
    preserveAspectRatio: "xMidYMid slice",
  });
  obj3.children = items;
  obj2.children = (
    <React4 style={absoluteFill.absoluteFill} collapsable={false}>
      {null}
    </React4>
  );
  const items1 = [
    <tmp5
      style={tmp.thumbnail}
      maskElement={maskElement}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      {null}
    </tmp5>,
  ];
  const obj4 = { style: tmp.content, children: null };
  const obj5 = {
    style: tmp.icon,
    accessibilityElementsHidden: true,
    importantForAccessibility: "no-hide-descendants",
    children: null,
  };
  obj5.children = jsx(conjureHomeCategoryIconsDefault[inspiration.category], {
    size: "md",
    color: nativeDefault.colors.ICON_STRONG,
  });
  const items2 = [
    <React4 style={tmp.icon} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
      {null}
    </React4>,
  ];
  const obj7 = { style: tmp.body, children: null };
  const items3 = [
    jsx(Text_Text.Text, { variant: "body-sm/medium", color: "text-default", lineClamp: 1, children: inspiration.name }),
    jsx(Text_Text.Text, {
      variant: "body-xs/normal",
      color: "text-subtle",
      lineClamp: 2,
      children: inspiration.shortPrompt,
    }),
  ];
  obj7.children = items3;
  items2[1] = <React4 style={tmp.body}>{null}</React4>;
  obj4.children = items2;
  items1[1] = <React4 style={tmp.content}>{null}</React4>;
  obj.children = items1;
  const tmp9 = <>{null}</>;
  if (null == onCopyPrompt) {
    const obj10 = { padding: "none", radius: 16, style: tmp.card, children: tmp9 };
    let obj11 = obj10;
  } else {
    obj11 = {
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
    obj11.accessibilityLabel = "" + inspiration.name + ", " + inspiration.shortPrompt;
    const intl = util.intl;
    obj11.accessibilityHint = intl.string(_modDef4499["6CQjTy"]);
    obj11.children = tmp9;
  }
  return jsx(Card.Card, obj11);
});
let obj7 = { gap: nativeDefault.space.PX_4 };
size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/home/native/ConjureHomeFeaturedProjects.tsx");

export default noop.memo(function ConjureHomeFeaturedProjects(onCopyPrompt) {
  onCopyPrompt = onCopyPrompt.onCopyPrompt;
  const tmp = closure_9();
  importDefault = tmp;
  let obj = { style: tmp.grid, children: null };
  obj.children = applyDefault.chunk(onCopyPrompt.inspirations, 2).map((arr) => {
    let obj = { style: row.row, children: null };
    items = [
      arr.map((inspiration) => {
        const obj = {
          style: cell.cell,
          children: <closure_2_10 inspiration={inspiration} onCopyPrompt={onCopyPrompt} />,
        };
        return (
          <closure_2_4 key={inspiration.id} style={cell.cell}>
            <closure_2_10 inspiration={inspiration} onCopyPrompt={onCopyPrompt} />
          </closure_2_4>
        );
      }),
    ];
    let tmp4 = null;
    if (arr.length < 2) {
      const obj2 = { style: row.cell };
      tmp4 = <React4 style={row.cell} />;
    }
    items[1] = tmp4;
    obj.children = items;
    return (
      <React4 key={arr[0].id} style={row.row}>
        {null}
      </React4>
    );
  });
  return <closure_4 style={tmp.grid}>{null}</closure_4>;
});
