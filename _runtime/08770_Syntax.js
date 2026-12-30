// === Module 8770: Syntax ===

// Module 8770 (Syntax)
import reviveBigInts from "reviveBigInts" /* 8771 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 8772 */;
import _mod8773 from "module_8773" /* 8773 */;


export const Syntax = _mod8773.Syntax;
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