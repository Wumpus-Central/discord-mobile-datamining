// === Module 8773: Syntax ===

// Module 8773 (Syntax)
import reviveBigInts from "reviveBigInts" /* 8774 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 8775 */;
import _mod8776 from "module_8776" /* 8776 */;


export const Syntax = _mod8776.Syntax;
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