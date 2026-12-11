// === Module 15078: MarkupLiteralImageRule ===

// Module 15078 (MarkupLiteralImageRule)
import _modDef2074 from "module_2074" /* 2074 */;
import MarkupTypes from "MarkupTypes" /* 5796 */;

require = fn;
const obj = {};
const merged = Object.assign(_modDef2074.defaultRules.image);
obj.order = _modDef2074.defaultRules.link.order - 0.5;
obj.requiredFirstCharacters = ["!"];
obj.parse = function parse(content) {
  return { type: MarkupTypes.AST_KEY.TEXT, content: content[0] };
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/markup/MarkupLiteralImageRule.tsx");

export default obj;