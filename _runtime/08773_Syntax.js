// _runtime/08773_Syntax.js
import reviveBigInts from "08774_reviveBigInts.js";
import DiscordMarkdownDefault from "08775_DiscordMarkdown.js";
import _mod8776 from "metro/08776__.js";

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
