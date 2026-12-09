// discord_app/modules/in_app_reports/native/components/InAppReportsInfoRowsElement.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import CustomMarkupAll from "../../../markup/CustomMarkup.native.tsx";
import TableRow from "../../../../design/components/TableRow/native/TableRow.native.tsx";
import TableRowGroup from "../../../../design/components/TableRow/native/TableRowGroup.native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5204);
let obj2 = {
  container: {
    alignSelf: "stretch",
    marginHorizontal: nativeDefault.space.PX_16,
    marginBottom: nativeDefault.space.PX_16,
    gap: nativeDefault.space.PX_8,
  },
};
let closure_7 = createStyles.createStyles(obj2);
const obj4 = {
  eye_slash: fn(6944).EyeSlashIcon,
  microphone_warning: fn(15044).MicrophoneWarningIcon,
  voice: fn(6786).VoiceNormalIcon,
};
const size = fn(2);
const result = size.fileFinishedImporting("modules/in_app_reports/native/components/InAppReportsInfoRowsElement.tsx");

export default function InfoRowsElement(element) {
  const data = element.element.data;
  ({ rows, footer } = data);
  let tmp6Result = null;
  if (data.is_localized) {
    let obj = { style: tmp.container, children: null };
    const obj2 = { variant: "body-sm/medium", color: "text-default", accessibilityRole: "header", children: tmp4 };
    items = [hasOwnProperty(Text_Text.Text, obj2)];
    let tmp3Result;
    if (null != footer) {
      tmp3Result = tmp3(footer);
    }
    const obj3 = {
      hasIcons: true,
      helperText: tmp3Result,
      children: rows.map((icon) => {
        icon = icon.icon;
        ({ title, description } = icon);
        const obj = { label: title, subLabel: description, icon: null };
        let tmp2Result;
        if (null != obj4[icon]) {
          tmp2Result = closure_1_5(tmp, {});
        }
        obj.icon = tmp2Result;
        return closure_1_5(TableRow.TableRow, obj, icon);
      }),
    };
    items[1] = hasOwnProperty(TableRowGroup.TableRowGroup, obj3);
    obj.children = items;
    tmp6Result = timestampProducer(View, obj);
  }
  return tmp6Result;
}
