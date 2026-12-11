// discord_app/modules/messages/native/renderer/MarkupParsers.tsx
import Constants from "../../../../Constants.tsx";
import DurationsDefault from "../../../../utils/Durations.tsx";
import SentryUtilsDefault from "../../../../utils/SentryUtils.native.tsx";
import MarkupUtilsDefault from "../../../markup/MarkupUtils.tsx";
import markup_MarkupParser from "../../../../../discord_common/js/packages/markup/MarkupParser.tsx";
import NativeMarkdownExperiment from "../../../markup_v2/NativeMarkdownExperiment.tsx";
import MobileCodeHighlighter from "../../../syntax_highlighting/native/MobileCodeHighlighter.tsx";
import LinearSyntaxHighlightingExperiment2 from "../../../syntax_highlighting/LinearSyntaxHighlightingExperiment.tsx";
import ChangeLogStandardTemplate from "../../../../components_native/ChangeLogStandardTemplate.tsx";
import renderMessageMarkup from "../../renderMessageMarkup.tsx";
import parseNativeMarkupDefault from "../../../markup_v2/native/parseNativeMarkup.tsx";
import priv from "../../../../../_runtime/01457_priv.js";
import size from "../../../../../_runtime/metro/00002__.js";

function parseMessageContentToAST(message, arg1, result) {
  if (!result) {
    return renderMessageMarkup.renderMessageMarkupToAST(message, arg1);
  } else {
    try {
      return renderMessageMarkup.renderMessageMarkupToASTWithParser(parseNativeMarkupDefault, message, arg1);
    } catch (tmp4) {
      SentryUtilsDefault.captureException(tmp4);
    }
  }
}
const MessageTypes = Constants.MessageTypes;
let obj = { max: Infinity, maxAge: 15 * DurationsDefault.Millis.MINUTE, updateAgeOnGet: true };
let closure_4 = new priv(obj);
const tmp2 = new priv(obj);
let closure_5 = new priv(obj);
const tmp3 = new priv(obj);
let closure_6 = new priv(obj);
let obj2 = {};
let merged = Object.assign(obj);
obj2.updateAgeOnGet = false;
const importDefaultResult1 = new priv(obj2);
let tmp4 = new priv(obj);
let closure_8 = new priv(obj);
let result = size.fileFinishedImporting("modules/messages/native/renderer/MarkupParsers.tsx");

export function parseEmbedTitleMarkup(rawName, channelId) {
  const combined = "" + rawName + "-" + channelId;
  value = closure_4.get(combined);
  if (null == value) {
    const obj3 = { channelId };
    const parseEmbedTitleToASTResult = MarkupUtilsDefault.parseEmbedTitleToAST(rawName, true, obj3);
    const result = closure_4.set(combined, parseEmbedTitleToASTResult);
    value = parseEmbedTitleToASTResult;
  }
  return value;
}
export function parseEmbedTitleMarkupWithoutLinks(arg0, channelId) {
  const combined = "" + arg0 + "-" + channelId + "-nolinks";
  value = closure_5.get(combined);
  if (null == value) {
    const obj3 = { channelId };
    const result = MarkupUtilsDefault.parseEmbedTitleWithoutLinksToAST(arg0, true, obj3);
    const result1 = closure_5.set(combined, result);
    value = result;
  }
  return value;
}
export function parsePollMarkup(text, arg1) {
  let flag = arg1;
  if (arg1 === undefined) {
    flag = true;
  }
  if (null != text) {
    const _HermesInternal = HermesInternal;
    const combined = "" + text + "-" + flag;
    value = closure_6.get(combined);
    if (null == value) {
      const parsePollToASTResult = MarkupUtilsDefault.parsePollToAST(text, true);
      if (!flag) {
        markup_MarkupParser.walkAst(parsePollToASTResult, (type) => {
          if ("timestamp" === type.type) {
            type.interactive = false;
          }
        });
      }
      const result = closure_6.set(combined, parsePollToASTResult);
      value = parsePollToASTResult;
    }
    return value;
  }
}
export function parseEmbedDescriptionMarkup(arg0) {
  ({ description, channelId, isField, replaceMap, showListsAndHeaders } = arg0);
  ({ ignoreCache, showMaskedLinks } = arg0);
  const combined = "" + description + "-" + channelId;
  value = importDefaultResult1.get(combined);
  if (null != value) {
    if (!ignoreCache) {
      return value;
    }
  }
  let replaced = description;
  let tmp4 = description;
  const keys = Object.keys();
  if (keys !== undefined) {
    tmp4 = replaced;
    while (keys[tmp] !== undefined) {
      replaced = replaced.replaceAll(tmp7, replaceMap[tmp7]);
      continue;
    }
  }
  const obj = {
    channelId,
    allowGameMentions: true,
    allowLinks: true,
    allowEmojiLinks: true,
    allowHeading: null,
    allowList: null,
    previewLinkTarget: null,
  };
  let tmp8 = !isField;
  if (!isField) {
    tmp8 = showListsAndHeaders;
  }
  obj.allowHeading = tmp8;
  obj.allowList = showListsAndHeaders;
  obj.previewLinkTarget = showMaskedLinks;
  const parseToASTResult = MarkupUtilsDefault.parseToAST(tmp4, true, obj);
  const result = importDefaultResult1.set(combined, parseToASTResult);
  return parseToASTResult;
}
export function parseMessageMarkup(message, message2, forceHideSimpleEmbedContent) {
  let flag = isInlineReplyPreview;
  if (isInlineReplyPreview === undefined) {
    flag = false;
  }
  let flag2 = arg4;
  if (arg4 === undefined) {
    flag2 = false;
  }
  let flag3 = result;
  if (result === undefined) {
    flag3 = false;
  }
  let flag4 = result2;
  if (result2 === undefined) {
    flag4 = false;
  }
  result = NativeMarkdownExperiment.isNativeMarkdownEnabled({ location: "parseMessageMarkup" });
  const LinearSyntaxHighlightingExperiment = LinearSyntaxHighlightingExperiment2.LinearSyntaxHighlightingExperiment;
  const obj2 = MobileCodeHighlighter;
  const linearHighlightState = obj2.getLinearHighlightState(
    LinearSyntaxHighlightingExperiment.getConfig({ location: "parseMessageMarkup" }, { autoTrackExposure: false })
      .enabled,
    MobileCodeHighlighter.hasMobileGrammars(),
  );
  value = closure_8.get(message);
  if (null != value) {
    if (value.isInlineReplyPreview === flag) {
      if (value.nativeMarkdownEnabled === result) {
        let hasHighlightableCodeBlock = value.hasHighlightableCodeBlock;
        if (hasHighlightableCodeBlock) {
          hasHighlightableCodeBlock = "loading" === linearHighlightState;
        }
        if (hasHighlightableCodeBlock) {
          const mobileGrammars = MobileCodeHighlighter.loadMobileGrammars();
          const tmpResult = MobileCodeHighlighter;
        }
        return value;
      }
    }
  }
  if (message.type === MessageTypes.CHANGELOG) {
    if (null != message.changelogId) {
      const obj7 = MarkupUtilsDefault;
      const obj5 = {
        hideSimpleEmbedContent: forceHideSimpleEmbedContent,
        formatInline: flag,
        allowHeading: null,
        allowList: null,
        allowLinks: null,
        previewLinkTarget: null,
      };
      let tmp12 = flag2;
      const tmpResult3 = ChangeLogStandardTemplate;
      if (!flag2) {
        tmp12 = flag3;
      }
      obj5.allowHeading = tmp12;
      if (!flag2) {
        flag2 = flag3;
      }
      const obj6 = { content: null, isInlineReplyPreview: false, hasSpoilerEmbeds: false, hasBailedAst: false };
      obj5.allowList = flag2;
      obj5.allowLinks = flag4;
      obj5.previewLinkTarget = flag4;
      obj6.content = obj7.astParserFor(ChangeLogStandardTemplate.changelogRules(message.changelogId, true))(
        message.content,
        false,
        obj5,
      );
      let obj10 = obj6;
      const astParserForResult = obj7.astParserFor(ChangeLogStandardTemplate.changelogRules(message.changelogId, true));
    }
    const obj8 = {};
    const merged = Object.assign(obj10);
    obj8.nativeMarkdownEnabled = result;
    obj8.syntaxHighlighting = linearHighlightState;
    obj8.hasHighlightableCodeBlock = MobileCodeHighlighter.highlightMessageCodeBlocks(obj10.content);
    const result1 = closure_8.set(message, obj8);
    return obj8;
  }
  const obj9 = {
    contentMessage: message2,
    hideSimpleEmbedContent: forceHideSimpleEmbedContent,
    formatInline: flag,
    allowGameMentions: true,
    allowHeading: null,
    allowList: null,
    allowLinks: null,
    previewLinkTarget: null,
  };
  let tmp7 = flag2;
  if (!flag2) {
    tmp7 = flag3;
  }
  obj9.allowHeading = tmp7;
  let tmp8 = flag2;
  if (!flag2) {
    tmp8 = flag3;
  }
  obj10 = {};
  obj9.allowList = tmp8;
  obj9.allowLinks = flag4;
  obj9.previewLinkTarget = flag4;
  const merged1 = Object.assign(parseMessageContentToAST(message, obj9, result));
  obj10.isInlineReplyPreview = flag;
}
