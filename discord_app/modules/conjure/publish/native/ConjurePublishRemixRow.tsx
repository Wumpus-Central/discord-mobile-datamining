// discord_app/modules/conjure/publish/native/ConjurePublishRemixRow.tsx
import util from "../../../../intl/index.native.tsx";
import _modDef4454 from "../../intl/ConjureUntranslated.messages.js";
import TableRowGroup from "../../../../design/components/TableRow/native/TableRowGroup.native.tsx";
import TableSwitchRow from "../../../../design/components/TableRow/native/TableSwitchRow.native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishRemixRow.tsx");

export default function ConjurePublishRemixRow(remix) {
  c0 = undefined;
  ({ value, setValue: c0, canChange } = remix.remix);
  let tmp3Result = null;
  if (null != value) {
    const obj = { label: null, subLabel: null, value: null, disabled: null, onValueChange: null };
    const intl = util.intl;
    obj.label = intl.string(_modDef4454.ZwhEmP);
    const intl2 = util.intl;
    obj.subLabel = intl2.string(_modDef4454.llZUpk);
    obj.value = "public" === value;
    let tmp7 = !canChange;
    if (canChange) {
      tmp7 = tmp;
    }
    const obj2 = { hasIcons: false, children: null };
    obj.disabled = tmp7;
    obj.onValueChange = function onValueChange(arg0) {
      let str = "collaborators";
      if (arg0) {
        str = "public";
      }
      return _undefined(str);
    };
    obj2.children = jsx(TableSwitchRow.TableSwitchRow, {
      label: null,
      subLabel: null,
      value: null,
      disabled: null,
      onValueChange: null,
    });
    tmp3Result = jsx(TableRowGroup.TableRowGroup, { hasIcons: false, children: null });
  }
  return tmp3Result;
}
