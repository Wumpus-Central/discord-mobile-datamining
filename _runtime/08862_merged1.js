// === Module 8862: merged1 ===

// Module 8862 (merged1)
import colorPropType from "colorPropType" /* 8853 */;
import emptyFunction from "module_5195" /* 5195 */;

const obj = { shadowColor: colorPropType, shadowOffset: null, shadowOpacity: null, shadowRadius: null };
const size = { width: emptyFunction.number, height: emptyFunction.number };
obj.shadowOffset = emptyFunction.shape(size);
obj.shadowOpacity = emptyFunction.number;
obj.shadowRadius = emptyFunction.number;

export default obj;