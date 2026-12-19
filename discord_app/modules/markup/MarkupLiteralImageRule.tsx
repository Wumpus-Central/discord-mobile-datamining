// === Module 15324: MarkupLiteralImageRule ===

// Module 15324 (MarkupLiteralImageRule)
import _modDef2076 from "module_2076" /* 2076 */;
import MarkupTypes from "MarkupTypes" /* 5861 */;

require = fn;
const obj = {};
const merged = Object.assign(_modDef2076.defaultRules.image);
obj.order = _modDef2076.defaultRules.link.order - 0.5;
obj.requiredFirstCharacters = ["!"];
obj.parse = function parse(content) {
  return { type: MarkupTypes.AST_KEY.TEXT, content: content[0] };
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/markup/MarkupLiteralImageRule.tsx");

export default obj;