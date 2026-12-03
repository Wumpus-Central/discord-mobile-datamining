// === Module 19556: SearchResultLinkPreviewMarkup ===

// Module 19556 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6632 */;
import combineMarkupRules from "combineMarkupRules" /* 6631 */;
import MarkupParser from "markup/MarkupParser" /* 6754 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, fn(19557).createSearchResultLinkPreviewReactRules()];
const MarkupSearchResultLinkPreviewReactRules = fn(19557);
const importDefaultResultResult = combineMarkupRules(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = MarkupParser.reactParserFor(combineMarkupRules(items));