// === Module 15459: MarkupLiteralImageRule ===

// Module 15459 (MarkupLiteralImageRule)
import _modDef2077 from "module_2077" /* 2077 */;
import MarkupTypes from "MarkupTypes" /* 5959 */;

require = fn;
const obj = {};
const merged = Object.assign(_modDef2077.defaultRules.image);
obj.order = _modDef2077.defaultRules.link.order - 0.5;
obj.requiredFirstCharacters = ["!"];
obj.parse = function parse(content) {
  return { type: MarkupTypes.AST_KEY.TEXT, content: content[0] };
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/markup/MarkupLiteralImageRule.tsx");

export default obj;