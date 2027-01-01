// discord_app/modules/conjure/remix/native/useConjureCopyTooltip.tsx
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import AccessibilityAnnouncer2 from "../../../../../discord_common/js/packages/design/components/AccessibilityAnnouncer/AccessibilityAnnouncer.android.tsx";
import conjureCopyNotice2 from "../conjureCopyNotice.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/remix/native/useConjureCopyTooltip.tsx");

export default function useConjureCopyTooltip(ref, focused) {
  focused = focused.focused;
  const position = focused.position;
  let conjureCopyNotice;
  noop = undefined;
  focused = undefined;
  let onPress;
  conjureCopyNotice = focused(conjureCopyNotice[1]).useConjureCopyNotice();
  noop = noop.useRef(null);
  items = [focused];
  const effect = noop.useEffect(() => {
    if (focused) {
      return conjureCopyNotice2.registerConjureCopyTooltipAnchor();
    }
  }, items);
  let obj = focused(conjureCopyNotice[1]);
  let tmp = focused;
  let tmp2 = conjureCopyNotice;
  const isViewingConjureCopyDestination = focused(conjureCopyNotice[1]).useIsViewingConjureCopyDestination(
    conjureCopyNotice,
  );
  const items1 = [conjureCopyNotice, isViewingConjureCopyDestination];
  const effect1 = noop.useEffect(() => {
    let tmp2 = null != conjureCopyNotice;
    if (tmp2) {
      tmp2 = isViewingConjureCopyDestination;
    }
    if (tmp2) {
      const result = conjureCopyNotice2.dismissConjureCopyNotice(conjureCopyNotice.id);
    }
  }, items1);
  if (focused) {
    focused = null != conjureCopyNotice;
  }
  if (focused) {
    focused = !isViewingConjureCopyDestination;
  }
  const items2 = [focused, conjureCopyNotice];
  const effect2 = obj2.useEffect(() => {
    let tmp = focused;
    if (focused) {
      tmp = null != conjureCopyNotice;
    }
    if (tmp) {
      tmp = ref.current !== conjureCopyNotice.id;
    }
    if (tmp) {
      ref.current = conjureCopyNotice.id;
      const AccessibilityAnnouncer = AccessibilityAnnouncer2.AccessibilityAnnouncer;
      const intl = util.intl;
      const obj = { projectName: conjureCopyNotice.name };
      AccessibilityAnnouncer.announce(intl.formatToPlainString(_modDef4499.I4jK43, obj), "polite");
    }
  }, items2);
  const items3 = [conjureCopyNotice];
  onPress = obj2.useCallback(() => {
    if (null != conjureCopyNotice) {
      const result = conjureCopyNotice2.dismissConjureCopyNotice(tmp.id);
    }
  }, items3);
  const items4 = [focused, position, conjureCopyNotice, onPress];
  const memo = obj2.useMemo(() => {
    const obj = { visible: focused, position, label: null, onPress: null };
    let str = "";
    if (null != conjureCopyNotice) {
      const intl = util.intl;
      const obj2 = { projectName: tmp.name };
      str = intl.formatToPlainString(_modDef4499.I4jK43, obj2);
    }
    obj.label = str;
    obj.onPress = onPress;
    return obj;
  }, items4);
  const obj3 = focused(conjureCopyNotice[1]);
  const tooltip = tmp(tmp2[5]).useTooltip(ref, memo);
}
