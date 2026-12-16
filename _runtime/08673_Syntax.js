// _runtime/08673_Syntax.js
import reviveBigInts from "08674_reviveBigInts.js";
import DiscordMarkdownDefault from "08675_DiscordMarkdown.js";
import _mod8676 from "metro/08676__.js";

export const Syntax = _mod8676.Syntax;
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
