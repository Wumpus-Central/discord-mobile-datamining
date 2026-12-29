// discord_app/modules/conjure/builder/native/ConjureEditorReplyPreview.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _mod1662 from "../../../../../_runtime/metro/01662__.js";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import shared from "../../../../design/shared.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import LinearGradientDefault from "../../../../../_runtime/05953_LinearGradient.js";
import conjureChatTurns from "../../chat/conjureChatTurns.tsx";
import inlineStyles from "../../../../../_runtime/08279_inlineStyles.js";
import conjureFileMentions from "../../chat/conjureFileMentions.tsx";
import conjureMentions from "../../chat/conjureMentions.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConjureChatStore from "../../chat/ConjureChatStore.tsx";
import n_mod from "../../../../../_runtime/metro/00671__.js";

const _modDef1662 = _mod1662;
const inlineStylesDefault = inlineStyles;

require = fn;
function isReadableAssistantMessage(role) {
  let tmp = "assistant" === role.role && !role.interrupted;
  if (tmp) {
    const str3 = role.content.replace(conjureFileMentions.CONJURE_FILE_MENTION, "");
    const str5 = role.content
      .replace(conjureFileMentions.CONJURE_FILE_MENTION, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
    const str6 = role.content
      .replace(conjureFileMentions.CONJURE_FILE_MENTION, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[`*_~]+/g, "");
    tmp =
      "" !==
      role.content
        .replace(conjureFileMentions.CONJURE_FILE_MENTION, "")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/[`*_~]+/g, "")
        .replace(/\s+/g, " ")
        .trim();
    const str8 = role.content
      .replace(conjureFileMentions.CONJURE_FILE_MENTION, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[`*_~]+/g, "")
      .replace(/\s+/g, " ");
  }
  return tmp;
}
function isSettledReadableAssistantMessage(role) {
  let turnSettledResult = "assistant" === role.role && !role.interrupted;
  if (turnSettledResult) {
    const str3 = role.content.replace(conjureFileMentions.CONJURE_FILE_MENTION, "");
    const str5 = role.content
      .replace(conjureFileMentions.CONJURE_FILE_MENTION, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
    const str6 = role.content
      .replace(conjureFileMentions.CONJURE_FILE_MENTION, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[`*_~]+/g, "");
    turnSettledResult =
      "" !==
      role.content
        .replace(conjureFileMentions.CONJURE_FILE_MENTION, "")
        .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
        .replace(/[`*_~]+/g, "")
        .replace(/\s+/g, " ")
        .trim();
    const str8 = role.content
      .replace(conjureFileMentions.CONJURE_FILE_MENTION, "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[`*_~]+/g, "")
      .replace(/\s+/g, " ");
  }
  if (turnSettledResult) {
    turnSettledResult = conjureChatTurns.turnSettled(role);
  }
  return turnSettledResult;
}
function ReplyBubble(depthFromNewest) {
  depthFromNewest = depthFromNewest.depthFromNewest;
  let newest;
  ({ item, onOpenChat } = depthFromNewest);
  const tmp = closure_16(depthFromNewest.bottomOffset);
  closure_0 = tmp;
  const conjureMentionNames = conjureMentions.useConjureMentionNames(item.text);
  if (0 === depthFromNewest) {
    newest = tmp.newest;
  } else {
    newest = 1 === depthFromNewest ? tmp.olderOne : tmp.olderTwo;
  }
  const obj2 = { entering: null, exiting: null, layout: null, style: null, children: null };
  const FadeInDown = _mod1662.FadeInDown;
  obj2.entering = FadeInDown.duration(180);
  const FadeOutDown = _mod1662.FadeOutDown;
  obj2.exiting = FadeOutDown.duration(140);
  obj2.layout = _mod1662.LinearTransition;
  obj2.style = tmp.bubbleItem;
  const obj3 = {
    onPress: onOpenChat,
    accessibilityRole: "button",
    accessibilityLabel: conjureMentionNames,
    accessibilityHint: null,
    style: null,
    children: null,
  };
  const intl = util.intl;
  obj3.accessibilityHint = intl.string(_modDef4499.Xgqbtc);
  obj3.style = function style(pressed) {
    let bubblePressed = pressed.pressed;
    items = [closure_0.bubbleShadow, newest];
    if (bubblePressed) {
      bubblePressed = closure_0.bubblePressed;
    }
    items[2] = bubblePressed;
    return items;
  };
  items = [tmp.bubble];
  let bubbleWithTail = tmp5;
  if (0 === depthFromNewest) {
    bubbleWithTail = tmp.bubbleWithTail;
  }
  const obj4 = { style: items, children: null };
  items[1] = bubbleWithTail;
  const items1 = [
    React6(LinearGradientDefault, { colors: items, start, end, style: absoluteFill.absoluteFill }),
    React6(Text_Text.Text, {
      variant: "body-sm/medium",
      color: "text-overlay-light",
      lineClamp: 2,
      children: conjureMentionNames,
    }),
  ];
  obj4.children = items1;
  const items2 = [refs(metroImportDefault, obj4)];
  let tmp6Result = null;
  if (0 === depthFromNewest) {
    const obj6 = {
      style: tmp.tailWrap,
      pointerEvents: "none",
      importantForAccessibility: "no-hide-descendants",
      children: null,
    };
    const size = { width: 18, height: 11, viewBox: "0 0 18 11", children: null };
    const obj7 = { d: "M 0 0 C 5 0 11 4 16 10.5 C 14.5 5 15 1.5 18 0 Z", fill: hexResult };
    size.children = React6(inlineStyles.Path, obj7);
    obj6.children = React6(inlineStylesDefault, size);
    tmp6Result = React6(metroImportDefault, obj6);
    const tmp7Result = inlineStylesDefault;
  }
  items2[1] = tmp6Result;
  obj3.children = items2;
  obj2.children = refs(hasOwnProperty, obj3);
  return React6(_modDef1662.View, obj2);
}
get_ActivityIndicator = fn(17);
({ Pressable: hasOwnProperty, StyleSheet: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const dependencyMap = [1, 0.78, 0.56];
const start = { x: 0, y: 0 };
const end = { x: 1, y: 1 };
let n = n_mod;
const importDefaultResultResult = n(nativeDefault.unsafe_rawColors.ILLO_PINK_40);
const hexResult = n(nativeDefault.unsafe_rawColors.ILLO_PINK_40).darken(1.25).hex();
let n = n_mod;
const darkenResult = n(nativeDefault.unsafe_rawColors.ILLO_PINK_40).darken(1.25);
const importDefaultResult1Result = n(nativeDefault.unsafe_rawColors.BRAND_500);
let items = [n(nativeDefault.unsafe_rawColors.BRAND_500).darken(0.35).hex(), ,];
let n = n_mod;
const darkenResult1 = n(nativeDefault.unsafe_rawColors.BRAND_500).darken(0.35);
const importDefaultResult2Result = n(nativeDefault.unsafe_rawColors.ILLO_PURPLE_40);
items[1] = n(nativeDefault.unsafe_rawColors.ILLO_PURPLE_40).darken(0.75).hex();
items[2] = hexResult;
const createStyles = fn(5398);
let closure_16 = createStyles.createStyles((bottom) => {
  const obj = {
    stack: null,
    bubbleItem: null,
    bubbleShadow: null,
    bubblePressed: null,
    bubble: null,
    bubbleWithTail: null,
    tailWrap: null,
    newest: null,
    olderOne: null,
    olderTwo: null,
  };
  const rect = {
    position: "absolute",
    left: nativeDefault.space.PX_64,
    right: nativeDefault.space.PX_16,
    bottom,
    alignItems: "flex-end",
    gap: nativeDefault.space.PX_6,
  };
  obj.stack = rect;
  obj.bubbleItem = { maxWidth: "100%", alignItems: "flex-end" };
  obj.bubbleShadow = {
    shadowColor: nativeDefault.unsafe_rawColors.BLACK,
    shadowOpacity: 0.38,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
  };
  obj.bubblePressed = { opacity: 0.85 };
  const obj2 = {
    shadowColor: nativeDefault.unsafe_rawColors.BLACK,
    shadowOpacity: 0.38,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
  };
  obj.bubble = {
    borderRadius: nativeDefault.radii.lg,
    paddingHorizontal: nativeDefault.space.PX_12,
    paddingVertical: nativeDefault.space.PX_8,
    overflow: "hidden",
  };
  const obj3 = {
    borderRadius: nativeDefault.radii.lg,
    paddingHorizontal: nativeDefault.space.PX_12,
    paddingVertical: nativeDefault.space.PX_8,
    overflow: "hidden",
  };
  obj.bubbleWithTail = { borderBottomRightRadius: nativeDefault.radii.md };
  const obj4 = { borderBottomRightRadius: nativeDefault.radii.md };
  obj.tailWrap = { alignSelf: "flex-end", marginRight: nativeDefault.space.PX_8, marginTop: -1 };
  obj.newest = { opacity: 32 };
  obj.olderOne = { opacity: 19 };
  obj.olderTwo = { opacity: 17 };
  return obj;
});
let size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorReplyPreview.tsx");

export default function ConjureEditorReplyPreview(projectId) {
  projectId = projectId.projectId;
  const bottomOffset = projectId.bottomOffset;
  ({ chatOpen, hidden } = projectId);
  const onOpenChat = projectId.onOpenChat;
  let num;
  let first;
  let memo;
  let user;
  const tmp = closure_16(bottomOffset);
  items = [num];
  let items1 = [projectId];
  const stateFromStores = projectId(hidden[17]).useStateFromStores(
    items,
    () => ConjureChatStore.getMessages(projectId),
    items1,
  );
  let obj = projectId(hidden[17]);
  let items2 = [num];
  let items3 = [projectId];
  const stateFromStores1 = projectId(hidden[17]).useStateFromStores(
    items2,
    () => ConjureChatStore.getTurnSummary(projectId),
    items3,
  );
  const obj3 = projectId(hidden[17]);
  const isConjureProjectUnread = projectId(hidden[18]).useIsConjureProjectUnread(projectId);
  let findLastResult = stateFromStores.findLast(isSettledReadableAssistantMessage);
  let id;
  if (findLastResult != null) {
    id = findLastResult.id;
  }
  if (id == null) {
    id = null;
  }
  num = undefined;
  if (stateFromStores1 != null) {
    num = stateFromStores1.nonce;
  }
  if (num == null) {
    num = 0;
  }
  const tmp6 = onOpenChat(
    stateFromStores.useState(() => {
      let tmp2 = null;
      if (!isConjureProjectUnread) {
        tmp2 = id;
      }
      const obj = { seenId: tmp2, summaryNonce: 0, initialized: null, prevUnread: null };
      let tmp3 = isConjureProjectUnread;
      if (!isConjureProjectUnread) {
        tmp3 = null != id;
      }
      obj.initialized = tmp3;
      obj.prevUnread = isConjureProjectUnread;
      return obj;
    }),
    2,
  );
  first = tmp6[0];
  const initialized = first.initialized;
  let tmp10 = !initialized;
  if (!initialized) {
    tmp10 = !isConjureProjectUnread;
  }
  if (tmp10) {
    tmp10 = null != id;
  }
  if (chatOpen) {
    chatOpen = first.seenId !== id || first.summaryNonce !== num || !first.initialized;
    const tmp11 = first.seenId !== id || first.summaryNonce !== num || !first.initialized;
  }
  if (!tmp9) {
    if (!tmp10) {
      if (!chatOpen) {
        if (first.prevUnread !== isConjureProjectUnread) {
          tmp8((arg0) => {
            const obj = {};
            const merged = Object.assign(arg0);
            obj.prevUnread = isConjureProjectUnread;
            return obj;
          });
        }
      }
      let items4 = [hidden, isConjureProjectUnread, stateFromStores, , ,];
      ({ seenId: arr5[3], summaryNonce: arr5[4] } = first);
      items4[5] = stateFromStores1;
      memo = obj5.useMemo(() => {
        if (hidden) {
          items = [];
        } else {
          const seenId = first.seenId;
          const items1 = [];
          if (null != seenId) {
            const findLastIndexResult = stateFromStores.findLastIndex((id) => id.id === seenId);
            if (-1 !== findLastIndexResult) {
              const substr = stateFromStores.slice(findLastIndexResult + 1);
              let found = substr.filter(isReadableAssistantMessage);
            } else {
              found = items1;
              if (isConjureProjectUnread) {
                const substr1 = stateFromStores.slice(
                  stateFromStores.findLastIndex((role) => "user" === role.role) + 1,
                );
                const found1 = substr1.filter(isReadableAssistantMessage);
                if (found1.length > 0) {
                  found = found1;
                } else {
                  const findLastResult = stateFromStores.findLast(isReadableAssistantMessage);
                  if (null != findLastResult) {
                    const items2 = [findLastResult];
                    let items3 = items2;
                  } else {
                    items3 = [];
                  }
                }
              }
            }
          } else {
            found = items1;
            if (isConjureProjectUnread) {
              const substr2 = stateFromStores.slice(stateFromStores.findLastIndex((role) => "user" === role.role) + 1);
              const found2 = substr2.filter(isReadableAssistantMessage);
              if (found2.length > 0) {
                found = found2;
              } else {
                const findLastResult1 = stateFromStores.findLast(isReadableAssistantMessage);
                if (null != findLastResult1) {
                  const items4 = [findLastResult1];
                  let items5 = items4;
                } else {
                  items5 = [];
                }
              }
            }
          }
          if (found.length > 0) {
            const substr3 = found.slice(-3);
            items = substr3.map((id) => {
              const obj = { id: id.id, text: null };
              const str2 = id.content.replace(seenId(hidden[8]).CONJURE_FILE_MENTION, "");
              const str3 = id.content
                .replace(seenId(hidden[8]).CONJURE_FILE_MENTION, "")
                .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
              const str4 = id.content
                .replace(seenId(hidden[8]).CONJURE_FILE_MENTION, "")
                .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
                .replace(/[`*_~]+/g, "");
              obj.text = id.content
                .replace(seenId(hidden[8]).CONJURE_FILE_MENTION, "")
                .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
                .replace(/[`*_~]+/g, "")
                .replace(/\s+/g, " ")
                .trim();
              return obj;
            });
          } else {
            if (null != stateFromStores1) {
              if ("" !== str.trim()) {
                let obj = { id: null, text: null };
                const _HermesInternal = HermesInternal;
                obj.id = "summary-" + stateFromStores1.nonce;
                const str5 = stateFromStores1.text.replace(conjureFileMentions.CONJURE_FILE_MENTION, "");
                const str7 = stateFromStores1.text
                  .replace(conjureFileMentions.CONJURE_FILE_MENTION, "")
                  .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
                const str8 = stateFromStores1.text
                  .replace(conjureFileMentions.CONJURE_FILE_MENTION, "")
                  .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
                  .replace(/[`*_~]+/g, "");
                obj.text = stateFromStores1.text
                  .replace(conjureFileMentions.CONJURE_FILE_MENTION, "")
                  .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
                  .replace(/[`*_~]+/g, "")
                  .replace(/\s+/g, " ")
                  .trim();
                const items6 = [obj];
                items = items6;
                const str10 = stateFromStores1.text
                  .replace(conjureFileMentions.CONJURE_FILE_MENTION, "")
                  .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
                  .replace(/[`*_~]+/g, "")
                  .replace(/\s+/g, " ");
              }
              str = stateFromStores1.text;
            }
            items = [];
          }
        }
        return items;
      }, items4);
      obj5.useRef(null);
      let tmp14 = null;
      if (memo.length > 0) {
        tmp14 = memo[memo.length - 1];
      }
      user = tmp14;
      let items5 = [tmp14];
      const effect = obj5.useEffect(() => {
        let tmp2 = null != user;
        if (tmp2) {
          tmp2 = user.id !== ref.current;
        }
        if (tmp2) {
          ref.current = user.id;
          const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
          AccessibilityAnnouncer.announce(conjureMentions.withConjureMentionNames(user.text), "polite");
        }
      }, items5);
      let tmp16 = null;
      if (0 !== memo.length) {
        const obj2 = {
          style: tmp.stack,
          pointerEvents: "box-none",
          children: memo.map((item, index) =>
            React6(ReplyBubble, { item, depthFromNewest: memo.length - 1 - index, bottomOffset, onOpenChat }, item.id),
          ),
        };
        tmp16 = first(id, obj2);
      }
      return tmp16;
    }
  }
  tmp6[1]({ seenId: id, summaryNonce: num, initialized: true, prevUnread: isConjureProjectUnread });
}
