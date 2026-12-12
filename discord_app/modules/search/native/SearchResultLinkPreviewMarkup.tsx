// === Module 19623: SearchResultLinkPreviewMarkup ===

// Module 19623 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6729 */;
import combineMarkupRules from "combineMarkupRules" /* 6728 */;
import MarkupParser from "markup/MarkupParser" /* 6851 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, fn(19624).createSearchResultLinkPreviewReactRules()];
const MarkupSearchResultLinkPreviewReactRules = fn(19624);
const importDefaultResultResult = combineMarkupRules(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = MarkupParser.reactParserFor(combineMarkupRules(items));