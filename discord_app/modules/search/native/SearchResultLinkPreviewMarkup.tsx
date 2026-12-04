// === Module 19626: SearchResultLinkPreviewMarkup ===

// Module 19626 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6698 */;
import combineMarkupRules from "combineMarkupRules" /* 6697 */;
import MarkupParser from "markup/MarkupParser" /* 6820 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, fn(19627).createSearchResultLinkPreviewReactRules()];
const MarkupSearchResultLinkPreviewReactRules = fn(19627);
const importDefaultResultResult = combineMarkupRules(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = MarkupParser.reactParserFor(combineMarkupRules(items));