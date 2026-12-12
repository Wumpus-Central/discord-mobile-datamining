// === Module 8597: Syntax ===

// Module 8597 (Syntax)
import reviveBigInts from "reviveBigInts" /* 8598 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 8599 */;
import _mod8600 from "module_8600" /* 8600 */;


export const Syntax = _mod8600.Syntax;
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