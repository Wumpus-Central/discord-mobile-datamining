// discord_app/modules/game_invite_channels/native/CreateGameInvitePostModal.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import asyncRequireImpl from "../../../../_runtime/02127_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import useAnalyticsLocationsDefault from "../../app_analytics/useAnalyticsLocations.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../stores/ChannelStore.tsx";

require = fn;
function CreateGameInvitePostContent(parentChannel) {
  parentChannel = parentChannel.parentChannel;
  let tags;
  dependencyMap = undefined;
  let noMicTag;
  const tmp = closure_11();
  const insets = tags(7420)({ includeKeyboardHeight: true }).insets;
  let availableTags = parentChannel.availableTags;
  if (availableTags == null) {
    availableTags = [];
  }
  [tmp5, tmp6] = noMicTag(noop.useState(""), 2);
  const tmp7 = noMicTag(noop.useState([]), 2);
  tags = tmp7[0];
  dependencyMap = tmp7[1];
  items = [tags];
  const memo = noop.useMemo(() => new Set(first.map((id) => id.id)), items);
  const tmp4 = noMicTag(noop.useState(""), 2);
  const createGameInvitePost = parentChannel(14096).useCreateGameInvitePost({
    parentChannel,
    description: tmp5,
    appliedTagIds: memo,
    upload: NOOP_UPLOAD,
    onThreadCreated(channel) {
      parentChannel(onSave[14]).transitionToThread(channel);
      const obj = parentChannel(onSave[14]);
      const result = parentChannel(onSave[11]).closeCreateGameInvitePostModal();
    },
  });
  noMicTag = createGameInvitePost.noMicTag;
  const items1 = [noMicTag];
  ({ voiceChatEnabled, voiceToggleDisabled, hasTagRequiredError, isSlowmodeEnabled, submitting, canSubmit, submit } =
    createGameInvitePost);
  const items2 = [parentChannel, tags];
  const callback = noop.useCallback((arg0) => {
    closure_0 = arg0;
    if (null != noMicTag) {
      onSave((arr) => {
        const found = arr.filter((id) => id.id !== id.id);
        let tmp2 = found;
        if (!closure_0) {
          items = [];
          items[HermesBuiltin.arraySpread(found, 0)] = noMicTag;
          tmp2 = items;
        }
        return tmp2;
      });
    }
  }, items1);
  const obj3 = { style: null, children: null };
  const items3 = [tmp.container, { paddingTop: insets.top }];
  obj3.style = items3;
  const obj4 = { style: tmp.header, children: null };
  const callback1 = noop.useCallback(() => {
    const obj2 = { parentChannel, onSave, title: null, tags: null };
    const obj = ActionSheetActionCreatorsDefault;
    const intl = util.intl;
    obj2.title = intl.string(util.t.HPu3kq);
    obj2.tags = tags;
    obj.openLazy(asyncRequireImpl(11799, dependencyMap.paths), "ForumPostTagsActionSheet", obj2);
  }, items2);
  const obj5 = {
    style: tmp.closeButton,
    accessibilityRole: "button",
    accessibilityLabel: null,
    onPress: null,
    children: null,
  };
  let intl = parentChannel(1114).intl;
  obj5.accessibilityLabel = intl.string(parentChannel(1114).t.cpT0Cq);
  obj5.onPress = function onPress() {
    return parentChannel(onSave[11]).closeCreateGameInvitePostModal();
  };
  obj5.children = closure_8(parentChannel(7008).XSmallIcon, {});
  const items4 = [closure_8(parentChannel(6933).PressableOpacity, obj5)];
  const obj6 = { variant: "body-md/semibold", color: "mobile-text-heading-primary", children: null };
  const intl2 = parentChannel(1114).intl;
  obj6.children = intl2.string(tags(4370).tOsHsu);
  items4[1] = closure_8(parentChannel(5827).Text, obj6);
  obj4.children = items4;
  const items5 = [closure_9(View, obj4), ,];
  const obj7 = { style: tmp.body, children: null };
  const obj8 = { label: null, placeholder: null, value: null, onChange: null, maxLength: null, autoFocus: true };
  const intl3 = parentChannel(1114).intl;
  obj8.label = intl3.string(tags(4370)["/mEbGf"]);
  const intl4 = parentChannel(1114).intl;
  obj8.placeholder = intl4.string(tags(4370)["SU/IAE"]);
  obj8.value = tmp5;
  obj8.onChange = tmp6;
  obj8.maxLength = parentChannel(12793).GAME_INVITE_POST_MESSAGE_MAX_LENGTH;
  const items6 = [closure_8(parentChannel(7522).TextArea, obj8), ,];
  let tmp15Result = availableTags.length > 0;
  if (tmp15Result) {
    const obj9 = { label: null, subLabel: null, arrow: true, trailing: null, onPress: null };
    const intl5 = tmp9(1114).intl;
    obj9.label = intl5.string(tmp9(1114).t.KM6lRG);
    let joined;
    if (tags.length > 0) {
      const mapped = tags.map((name) => name.name);
      joined = mapped.join(", ");
    }
    obj9.subLabel = joined;
    const obj10 = { style: tmp.tagsTrailing, children: null };
    const obj11 = { variant: "body-md/medium", color: "text-muted", children: tags.length };
    obj10.children = closure_8(tmp9(5827).Text, obj11);
    obj9.trailing = closure_8(View, obj10);
    obj9.onPress = callback1;
    tmp15Result = closure_8(tmp9(6924).TableRow, obj9);
  }
  const obj12 = { hasIcons: false, children: null };
  const items7 = [tmp15Result];
  const obj13 = { label: null, subLabel: null, value: null, onValueChange: null, disabled: null };
  const intl6 = tmp9(1114).intl;
  obj13.label = intl6.string(tags(4370).Xd2NFi);
  const intl7 = tmp9(1114).intl;
  obj13.subLabel = intl7.string(tags(4370).G91SYQ);
  obj13.value = voiceChatEnabled;
  obj13.onValueChange = callback;
  obj13.disabled = voiceToggleDisabled;
  items7[1] = closure_8(parentChannel(7779).TableSwitchRow, obj13);
  obj12.children = items7;
  items6[1] = closure_9(parentChannel(7015).TableRowGroup, obj12);
  let tmp15Result3 = null;
  if (hasTagRequiredError) {
    const obj14 = { variant: "body-sm/medium", color: "text-feedback-critical", children: null };
    const intl8 = tmp9(1114).intl;
    obj14.children = intl8.string(tmp9(1114).t.xPfNQi);
    tmp15Result3 = closure_8(tmp9(5827).Text, obj14);
  }
  items6[2] = tmp15Result3;
  obj7.children = items6;
  items5[1] = closure_9(View, obj7);
  const obj15 = { style: null, children: null };
  const items8 = [tmp.footer, { marginBottom: insets.bottom }];
  obj15.style = items8;
  let tmp15Result4 = null;
  if (isSlowmodeEnabled) {
    const obj16 = { style: tmp.slowmodeRow, children: null };
    const obj17 = { channel: parentChannel, hasTypingText: false, slowmodeType: SlowmodeType.CreateThread };
    obj16.children = closure_8(tmp2(13305), obj17);
    tmp15Result4 = closure_8(View, obj16);
  }
  const obj18 = { children: null };
  const items9 = [tmp15Result4];
  const obj19 = {
    variant: "primary",
    size: "lg",
    grow: true,
    text: null,
    loading: null,
    disabled: null,
    onPress: null,
  };
  const intl9 = tmp9(1114).intl;
  obj19.text = intl9.string(parentChannel(1114).t.CumH4u);
  obj19.loading = submitting;
  obj19.disabled = !canSubmit;
  obj19.onPress = submit;
  items9[1] = closure_8(parentChannel(5841).Button, obj19);
  obj15.children = items9;
  obj18.children = closure_9(View, obj15);
  items5[2] = closure_8(parentChannel(7728).LayerScope, obj18);
  obj3.children = items5;
  return closure_9(View, obj3);
}
const View = fn(17).View;
const SlowmodeType = fn(10063).SlowmodeType;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
function NOOP_UPLOAD() {
  const error = new Error("Game invite posts do not support attachments");
  return Promise.reject(error);
}
const createStyles = fn(5299);
let obj2 = {
  container: { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW },
  header: null,
  closeButton: null,
  body: null,
  tagsTrailing: null,
  footer: null,
  slowmodeRow: null,
};
let obj3 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
obj2.header = {
  height: 44,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  borderBottomWidth: 1,
  borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
};
let obj4 = {
  height: 44,
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  borderBottomWidth: 1,
  borderBottomColor: nativeDefault.colors.BORDER_SUBTLE,
};
obj2.closeButton = { position: "absolute", left: nativeDefault.space.PX_16 };
let obj5 = { position: "absolute", left: nativeDefault.space.PX_16 };
obj2.body = { flex: 1, padding: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_16 };
obj2.tagsTrailing = { flexDirection: "row", alignItems: "center", gap: 4 };
let obj6 = { flex: 1, padding: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_16 };
obj2.footer = {
  borderTopWidth: 1,
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  padding: nativeDefault.space.PX_16,
};
let obj7 = {
  borderTopWidth: 1,
  borderTopColor: nativeDefault.colors.BORDER_SUBTLE,
  padding: nativeDefault.space.PX_16,
};
obj2.slowmodeRow = { alignSelf: "center", marginBottom: nativeDefault.space.PX_8 };
let closure_11 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/game_invite_channels/native/CreateGameInvitePostModal.tsx");

export default function CreateGameInvitePostModal(parentChannelId) {
  parentChannelId = parentChannelId.parentChannelId;
  items = [ChannelStore];
  const items1 = [parentChannelId];
  const stateFromStores = parentChannelId(504).useStateFromStores(
    items,
    () => ChannelStore.getChannel(parentChannelId),
    items1,
  );
  const obj = parentChannelId(504);
  const tmp2 = parentChannelId;
  parentChannelId(6958).useNavigatorBackPressHandler(() => {
    const result = parentChannelId(dependencyMap[11]).closeCreateGameInvitePostModal();
    return true;
  });
  let tmp4 = null;
  if (null != stateFromStores) {
    tmp4 = null;
    if (stateFromStores.isGameInvitesChannel()) {
      const obj2 = {
        value: useAnalyticsLocationsDefault(parentChannelId.analyticsLocations).analyticsLocations,
        children: null,
      };
      const obj4 = { parentChannel: stateFromStores };
      obj2.children = closure_8(CreateGameInvitePostContent, obj4);
      tmp4 = closure_8(tmp2(7734).AnalyticsLocationProvider, obj2);
    }
  }
  return tmp4;
}
