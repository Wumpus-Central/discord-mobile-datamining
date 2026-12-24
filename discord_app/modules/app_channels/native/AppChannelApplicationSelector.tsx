// discord_app/modules/app_channels/native/AppChannelApplicationSelector.tsx
import asyncRequireImpl from "../../../../_runtime/02128_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import AppChannelApplicationActionSheet from "AppChannelApplicationActionSheet.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/app_channels/native/AppChannelApplicationSelector.tsx");

export default function AppChannelApplicationSelector(description) {
  let APP_CHANNEL = description.surface;
  if (APP_CHANNEL === undefined) {
    APP_CHANNEL = APP_CHANNEL(guildId[2]).EmbeddedSurfaceType.APP_CHANNEL;
  }
  let label = description.label;
  if (label === undefined) {
    const intl = APP_CHANNEL(guildId[3]).intl;
    label = intl.string(APP_CHANNEL(guildId[3]).t.oYTLIL);
  }
  guildId = description.guildId;
  const channelId = description.channelId;
  const selectedApplicationId = description.selectedApplicationId;
  ({ onChange: closure_5, disabled } = description);
  const tmp7 = APP_CHANNEL === APP_CHANNEL(guildId[2]).EmbeddedSurfaceType.VOICE_CHANNEL;
  closure_6 = tmp7;
  const appChannelApplicationOptions = APP_CHANNEL(guildId[4]).useAppChannelApplicationOptions(
    guildId,
    channelId,
    selectedApplicationId,
    APP_CHANNEL,
    disabled,
  );
  ({ selectedApplication, hasNoApplications } = appChannelApplicationOptions);
  let tmp9 = true !== disabled;
  if (tmp9) {
    let tmp10 = tmp7;
    if (!tmp7) {
      tmp10 = !hasNoApplications;
    }
    tmp9 = tmp10;
  }
  if (null != selectedApplication) {
    let name = selectedApplication.name;
  } else {
    const intl2 = tmp5(tmp6[3]).intl;
    const string = intl2.string;
    if (tmp7) {
      name = string(label(tmp6[5]).KEB4Rm);
    } else {
      const t = tmp5(tmp6[3]).t;
      if (hasNoApplications) {
        name = string(t.MlQm3T);
      } else {
        name = string(t.F2FMFR);
      }
    }
  }
  let obj2 = { title: label, description: description.description, hasIcons: null, children: null };
  let tmp13 = !tmp7;
  if (tmp7) {
    tmp13 = null != selectedApplication;
  }
  obj2.hasIcons = tmp13;
  const obj3 = {
    label: name,
    accessibilityLabel: "" + label + " " + name,
    icon: null,
    onPress: null,
    arrow: null,
    disabled: null,
  };
  let tmp12Result = null;
  if (null != selectedApplication) {
    const obj4 = { application: selectedApplication };
    tmp12Result = tmp12(label(tmp6[8]), obj4);
  }
  obj3.icon = tmp12Result;
  let handlePress;
  if (tmp9) {
    handlePress = function handlePress() {
      const obj = ActionSheetActionCreatorsDefault;
      const obj2 = {
        surface: APP_CHANNEL,
        label: null,
        guildId: null,
        channelId: null,
        selectedApplicationId: null,
        onChange: null,
      };
      let tmp2;
      if (closure_6) {
        tmp2 = label;
      }
      obj2.label = tmp2;
      obj2.guildId = guildId;
      obj2.channelId = channelId;
      obj2.selectedApplicationId = selectedApplicationId;
      obj2.onChange = onChange;
      obj.openLazy(
        asyncRequireImpl(9413, dependencyMap.paths),
        AppChannelApplicationActionSheet.APP_CHANNEL_APPLICATION_ACTION_SHEET_KEY,
        obj2,
      );
    };
  }
  obj3.onPress = handlePress;
  obj3.arrow = tmp9;
  obj3.disabled = !tmp9;
  obj2.children = channelId(APP_CHANNEL(guildId[7]).TableRow, obj3);
  return channelId(APP_CHANNEL(guildId[6]).TableRowGroup, obj2);
}
