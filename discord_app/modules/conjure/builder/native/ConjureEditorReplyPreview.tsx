// discord_app/modules/conjure/builder/native/ConjureEditorReplyPreview.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef1661 from "../../../../../_runtime/metro/01661__.js";
import _modDef4462 from "../../intl/ConjureUntranslated.messages.js";
import shared from "../../../../design/shared.tsx";
import conjureMentions from "../../chat/conjureMentions.tsx";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConjureChatStore from "../../chat/ConjureChatStore.tsx";

require = fn;
function ReplyBubble(onPress) {
  const summary = onPress.summary;
  const tmp = closure_7();
  items = [summary.text];
  const conjureMentionNames = summary(19500).useConjureMentionNames(summary.text);
  const effect = noop.useEffect(() => {
    const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
    AccessibilityAnnouncer.announce(conjureMentions.withConjureMentionNames(summary.text), "polite");
  }, items);
  const obj2 = { entering: summary(1661).FadeIn, exiting: summary(1661).FadeOut, style: tmp.bubble, children: null };
  const obj3 = {
    variant: "surface-highest",
    border: "subtle",
    radius: 12,
    padding: "none",
    style: tmp.card,
    onPress: onPress.onOpenChat,
    accessibilityHint: null,
    children: null,
  };
  const intl = summary(1114).intl;
  obj3.accessibilityHint = intl.string(_modDef4462.Xgqbtc);
  obj3.children = jsx(summary(5855).Text, {
    variant: "body-md/normal",
    color: "text-default",
    lineClamp: 2,
    children: conjureMentionNames,
  });
  obj2.children = jsx(summary(6954).Card, {
    variant: "surface-highest",
    border: "subtle",
    radius: 12,
    padding: "none",
    style: tmp.card,
    onPress: onPress.onOpenChat,
    accessibilityHint: null,
    children: null,
  });
  return jsx(_modDef1661.View, {
    entering: summary(1661).FadeIn,
    exiting: summary(1661).FadeOut,
    style: tmp.bubble,
    children: null,
  });
}
const jsx = fn(21).jsx;
const createStyles = fn(5327);
let obj2 = { bubble: null, card: null };
const rect = {
  position: "absolute",
  left: nativeDefault.space.PX_32,
  right: nativeDefault.space.PX_32,
  bottom: nativeDefault.space.PX_20,
};
obj2.bubble = rect;
obj2.card = { padding: nativeDefault.space.PX_10 };
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/builder/native/ConjureEditorReplyPreview.tsx");

export default function ConjureEditorReplyPreview(projectId) {
  projectId = projectId.projectId;
  const hidden = projectId.hidden;
  summary = undefined;
  items = [ConjureChatStore];
  const items1 = [projectId];
  const stateFromStores = projectId(504).useStateFromStores(
    items,
    () => ConjureChatStore.getTurnSummary(projectId),
    items1,
  );
  const obj = projectId(504);
  [tmp3, tmp4] = noop.useState(stateFromStores);
  [summary] = noop.useState(null);
  dependencyMap = tmp7;
  if (stateFromStores !== tmp3) {
    tmp4(stateFromStores);
    let tmp9 = null;
    if (null != stateFromStores) {
      tmp9 = null;
      if ("" !== stateFromStores.text) {
        tmp9 = null;
        if (!hidden) {
          tmp9 = stateFromStores;
        }
      }
    }
    tmp7(tmp9);
  }
  if (tmp11) {
    tmp7(null);
  }
  const items2 = [summary];
  const effect = noop.useEffect(() => {
    if (null != first) {
      const _setTimeout = setTimeout;
      const timeout = setTimeout(() => closure_1_2(null), 6000);
      return () => clearTimeout(closure_0);
    }
  }, items2);
  let tmp14 = null;
  if (null != summary) {
    const obj3 = { summary, onOpenChat: projectId.onOpenChat };
    tmp14 = <ReplyBubble key={summary.nonce} summary={summary} onOpenChat={projectId.onOpenChat} />;
  }
  return tmp14;
}
