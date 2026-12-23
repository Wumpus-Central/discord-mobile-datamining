// === Module 9127: StepNumber ===

// Module 9127 (StepNumber)
import _mod19 from "module_19" /* 19 */;
import _mod9124 from "module_9124" /* 9124 */;
import module_9120 from "module_9120" /* 9120 */;
import get_ActivityIndicator from "module_17" /* 17 */;
import jsxProd from "jsxProd" /* 21 */;

const noop = module_9120(_mod19);

export function StepNumber(arg0) {
  const obj = { style: _mod9124.styles.stepNumber, children: <get ActivityIndicator.Text testID={"" + index + "th-step"} style={style}>{i}</get ActivityIndicator.Text> };
  ({ i, index, style } = arg0);
  return <get ActivityIndicator.View style={_mod9124.styles.stepNumber}><get ActivityIndicator.Text testID={"" + index + "th-step"} style={style}>{i}</get ActivityIndicator.Text></get ActivityIndicator.View>;
}