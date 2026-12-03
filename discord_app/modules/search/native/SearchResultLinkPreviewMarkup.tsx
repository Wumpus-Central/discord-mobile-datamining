// === Module 19187: SearchResultLinkPreviewMarkup ===

// Module 19187 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6630 */;
import combineMarkupRules from "combineMarkupRules" /* 6629 */;
import MarkupParser from "markup/MarkupParser" /* 6751 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, fn(19188).createSearchResultLinkPreviewReactRules()];
const MarkupSearchResultLinkPreviewReactRules = fn(19188);
const importDefaultResultResult = combineMarkupRules(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = MarkupParser.reactParserFor(combineMarkupRules(items));