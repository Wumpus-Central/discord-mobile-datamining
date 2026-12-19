// discord_app/modules/instant_invite/native/components/InstantInviteQRCodeActionSheet.tsx
import DispatcherDefault from "../../../../Dispatcher.tsx";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import GuildIconDefault from "../../../guild/native/GuildIcon.tsx";
import useMeasuredLayoutDefault from "../../../screen/native/useMeasuredLayout.tsx";
import StackOrSideBySideDefault from "../../../screen/native/StackOrSideBySide.tsx";
import components_native_QRCodeDefault from "../../../../components_native/QRCode.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../../stores/GuildStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";

const require = fn;
const View = fn(17).View;
const Constants = fn(1071);
({ InstantInviteSources: metroImportDefault, RelationshipTypes: closure_8 } = Constants);
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const PX_8 = nativeDefault.space.PX_8;
const createStyles = fn(5299);
let obj2 = {
  container: {
    padding: nativeDefault.space.PX_12,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: nativeDefault.space.PX_24,
  },
  codeColumn: { flex: 1, alignSelf: "stretch", alignItems: "center", justifyContent: "center" },
  description: { flex: 1 },
  iconContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
  },
  icon: null,
  code: null,
};
let obj3 = {
  padding: nativeDefault.space.PX_12,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: nativeDefault.space.PX_24,
};
obj2.icon = {
  padding: nativeDefault.space.PX_4,
  borderRadius: nativeDefault.radii.lg + nativeDefault.space.PX_4,
  backgroundColor: nativeDefault.colors.WHITE,
};
obj2.code = { alignSelf: "center", padding: PX_8 };
let closure_12 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/instant_invite/native/components/InstantInviteQRCodeActionSheet.tsx",
);

export default function InstantInviteQRCodeActionSheet(location) {
  const tmp = closure_12();
  if (location.location === constants.ADD_FRIENDS_MODAL) {
    const intl2 = presentFriendRequestAcceptedToast(1114).intl;
    let stringResult = intl2.string(presentFriendRequestAcceptedToast(1114).t.VUNqoc);
    let tmp6 = presentFriendRequestAcceptedToast;
  } else {
    const intl = presentFriendRequestAcceptedToast(1114).intl;
    stringResult = intl.string(presentFriendRequestAcceptedToast(1114).t.DqE26p);
    tmp6 = presentFriendRequestAcceptedToast;
  }
  ({ channel, location: _location } = location);
  items = [UserStore];
  const stateFromStores = tmp6(504).useStateFromStores(items, () => currentUser.getCurrentUser());
  if (null != channel) {
    const guild = GuildStore.getGuild(channel.guild_id);
    if (null != guild) {
      const obj = { visible: null, plainText: null };
      const intl5 = tmp6(1114).intl;
      const obj2 = { name: guild.name };
      obj.visible = intl5.format(tmp6(1114).t.VK3zyF, obj2);
      const intl6 = tmp6(1114).intl;
      const obj3 = { name: guild.name };
      obj.plainText = intl6.formatToPlainString(tmp6(1114).t.VK3zyF, obj3);
      let tmp12 = obj;
    }
    const channel2 = location.channel;
    let tmp13 = null;
    if (null != channel2) {
      tmp13 = null;
      if (null != GuildStore.getGuild(channel2.guild_id)) {
        const obj4 = { guild: GuildStore.getGuild(channel2.guild_id), size: tmp6(6775).GuildIconSizes.LARGE };
        tmp13 = closure_9(GuildIconDefault, obj4);
      }
    }
    const tmp18 = useMeasuredLayoutDefault();
    const width = tmp18.width;
    let num2 = 240;
    ({ ref, onLayout } = tmp18);
    if (null != width) {
      num2 = tmp6(12).clamp(width - 2 * PX_8, 0, 240);
      const tmp6Result2 = tmp6(12);
    }
    presentFriendRequestAcceptedToast = tmp6(6017).presentFriendRequestAcceptedToast;
    const items1 = [presentFriendRequestAcceptedToast];
    const effect = noop.useEffect(() => {
      function handleRelationshipAdd(relationship) {
        relationship = relationship.relationship;
        if (relationship.type === constants.FRIEND) {
          handleRelationshipAdd(relationship.user);
        }
      }
      const subscription = DispatcherDefault.subscribe("RELATIONSHIP_ADD", handleRelationshipAdd);
      return () => {
        DispatcherDefault.unsubscribe("RELATIONSHIP_ADD", handleRelationshipAdd);
      };
    }, items1);
    const obj5 = { header: null, children: null };
    const obj6 = { title: stringResult };
    obj5.header = closure_9(tmp6(7719).BottomSheetTitleHeader, obj6);
    const obj7 = { style: tmp.container, children: null };
    const obj9 = { ref, onLayout, style: tmp.codeColumn, children: null };
    const obj10 = { text: location.link, size: num2, style: tmp.code, accessibilityLabel: null };
    let plainText;
    const tmp17Result = StackOrSideBySideDefault;
    if (tmp12 != null) {
      plainText = tmp12.plainText;
    }
    obj10.accessibilityLabel = plainText;
    const items2 = [closure_9(components_native_QRCodeDefault, obj10)];
    let tmp22Result = null != tmp13;
    if (tmp22Result) {
      const obj11 = { style: tmp.iconContainer, children: null };
      const obj12 = { style: tmp.icon, children: tmp13 };
      obj11.children = closure_9(View, obj12);
      tmp22Result = closure_9(View, obj11);
    }
    const obj13 = { children: null };
    items2[1] = tmp22Result;
    obj13.children = items2;
    obj9.children = closure_10(View, obj13);
    const items3 = [closure_9(View, obj9)];
    let tmp22Result2 = null != tmp12;
    if (tmp22Result2) {
      const obj14 = { variant: "body-md/normal", style: tmp.description, children: tmp12.visible };
      tmp22Result2 = closure_9(tmp6(5827).Text, obj14);
    }
    items3[1] = tmp22Result2;
    obj7.children = items3;
    obj5.children = closure_10(tmp17Result, obj7);
    return closure_9(tmp6(7776).ActionSheet, obj5);
  }
  tmp12 = null;
  if (_location === constants.ADD_FRIENDS_MODAL) {
    tmp12 = null;
    if (null != stateFromStores) {
      const obj15 = { visible: null, plainText: null };
      const intl3 = tmp6(1114).intl;
      const obj16 = { name: stateFromStores.username };
      obj15.visible = intl3.format(tmp6(1114).t.zDGAfl, obj16);
      const intl4 = tmp6(1114).intl;
      const obj17 = { name: stateFromStores.username };
      obj15.plainText = intl4.formatToPlainString(tmp6(1114).t.zDGAfl, obj17);
      tmp12 = obj15;
    }
  }
  const tmp6Result = tmp6(504);
}
