// === Module 8958: merged1 ===

// Module 8958 (merged1)
import colorPropType from "colorPropType" /* 8949 */;
import emptyFunction from "module_5278" /* 5278 */;

const obj = { shadowColor: colorPropType, shadowOffset: null, shadowOpacity: null, shadowRadius: null };
const size = { width: emptyFunction.number, height: emptyFunction.number };
obj.shadowOffset = emptyFunction.shape(size);
obj.shadowOpacity = emptyFunction.number;
obj.shadowRadius = emptyFunction.number;

export default obj;