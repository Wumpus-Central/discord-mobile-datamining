// discord_app/modules/app_channels/native/AppChannelApplicationActionSheet.tsx
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import TableRadioRow from "../../../design/components/TableRow/native/TableRadioRow.native.tsx";
import TableRowApplicationIconDefault from "../../applications/native/TableRowApplicationIcon.tsx";
import getAppChannelApplicationUnsupportedTextDefault from "../getAppChannelApplicationUnsupportedText.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/app_channels/native/AppChannelApplicationActionSheet.tsx");

export default function AppChannelApplicationActionSheet(surface) {
  let APP_CHANNEL = surface.surface;
  if (APP_CHANNEL === undefined) {
    APP_CHANNEL = APP_CHANNEL(5579).EmbeddedSurfaceType.APP_CHANNEL;
  }
  let label = surface.label;
  if (label === undefined) {
    const intl = APP_CHANNEL(1114).intl;
    label = intl.string(APP_CHANNEL(1114).t.F2FMFR);
  }
  ({ guildId, selectedApplicationId, onChange } = surface);
  const options = APP_CHANNEL(9405).useAppChannelApplicationOptions(
    guildId,
    surface.channelId,
    selectedApplicationId,
    APP_CHANNEL,
  ).options;
  items = [onChange];
  const callback = noop.useCallback((arg0) => {
    let tmp2 = null;
    if ("" !== arg0) {
      tmp2 = arg0;
    }
    onChange(tmp2);
    ActionSheetActionCreatorsDefault.hideActionSheet();
  }, items);
  const mapped = options.map((item) => {
    ({ application, status } = item);
    return jsx(
      TableRadioRow.TableRadioRow,
      {
        value: application.id,
        label: application.name,
        subLabel: getAppChannelApplicationUnsupportedTextDefault(status, APP_CHANNEL),
        disabled: !status.supported,
        icon: jsx(TableRowApplicationIconDefault, { application }),
      },
      application.id,
    );
  });
  if (APP_CHANNEL === APP_CHANNEL(5579).EmbeddedSurfaceType.VOICE_CHANNEL) {
    const obj2 = { value: "", label: null };
    const intl2 = tmp5(1114).intl;
    obj2.label = intl2.string(onChange(4595).KEB4Rm);
    mapped.push(jsx(tmp5(7112).TableRadioRow, { value: "", label: null }, "none"));
  }
  const obj3 = { header: jsx(APP_CHANNEL(7815).BottomSheetTitleHeader, { title: label }), children: null };
  const obj4 = { accessibilityLabel: label, value: null, onChange: null, hasIcons: true, children: null };
  if (selectedApplicationId == null) {
    selectedApplicationId = "";
  }
  obj4.value = selectedApplicationId;
  obj4.onChange = callback;
  obj4.children = mapped;
  obj3.children = jsx(APP_CHANNEL(7109).TableRadioGroup, {
    accessibilityLabel: label,
    value: null,
    onChange: null,
    hasIcons: true,
    children: null,
  });
  return jsx(APP_CHANNEL(7874).ActionSheet, {
    header: jsx(APP_CHANNEL(7815).BottomSheetTitleHeader, { title: label }),
    children: null,
  });
}
export const APP_CHANNEL_APPLICATION_ACTION_SHEET_KEY = "AppChannelApplicationActionSheet";
