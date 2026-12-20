// === Module 18534: RedesignSettingsReactionsChoiceScreen ===

// Module 18534 (RedesignSettingsReactionsChoiceScreen)
import _modDef3330 from "module_3330" /* 3330 */;
import EffectiveNotifSettingsLayoutDefault from "EffectiveNotifSettingsLayout" /* 18527 */;
import noop from "module_19" /* 19 */;

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/notifications/settings/native/routes/RedesignSettingsReactionsChoiceScreen.tsx");

export default noop.memo(function RedesignSettingsReactionsChoiceScreen() {
  stackNavigation = stackNavigation(1508).useStackNavigation();
  const intl = stackNavigation(1114).intl;
  const stringResult = intl.string(_modDef3330.XIPvOz);
  importDefault = stringResult;
  items = [stackNavigation, stringResult];
  const layoutEffect = noop.useLayoutEffect(() => {
    stackNavigation.setOptions({ title: stringResult });
  }, items);
  const node = noop.useMemo(() => {
    const obj2 = { sections: null };
    const obj = stackNavigation(12148);
    items = [stackNavigation(18521).buildReactionsChoiceSettingsSection()];
    obj2.sections = items;
    return obj.createList(obj2);
  }, []);
  return jsx(EffectiveNotifSettingsLayoutDefault, { node });
});