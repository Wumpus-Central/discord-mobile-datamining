// === Module 8768: Syntax ===

// Module 8768 (Syntax)
import reviveBigInts from "reviveBigInts" /* 8769 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 8770 */;
import _mod8771 from "module_8771" /* 8771 */;


export const Syntax = _mod8771.Syntax;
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