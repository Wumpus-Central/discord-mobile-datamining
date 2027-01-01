// === Module 8771: Syntax ===

// Module 8771 (Syntax)
import reviveBigInts from "reviveBigInts" /* 8772 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 8773 */;
import _mod8774 from "module_8774" /* 8774 */;


export const Syntax = _mod8774.Syntax;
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