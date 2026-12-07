// === Module 8898: merged1 ===

// Module 8898 (merged1)
import colorPropType from "colorPropType" /* 8889 */;
import emptyFunction from "module_5227" /* 5227 */;

const obj = { shadowColor: colorPropType, shadowOffset: null, shadowOpacity: null, shadowRadius: null };
const size = { width: emptyFunction.number, height: emptyFunction.number };
obj.shadowOffset = emptyFunction.shape(size);
obj.shadowOpacity = emptyFunction.number;
obj.shadowRadius = emptyFunction.number;

export default obj;