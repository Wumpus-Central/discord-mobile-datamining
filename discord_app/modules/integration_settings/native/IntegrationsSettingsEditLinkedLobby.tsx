// discord_app/modules/integration_settings/native/IntegrationsSettingsEditLinkedLobby.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import showUserProfileActionSheetDefault from "../../user_profile/native/showUserProfileActionSheet.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
function renderStrong(children, arg1) {
  return timestampProducer(Text_Text.Text, { variant: "body-sm/semibold", color: "text-default", children }, arg1);
}
const View = fn(17).View;
const jsxProd = fn(21);
({ jsx: closure_6, Fragment: metroImportDefault, jsxs: closure_8 } = jsxProd);
const createStyles = fn(5398);
let obj2 = {
  screenContainer: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWER },
  header: { alignItems: "center", marginTop: 8, marginBottom: 32, gap: 12 },
  divider: null,
};
let size = { height: 1, width: 48, backgroundColor: nativeDefault.colors.BORDER_STRONG };
obj2.divider = size;
let closure_9 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting(
  "modules/integration_settings/native/IntegrationsSettingsEditLinkedLobby.tsx",
);

export default function EditLinkedLobby(channel) {
  channel = channel.channel;
  const numScreensToPop = channel.numScreensToPop;
  let navigation;
  let linked_at;
  let stateFromStores;
  let callback1;
  let stringResult = navigation;
  const token = channel(navigation[7]).useToken(numScreensToPop(navigation[5]).modules.mobile.TABLE_ROW_PADDING);
  const tmp5 = closure_9();
  let obj = channel(navigation[7]);
  navigation = channel(navigation[8]).useNavigation();
  let obj2 = channel(navigation[8]);
  const analyticsLocations = numScreensToPop(navigation[9])(
    numScreensToPop(navigation[10]).EDIT_CHANNEL_SYNCING,
  ).analyticsLocations;
  const tmp7 = numScreensToPop(navigation[9]);
  let linkedLobby = channel.linkedLobby;
  application_id = undefined;
  if (linkedLobby != null) {
    application_id = linkedLobby.application_id;
  }
  const getOrFetchApplication = channel(navigation[11]).useGetOrFetchApplication(application_id);
  const tmp10 = numScreensToPop(stringResult[12])(channel, true);
  const linkedLobby2 = channel.linkedLobby;
  if (linkedLobby2 != null) {
    const lobby_name = linkedLobby2.lobby_name;
  }
  let tmp19Result = tmp3(stringResult[13])(channel);
  const linkedLobby3 = channel.linkedLobby;
  linked_at = undefined;
  if (linkedLobby3 != null) {
    linked_at = linkedLobby3.linked_at;
  }
  const obj3 = channel(navigation[11]);
  items = [stateFromStores];
  stateFromStores = channel(stringResult[14]).useStateFromStores(items, () => {
    const linkedLobby = channel.linkedLobby;
    let linked_by;
    if (linkedLobby != null) {
      linked_by = linkedLobby.linked_by;
    }
    return UserStore.getUser(linked_by);
  });
  const items1 = [navigation, numScreensToPop];
  const callback = analyticsLocations.useCallback(() => {
    navigation.pop(numScreensToPop);
  }, items1);
  let str;
  const tmpResult = channel(stringResult[14]);
  if (getOrFetchApplication != null) {
    str = getOrFetchApplication.name;
  }
  if (str == null) {
    str = "";
  }
  const items2 = [stateFromStores, analyticsLocations, channel.id];
  const tmp3Result = numScreensToPop(stringResult[15]);
  callback1 = obj5.useCallback(() => {
    if (null != stateFromStores) {
      const obj = { userId: tmp.id, channelId: channel.id, sourceAnalyticsLocations: analyticsLocations };
      showUserProfileActionSheetDefault(obj);
    }
  }, items2);
  const items3 = [linked_at, stateFromStores, callback1];
  const memo = obj5.useMemo(() => {
    if (null == linked_at) {
      return null;
    } else {
      const _Date = Date;
      const date = new Date(linked_at);
      if (null != stateFromStores) {
        const intl2 = util.intl;
        const obj2 = {
          username: tmp17.username,
          usernameHook(children, arg1) {
            return callback1(
              channel(navigation[6]).Text,
              { onPress, variant: "body-sm/semibold", color: "text-strong", children },
              arg1,
            );
          },
          linkedAtDate: date,
        };
        let formatResult = intl2.format(util.t.uV2AkA, obj2);
      } else {
        const intl = util.intl;
        const obj = { linkedAtDate: date };
        formatResult = intl.formatToPlainString(util.t.EyygeM, obj);
      }
      return formatResult;
    }
  }, items3);
  if (null == getOrFetchApplication) {
    return null;
  } else {
    const obj4 = { style: tmp5.screenContainer, contentContainerStyle: { paddingTop: 16 }, children: null };
    let obj6 = { spacing: tmp3(stringResult[5]).space.PX_24, style: null, children: null };
    const obj7 = { paddingHorizontal: token };
    obj6.style = obj7;
    const obj8 = { style: tmp5.header, children: null };
    const obj9 = { source: null, size: null };
    ({ id: obj12.id, icon: obj12.icon } = getOrFetchApplication);
    obj9.source = tmp3(stringResult[21]).getApplicationIconSource({ id: null, icon: null });
    obj9.size = tmp(stringResult[20]).AvatarSizes.XXLARGE;
    const items4 = [callback1(tmp(stringResult[20]).Avatar, obj9), ,];
    const obj11 = {
      variant: "body-md/medium",
      color: "mobile-text-heading-primary",
      children: getOrFetchApplication.name,
    };
    items4[1] = callback1(tmp(stringResult[6]).Text, obj11);
    let tmp20Result = null != memo;
    if (tmp20Result) {
      const obj13 = { children: null };
      const obj14 = { style: tmp5.divider };
      const items5 = [tmp19(tmp21, obj14)];
      const obj15 = { variant: "body-sm/medium", color: "text-subtle", children: memo };
      items5[1] = tmp19(tmp(stringResult[6]).Text, obj15);
      obj13.children = items5;
      tmp20Result = closure_8(closure_7, obj13);
    }
    items4[2] = tmp20Result;
    obj8.children = items4;
    const items6 = [closure_8(linked_at, obj8), , ,];
    let TableRowGroup = tmp(stringResult[6]).Text;
    if (null != lobby_name) {
      let intl2 = tmp(stringResult[17]).intl;
      const obj16 = { channelName: tmp10, chatName: lobby_name, channelHook: renderStrong, chatHook: renderStrong };
      let formatResult = intl2.format(tmp(stringResult[17]).t.enMskr, obj16);
    } else {
      let intl = tmp(stringResult[17]).intl;
      const obj17 = { channelName: tmp10 };
      formatResult = intl.format(tmp(stringResult[17]).t.DA9v5F, obj17);
    }
    const obj18 = { variant: "body-sm/normal", color: "text-default", children: formatResult };
    items6[1] = callback1(TableRowGroup, obj18);
    const obj19 = { variant: "body-sm/normal", color: "text-default", children: tmp19Result };
    items6[2] = callback1(tmp(stringResult[6]).Text, obj19);
    TableRowGroup = tmp(stringResult[22]).TableRowGroup;
    const obj20 = { hasIcons: false, children: null };
    const obj21 = { label: null, variant: "danger", onPress: null };
    const intl3 = tmp(stringResult[17]).intl;
    stringResult = intl3.string(tmp(stringResult[17]).t["W+b0pu"]);
    obj21.label = stringResult;
    obj21.onPress = tmp3ResultResult;
    tmp19Result = tmp19(tmp(stringResult[23]).TableRow, obj21);
    obj20.children = tmp19Result;
    items6[3] = callback1(TableRowGroup, obj20);
    obj6.children = items6;
    obj6 = closure_8(tmp(stringResult[19]).Stack, obj6);
    obj4.children = obj6;
    callback1(tmp(stringResult[18]).Form, obj4);
    const obj10 = { id: null, icon: null };
    const tmp3Result2 = tmp3(stringResult[21]);
  }
  tmp3ResultResult = numScreensToPop(stringResult[15])(channel.id, str, callback);
}
