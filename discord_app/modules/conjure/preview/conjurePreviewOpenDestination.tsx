// discord_app/modules/conjure/preview/conjurePreviewOpenDestination.tsx
import conjureAppChannelNameDefault from "../views/conjureAppChannelName.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

const require = fn;
const Constants = fn(1071);
({ ChannelTypes: closure_9, Permissions: closure_10 } = Constants);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewOpenDestination.tsx");

export function useConjurePreviewOpenDestination(stateFromStores, memo2) {
  const tmp2 = require("useIsConjureProjectLive")(stateFromStores);
  _require = tmp2;
  const result = require("conjureServerProject").conjureServerProjectGuildId(stateFromStores);
  importDefault = result;
  application_id = undefined;
  if (stateFromStores != null) {
    application_id = stateFromStores.application_id;
  }
  if (application_id == null) {
    application_id = null;
  }
  let id;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  if (id == null) {
    id = null;
  }
  let mode;
  if (memo2 != null) {
    mode = memo2.mode;
  }
  let tmp8 = null;
  if ("frame" === mode) {
    tmp8 = null;
    if (memo2.surface === tmp3(tmp[11]).EmbeddedSurfaceType.APP_CHANNEL) {
      tmp8 = memo2;
    }
  }
  closure_4 = tmp9;
  let id1;
  if (tmp8 != null) {
    const view = tmp8.view;
    if (view != null) {
      id1 = view.id;
    }
  }
  if (id1 == null) {
    id1 = null;
  }
  let appChannel;
  if (tmp8 != null) {
    appChannel = tmp8.appChannel;
  }
  if (appChannel == null) {
    appChannel = null;
  }
  let obj = require("conjureServerProject");
  items = [closure_4, id1, stateFromStores, appChannel, closure_8];
  const items1 = [tmp2, null != tmp8, result, application_id, id, id1, appChannel];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      if (tmp16) {
        if (closure_4) {
          if (null != result) {
            if (null != application_id) {
              if (null != id) {
                const publishStatus = ConjurePublishStatusStore.getPublishStatus(tmp17);
                let appChannels;
                if (publishStatus != null) {
                  const views = publishStatus.views;
                  if (views != null) {
                    appChannels = views.mounts.appChannels;
                  }
                }
                if (appChannels == null) {
                  appChannels = [];
                }
                closure_1 = id1;
                const _Object = Object;
                const values = Object.values(ChannelStore.getMutableGuildChannelsForGuild(tmp2));
                const found = values.filter((type) => {
                  let canResult = type.type === constants.GUILD_APP;
                  if (canResult) {
                    canResult = type.application_id === closure_0;
                  }
                  if (canResult) {
                    canResult = id1.can(constants2.VIEW_CHANNEL, type);
                  }
                  return canResult;
                });
                const sorted = found.sort((position, position2) => position.position - position2.position);
                if (null != id1) {
                  closure_2 = appChannels.filter((view) => view.view === closure_1);
                  const found1 = sorted.find((item) =>
                    dependencyMap.some((id) => {
                      let tmp3 = item.id === id.id;
                      if (!tmp3) {
                        const channelName = item(6022).computeChannelName(tmp2, stateFromStores, appChannel);
                        tmp3 = channelName === closure_1(15157)(tmp);
                        const obj = item(6022);
                      }
                      return tmp3;
                    }),
                  );
                  id = undefined;
                  if (found1 != null) {
                    id = found1.id;
                  }
                  if (id == null) {
                    id = null;
                  }
                  let id2 = id;
                } else if (null != appChannel) {
                  closure_3 = conjureAppChannelNameDefault(appChannel);
                  const found2 = sorted.find(
                    (item) =>
                      tmp16(application_id[7]).computeChannelName(item, stateFromStores, appChannel) === closure_3,
                  );
                  id1 = undefined;
                  if (found2 != null) {
                    id1 = found2.id;
                  }
                  if (id1 == null) {
                    id1 = null;
                  }
                  id2 = id1;
                } else {
                  const first = sorted[0];
                  id2 = undefined;
                  if (first != null) {
                    id2 = first.id;
                  }
                  if (id2 == null) {
                    id2 = null;
                  }
                }
                return id2;
              }
            }
          }
        }
      }
      return null;
    },
    items1,
  );
  let mode1;
  if (memo2 != null) {
    mode1 = memo2.mode;
  }
  closure_8 = tmp14;
  const items2 = [tmp2, "widget" === mode1, result, stateFromStores];
  return id.useMemo(() => {
    if (!closure_0) {
      return null;
    } else if (closure_8) {
      const obj2 = { type: "profile" };
    } else if (null != result) {
      if (null != stateFromStores) {
        const obj = { type: "app_channel", guildId: tmp2, channelId: tmp4 };
      }
    }
  }, items2);
}
