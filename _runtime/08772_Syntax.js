// _runtime/08772_Syntax.js
import reviveBigInts from "08773_reviveBigInts.js";
import DiscordMarkdownDefault from "08774_DiscordMarkdown.js";
import _mod8775 from "metro/08775__.js";

export const Syntax = _mod8775.Syntax;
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
