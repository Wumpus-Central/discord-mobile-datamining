// discord_app/modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationChannelActionSheet.tsx
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import TextIcon from "../../../../design/components/Icon/native/redesign/generated/TextIcon.tsx";
import TableRowIcon from "../../../../design/components/TableRow/native/TableRowIcon.native.tsx";
import TableRadioRow from "../../../../design/components/TableRow/native/TableRadioRow.native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import RelationshipStore from "../../../../stores/RelationshipStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";

require = fn;
let closure_5 = fn(21024).LINK_GAME_ORGANIZATION_CHANNEL_ACTION_SHEET_KEY;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/LinkGameOrganizationModal/LinkGameOrganizationChannelActionSheet.tsx",
);

export default function LinkGameOrganizationChannelActionSheet(selectedValue) {
  ({ lobbyName, channels } = selectedValue);
  selectedValue = selectedValue.selectedValue;
  ({ canCreateNewChannel, onSelect: dependencyMap } = selectedValue);
  closure_3 = undefined;
  items = [UserStore, closure_3];
  const items1 = [channels];
  closure_3 = channels(504).useStateFromStoresObject(
    items,
    () =>
      Object.fromEntries(
        channels.map((id) => {
          items = [id.id, channels(closure_1_2[7]).computeChannelName(id, closure_1_4, closure_1_3)];
          return items;
        }),
      ),
    items1,
  );
  const obj2 = {
    scrollable: true,
    header: closure_6(channels(7747).BottomSheetTitleHeader, { title: lobbyName }),
    children: null,
  };
  const obj3 = { contentContainerStyle: { paddingBottom: selectedValue(1636)().bottom }, children: null };
  const obj4 = {
    defaultValue: selectedValue,
    accessibilityLabel: lobbyName,
    onChange: function handleChange(arg0) {
      ActionSheetActionCreatorsDefault.hideActionSheet(closure_5);
      if (arg0 !== selectedValue) {
        dependencyMap(arg0);
      }
    },
    hasIcons: true,
    children: null,
  };
  const obj5 = { value: channels(21040).NEW_CHANNEL_OPTION_VALUE, label: null, subLabel: null, disabled: null };
  const intl = channels(1114).intl;
  obj5.label = intl.string(selectedValue(2706)["1GilEt"]);
  let stringResult;
  if (!canCreateNewChannel) {
    const intl2 = channels(1114).intl;
    stringResult = intl2.string(selectedValue(2706).I53Adw);
  }
  obj5.subLabel = stringResult;
  obj5.disabled = !canCreateNewChannel;
  const items2 = [
    closure_6(channels(7044).TableRadioRow, obj5),
    channels.map((id) => {
      const obj = {
        value: id.id,
        label: closure_3[id.id],
        icon: timestampProducer(TableRowIcon.TableRowIcon, { IconComponent: TextIcon.TextIcon }),
      };
      return timestampProducer(TableRadioRow.TableRadioRow, obj, id.id);
    }),
  ];
  obj4.children = items2;
  obj3.children = closure_7(channels(7041).TableRadioGroup, obj4);
  obj2.children = closure_6(channels(7091).BottomSheetScrollView, obj3);
  return closure_6(channels(7804).ActionSheet, obj2);
}
