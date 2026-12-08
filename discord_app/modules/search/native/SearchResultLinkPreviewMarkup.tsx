// === Module 19453: SearchResultLinkPreviewMarkup ===

// Module 19453 (SearchResultLinkPreviewMarkup)
import MarkupRulesDefault from "MarkupRules" /* 6675 */;
import combineMarkupRules from "combineMarkupRules" /* 6674 */;
import MarkupParser from "markup/MarkupParser" /* 6797 */;

const items = [MarkupRulesDefault.NATIVE_SEARCH_RESULT_LINK_RULES, fn(19454).createSearchResultLinkPreviewReactRules()];
const MarkupSearchResultLinkPreviewReactRules = fn(19454);
const importDefaultResultResult = combineMarkupRules(items);
const size = fn(2);
const result = size.fileFinishedImporting("modules/search/native/SearchResultLinkPreviewMarkup.tsx");

export const NativeSearchResultLinkPreviewParser = MarkupParser.reactParserFor(combineMarkupRules(items));