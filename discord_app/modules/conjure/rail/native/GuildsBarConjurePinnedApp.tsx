// discord_app/modules/conjure/rail/native/GuildsBarConjurePinnedApp.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import SelectedChannelStore from "../../../../stores/SelectedChannelStore.tsx";
import ConjureProjectStore from "../../projects/ConjureProjectStore.tsx";

const require = fn;
function GuildsBarConjurePinnedAppItem(project) {
  project = project.project;
  hasUnread = undefined;
  let mentionCount;
  const tmp = closure_7();
  const token = project(mentionCount[6]).useToken(hasUnread(mentionCount[5]).modules.mobile.GUILD_BAR_ITEM_SIZE);
  let obj = project(mentionCount[6]);
  let obj2 = project(mentionCount[7]);
  const url = hasUnread(mentionCount[8])(project, 2 * token).url;
  const guildsBarAnimatedWrapperStyles = project(mentionCount[7]).useGuildsBarAnimatedWrapperStyles({
    disableSelectedColor: true,
    disableBGColor: true,
  });
  const conjurePinnedAppDmState = project(mentionCount[9]).useConjurePinnedAppDmState(project);
  ({ dmChannelId, hasUnread } = conjurePinnedAppDmState);
  mentionCount = conjurePinnedAppDmState.mentionCount;
  const obj3 = project(mentionCount[9]);
  items = [SelectedChannelStore];
  const stateFromStores = project(mentionCount[10]).useStateFromStores(items, () => channelId.getChannelId(), []);
  const obj4 = project(mentionCount[10]);
  const items1 = [project, hasUnread, mentionCount];
  ({ badge, cutouts } = hasUnread(mentionCount[11])({ mentionCount }));
  const memo = noop.useMemo(
    () => ({
      onPress() {
        if (hasUnread) {
          const obj2 = { openBotChat: true };
        }
        const result = project(mentionCount[12]).openConjurePinnedAppNative(project.id, obj2);
        const obj = project(mentionCount[12]);
      },
      onLongPress() {
        const obj2 = {
          key: project(mentionCount[14]).CONJURE_PINNED_APP_SHEET_KEY,
          content: jsx(hasUnread(mentionCount[14]), { project }),
        };
        project(mentionCount[13]).showActionSheet(obj2);
      },
    }),
    items1,
  );
  if (mentionCount > 0) {
    const intl = tmp2(tmp3[15]).intl;
    const obj5 = { name: project.name, mentions: mentionCount };
    let name = intl.formatToPlainString(tmp2(tmp3[15]).t.hKarnZ, obj5);
  } else {
    name = project.name;
  }
  let tmp13 = null != dmChannelId;
  const tmp9 = hasUnread(mentionCount[11])({ mentionCount });
  if (tmp13) {
    tmp13 = stateFromStores === dmChannelId;
  }
  const obj6 = {
    circle: false,
    selected: tmp13,
    unread: hasUnread,
    styles: guildsBarAnimatedWrapperStyles,
    label: name,
    overState: "Array",
    config: memo,
    cutouts,
    externalChildren: badge,
    children: "underline line-through",
  };
  if (null != url) {
    const obj8 = { style: tmp.icon, source: null };
    const tmp4Result2 = tmp4(tmp3[16]);
    obj8.source = tmp2(tmp3[17]).makeSource(url);
    let tmp11Result = <tmp4Result2 style={tmp.icon} source={null} />;
    const tmp2Result = tmp2(tmp3[17]);
  } else {
    const obj9 = { applicationId: null, name: null, size: null };
    ({ application_id: obj7.applicationId, name: obj7.name } = project);
    obj9.size = token;
    tmp11Result = jsx(tmp4(tmp3[18]), { applicationId: null, name: null, size: null });
  }
  obj6.children = tmp11Result;
  return jsx(hasUnread(mentionCount[7]), {
    circle: false,
    selected: tmp13,
    unread: hasUnread,
    styles: guildsBarAnimatedWrapperStyles,
    label: name,
    overState: "Array",
    config: memo,
    cutouts,
    externalChildren: badge,
    children: "underline line-through",
  });
}
const jsx = fn(21).jsx;
const createStyles = fn(5398);
let obj = { icon: null };
let size = {
  width: nativeDefault.modules.mobile.GUILD_BAR_ITEM_SIZE,
  height: nativeDefault.modules.mobile.GUILD_BAR_ITEM_SIZE,
};
obj.icon = size;
let closure_7 = createStyles.createStyles(obj);
size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/rail/native/GuildsBarConjurePinnedApp.tsx");

export default noop.memo(function GuildsBarConjurePinnedApp(projectId) {
  projectId = projectId.projectId;
  items = [ConjureProjectStore];
  const items1 = [projectId];
  const stateFromStores = projectId(504).useStateFromStores(
    items,
    () => ConjureProjectStore.getProject(projectId),
    items1,
  );
  let tmp2 = null;
  if (null != stateFromStores) {
    tmp2 = null;
    if ("user" === stateFromStores.install_scope) {
      const obj2 = { project: stateFromStores };
      tmp2 = <GuildsBarConjurePinnedAppItem project={stateFromStores} />;
    }
  }
  return tmp2;
});
