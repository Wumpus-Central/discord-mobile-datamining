// _runtime/08545_Syntax.js
import reviveBigInts from "08546_reviveBigInts.js";
import DiscordMarkdownDefault from "08547_DiscordMarkdown.js";
import _mod8548 from "metro/08548__.js";

export const Syntax = _mod8548.Syntax;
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
