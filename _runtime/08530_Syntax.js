// _runtime/08530_Syntax.js
import reviveBigInts from "08531_reviveBigInts.js";
import DiscordMarkdownDefault from "08532_DiscordMarkdown.js";
import _mod8533 from "metro/08533__.js";

export const Syntax = _mod8533.Syntax;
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
