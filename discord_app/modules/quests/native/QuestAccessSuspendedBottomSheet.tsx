// discord_app/modules/quests/native/QuestAccessSuspendedBottomSheet.tsx
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import openAccountStanding from "../../user_settings/privacy_and_safety/native/openAccountStanding.tsx";
import openQuestAccessSuspendedBottomSheet from "openQuestAccessSuspendedBottomSheet.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/quests/native/QuestAccessSuspendedBottomSheet.tsx");

export default function QuestAccessSuspendedBottomSheet(onClose) {
  onClose = onClose.onClose;
  const onNavigateAway = onClose.onNavigateAway;
  dependencyMap = noop.useRef(false);
  items = [onClose];
  const effect = noop.useEffect(
    () => () => {
      if (!ref.current) {
        if (onClose != null) {
          tmp();
        }
      }
    },
    items,
  );
  const items1 = [onNavigateAway];
  const callback = noop.useCallback(() => {
    closure_2.current = true;
    ActionSheetActionCreatorsDefault.hideActionSheet(openQuestAccessSuspendedBottomSheet.ACTION_SHEET_KEY);
    if (onNavigateAway != null) {
      onNavigateAway();
    }
    openAccountStanding.openAccountStanding();
    const tmp2Result = openAccountStanding;
  }, items1);
  let obj = { title: null, description: null, actions: null };
  const intl = onClose(1114).intl;
  obj.title = intl.string(onClose(1114).t.WfwodX);
  const intl2 = onClose(1114).intl;
  obj.description = intl2.string(onClose(1114).t.I27WXW);
  const obj2 = { grow: true, size: "lg", variant: "primary", text: null, onPress: null };
  const intl3 = onClose(1114).intl;
  obj2.text = intl3.string(onClose(1114).t.hvVgAZ);
  obj2.onPress = callback;
  obj.actions = jsx(onClose(5937).Button, { grow: true, size: "lg", variant: "primary", text: null, onPress: null });
  return jsx(onClose(11002).PromoSheet, { title: null, description: null, actions: null });
}
