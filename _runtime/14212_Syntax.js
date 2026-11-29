// === Module 14212: Syntax ===

// Module 14212 (Syntax)
import reviveBigInts from "reviveBigInts" /* 14213 */;
import DiscordMarkdownDefault from "DiscordMarkdown" /* 14214 */;
import _mod14215 from "module_14215" /* 14215 */;


export const Syntax = _mod14215.Syntax;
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