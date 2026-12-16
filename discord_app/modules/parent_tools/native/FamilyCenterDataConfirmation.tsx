// discord_app/modules/parent_tools/native/FamilyCenterDataConfirmation.tsx
import util from "../../../intl/index.native.tsx";
import _modDef2889 from "../FamilyCenter.messages.js";
import Stack_Stack from "../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import UserPlusIcon from "../../../design/components/Icon/native/redesign/generated/UserPlusIcon.tsx";
import ClockIcon from "../../../design/components/Icon/native/redesign/generated/ClockIcon.tsx";
import ForumIcon from "../../../design/components/Icon/native/redesign/generated/ForumIcon.tsx";
import TableRow from "../../../design/components/TableRow/native/TableRow.native.tsx";
import XSmallIcon from "../../../design/components/Icon/native/redesign/generated/XSmallIcon.tsx";
import TableRowGroup from "../../../design/components/TableRow/native/TableRowGroup.native.tsx";
import CreditCardIcon from "../../../design/components/Icon/native/redesign/generated/CreditCardIcon.tsx";
import useSubscriptionParentalConsentEnabledDefault from "../hooks/useSubscriptionParentalConsentEnabled.tsx";
import SettingsIcon from "../../../design/components/Icon/native/redesign/generated/SettingsIcon.tsx";
import ServerIcon from "../../../design/components/Icon/native/redesign/generated/ServerIcon.tsx";
import FlagIcon from "../../../design/components/Icon/native/redesign/generated/FlagIcon.tsx";
import useAgeSpecificText from "../hooks/useAgeSpecificText.tsx";
import PhoneIcon from "../../../design/components/Icon/native/redesign/generated/PhoneIcon.tsx";
import GiftIcon from "../../../design/components/Icon/native/redesign/generated/GiftIcon.tsx";
import PiggyBankIcon from "../../../design/components/Icon/native/redesign/generated/PiggyBankIcon.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
function RowGroup(children) {
  const rows = children.rows;
  let obj = { spacing: 8, children: null };
  items = [
    React3(Text_Text.Text, {
      accessibilityRole: "header",
      variant: "body-sm/semibold",
      color: "text-muted",
      children: children.title,
    }),
    React3(TableRowGroup.TableRowGroup, {
      hasIcons: true,
      children: rows.map((header) => {
        header = header.header;
        ({ description, IconComponent, negative } = header);
        const obj = { label: header, subLabel: description, icon: null };
        let str = "default";
        if (true === negative) {
          str = "text-status-dnd";
        }
        obj.icon = closure_1_3(TableRow.TableRow.Icon, { variant: str, IconComponent });
        return closure_1_3(TableRow.TableRow, obj, header);
      }),
    }),
  ];
  obj.children = items;
  return React4(Stack_Stack.Stack, obj);
}
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/parent_tools/native/FamilyCenterDataConfirmation.tsx");

export default function FamilyCenterDataConfirmation() {
  const tmp3 = useSubscriptionParentalConsentEnabledDefault();
  const intl = util.intl;
  const intl2 = util.intl;
  const stringResult = intl.string(_modDef2889.CI1Env);
  const intl3 = util.intl;
  const stringResult1 = intl2.string(_modDef2889["ksze+o"]);
  const stringResult2 = intl3.string(_modDef2889["n73g+V"]);
  const intl4 = util.intl;
  const obj = useAgeSpecificText;
  const intl5 = util.intl;
  const ageSpecificText = obj.useAgeSpecificText(intl4.string(_modDef2889["5x3taM"]), intl5.string(_modDef2889.WZwGFX));
  const stringResult3 = intl4.string(_modDef2889["5x3taM"]);
  const intl6 = util.intl;
  const obj2 = useAgeSpecificText;
  const intl7 = util.intl;
  const ageSpecificText1 = obj2.useAgeSpecificText(intl6.string(_modDef2889.FcKkcr), intl7.string(_modDef2889.PQtDFk));
  const stringResult4 = intl6.string(_modDef2889.FcKkcr);
  const intl8 = util.intl;
  const obj3 = useAgeSpecificText;
  const intl9 = util.intl;
  const ageSpecificText2 = obj3.useAgeSpecificText(
    intl8.string(_modDef2889["dES/2r"]),
    intl9.string(_modDef2889.ep6mdN),
  );
  const stringResult5 = intl8.string(_modDef2889["dES/2r"]);
  const intl10 = util.intl;
  const tmp14 = _modDef2889;
  const obj4 = useAgeSpecificText;
  const intl11 = util.intl;
  const tmpResult = _modDef2889;
  const ageSpecificText3 = obj4.useAgeSpecificText(
    intl10.string(tmp3 ? tmp14.kV1E48 : tmp14.GWPcQg),
    intl11.string(tmp3 ? tmpResult["2JzvO4"] : tmpResult.yFnKIg),
  );
  const stringResult6 = intl10.string(tmp3 ? tmp14.kV1E48 : tmp14.GWPcQg);
  const intl12 = util.intl;
  const tmp4Result = useAgeSpecificText;
  const intl13 = util.intl;
  const ageSpecificText4 = tmp4Result.useAgeSpecificText(
    intl12.string(_modDef2889["30+sih"]),
    intl13.string(_modDef2889["0cuLn1"]),
  );
  const stringResult7 = intl12.string(_modDef2889["30+sih"]);
  const intl14 = util.intl;
  const tmp4Result7 = useAgeSpecificText;
  const intl15 = util.intl;
  const ageSpecificText5 = tmp4Result7.useAgeSpecificText(
    intl14.string(_modDef2889.tHTyRh),
    intl15.string(_modDef2889.TeNlMb),
  );
  const stringResult8 = intl14.string(_modDef2889.tHTyRh);
  const intl16 = util.intl;
  const tmp4Result8 = useAgeSpecificText;
  const intl17 = util.intl;
  const ageSpecificText6 = tmp4Result8.useAgeSpecificText(
    intl16.string(_modDef2889.PfveQ6),
    intl17.string(_modDef2889["f7ofm/"]),
  );
  const stringResult9 = intl16.string(_modDef2889.PfveQ6);
  const intl18 = util.intl;
  const tmp4Result9 = useAgeSpecificText;
  const intl19 = util.intl;
  const ageSpecificText7 = tmp4Result9.useAgeSpecificText(
    intl18.string(_modDef2889.MKeCj3),
    intl19.string(_modDef2889.HdcGGl),
  );
  const stringResult10 = intl18.string(_modDef2889.MKeCj3);
  const intl20 = util.intl;
  const tmp4Result10 = useAgeSpecificText;
  const intl21 = util.intl;
  const ageSpecificText8 = tmp4Result10.useAgeSpecificText(
    intl20.string(_modDef2889.wZejZr),
    intl21.string(_modDef2889.tdgcf1),
  );
  const stringResult11 = intl20.string(_modDef2889.wZejZr);
  const intl22 = util.intl;
  const tmp4Result11 = useAgeSpecificText;
  const intl23 = util.intl;
  const ageSpecificText9 = tmp4Result11.useAgeSpecificText(
    intl22.string(_modDef2889.ASf7XN),
    intl23.string(_modDef2889["82y87X"]),
  );
  const stringResult12 = intl22.string(_modDef2889.ASf7XN);
  const intl24 = util.intl;
  const tmp4Result12 = useAgeSpecificText;
  const intl25 = util.intl;
  const obj5 = { header: null, description: null, IconComponent: null };
  const ageSpecificText10 = tmp4Result12.useAgeSpecificText(
    intl24.string(_modDef2889["0QDVFN"]),
    intl25.string(_modDef2889["1xBHHV"]),
  );
  const intl26 = util.intl;
  obj5.header = intl26.string(_modDef2889["/zMYZX"]);
  obj5.description = ageSpecificText;
  obj5.IconComponent = UserPlusIcon.UserPlusIcon;
  items = [obj5, , , , , ,];
  const obj6 = { header: null, description: null, IconComponent: null };
  const intl27 = util.intl;
  obj6.header = intl27.string(_modDef2889["44NEx6"]);
  obj6.description = ageSpecificText1;
  obj6.IconComponent = ServerIcon.ServerIcon;
  items[1] = obj6;
  const obj7 = { header: null, description: null, IconComponent: null };
  const intl28 = util.intl;
  obj7.header = intl28.string(_modDef2889["Z3G+8h"]);
  const intl29 = util.intl;
  obj7.description = intl29.string(_modDef2889.KBgArX);
  obj7.IconComponent = ForumIcon.ForumIcon;
  items[2] = obj7;
  const obj8 = { header: null, description: null, IconComponent: null };
  const intl30 = util.intl;
  obj8.header = intl30.string(_modDef2889.GNs2ZH);
  const intl31 = util.intl;
  obj8.description = intl31.string(_modDef2889.Ief2xc);
  obj8.IconComponent = PhoneIcon.PhoneIcon;
  items[3] = obj8;
  const obj9 = { header: null, description: null, IconComponent: null };
  const intl32 = util.intl;
  obj9.header = intl32.string(_modDef2889.PjM3r5);
  obj9.description = ageSpecificText2;
  obj9.IconComponent = CreditCardIcon.CreditCardIcon;
  items[4] = obj9;
  const obj10 = { header: null, description: null, IconComponent: null };
  const intl33 = util.intl;
  obj10.header = intl33.string(_modDef2889.Fv3n8L);
  obj10.description = ageSpecificText3;
  obj10.IconComponent = GiftIcon.GiftIcon;
  items[5] = obj10;
  const stringResult13 = intl24.string(_modDef2889["0QDVFN"]);
  items[6] = { header: ageSpecificText4, description: ageSpecificText5, IconComponent: FlagIcon.FlagIcon };
  const obj12 = { header: null, description: null, IconComponent: null };
  const intl34 = util.intl;
  obj12.header = intl34.string(_modDef2889.kyT6pZ);
  obj12.description = ageSpecificText6;
  obj12.IconComponent = ClockIcon.ClockIcon;
  const items1 = [obj12, ,];
  const obj13 = { header: null, description: null, IconComponent: null };
  const intl35 = util.intl;
  obj13.header = intl35.string(_modDef2889["52ld7c"]);
  obj13.description = ageSpecificText7;
  obj13.IconComponent = PiggyBankIcon.PiggyBankIcon;
  items1[1] = obj13;
  const obj14 = { header: null, description: null, IconComponent: null };
  const intl36 = util.intl;
  obj14.header = intl36.string(_modDef2889.UCuHM8);
  obj14.description = ageSpecificText8;
  obj14.IconComponent = SettingsIcon.SettingsIcon;
  items1[2] = obj14;
  const obj15 = { spacing: 24, children: null };
  const items2 = [
    React3(RowGroup, { title: stringResult, rows: items }),
    React3(RowGroup, { title: stringResult1, rows: items1 }),
  ];
  const obj16 = { title: stringResult2, rows: null };
  const obj11 = { header: ageSpecificText4, description: ageSpecificText5, IconComponent: FlagIcon.FlagIcon };
  const items3 = [
    { header: ageSpecificText9, description: ageSpecificText10, IconComponent: XSmallIcon.XSmallIcon, negative: true },
  ];
  obj16.rows = items3;
  items2[2] = React3(RowGroup, obj16);
  obj15.children = items2;
  return React4(Stack_Stack.Stack, obj15);
}
