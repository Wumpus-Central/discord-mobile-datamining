// discord_app/modules/guild_onboarding_home/native/ResourcesRow.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import asyncRequireImpl from "../../../../_runtime/02127_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import GuildOnboardingHomeActionCreators from "../GuildOnboardingHomeActionCreators.tsx";
import useResourceChannelsDefault from "../useResourceChannels.tsx";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const ScrollView = fn(17).ScrollView;
let closure_4 = fn(19275).ONBOARDING_HOME_RESOURCES_SHEET_KEY;
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
const createStyles = fn(5327);
let obj2 = {
  container: { display: "flex", flexDirection: "row", paddingBottom: 8, marginBottom: 16 },
  channelItem: {
    display: "flex",
    justifyContent: "center",
    backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
    borderRadius: nativeDefault.radii.round,
    marginLeft: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
};
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_onboarding_home/native/ResourcesRow.tsx");

export default function ResourcesRow(guildId) {
  guildId = guildId.guildId;
  const tmp = closure_7();
  importDefault = tmp;
  const arr = useResourceChannelsDefault(guildId);
  let obj = { horizontal: true, style: tmp.container, children: null };
  const substr = arr.slice(0, 2);
  items = [
    substr.map((children) => {
      const channelId = children;
      const obj = {
        accessibilityRole: "button",
        style: channelItem.channelItem,
        onPress() {
          const homeResourceChannel = GuildOnboardingHomeActionCreators.selectHomeResourceChannel(
            guildId,
            channelId.channelId,
          );
        },
        children: closure_1_5(guildId(5855).Text, {
          variant: "body-md/medium",
          color: "text-default",
          children: children.title,
        }),
      };
      return closure_1_5(guildId(6961).PressableOpacity, obj, children.channelId);
    }),
  ];
  let tmp6 = null;
  if (tmp3) {
    const obj2 = {
      accessibilityRole: "button",
      style: tmp.channelItem,
      onPress() {
        ActionSheetActionCreatorsDefault.openLazy(asyncRequireImpl(19277, dependencyMap.paths), closure_4, { guildId });
      },
      children: null,
    };
    const obj3 = { variant: "body-md/medium", color: "text-default", children: null };
    const intl = guildId(1114).intl;
    const obj4 = { count: arr.length - 2 };
    obj3.children = intl.format(guildId(1114).t.F6iMs4, obj4);
    obj2.children = closure_5(guildId(5855).Text, obj3);
    tmp6 = closure_5(guildId(6961).PressableOpacity, obj2);
  }
  items[1] = tmp6;
  obj.children = items;
  return closure_6(ScrollView, obj);
}
