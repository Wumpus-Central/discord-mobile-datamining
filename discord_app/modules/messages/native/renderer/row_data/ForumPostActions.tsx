// discord_app/modules/messages/native/renderer/row_data/ForumPostActions.tsx
import Constants from "../../../../../Constants.tsx";
import ReactionUtils from "../../../../reactions/ReactionUtils.tsx";
import _modDef7047 from "../../../../../../_runtime/metro/07047__.js";
import renderer_EmbedUtils from "../EmbedUtils.tsx";
import _modDef8623 from "../../../../../../_runtime/metro/08623__.js";
import size from "../../../../../../_runtime/metro/00002__.js";

const HelpdeskArticles = Constants.HelpdeskArticles;
const result = size.fileFinishedImporting("modules/messages/native/renderer/row_data/ForumPostActions.tsx");

export function createDefaultReaction(arg0) {
  ({ defaultReactionEmoji, customGuildEmoji } = arg0);
  let emojiId;
  let str2;
  let str;
  let tmp;
  if (null != defaultReactionEmoji) {
    emojiId = defaultReactionEmoji.emojiId;
    const emojiName = defaultReactionEmoji.emojiName;
    if (null != emojiId) {
      if (null != customGuildEmoji) {
        str2 = customGuildEmoji.name;
        if (str2 == null) {
          str2 = "";
        }
        const obj4 = {
          id: emojiId,
          name: "isArray",
          animated: customGuildEmoji.animated,
          src: true,
          displayName:
            '(function dispatchCommandNative_Pnpm_dispatchCommandNativeTs1(animatedRef,commandName,args=[]){let[RuntimeKind,logger]=this.__closure;if(globalThis.__RUNTIME_KIND===RuntimeKind.ReactNative){return;}const shadowNodeWrapper=animatedRef.value;if(!shadowNodeWrapper){logger.warn("Tried to dispatch command \\""+commandName+"\\" with an uninitialized ref. Make sure to pass the animated ref to the component before using it.");return;}global._dispatchCommand(shadowNodeWrapper,commandName,args);})',
        };
        const obj5 = { id: emojiId, animated: customGuildEmoji.animated, size: 48 };
        obj4.src = emojiId(str2[10]).getEmojiURL(obj5);
        const obj6 = emojiId(str2[10]);
        const obj7 = {
          expensive() {
            return ReactionUtils.getAccessibleEmojiDisplayName(false, 0, {
              id: emojiId,
              name: str2,
              animated: customGuildEmoji.animated,
            });
          },
          cheap: str2,
        };
        obj4.displayName = customGuildEmoji(str2[11]).getAccessibilityLabelOrCheapFallbackUnsafe(obj7);
        tmp = obj4;
        const obj8 = customGuildEmoji(str2[11]);
      }
    }
    if (null != emojiName) {
      str = emojiName;
      if (emojiName == null) {
        str = "";
      }
      const obj = {
        id: "t",
        name: emojiName,
        animated: null,
        src: emojiId(str2[13]).getURL(emojiName),
        displayName: "t",
      };
      let obj2 = emojiId(str2[13]);
      const obj9 = {
        expensive() {
          const obj2 = { id: "t", name: str, animated: null };
          return ReactionUtils.getAccessibleEmojiDisplayName(false, 0, obj2);
        },
        cheap: str,
      };
      obj.displayName = customGuildEmoji(str2[11]).getAccessibilityLabelOrCheapFallbackUnsafe(obj9);
      tmp = obj;
      const obj3 = customGuildEmoji(str2[11]);
    }
  }
  let tmp8;
  if (null != tmp) {
    const obj10 = { emoji: tmp, me: false, count: 0 };
    tmp8 = obj10;
  }
  return tmp8;
}
export function createForumPostActions(arg0) {
  ({ isFollowing, defaultReaction } = arg0);
  ({ hasReactions, showMediaPostSharePrompt } = arg0);
  const getAssetUriForEmbed = renderer_EmbedUtils.getAssetUriForEmbed;
  if (isFollowing) {
    let assetUriForEmbed = getAssetUriForEmbed(_modDef7047);
    let tmp6 = importDefault;
    let tmp8 = require;
  } else {
    assetUriForEmbed = getAssetUriForEmbed(_modDef8623);
    tmp6 = importDefault;
    tmp8 = require;
  }
  if (null != assetUriForEmbed) {
    let stringResult;
    const assetUriForEmbed1 = tmp8(8620).getAssetUriForEmbed(tmp6(6132));
    if (!hasReactions) {
      let emoji;
      if (defaultReaction != null) {
        emoji = defaultReaction.emoji;
      }
      if (null == emoji) {
        const intl = tmp8(1114).intl;
        stringResult = intl.string(tmp8(1114).t.xpOyTO);
      }
    }
    let tmp14;
    if (showMediaPostSharePrompt) {
      const obj = { title: null, subtitle: null, cta: null, icon: null, closeIcon: null };
      const intl2 = tmp8(1114).intl;
      obj.title = intl2.string(tmp8(1114).t["5uAO7d"]);
      const intl3 = tmp8(1114).intl;
      const obj2 = { helpArticleUrl: null };
      const obj3 = { url: tmp6(2198).getCreatorSupportArticleURL(HelpdeskArticles.MEDIA_CHANNEL) };
      obj2.helpArticleUrl = obj3;
      obj.subtitle = intl3.formatToParts(tmp8(1114).t.YtCu5p, obj2);
      const intl4 = tmp8(1114).intl;
      obj.cta = intl4.string(tmp8(1114).t.C5UQC9);
      const tmp6Result = tmp6(2198);
      obj.icon = tmp8(8620).getAssetUriForEmbed(tmp6(8624));
      const tmp8Result3 = tmp8(8620);
      obj.closeIcon = tmp8(8620).getAssetUriForEmbed(tmp6(7625));
      tmp14 = obj;
      const tmp8Result4 = tmp8(8620);
    }
    const obj4 = {
      numDisplayedReactions: 3,
      isFollowing,
      followIcon: assetUriForEmbed,
      followLabel: null,
      shareIcon: null,
      shareLabel: null,
      defaultReaction: null,
      addReactLabel: null,
      sharePrompt: null,
    };
    const intl5 = tmp8(1114).intl;
    const string = intl5.string;
    const t = tmp8(1114).t;
    if (isFollowing) {
      let stringResult1 = string(t["OtF+lC"]);
    } else {
      stringResult1 = string(t["0rQinA"]);
    }
    obj4.followLabel = stringResult1;
    obj4.shareIcon = assetUriForEmbed1;
    const intl6 = tmp8(1114).intl;
    obj4.shareLabel = intl6.string(tmp8(1114).t.Ej3B3Y);
    obj4.defaultReaction = defaultReaction;
    obj4.addReactLabel = stringResult;
    obj4.sharePrompt = tmp14;
    return obj4;
  } else {
    const _HermesInternal = HermesInternal;
    tmp6(1245).captureMessage(
      "Forum follow is null. isFollowing: " + isFollowing + " icon: " + tmp6(isFollowing ? 7047 : 8623),
    );
    const tmp6Result2 = tmp6(1245);
  }
}
