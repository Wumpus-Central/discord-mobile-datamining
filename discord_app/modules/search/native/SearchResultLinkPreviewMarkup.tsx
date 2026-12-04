// === Module 19625: SearchResultLinkPreviewMarkup ===

// Module 19625 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6696 */;
import combineMarkupRules from "combineMarkupRules" /* 6695 */;
import MarkupParser from "markup/MarkupParser" /* 6818 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, fn(19626).createSearchResultLinkPreviewReactRules()];
const MarkupSearchResultLinkPreviewReactRules = fn(19626);
const importDefaultResultResult = combineMarkupRules(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = MarkupParser.reactParserFor(combineMarkupRules(items));