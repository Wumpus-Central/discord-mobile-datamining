// === Module 12192: GameOrganizationInvitePickerRow ===

// Module 12192 (GameOrganizationInvitePickerRow)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import _modDef2685 from "module_2685" /* 2685 */;
import useToken from "useToken" /* 5753 */;
import Stack_Stack from "Stack/Stack" /* 5761 */;
import Text_Text from "Text/Text" /* 5762 */;
import GroupIcon from "GroupIcon" /* 6813 */;
import TableRow from "TableRow" /* 6856 */;
import InviteButtonDefault from "InviteButton" /* 10785 */;
import getGameOrganizationInviteSendStateKey from "getGameOrganizationInviteSendStateKey" /* 12193 */;
import GameOrganizationIconDefault from "GameOrganizationIcon" /* 12194 */;
import noop from "module_19" /* 19 */;

const getGameOrganizationInviteSendStateKeyDefault = getGameOrganizationInviteSendStateKey;

require = fn;
let closure_4 = fn(10783).useInstantInviteSendStates;
const InviteSendStates = fn(5873).InviteSendStates;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organization_invites/native/GameOrganizationInvitePickerRow.tsx");

export default noop.memo(function GameOrganizationInvitePickerRow(organization) {
  organization = organization.organization;
  ({ userId: importDefault, onInvite } = organization);
  closure_4 = undefined;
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
  closure_4 = tmp6;
  items = [tmp5 === InviteSendStates.SENDING || tmp5 === InviteSendStates.SENT, onInvite, organization];
  const callback = noop.useCallback(() => {
    if (!closure_4) {
      onInvite(organization);
    }
  }, items);
  ({ memberCount, maxMembers } = organization);
  const token = useToken.useToken(nativeDefault.modules.mobile.TABLE_ROW_ICON_SIZE);
  const obj2 = { icon: timestampProducer(GameOrganizationIconDefault, { iconUrl: organization.iconUrl, size: token, fallback: "guild" }), label: organization.name, subLabel: null, trailing: null, onPress: null, disabled: null, accessibilityState: null };
  let tmp10;
  if (null != memberCount) {
    if (null != maxMembers) {
      const obj4 = { direction: "horizontal", spacing: nativeDefault.space.PX_4, align: "center", children: null };
      const obj5 = { size: "xs", color: nativeDefault.colors.ICON_MUTED };
      const items1 = [timestampProducer(GroupIcon.GroupIcon, obj5), ];
      const obj6 = { variant: "body-xs/medium", color: "text-muted", children: null };
      const intl = util.intl;
      const obj7 = { count: memberCount, max: maxMembers };
      obj6.children = intl.formatToPlainString(_modDef2685.VuENGl, obj7);
      items1[1] = timestampProducer(Text_Text.Text, obj6);
      obj4.children = items1;
      tmp10 = metroImportDefault(Stack_Stack.Stack, obj4);
    }
  }
  obj2.subLabel = tmp10;
  obj2.trailing = timestampProducer(InviteButtonDefault, { sendState: tmp5, onPressSend: callback });
  obj2.onPress = callback;
  obj2.accessibilityState = { disabled: tmp5 === InviteSendStates.SENDING || tmp5 === InviteSendStates.SENT };
  return timestampProducer(TableRow.TableRow, obj2);
});