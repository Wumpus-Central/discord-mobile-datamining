// discord_app/modules/in_app_reports/native/InAppReportsReportCallRow.tsx
import TableRow from "../../../design/components/TableRow/native/TableRow.native.tsx";
import TableRowIcon from "../../../design/components/TableRow/native/TableRowIcon.native.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/in_app_reports/native/InAppReportsReportCallRow.tsx");

export default function ReportCallRow(arg0) {
  ({ item, onBeforeOpen } = arg0);
  const onPress = item.onPress;
  items = [onBeforeOpen, onPress];
  const callback = noop.useCallback(() => {
    if (onBeforeOpen != null) {
      tmp();
    }
    onPress();
  }, items);
  const obj = {
    variant: "danger",
    icon: jsx(TableRowIcon.TableRowIcon, { IconComponent: item.IconComponent, variant: "danger" }),
    label: item.label,
    onPress: callback,
  };
  return jsx(TableRow.TableRow, {
    variant: "danger",
    icon: jsx(TableRowIcon.TableRowIcon, { IconComponent: item.IconComponent, variant: "danger" }),
    label: item.label,
    onPress: callback,
  });
}
