// === Module 19766: SearchResultLinkPreviewMarkup ===

// Module 19766 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6799 */;
import combineMarkupRules from "combineMarkupRules" /* 6798 */;
import MarkupParser from "markup/MarkupParser" /* 6921 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, fn(19767).createSearchResultLinkPreviewReactRules()];
const MarkupSearchResultLinkPreviewReactRules = fn(19767);
const importDefaultResultResult = combineMarkupRules(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = MarkupParser.reactParserFor(combineMarkupRules(items));