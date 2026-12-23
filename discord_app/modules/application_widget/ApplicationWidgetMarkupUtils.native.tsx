// === Module 15445: ApplicationWidgetMarkupUtils ===

// Module 15445 (ApplicationWidgetMarkupUtils)
import MarkupReactRulesDefault from "MarkupReactRules" /* 5958 */;
import MarkupRulesDefault from "MarkupRules" /* 6892 */;
import MarkupLiteralImageRuleDefault from "MarkupLiteralImageRule" /* 15446 */;
import combineMarkupRules from "combineMarkupRules" /* 6891 */;
import apply from "apply" /* 12 */;
import MarkupParser_mod from "markup/MarkupParser" /* 7014 */;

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
export function parseApplicationWidgetText(formatResult, arg1) {
  const merged = Object.assign(arg1);
  return closure_0(formatResult, true, { allowLinks: true });
}
export function parseApplicationWidgetTextToAST(formatResult, arg1) {
  const merged = Object.assign(arg1);
  return closure_1(formatResult, true, { allowLinks: true });
}