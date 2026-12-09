// === Module 19505: SearchResultLinkPreviewMarkup ===

// Module 19505 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6689 */;
import combineMarkupRules from "combineMarkupRules" /* 6688 */;
import MarkupParser from "markup/MarkupParser" /* 6811 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, fn(19506).createSearchResultLinkPreviewReactRules()];
const MarkupSearchResultLinkPreviewReactRules = fn(19506);
const importDefaultResultResult = combineMarkupRules(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = MarkupParser.reactParserFor(combineMarkupRules(items));