// === Module 19802: SearchResultLinkPreviewMarkup ===

// Module 19802 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6814 */;
import combineMarkupRules from "combineMarkupRules" /* 6813 */;
import MarkupParser from "markup/MarkupParser" /* 6936 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, fn(19803).createSearchResultLinkPreviewReactRules()];
const MarkupSearchResultLinkPreviewReactRules = fn(19803);
const importDefaultResultResult = combineMarkupRules(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = MarkupParser.reactParserFor(combineMarkupRules(items));