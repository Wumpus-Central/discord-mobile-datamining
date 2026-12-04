// === Module 8891: StepNumber ===

// Module 8891 (StepNumber)
import _mod19 from "module_19" /* 19 */;
import _mod8888 from "module_8888" /* 8888 */;
import module_8884 from "module_8884" /* 8884 */;
import get_ActivityIndicator from "module_17" /* 17 */;
import jsxProd from "jsxProd" /* 21 */;

const noop = module_8884(_mod19);

export function StepNumber(arg0) {
  const obj = { style: _mod8888.styles.stepNumber, children: <get ActivityIndicator.Text testID={"" + index + "th-step"} style={style}>{i}</get ActivityIndicator.Text> };
  ({ i, index, style } = arg0);
  return <get ActivityIndicator.View style={_mod8888.styles.stepNumber}><get ActivityIndicator.Text testID={"" + index + "th-step"} style={style}>{i}</get ActivityIndicator.Text></get ActivityIndicator.View>;
}