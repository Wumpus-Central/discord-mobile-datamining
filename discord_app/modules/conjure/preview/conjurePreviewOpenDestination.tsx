// discord_app/modules/conjure/preview/conjurePreviewOpenDestination.tsx
import useIsConjureProjectLiveDefault from "../publish/useIsConjureProjectLive.tsx";
import conjureAppChannelNameDefault from "../views/conjureAppChannelName.tsx";
import conjureBotPreview from "conjureBotPreview.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureLastPublishStatusStore from "../publish/ConjureLastPublishStatusStore.tsx";
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

require = fn;
const Constants = fn(1071);
({ ChannelTypes: closure_11, Permissions: closure_12 } = Constants);
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/preview/conjurePreviewOpenDestination.tsx");

export function useConjurePreviewOpenDestination(stateFromStores, memo2) {
  _require = stateFromStores;
  let tmp2 = useIsConjureProjectLiveDefault(stateFromStores);
  importDefault = tmp2;
  const result = require("conjureServerProject").conjureServerProjectGuildId(stateFromStores);
  dependencyMap = result;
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
    if (memo2.surface === tmp3(5581).EmbeddedSurfaceType.APP_CHANNEL) {
      tmp8 = memo2;
    }
  }
  closure_5 = tmp9;
  let mode1;
  if (memo2 != null) {
    mode1 = memo2.mode;
  }
  closure_6 = tmp11;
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
  items = [closure_5, closure_6, appChannel, id1, stateFromStores1];
  const items1 = [tmp2, null != tmp8, result, application_id, id, id1, appChannel];
  stateFromStores = require("initialize").useStateFromStores(
    items,
    () => {
      if (closure_1) {
        if (closure_5) {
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
                  let canResult = type.type === stateFromStores2.GUILD_APP;
                  if (canResult) {
                    canResult = type.application_id === closure_0;
                  }
                  if (canResult) {
                    canResult = closure_6.can(memo.VIEW_CHANNEL, type);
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
                        const channelName = item(6023).computeChannelName(tmp2, appChannel, id1);
                        tmp3 = channelName === closure_1(11162)(tmp);
                        const obj = item(6023);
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
                    (item) => tmp16(result[9]).computeChannelName(item, appChannel, id1) === closure_3,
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
  const tmp3Result = require("initialize");
  const items2 = [stateFromStores1, stateFromStores];
  const items3 = [id];
  stateFromStores1 = require("initialize").useStateFromStores(
    items2,
    () => {
      let tmp2 = null;
      if (null != id) {
        const publishStatus = ConjurePublishStatusStore.getPublishStatus(id);
        let previewBot;
        if (publishStatus != null) {
          previewBot = publishStatus.previewBot;
        }
        if (previewBot == null) {
          const publishStatus1 = ConjureLastPublishStatusStore.getPublishStatus(id);
          let previewBot1;
          if (publishStatus1 != null) {
            previewBot1 = publishStatus1.previewBot;
          }
          previewBot = previewBot1;
        }
        if (previewBot == null) {
          previewBot = null;
        }
        tmp2 = previewBot;
      }
      return tmp2;
    },
    items3,
  );
  const tmp3Result3 = require("initialize");
  const items4 = [id];
  const items5 = [tmp2, "bot" === mode1, application_id];
  const stateFromStores2 = require("initialize").useStateFromStores(
    items4,
    () => {
      let tmp = null;
      if (closure_1) {
        tmp = null;
        if (closure_6) {
          tmp = null;
          if (null != application_id) {
            const application = ApplicationStore.getApplication(application_id);
            id = undefined;
            if (application != null) {
              const bot = application.bot;
              if (bot != null) {
                id = bot.id;
              }
            }
            if (id == null) {
              id = application_id;
            }
            tmp = id;
          }
        }
      }
      return tmp;
    },
    items5,
  );
  const items6 = ["bot" === mode1, stateFromStores1, stateFromStores];
  const memo = application_id.useMemo(() => {
    let conjureBotPreviewModel = null;
    if (closure_6) {
      conjureBotPreviewModel = conjureBotPreview.resolveConjureBotPreviewModel(stateFromStores1, closure_0);
    }
    return conjureBotPreviewModel;
  }, items6);
  let mode2;
  if (memo2 != null) {
    mode2 = memo2.mode;
  }
  closure_13 = tmp19;
  const items7 = [tmp2, "widget" === mode2, result, stateFromStores, "bot" === mode1, stateFromStores2, memo];
  return application_id.useMemo(() => {
    if (!closure_1) {
      return null;
    } else if (closure_13) {
      const obj2 = { type: "profile" };
    } else {
      if (null != result) {
        if (null != stateFromStores) {
          const obj4 = { type: "app_channel", guildId: tmp2, channelId: tmp3 };
        }
      }
      if (closure_6) {
        if (null != stateFromStores2) {
          let hasLiveDmPane;
          if (memo != null) {
            hasLiveDmPane = memo.hasLiveDmPane;
          }
          if (true === hasLiveDmPane) {
            const obj = { type: "bot_dm", botUserId: tmp6 };
          }
        }
      }
    }
  }, items7);
}
