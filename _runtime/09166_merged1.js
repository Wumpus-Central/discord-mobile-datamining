// === Module 9166: merged1 ===

// Module 9166 (merged1)
import colorPropType from "colorPropType" /* 9157 */;
import emptyFunction from "module_5560" /* 5560 */;

const obj = { shadowColor: colorPropType, shadowOffset: null, shadowOpacity: null, shadowRadius: null };
const size = { width: emptyFunction.number, height: emptyFunction.number };
obj.shadowOffset = emptyFunction.shape(size);
obj.shadowOpacity = emptyFunction.number;
obj.shadowRadius = emptyFunction.number;

export default obj;