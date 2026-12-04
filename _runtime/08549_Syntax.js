// === Module 8549: Syntax ===

// Module 8549 (Syntax)
import reviveBigInts from "reviveBigInts" /* 8550 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 8551 */;
import _mod8552 from "module_8552" /* 8552 */;


export const Syntax = _mod8552.Syntax;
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