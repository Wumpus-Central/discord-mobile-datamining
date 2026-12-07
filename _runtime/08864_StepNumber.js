// === Module 8864: StepNumber ===

// Module 8864 (StepNumber)
import _mod19 from "module_19" /* 19 */;
import _mod8861 from "module_8861" /* 8861 */;
import module_8857 from "module_8857" /* 8857 */;
import get_ActivityIndicator from "module_17" /* 17 */;
import jsxProd from "jsxProd" /* 21 */;

const noop = module_8857(_mod19);

export function StepNumber(arg0) {
  const obj = { style: _mod8861.styles.stepNumber, children: <get ActivityIndicator.Text testID={"" + index + "th-step"} style={style}>{i}</get ActivityIndicator.Text> };
  ({ i, index, style } = arg0);
  return <get ActivityIndicator.View style={_mod8861.styles.stepNumber}><get ActivityIndicator.Text testID={"" + index + "th-step"} style={style}>{i}</get ActivityIndicator.Text></get ActivityIndicator.View>;
}