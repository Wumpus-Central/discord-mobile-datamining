// === Module 8598: Syntax ===

// Module 8598 (Syntax)
import reviveBigInts from "reviveBigInts" /* 8599 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 8600 */;
import _mod8601 from "module_8601" /* 8601 */;


export const Syntax = _mod8601.Syntax;
export function parse(arg0, arg1, arg2) {
  const obj = reviveBigInts;
  const tmp = arg1;
  return obj.decodeAstJson(DiscordMarkdownDefault.parseToAstString(arg0, tmp, arg2));
}
export function parseLossless(arg0, arg1, arg2) {
  const obj = reviveBigInts;
  const tmp = arg1;
  return obj.decodeAstJson(DiscordMarkdownDefault.parseLosslessToAstString(arg0, tmp, arg2));
}