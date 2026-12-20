// === Module 19846: SearchResultLinkPreviewMarkup ===

// Module 19846 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6796 */;
import combineMarkupRules from "combineMarkupRules" /* 6795 */;
import MarkupParser from "markup/MarkupParser" /* 6918 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, fn(19847).createSearchResultLinkPreviewReactRules()];
const MarkupSearchResultLinkPreviewReactRules = fn(19847);
const importDefaultResultResult = combineMarkupRules(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = MarkupParser.reactParserFor(combineMarkupRules(items));