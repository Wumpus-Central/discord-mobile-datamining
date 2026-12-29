// === Module 8742: PollTextUtils ===

// Module 8742 (PollTextUtils)
import MarkupUtilsDefault from "MarkupUtils" /* 6890 */;
import markup_MarkupParser from "markup/MarkupParser" /* 7017 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/polls/PollTextUtils.tsx");

export function getPollPlainText(questionText) {
  const parsePollToASTResult = MarkupUtilsDefault.parsePollToAST(questionText, true);
  markup_MarkupParser.walkAst(parsePollToASTResult, (type) => {
    if ("timestamp" === type.type) {
      type.content = type.formatted;
    } else {
      if (tmp) {
        type.content = type.surrogate;
      }
      tmp = "emoji" === type.type && typeof type.surrogate === "string";
    }
  });
  return markup_MarkupParser.astToString(parsePollToASTResult);
}