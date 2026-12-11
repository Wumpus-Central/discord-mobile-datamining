// discord_app/design/components/Graphic/native/Graphic.native.tsx
import native from "../../../../../discord_common/js/packages/design/native.tsx";
import GraphicTypes from "../../../../../discord_common/js/packages/design/components/Graphic/GraphicTypes.native.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function ImageGraphic(source) {
  const tmp = closure_7();
  return jsx(FastImageDefault, {
    source: source.src,
    style: closure_7().image,
    resizeMode: "contain",
    accessibilityElementsHidden: true,
  });
}
function RiveGraphic(riveProps) {
  riveProps = riveProps.riveProps;
  if (riveProps === undefined) {
    riveProps = {};
  }
  const tmp = closure_7();
  const obj = { style: tmp.image, children: null };
  const obj2 = {};
  const merged = Object.assign(riveProps);
  obj2.style = tmp.image;
  obj.children = <riveProps.rive />;
  return <View style={tmp.image}>{null}</View>;
}
function AnimatedAssetGraphic(fit) {
  let str = fit.fit;
  if (str === undefined) {
    str = "pad";
  }
  ({ anchor, padColor, loop } = fit);
  return (
    <View style={closure_7().image}>
      <fit.animation width="100%" height="100%" fit={str} anchor={anchor} padColor={padColor} loop={loop} aria-hidden />
    </View>
  );
}
const View = fn(17).View;
const jsx = fn(21).jsx;
const ASPECT_RATIO_MAP = { "21/9": 2.3333333333333335, "16/9": 1.7777777777777777, "6/4": 1.5, "2/1": 2, "1/1": 1 };
const createStyles = fn(5238);
let closure_7 = createStyles.createStyles({
  container: { width: "100%", justifyContent: "center", alignItems: "center", overflow: "hidden" },
  image: { width: "100%", height: "100%" },
});
const size = fn(2);
const result = size.fileFinishedImporting("design/components/Graphic/native/Graphic.native.tsx");

export { ASPECT_RATIO_MAP };
export function Graphic(aspectRatio) {
  let str = aspectRatio.aspectRatio;
  let merged = Object.assign(aspectRatio, Object.assign({ aspectRatio: 0, style: 0 }));
  [][0] = merged;
  if (null == str) {
    const obj = merged(5298);
    if (obj.isAnimatedAsset(merged)) {
      let animatedAssetAspectRatio = merged(10793).getAnimatedAssetAspectRatio(merged.animation);
      const tmp4Result = merged(10793);
    }
    let obj2 = { style: null, children: null };
    items = [tmp2.container, ,];
    let obj3 = { aspectRatio: animatedAssetAspectRatio };
    items[1] = obj3;
    items[2] = aspectRatio.style;
    obj2.style = items;
    obj2.children = tmp3;
    return <View style={null}>{null}</View>;
  }
  if (str == null) {
    str = "16/9";
  }
  animatedAssetAspectRatio = obj[str];
  tmp2 = closure_7();
}
