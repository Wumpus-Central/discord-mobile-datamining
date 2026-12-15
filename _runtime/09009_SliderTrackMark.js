// === Module 9009: SliderTrackMark ===

// Module 9009 (SliderTrackMark)
import _mod19 from "module_19" /* 19 */;
import _mod9007 from "module_9007" /* 9007 */;
import module_9003 from "module_9003" /* 9003 */;
import get_ActivityIndicator from "module_17" /* 17 */;
import jsxProd from "jsxProd" /* 21 */;

const noop = module_9003(_mod19);

export function SliderTrackMark(arg0) {
  ({ isTrue, thumbImage, StepMarker } = arg0);
  const obj2 = { style: _mod9007.styles.trackMarkContainer, children: null };
  ({ index, currentValue, min, max } = arg0);
  let jsxResult = null;
  if (StepMarker) {
    const range = { stepMarked: isTrue, index, currentValue, min, max };
    jsxResult = <StepMarker stepMarked={isTrue} index={index} currentValue={currentValue} min={min} max={max} />;
  }
  items = [jsxResult, ];
  let jsxResult1 = null;
  if (thumbImage) {
    jsxResult1 = null;
    if (isTrue) {
      const obj3 = { style: _mod9007.styles.thumbImageContainer, testID: "sliderTrackMark-thumbImage", children: null };
      const obj4 = { source: thumbImage, style: _mod9007.styles.thumbImage };
      obj3.children = <get ActivityIndicator.Image source={thumbImage} style={_mod9007.styles.thumbImage} />;
      jsxResult1 = <get ActivityIndicator.View style={_mod9007.styles.thumbImageContainer} testID="sliderTrackMark-thumbImage">{null}</get ActivityIndicator.View>;
    }
  }
  items[1] = jsxResult1;
  obj2.children = items;
  return <get ActivityIndicator.View style={_mod9007.styles.trackMarkContainer}>{null}</get ActivityIndicator.View>;
}