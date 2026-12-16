// === Module 9016: StepNumber ===

// Module 9016 (StepNumber)
import _mod19 from "module_19" /* 19 */;
import _mod9013 from "module_9013" /* 9013 */;
import module_9009 from "module_9009" /* 9009 */;
import get_ActivityIndicator from "module_17" /* 17 */;
import jsxProd from "jsxProd" /* 21 */;

const noop = module_9009(_mod19);

export function StepNumber(arg0) {
  const obj = { style: _mod9013.styles.stepNumber, children: <get ActivityIndicator.Text testID={"" + index + "th-step"} style={style}>{i}</get ActivityIndicator.Text> };
  ({ i, index, style } = arg0);
  return <get ActivityIndicator.View style={_mod9013.styles.stepNumber}><get ActivityIndicator.Text testID={"" + index + "th-step"} style={style}>{i}</get ActivityIndicator.Text></get ActivityIndicator.View>;
}