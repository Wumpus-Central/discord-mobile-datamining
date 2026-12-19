// === Module 9340: guildEventDetailsParser ===

// Module 9340 (guildEventDetailsParser)
import MarkupUtils from "MarkupUtils" /* 6791 */;

const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/guildEventDetailsParser.native.tsx");

export const guildEventDetailsParser = MarkupUtils.parseGuildEventDescription;
export const guildEventLocationParser = MarkupUtils.reactParserFor(MarkupUtils.guildEventLocationRules);