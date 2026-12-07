// === Module 19440: SearchResultLinkPreviewMarkup ===

// Module 19440 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6672 */;
import combineMarkupRules from "combineMarkupRules" /* 6671 */;
import MarkupParser from "markup/MarkupParser" /* 6794 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, fn(19441).createSearchResultLinkPreviewReactRules()];
const MarkupSearchResultLinkPreviewReactRules = fn(19441);
const importDefaultResultResult = combineMarkupRules(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = MarkupParser.reactParserFor(combineMarkupRules(items));