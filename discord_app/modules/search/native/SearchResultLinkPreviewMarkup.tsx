// === Module 20059: SearchResultLinkPreviewMarkup ===

// Module 20059 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6895 */;
import combineMarkupRules from "combineMarkupRules" /* 6894 */;
import MarkupParser from "markup/MarkupParser" /* 7017 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, fn(20060).createSearchResultLinkPreviewReactRules()];
const MarkupSearchResultLinkPreviewReactRules = fn(20060);
const importDefaultResultResult = combineMarkupRules(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = MarkupParser.reactParserFor(combineMarkupRules(items));