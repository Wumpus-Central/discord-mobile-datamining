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
function IllustrationGraphic(size) {
  ({ illustration, fit } = size);
  if (fit === undefined) {
    fit = "pad";
  }
  let DEFAULT_ILLOCON_GRAPHIC_SIZE = size.size;
  if (DEFAULT_ILLOCON_GRAPHIC_SIZE === undefined) {
    DEFAULT_ILLOCON_GRAPHIC_SIZE = native.DEFAULT_ILLOCON_GRAPHIC_SIZE;
  }
  const tmp3 = closure_7();
  if (obj.isIlloconComponent(illustration)) {
    const obj2 = {
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    const obj3 = { accessible: false, size: DEFAULT_ILLOCON_GRAPHIC_SIZE };
    obj2.children = <illustration accessible={false} size={DEFAULT_ILLOCON_GRAPHIC_SIZE} />;
    let tmp4Result = (
      <View accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {null}
      </View>
    );
  } else {
    const obj4 = {
      style: tmp3.image,
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    let str = "contain";
    if ("crop" === fit) {
      str = "cover";
    }
    size = { accessible: false, width: "100%", height: "100%", resizeMode: str };
    obj4.children = <illustration accessible={false} width="100%" height="100%" resizeMode={str} />;
    tmp4Result = (
      <View style={tmp3.image} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        {null}
      </View>
    );
  }
  return tmp4Result;
}
const View = fn(17).View;
const jsx = fn(21).jsx;
const ASPECT_RATIO_MAP = { "21/9": 2.3333333333333335, "16/9": 1.7777777777777777, "6/4": 1.5, "2/1": 2, "1/1": 1 };
const createStyles = fn(5327);
let closure_7 = createStyles.createStyles({
  container: { width: "100%", justifyContent: "center", alignItems: "center", overflow: "hidden" },
  image: { width: "100%", height: "100%" },
});
let size = fn(2);
const result = size.fileFinishedImporting("design/components/Graphic/native/Graphic.native.tsx");

export { ASPECT_RATIO_MAP };
export function Graphic(aspectRatio) {
  let str = aspectRatio.aspectRatio;
  let merged = Object.assign(aspectRatio, Object.assign({ aspectRatio: 0, style: 0 }));
  items = [merged];
  let graphicOwnAspectRatio;
  const memo = noop.useMemo(() => {
    if (obj.isImage(merged)) {
      const obj2 = {};
      merged = Object.assign(tmp3);
      let tmp4 = <ImageGraphic />;
    } else {
      if (tmpResult.isRive(tmp3)) {
        const obj3 = {};
        const merged1 = Object.assign(tmp3);
        tmp4 = <RiveGraphic />;
      } else {
        if (tmpResult3.isAnimatedAsset(tmp3)) {
          const obj4 = {};
          const merged2 = Object.assign(tmp3);
          tmp4 = <AnimatedAssetGraphic />;
        } else {
          tmp4 = null;
          if (tmpResult4.isIllustration(tmp3)) {
            const obj5 = {};
            const merged3 = Object.assign(tmp3);
            tmp4 = <IllustrationGraphic />;
          }
          tmpResult4 = native;
        }
        tmpResult3 = native;
      }
      tmpResult = GraphicTypes;
    }
    return tmp4;
  }, items);
  if (null == str) {
    const obj = merged(5360);
    graphicOwnAspectRatio = obj.getGraphicOwnAspectRatio(merged);
  }
  if (graphicOwnAspectRatio == null) {
    if (str == null) {
      str = "16/9";
    }
    graphicOwnAspectRatio = obj[str];
  }
  let obj2 = { style: null, children: memo };
  const items1 = [closure_7().container, { aspectRatio: graphicOwnAspectRatio }, aspectRatio.style];
  obj2.style = items1;
  return <View style={null}>{memo}</View>;
}
