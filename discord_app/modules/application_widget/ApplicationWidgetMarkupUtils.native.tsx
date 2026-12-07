// === Module 14978: ApplicationWidgetMarkupUtils ===

// Module 14978 (ApplicationWidgetMarkupUtils)
import MarkupReactRulesDefault from "MarkupReactRules" /* 5743 */;
import MarkupRulesDefault from "MarkupRules" /* 6672 */;
import MarkupLiteralImageRuleDefault from "MarkupLiteralImageRule" /* 14979 */;
import combineMarkupRules from "combineMarkupRules" /* 6671 */;
import apply from "apply" /* 12 */;
import MarkupParser_mod from "markup/MarkupParser" /* 6794 */;

const items = ["text", "link", "emoji"];
const items1 = [apply.pick(MarkupRulesDefault.RULES, items), { image: MarkupLiteralImageRuleDefault }, MarkupReactRulesDefault()];
const importDefaultResultResult = combineMarkupRules(items1);
let MarkupParser = MarkupParser_mod;
let closure_0 = MarkupParser.reactParserFor(importDefaultResultResult);
let MarkupParser = MarkupParser_mod;
let closure_1 = MarkupParser.astParserFor(importDefaultResultResult);
const size = fn(2);
const result = size.fileFinishedImporting("modules/application_widget/ApplicationWidgetMarkupUtils.native.tsx");

export const APPLICATION_WIDGET_TEXT_RULE_KEYS = items;
export function parseApplicationWidgetText(text, arg1) {
  const merged = Object.assign(arg1);
  return closure_0(text, true, { allowLinks: true });
}
export function parseApplicationWidgetTextToAST(text, arg1) {
  const merged = Object.assign(arg1);
  return closure_1(text, true, { allowLinks: true });
}