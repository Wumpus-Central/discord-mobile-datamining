// discord_app/modules/guilds_bar/native/GuildsBarTopFade.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import utils_ColorUtils from "../../../../discord_common/js/shared/utils/ColorUtils.tsx";
import _modDef1659 from "../../../../_runtime/metro/01659__.js";
import LinearGradientDefault from "../../../../_runtime/05786_LinearGradient.js";
import useAppFrameDefault from "../../main_tabs_v2/native/useAppFrame.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function TopFade(scrollPosition) {
  _require = undefined;
  const tmp = closure_8();
  const token = require("useToken").useToken(nativeDefault.colors.BACKGROUND_BASE_LOWEST);
  let obj = require("useToken");
  let gradientValue = require("client_themes/ClientThemesUtils").useGradientValue(
    require("client_themes/ClientThemesUtils").GradientPercentage.START,
  );
  if (gradientValue == null) {
    gradientValue = token;
  }
  _require = gradientValue;
  items = [gradientValue];
  const memo = noop.useMemo(() => {
    let str = utils_ColorUtils.hex2rgb(c0, 1);
    if (str == null) {
      str = "transparent";
    }
    items = [str];
    let str2 = utils_ColorUtils.hex2rgb(c0, 0);
    if (str2 == null) {
      str2 = "transparent";
    }
    items[1] = str2;
    return items;
  }, items);
  const obj2 = require("client_themes/ClientThemesUtils");
  const items1 = [
    closure_9,
    require("../../../../_runtime/metro/01659__.js").interpolate,
    scrollPosition.scrollPosition,
    PX_4,
    require("../../../../_runtime/metro/01659__.js").Extrapolation,
  ];
  _require = undefined;
  importDefault = undefined;
  dependencyMap = undefined;
  noop = undefined;
  [tmp8, tmp9, tmp10, tmp11, tmp12] = items1;
  class GuildsBarTopFadeTsx1 {
    constructor() {
      obj = { opacity: null };
      items = [0];
      items[1] = closure_2;
      obj.opacity = closure_0(closure_1.get(), items, [0, 1], closure_3.CLAMP);
      return obj;
    }
  }
  const items2 = [tmp9, tmp10, tmp11, tmp12];
  GuildsBarTopFadeTsx1.__closure = items2;
  GuildsBarTopFadeTsx1.__workletHash = 7925936247861;
  GuildsBarTopFadeTsx1.__initData = tmp8;
  const animatedStyle = require("../../../../_runtime/metro/01659__.js").useAnimatedStyle(GuildsBarTopFadeTsx1);
  const obj3 = {
    pointerEvents: "none",
    style: null,
    children: jsx(LinearGradientDefault, { style: tmp.gradient, colors: memo, start, end }),
  };
  const items3 = [tmp.container, animatedStyle];
  obj3.style = items3;
  return jsx(_modDef1659.View, {
    pointerEvents: "none",
    style: null,
    children: jsx(LinearGradientDefault, { style: tmp.gradient, colors: memo, start, end }),
  });
}
const jsx = fn(21).jsx;
const PX_4 = nativeDefault.space.PX_4;
const start = { x: 0, y: 0 };
const end = { x: 0, y: 1 };
const createStyles = fn(5238);
let closure_8 = createStyles.createStyles({
  container: { position: "absolute", top: 0, left: 0, right: 0, height: PX_4 },
  gradient: { flex: 1 },
});
let closure_9 = {
  code: "(function GuildsBarTopFadeTsx1(){let[interpolate,scrollPosition,FADE_HEIGHT,Extrapolation]=this.__closure;return{opacity:interpolate(scrollPosition.get(),[0,FADE_HEIGHT],[0,1],Extrapolation.CLAMP)};})",
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/guilds_bar/native/GuildsBarTopFade.tsx");

export default function GuildsBarTopFade(scrollPosition) {
  let tmp = null;
  if (useAppFrameDefault().topGap > 0) {
    const obj = { scrollPosition: scrollPosition.scrollPosition };
    tmp = <TopFade scrollPosition={scrollPosition.scrollPosition} />;
  }
  return tmp;
}
