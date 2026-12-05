// === Module 19394: SearchResultLinkPreviewMarkup ===

// Module 19394 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6671 */;
import combineMarkupRules from "combineMarkupRules" /* 6670 */;
import MarkupParser from "markup/MarkupParser" /* 6793 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, fn(19395).createSearchResultLinkPreviewReactRules()];
const MarkupSearchResultLinkPreviewReactRules = fn(19395);
const importDefaultResultResult = combineMarkupRules(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = MarkupParser.reactParserFor(combineMarkupRules(items));