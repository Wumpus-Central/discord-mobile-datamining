// === Module 19583: SearchResultLinkPreviewMarkup ===

// Module 19583 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6728 */;
import combineMarkupRules from "combineMarkupRules" /* 6727 */;
import MarkupParser from "markup/MarkupParser" /* 6850 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, fn(19584).createSearchResultLinkPreviewReactRules()];
const MarkupSearchResultLinkPreviewReactRules = fn(19584);
const importDefaultResultResult = combineMarkupRules(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = MarkupParser.reactParserFor(combineMarkupRules(items));