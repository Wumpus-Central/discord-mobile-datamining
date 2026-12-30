// discord_app/modules/conjure/rail/conjurePinnedAppUnread.tsx
import conjureAppInServer from "../projects/conjureAppInServer.tsx";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import ReadStateStore from "../../../stores/ReadStateStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePinnedAppsStore from "ConjurePinnedAppsStore.tsx";

const require = globalThis.__r;

require = fn;
function getConjurePersonalBotDmChannelId(project) {
  if (null != project) {
    if ("user" === project.install_scope) {
      let dMFromUserId = ChannelStore.getDMFromUserId(conjureAppInServer.conjureProductionBotUserId(project));
      if (dMFromUserId == null) {
        dMFromUserId = null;
      }
      return dMFromUserId;
    }
  }
  return null;
}
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/rail/conjurePinnedAppUnread.tsx");

export { getConjurePersonalBotDmChannelId };
export function getPinnedConjureAppDmChannelIds() {
  set = new Set();
  const pinnedProjectIds = ConjurePinnedAppsStore.getPinnedProjectIds();
  while (tmp2 !== undefined) {
    let tmp6 = getConjurePersonalBotDmChannelId(ConjureProjectStore.getProject(tmp3));
    if (null != tmp6) {
      let addResult = set.add(tmp7);
    }
    continue;
  }
  return set;
}
export function useConjurePinnedAppDmState(project) {
  _require = project;
  items = [ChannelStore, ReadStateStore, ApplicationStore];
  const items1 = [project];
  return require("initialize").useStateFromStoresObject(
    items,
    () => {
      if (null != project) {
        if ("user" === project.install_scope) {
          const application = ApplicationStore.getApplication(project.application_id);
          let id;
          if (application != null) {
            const bot = application.bot;
            if (bot != null) {
              id = bot.id;
            }
          }
          if (id == null) {
            id = project.application_id;
          }
          let dMFromUserId = ChannelStore.getDMFromUserId(id);
          if (dMFromUserId == null) {
            dMFromUserId = null;
          }
          if (null == dMFromUserId) {
            return { dmChannelId: null, hasUnread: false, mentionCount: 0 };
          } else {
            const mentionCount = ReadStateStore.getMentionCount(dMFromUserId);
            const obj2 = {
              dmChannelId: dMFromUserId,
              hasUnread: mentionCount > 0 || ReadStateStore.hasUnread(dMFromUserId),
              mentionCount,
            };
            return obj2;
          }
        }
      }
      return { dmChannelId: null, hasUnread: false, mentionCount: 0 };
    },
    items1,
  );
}
