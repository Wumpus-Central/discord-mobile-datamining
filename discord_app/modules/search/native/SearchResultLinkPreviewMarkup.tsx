// === Module 19749: SearchResultLinkPreviewMarkup ===

// Module 19749 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6793 */;
import combineMarkupRules from "combineMarkupRules" /* 6792 */;
import MarkupParser from "markup/MarkupParser" /* 6915 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, fn(19750).createSearchResultLinkPreviewReactRules()];
const MarkupSearchResultLinkPreviewReactRules = fn(19750);
const importDefaultResultResult = combineMarkupRules(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = MarkupParser.reactParserFor(combineMarkupRules(items));