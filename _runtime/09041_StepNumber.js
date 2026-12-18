// === Module 9041: StepNumber ===

// Module 9041 (StepNumber)
import _mod19 from "module_19" /* 19 */;
import _mod9038 from "module_9038" /* 9038 */;
import module_9034 from "module_9034" /* 9034 */;
import get_ActivityIndicator from "module_17" /* 17 */;
import jsxProd from "jsxProd" /* 21 */;

const noop = module_9034(_mod19);

export function StepNumber(arg0) {
  const obj = { style: _mod9038.styles.stepNumber, children: <get ActivityIndicator.Text testID={"" + index + "th-step"} style={style}>{i}</get ActivityIndicator.Text> };
  ({ i, index, style } = arg0);
  return <get ActivityIndicator.View style={_mod9038.styles.stepNumber}><get ActivityIndicator.Text testID={"" + index + "th-step"} style={style}>{i}</get ActivityIndicator.Text></get ActivityIndicator.View>;
}