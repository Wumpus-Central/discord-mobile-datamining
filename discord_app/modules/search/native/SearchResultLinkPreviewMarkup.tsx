// === Module 19992: SearchResultLinkPreviewMarkup ===

// Module 19992 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6894 */;
import combineMarkupRules from "combineMarkupRules" /* 6893 */;
import MarkupParser from "markup/MarkupParser" /* 7016 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, fn(19993).createSearchResultLinkPreviewReactRules()];
const MarkupSearchResultLinkPreviewReactRules = fn(19993);
const importDefaultResultResult = combineMarkupRules(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = MarkupParser.reactParserFor(combineMarkupRules(items));