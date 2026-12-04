// _runtime/08549_Syntax.js
import reviveBigInts from "08550_reviveBigInts.js";
import DiscordMarkdownDefault from "08551_DiscordMarkdown.js";
import _mod8552 from "metro/08552__.js";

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
