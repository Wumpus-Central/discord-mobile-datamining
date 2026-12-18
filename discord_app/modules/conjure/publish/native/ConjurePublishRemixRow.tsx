// discord_app/modules/conjure/publish/native/ConjurePublishRemixRow.tsx
import util from "../../../../intl/index.native.tsx";
import _modDef4462 from "../../intl/ConjureUntranslated.messages.js";
import TableRowGroup from "../../../../design/components/TableRow/native/TableRowGroup.native.tsx";
import TableSwitchRow from "../../../../design/components/TableRow/native/TableSwitchRow.native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/ConjurePublishRemixRow.tsx");

export default function ConjurePublishRemixRow(arg0) {
  ({ remix, addingToServer } = arg0);
  c0 = undefined;
  ({ value, setValue: c0, canChange } = remix);
  let tmp3Result = null;
  if (null != value) {
    const intl = util.intl;
    const tmp7 = _modDef4462;
    if (addingToServer) {
      let ZwhEmP = tmp7.ZcoUCJ;
      let tmp8 = importDefault;
    } else {
      ZwhEmP = tmp7.ZwhEmP;
      tmp8 = importDefault;
    }
    const obj = { label: intl.string(ZwhEmP), subLabel: null, value: null, disabled: null, onValueChange: null };
    let stringResult;
    if (!addingToServer) {
      const intl2 = util.intl;
      stringResult = intl2.string(tmp8(4462).llZUpk);
    }
    obj.subLabel = stringResult;
    obj.value = "public" === value;
    let tmp10 = !canChange;
    if (canChange) {
      tmp10 = tmp;
    }
    const obj2 = { hasIcons: false, children: null };
    obj.disabled = tmp10;
    obj.onValueChange = function onValueChange(arg0) {
      let str = "collaborators";
      if (arg0) {
        str = "public";
      }
      return _undefined(str);
    };
    obj2.children = jsx(TableSwitchRow.TableSwitchRow, {
      label: intl.string(ZwhEmP),
      subLabel: null,
      value: null,
      disabled: null,
      onValueChange: null,
    });
    tmp3Result = jsx(TableRowGroup.TableRowGroup, { hasIcons: false, children: null });
  }
  return tmp3Result;
}
