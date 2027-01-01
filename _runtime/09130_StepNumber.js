// === Module 9130: StepNumber ===

// Module 9130 (StepNumber)
import _mod19 from "module_19" /* 19 */;
import _mod9127 from "module_9127" /* 9127 */;
import module_9123 from "module_9123" /* 9123 */;
import get_ActivityIndicator from "module_17" /* 17 */;
import jsxProd from "jsxProd" /* 21 */;

const noop = module_9123(_mod19);

export function StepNumber(arg0) {
  const obj = { style: _mod9127.styles.stepNumber, children: <get ActivityIndicator.Text testID={"" + index + "th-step"} style={style}>{i}</get ActivityIndicator.Text> };
  ({ i, index, style } = arg0);
  return <get ActivityIndicator.View style={_mod9127.styles.stepNumber}><get ActivityIndicator.Text testID={"" + index + "th-step"} style={style}>{i}</get ActivityIndicator.Text></get ActivityIndicator.View>;
}