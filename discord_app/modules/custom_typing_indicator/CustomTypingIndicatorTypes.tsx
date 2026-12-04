// discord_app/modules/custom_typing_indicator/CustomTypingIndicatorTypes.tsx
import user from "../../../discord_common/js/packages/protos/discord_protos/users/v1/user.tsx";
import _modDef1412 from "../../../_runtime/metro/01412__.js";
import size from "../../../_runtime/metro/00002__.js";

const EMPTY_CUSTOM_TYPING_INDICATOR_CONFIG = {
  emojis: [],
  typingSuggestion: user.TypingSuggestion.UNSPECIFIED,
  animation: user.TypingIndicatorAnimation.UNSPECIFIED,
};
const result = size.fileFinishedImporting("modules/custom_typing_indicator/CustomTypingIndicatorTypes.tsx");

export const CUSTOM_TYPING_INDICATOR_EMOJI_COUNT = 3;
export function toCustomTypingIndicatorEmoji(id) {
  id = id.id;
  const obj = { id, name: null, animated: null };
  if (null == id.id) {
    if (null != id.optionallyDiverseSequence) {
      if ("" !== id.optionallyDiverseSequence) {
        let str2 = id.optionallyDiverseSequence;
      }
      obj.name = str2;
      obj.animated = id.animated;
      return obj;
    }
  }
  str2 = id.name;
  if (str2 == null) {
    str2 = "";
  }
}
export { EMPTY_CUSTOM_TYPING_INDICATOR_CONFIG };
export function getCustomTypingIndicatorConfigToSave(arg0) {
  let tmp = null;
  if (!_modDef1412(arg0, obj)) {
    tmp = arg0;
  }
  return tmp;
}
export function isSameCustomTypingIndicatorStyle(arg0, arg1) {
  let tmp = null;
  if (null != arg0) {
    let tmp5 = null;
    if (!_modDef1412(arg0, obj)) {
      tmp5 = arg0;
    }
    tmp = tmp5;
  }
  let tmp6 = null;
  if (null != arg1) {
    let tmp10 = null;
    if (!_modDef1412(arg1, obj)) {
      tmp10 = arg1;
    }
    tmp6 = tmp10;
  }
  if (null != tmp) {
    if (null != tmp6) {
      obj = { emojis: null, animation: null, typing_suggestion: null };
      const emojis = tmp.emojis;
      obj.emojis = emojis.map((id) => {
        if (null != id.id) {
          const obj2 = { custom_emoji_id: id.id };
          let obj = obj2;
        } else {
          obj = { unicode_emoji: id.name };
        }
        return obj;
      });
      ({ animation: obj.animation, typingSuggestion: obj.typing_suggestion } = tmp);
      const obj3 = { emojis: null, animation: null, typing_suggestion: null };
      const emojis1 = tmp6.emojis;
      obj3.emojis = emojis1.map((id) => {
        if (null != id.id) {
          const obj2 = { custom_emoji_id: id.id };
          let obj = obj2;
        } else {
          obj = { unicode_emoji: id.name };
        }
        return obj;
      });
      ({ animation: obj2.animation, typingSuggestion: obj2.typing_suggestion } = tmp6);
      let tmp15Result = _modDef1412(obj, obj3);
    }
    return tmp15Result;
  }
  tmp15Result = null == tmp && null == tmp6;
  const tmp11 = null == tmp && null == tmp6;
}
export function hasCustomTypingIndicatorEmojis(emojis) {
  return 3 === emojis.length;
}
export function isValidCustomTypingIndicatorEmojiSelection(arg0) {
  let tmp = 0 === arg0.length;
  if (!tmp) {
    tmp = 3 === arg0.length;
  }
  return tmp;
}
export function getCustomTypingIndicatorEmojisKey(emojis) {
  const mapped = emojis.map((id) => {
    let str;
    if (id != null) {
      str = id.id;
    }
    if (str == null) {
      let name;
      if (id != null) {
        name = id.name;
      }
      str = name;
    }
    if (str == null) {
      str = "";
    }
    return str;
  });
  return mapped.join(":");
}
export function getEffectiveCustomTypingIndicatorAnimation(config) {
  if (3 === config.emojis.length) {
    let UNSPECIFIED = config.animation;
  } else {
    UNSPECIFIED = user.TypingIndicatorAnimation.UNSPECIFIED;
  }
  return UNSPECIFIED;
}
export function serializeTypingIndicatorStyle(typingIndicatorStyle) {
  const obj = {
    emojis: null,
    animation: typingIndicatorStyle.animation,
    typing_suggestion: typingIndicatorStyle.typingSuggestion,
  };
  const emojis = typingIndicatorStyle.emojis;
  obj.emojis = emojis.map((id) => {
    if (null != id.id) {
      const obj2 = { custom_emoji_id: id.id };
      let obj = obj2;
    } else {
      obj = { unicode_emoji: id.name };
    }
    return obj;
  });
  return obj;
}
export function parseServerTypingIndicatorStyle(typing_indicator_style) {
  let tmp = null;
  if (null != typing_indicator_style) {
    let emojis = typing_indicator_style.emojis;
    if (emojis == null) {
      emojis = [];
    }
    let obj = {
      emojis: emojis.map((custom_emoji_id) => {
        if (null != custom_emoji_id.custom_emoji_id) {
          const obj3 = { id: null, name: "", animated: null };
          ({ custom_emoji_id: obj2.id, animated } = custom_emoji_id);
          if (animated == null) {
            animated = false;
          }
          obj3.animated = animated;
          let obj = obj3;
        } else {
          let str = custom_emoji_id.unicode_emoji;
          if (str == null) {
            str = "";
          }
          obj = { name: str };
        }
        return obj;
      }),
      typingSuggestion: null,
      animation: null,
    };
    let UNSPECIFIED = typing_indicator_style.typing_suggestion;
    if (UNSPECIFIED == null) {
      UNSPECIFIED = user.TypingSuggestion.UNSPECIFIED;
    }
    obj.typingSuggestion = UNSPECIFIED;
    let UNSPECIFIED2 = typing_indicator_style.animation;
    if (UNSPECIFIED2 == null) {
      UNSPECIFIED2 = user.TypingIndicatorAnimation.UNSPECIFIED;
    }
    obj.animation = UNSPECIFIED2;
    tmp = obj;
  }
  return tmp;
}
