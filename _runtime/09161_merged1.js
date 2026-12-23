// === Module 9161: merged1 ===

// Module 9161 (merged1)
import colorPropType from "colorPropType" /* 9152 */;
import emptyFunction from "module_5558" /* 5558 */;

const obj = { shadowColor: colorPropType, shadowOffset: null, shadowOpacity: null, shadowRadius: null };
const size = { width: emptyFunction.number, height: emptyFunction.number };
obj.shadowOffset = emptyFunction.shape(size);
obj.shadowOpacity = emptyFunction.number;
obj.shadowRadius = emptyFunction.number;

export default obj;