// discord_app/modules/chat_input/native/accessories/ChatInputContentLength.tsx
import TimestampUtils from "../../../markup/TimestampUtils.tsx";
import MessageParserDefault from "../../../messages/MessageParser.tsx";
import ChatInputCommandOptionParser from "../ChatInputCommandOptionParser.tsx";
import ChatInputParser from "../ChatInputParser.tsx";
import CharacterLimit from "../../../messages/CharacterLimit.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const require = globalThis.__r;

const items = [
  ChatInputParser.ChatInputNodeType.EMOJI_HIGHLIGHT,
  ChatInputParser.ChatInputNodeType.USER_HIGHLIGHT,
  ChatInputParser.ChatInputNodeType.ROLE_HIGHLIGHT,
  ChatInputParser.ChatInputNodeType.CHANNEL_HIGHLIGHT,
  ChatInputParser.ChatInputNodeType.SILENT_HIGHLIGHT,
  ChatInputParser.ChatInputNodeType.GAME_HIGHLIGHT,
  ChatInputParser.ChatInputNodeType.TIMESTAMP_HIGHLIGHT,
];
const set = new Set(items);
let result = size.fileFinishedImporting("modules/chat_input/native/accessories/ChatInputContentLength.tsx");

export function getCharCounterWarningThreshold(maxMessageLength) {
  return maxMessageLength / 10;
}
export function parseComposerText(channel, text, applicationCommandManager) {
  let mentionTimestamps;
  if (applicationCommandManager != null) {
    mentionTimestamps = applicationCommandManager.getMentionTimestamps();
  }
  let result = text;
  if (null != mentionTimestamps) {
    result = text;
    if (mentionTimestamps.size > 0) {
      result = ChatInputCommandOptionParser.serializeComposerTimestampMentions(text, mentionTimestamps);
    }
  }
  let mentionGames;
  if (applicationCommandManager != null) {
    mentionGames = applicationCommandManager.getMentionGames();
  }
  return MessageParserDefault.parse(channel, result, undefined, mentionGames);
}
export function getComposerContentLengthAndOverflow(channel, arr, applicationCommandManager, maxMessageLength, c0) {
  _require = arr;
  let parserState = c0;
  if (c0 == null) {
    let mentionGames;
    if (applicationCommandManager != null) {
      mentionGames = applicationCommandManager.getMentionGames();
    }
    parserState = require("MessageParser").createParserState(channel, mentionGames);
    const obj = require("MessageParser");
  }
  let mentionTimestamps;
  if (applicationCommandManager != null) {
    mentionTimestamps = applicationCommandManager.getMentionTimestamps();
  }
  if (null != mentionTimestamps) {
    const result = require("ChatInputCommandOptionParser").findAllTimestampPillMatches(mentionTimestamps, arr);
    sorted = result.sort((location, location2) => location.location - location2.location);
    let obj2 = require("ChatInputCommandOptionParser");
  } else {
    sorted = [];
  }
  let result1 = arr;
  if (null != mentionTimestamps) {
    result1 = require("ChatInputCommandOptionParser").serializeComposerTimestampMentions(arr, mentionTimestamps);
    const obj4 = require("ChatInputCommandOptionParser");
  }
  const result2 = require("MessageParser").parseMessageContentSegments(result1, parserState);
  const obj5 = require("MessageParser");
  const result3 = require("CharacterLimit").measureCharacterLimit(
    result2.map((content) => ({ content: content.content, isAtomic: content.source !== content.content })),
    maxMessageLength,
  );
  ({ contentLength, overflow } = result3);
  if (null == overflow) {
    let obj3 = { contentLength, overflowStart: null };
    return obj3;
  } else {
    function toComposerBoundary(arg0) {
      let tmp = arg0;
      let num = 0;
      for (const item10011 of sorted) {
        ({ pillText, mention } = item10011);
        let obj2 = TimestampUtils;
        let length = obj2.unparseTimestamp(mention.timestamp, mention.format).length;
        let sum = item10011.location + num;
        if (tmp <= sum) {
          obj.return();
          break;
        } else {
          if (tmp < tmp6 + length) {
            tmp = sum;
            obj.return();
            break;
          } else {
            num = num + (length - pillText.length);
            continue;
          }
          break;
        }
        let _location = tmp - num;
        let chatInputNodes;
        if (applicationCommandManager != null) {
          chatInputNodes = applicationCommandManager.chatInputNodes;
        }
        if (chatInputNodes == null) {
          chatInputNodes = [];
        }
        for (const item10050 of chatInputNodes) {
          let hasItem = set.has(item10050.type);
          if (hasItem) {
            hasItem = item10050.location < _location;
          }
          if (hasItem) {
            hasItem = _location < item10050.location + item10050.length;
          }
          if (hasItem) {
            _location = item10050.location;
          }
          continue;
        }
        let obj3 = CharacterLimit;
        return obj3.getSafeCharacterLimitBoundary(closure_0, _location);
      }
    }
    let index = overflow.index;
    let toComposerBoundaryResult = toComposerBoundary(result2[index].sourceOffsets[overflow.offset]);
    let num = 0;
    while (true) {
      let substr = arr.slice(0, toComposerBoundaryResult);
      let result4 = substr;
      if (null != mentionTimestamps) {
        let obj7 = require("ChatInputCommandOptionParser");
        result4 = obj7.serializeComposerTimestampMentions(substr, mentionTimestamps);
      }
      let obj8 = require("MessageParser");
      let result5 = obj8.parseMessageContentSegments(result4, parserState);
      if (result5.reduce((acc, content) => acc + content.content.length, 0) <= maxMessageLength) {
        break;
      } else {
        if (index >= 0) {
          let _Math = Math;
          toComposerBoundaryResult = Math.min(
            toComposerBoundaryResult,
            toComposerBoundary(result2[index].sourceOffsets[0]),
          );
          index = index - 1;
          num = num + 1;
        }
        let obj9 = { contentLength, overflowStart: null };
        return obj9;
      }
    }
    const obj10 = { contentLength, overflowStart: toComposerBoundaryResult };
    return obj10;
  }
  const obj6 = require("CharacterLimit");
}
export function selectComposerOverflow(current, current, start) {
  if (Number.isFinite(start.start)) {
    const _Number = Number;
    if (Number.isFinite(start.end)) {
      const _Math = Math;
      const _Math2 = Math;
      const _Math3 = Math;
      const bound = Math.max(0, Math.min(Math.trunc(start.start), current.text.length));
      const _Math4 = Math;
      const _Math5 = Math;
      const _Math6 = Math;
      const bound1 = Math.max(bound, Math.min(Math.trunc(start.end), current.text.length));
      let tmp4 = bound !== bound1;
      if (tmp4) {
        current = current.current;
        const isFocusedResult = current.isFocused();
        let flag = !isFocusedResult;
        if (isFocusedResult) {
          flag = current.selectionStart !== bound;
        }
        if (!flag) {
          flag = current.selectionEnd !== bound1;
        }
        if (flag) {
          const current2 = current.current;
          current2.focus();
          const current3 = current.current;
          current3.setSelectedRange(bound, bound1 - bound);
          flag = true;
        }
        tmp4 = flag;
      }
      return tmp4;
    }
  }
  return false;
}
