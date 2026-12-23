// discord_app/modules/conjure/chat/native/ConjureRepliedMessage.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef4497 from "../../intl/ConjureUntranslated.messages.js";
import ConjureDesignFeedback from "../../design_feedback/ConjureDesignFeedback.tsx";
import ConjureSelectedMentionDefault from "ConjureSelectedMention.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
get_ActivityIndicator = fn(17);
({ Pressable: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const diff = fn(19649).MESSAGE_EDGE_INSET + fn(19649).MESSAGE_AVATAR_SIZE / 2 - 1;
const diff1 = fn(19649).MESSAGE_CONTENT_INSET - 4 - diff;
const createStyles = fn(5396);
let obj2 = {
  root: {
    marginLeft: diff - fn(19649).MESSAGE_CONTENT_INSET,
    paddingLeft: diff1 + 4,
    height: 20,
    flexDirection: "row",
    alignItems: "flex-start",
  },
  spine: null,
  avatar: null,
  name: null,
  content: null,
};
const rect = {
  position: "absolute",
  left: 0,
  top: 9,
  bottom: 0,
  width: diff1,
  borderTopWidth: 2,
  borderLeftWidth: 2,
  borderColor: nativeDefault.colors.SPINE_DEFAULT,
  borderTopLeftRadius: Math.round(0.25 * diff1),
};
obj2.spine = rect;
obj2.avatar = { marginRight: 4 };
obj2.name = { flexShrink: 0, marginRight: 4, maxWidth: "40%" };
obj2.content = { flex: 1 };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/chat/native/ConjureRepliedMessage.tsx");

export default function ConjureRepliedMessage(replied) {
  replied = replied.replied;
  const onJump = replied.onJump;
  const tmp = closure_8();
  let userId;
  if ("assistant" !== replied.role) {
    userId = replied.userId;
  }
  const messageAuthorUser = replied(12358).useMessageAuthorUser(userId);
  const obj = replied(12358);
  const name = replied(5596).useName(messageAuthorUser);
  if ("assistant" === replied.role) {
    const intl = tmp3(1114).intl;
    let str = intl.string(_modDef4497.uk6jhJ);
  } else {
    str = name;
    if (name == null) {
      str = "";
    }
  }
  items = [replied.content];
  const memo = noop.useMemo(() => ConjureDesignFeedback.parseConjureDesignRemark(replied.content), items);
  const tmp3Result = replied(5596);
  let body;
  if (memo != null) {
    body = memo.body;
  }
  if (body == null) {
    body = replied.content;
  }
  const tmp3Result3 = replied(11171);
  const str2 = replied(11171).stripConjureDeepLinks(body);
  const trimmed = replied(11171).stripConjureDeepLinks(body).replace(/\s+/g, " ").trim();
  const str3 = replied(11171).stripConjureDeepLinks(body).replace(/\s+/g, " ");
  let conjureMentionNames = replied(19580).useConjureMentionNames(trimmed);
  if ("" === conjureMentionNames) {
    let str4 = replied.previewFallback;
    if (str4 == null) {
      str4 = "";
    }
    conjureMentionNames = str4;
  }
  const obj2 = {
    style: tmp.root,
    onPress: onJump,
    disabled: null == onJump,
    accessibilityRole: "button",
    accessibilityLabel: null,
    children: null,
  };
  const intl2 = tmp3(1114).intl;
  obj2.accessibilityLabel = intl2.formatToPlainString(_modDef4497.K0046m, { name: str, content: conjureMentionNames });
  const items1 = [closure_6(closure_5, { style: tmp.spine }), , ,];
  if ("assistant" === replied.role) {
    const obj4 = { style: tmp.avatar, children: closure_6(tmp3(19658).ConjureAvatar, { size: 16 }) };
    let tmp17Result = closure_6(closure_5, obj4);
  } else {
    tmp17Result = null;
    if (null != messageAuthorUser) {
      const obj5 = { style: tmp.avatar, children: null };
      const obj6 = { userId: replied.userId, size: tmp3(1189).AvatarSizes.SIZE_16 };
      obj5.children = closure_6(tmp3(19658).ConjureUserAvatar, obj6);
      tmp17Result = closure_6(closure_5, obj5);
    }
  }
  items1[1] = tmp17Result;
  let str5 = "text-default";
  if ("assistant" === replied.role) {
    str5 = "text-brand";
  }
  items1[2] = closure_6(replied(5923).Text, {
    variant: "body-xs/semibold",
    color: str5,
    style: tmp.name,
    lineClamp: 1,
    children: str,
  });
  const obj8 = {
    variant: "body-xs/medium",
    color: "interactive-text-default",
    style: tmp.content,
    lineClamp: 1,
    children: null,
  };
  let tmp17Result2 = null;
  if (null != memo) {
    const obj9 = { label: memo.label, variant: "body-xs/medium" };
    tmp17Result2 = closure_6(ConjureSelectedMentionDefault, obj9);
  }
  const items2 = [tmp17Result2, ,];
  let str6 = null;
  if (null != memo) {
    str6 = null;
    if ("" !== conjureMentionNames) {
      str6 = " ";
    }
  }
  items2[1] = str6;
  items2[2] = conjureMentionNames;
  obj8.children = items2;
  items1[3] = closure_7(replied(5923).Text, obj8);
  obj2.children = items1;
  return closure_7(closure_4, obj2);
}
export const REPLY_PREVIEW_HEIGHT = 20;
