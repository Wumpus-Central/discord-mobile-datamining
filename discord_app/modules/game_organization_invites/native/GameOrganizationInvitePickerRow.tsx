// === Module 12132: GameOrganizationInvitePickerRow ===

// Module 12132 (GameOrganizationInvitePickerRow)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import _modDef2681 from "module_2681" /* 2681 */;
import useToken from "useToken" /* 5716 */;
import Stack_Stack from "Stack/Stack" /* 5724 */;
import Text_Text from "Text/Text" /* 5725 */;
import GroupIcon from "GroupIcon" /* 6774 */;
import TableRow from "TableRow" /* 6817 */;
import InviteButtonDefault from "InviteButton" /* 10740 */;
import getGameOrganizationInviteSendStateKey from "getGameOrganizationInviteSendStateKey" /* 12133 */;
import GameOrganizationIconDefault from "GameOrganizationIcon" /* 12134 */;
import noop from "module_19" /* 19 */;

const getGameOrganizationInviteSendStateKeyDefault = getGameOrganizationInviteSendStateKey;

require = fn;
let closure_4 = fn(10738).useInstantInviteSendStates;
const InviteSendStates = fn(5836).InviteSendStates;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationInvitePickerRow.tsx");

export default noop.memo(function GameOrganizationInvitePickerRow(organization) {
  organization = organization.organization;
  ({ userId: importDefault, onInvite } = organization);
  const tmp3 = getGameOrganizationInviteSendStateKeyDefault;
  closure_3 = tmp3(getGameOrganizationInviteSendStateKey.toLinkedGameOrganization(organization));
  const tmp5 = closure_4((arg0) => {
    let tmp2;
    if (arg0[closure_3] != null) {
      tmp2 = tmp[importDefault];
    }
    if (tmp2 == null) {
      tmp2 = null;
    }
    return tmp2;
  });
  items = [onInvite, organization];
  const callback = noop.useCallback(() => onInvite(organization), items);
  ({ memberCount, maxMembers } = organization);
  const token = useToken.useToken(nativeDefault.modules.mobile.TABLE_ROW_ICON_SIZE);
  const obj3 = { icon: timestampProducer(GameOrganizationIconDefault, { iconUrl: organization.iconUrl, size: token, fallback: "guild" }), label: organization.name, subLabel: null, trailing: null, onPress: null, disabled: null };
  let tmp9;
  if (null != memberCount) {
    if (null != maxMembers) {
      const obj5 = { direction: "horizontal", spacing: nativeDefault.space.PX_4, align: "center", children: null };
      const obj6 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
      const items1 = [timestampProducer(GroupIcon.GroupIcon, obj6), ];
      const obj7 = { variant: "body-xs/medium", color: "text-muted", children: null };
      const intl = util.intl;
      const obj8 = { count: memberCount, max: maxMembers };
      obj7.children = intl.formatToPlainString(_modDef2681.VuENGl, obj8);
      items1[1] = timestampProducer(Text_Text.Text, obj7);
      obj5.children = items1;
      tmp9 = metroImportDefault(Stack_Stack.Stack, obj5);
    }
  }
  obj3.subLabel = tmp9;
  obj3.trailing = timestampProducer(InviteButtonDefault, { sendState: tmp5, onPressSend: callback });
  obj3.onPress = callback;
  obj3.disabled = tmp5 === InviteSendStates.SENDING || tmp5 === InviteSendStates.SENT;
  return timestampProducer(TableRow.TableRow, obj3);
});