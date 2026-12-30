// discord_app/modules/guilds_bar/native/hooks/useGuildsBarProps.tsx
import ConjureActionCreators from "../../../conjure/projects/ConjureActionCreators.tsx";
import conjurePinnedAppUnread from "../../../conjure/rail/conjurePinnedAppUnread.tsx";
import MessageRequestUtils from "../../../message_request/MessageRequestUtils.tsx";
import GuildsBarFooterWrapperDefault from "../GuildsBarFooterWrapper.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";
import ApplicationStore from "../../../applications/ApplicationStore.tsx";
import ConjureProjectStore from "../../../conjure/projects/ConjureProjectStore.tsx";
import ConjurePinnedAppsStore from "../../../conjure/rail/ConjurePinnedAppsStore.tsx";
import GatewayConnectionStore from "../../../gateway/GatewayConnectionStore.tsx";
import LurkingStore from "../../../lurker_mode/LurkingStore.tsx";
import MessageRequestStore from "../../../message_request/MessageRequestStore.tsx";
import SpamMessageRequestStore from "../../../message_request/SpamMessageRequestStore.tsx";
import ChannelStore from "../../../../stores/ChannelStore.tsx";
import GeoRestrictedGuildStore from "../../../../stores/GeoRestrictedGuildStore.tsx";
import GuildAvailabilityStore from "../../../../stores/GuildAvailabilityStore.tsx";
import GuildMemberStore from "../../../../stores/GuildMemberStore.tsx";
import GuildStore from "../../../../stores/GuildStore.tsx";
import PrivateChannelReadStateStore from "../../../../stores/PrivateChannelReadStateStore.tsx";
import SelectedGuildStore from "../../../../stores/SelectedGuildStore.tsx";
import SortedGuildStore from "../../../../stores/SortedGuildStore.tsx";
import GuildsBarDnDStore from "../GuildsBarDnDStore.tsx";

const require = globalThis.__r;

require = fn;
function findGuildSectionIndex(arg0) {
  const fastListGuildFolders = SortedGuildStore.getFastListGuildFolders();
  let num = -1;
  let num2 = 0;
  let flag = false;
  for (const item10016 of fastListGuildFolders) {
    let element = item10016;
    num = num + 1;
    num2 = 0;
    if (item10016.type === GuildsNodeType.GUILD) {
      if (element.id === arg0) {
        flag = true;
        obj.return();
        break;
      }
      let tmp22 = null;
      if (flag) {
        let obj3 = { section: num + constants.GUILDS, item: num2 };
        tmp22 = obj3;
      }
      return tmp22;
    }
    if (element.type === GuildsNodeType.FOLDER) {
      let children = element.children;
      for (const item10035 of children) {
        if (item10035.type === GuildsNodeType.GUILD) {
          if (tmp11.id === arg0) {
            if (!element.expanded) {
              num2 = 0;
            }
            flag = true;
            obj2.return();
            break;
          } else {
            num2 = num2 + 1;
          }
        }
        continue;
      }
    }
    if (flag) {
      obj.return();
      break;
    }
    break;
  }
}
function isAnchorIdEqual(arg0, arg1, arg2) {
  let tmp = null != arg2;
  if (tmp) {
    const _HermesInternal = HermesInternal;
    tmp = arg1 === "" + arg0 + ":" + arg2;
  }
  return tmp;
}
const GuildsNodeType = fn(6263).GuildsNodeType;
const GuildsBarConstants = fn(19170);
({ FastListRenderSections: closure_21, useGuildWrapperSize: closure_22 } = GuildsBarConstants);
const jsxProd = fn(21);
({ jsx: closure_23, Fragment: closure_24, jsxs: closure_25 } = jsxProd);
let closure_27 = {
  MESSAGES: "section-messages",
  FAVORITES: "section-favorites",
  CONJURE_PINNED_APPS: "section-conjure-pinned-apps",
  PENDING_JOIN_REQUESTS: "section-pending-join-requests",
  LURKING_GUILDS: "section-lurking-guilds",
  GUEST_GUILDS: "section-guest-guilds",
  UNREAD_PRIVATE_CHANNELS: "section-private-channels",
  CHECKPOINT_INTRO: "section-checkpoint-intro",
  SEPARATOR: "section-separator",
  GUILDS: "section-guilds",
};
const size = fn(2);
let result = size.fileFinishedImporting("modules/guilds_bar/native/hooks/useGuildsBarProps.tsx");

export default function useGuildsBarProps(arg0) {
  _require = arg0;
  const tmp = expanded();
  importDefault = tmp;
  token = require("useToken").useToken(require("native").modules.mobile.GUILD_BAR_ITEM_MARGIN);
  let rect = require("useSafeAreaInsets")();
  const top = rect.top;
  const bottom = rect.bottom;
  let obj = require("useToken");
  const mobileQuestDockHeight = require("QuestHooks").useMobileQuestDockHeight();
  let obj2 = require("QuestHooks");
  const youBarTotalHeight = require("useYouBarTotalHeight").useYouBarTotalHeight();
  let obj3 = require("useYouBarTotalHeight");
  const youBarTotalHeight1 = require("useYouBarTotalHeight").useYouBarTotalHeight(4);
  items = [mobileQuestDockHeight, top, youBarTotalHeight];
  const effect = top.useEffect(() => {
    const listInsets = GuildsBarDnDStore.getState().listInsets;
    const result = listInsets.set({ start: top, end: mobileQuestDockHeight + youBarTotalHeight });
  }, items);
  let obj4 = require("useYouBarTotalHeight");
  const waterwheelsDiscoverEnabled = require("WaterwheelsDiscoverExperiment").useWaterwheelsDiscoverEnabled(
    "guilds_bar",
  );
  let num = 0;
  if (require("useIsFavoritesGuildVisible")()) {
    num = 1;
  }
  let obj6 = require("WaterwheelsDiscoverExperiment");
  let hasConjureGuild = require("ConjureGuildExperiment").useHasConjureGuild("GuildsBar");
  const tmp2Result = require("ConjureGuildExperiment");
  let items1 = [youBarTotalHeight];
  const stateFromStoresArray = require("initialize").useStateFromStoresArray(items1, () => {
    items = [...youBarTotalHeight.getPinnedProjectIds()];
    return items;
  });
  let tmp12 = youBarTotalHeight;
  const tmp2Result14 = require("initialize");
  if (hasConjureGuild) {
    hasConjureGuild = stateFromStoresArray.length > 0;
  }
  const isConjureMobileEnabled = require("ConjureMobileExperiment").useIsConjureMobileEnabled(
    hasConjureGuild,
    "GuildsBar",
  );
  const tmp2Result15 = require("ConjureMobileExperiment");
  const items2 = [mobileQuestDockHeight];
  const items3 = [isConjureMobileEnabled, stateFromStoresArray];
  const stateFromStoresArray1 = require("initialize").useStateFromStoresArray(
    items2,
    () => {
      if (isConjureMobileEnabled) {
        let found = stateFromStoresArray.filter((item) => null == project.getProject(item));
      } else {
        found = [];
      }
      return found;
    },
    items3,
  );
  const items4 = [stateFromStoresArray1];
  const effect1 = obj5.useEffect(() => {
    if (stateFromStoresArray1.length > 0) {
      const missingConjureProjects = ConjureActionCreators.loadMissingConjureProjects(tmp);
    }
  }, items4);
  const tmp2Result16 = require("initialize");
  const items5 = [mobileQuestDockHeight];
  const items6 = [isConjureMobileEnabled, stateFromStoresArray];
  const stateFromStoresArray2 = require("initialize").useStateFromStoresArray(
    items5,
    () => {
      if (isConjureMobileEnabled) {
        let found = stateFromStoresArray.filter((item) => {
          project = project.getProject(item);
          let tmp2 = null != project;
          if (tmp2) {
            tmp2 = "user" === project.install_scope;
          }
          return tmp2;
        });
      } else {
        found = [];
      }
      return found;
    },
    items6,
  );
  const tmp2Result17 = require("initialize");
  const checkpointGuildsBarEntrypoint = require("useCheckpointGuildsBarEntrypoint").useCheckpointGuildsBarEntrypoint(
    "GuildsBar",
  );
  const visible = checkpointGuildsBarEntrypoint.visible;
  const markAsDismissed = checkpointGuildsBarEntrypoint.markAsDismissed;
  const tmp2Result18 = require("useCheckpointGuildsBarEntrypoint");
  const items7 = [
    stateFromStoresArray3,
    num,
    stateFromStoresArray,
    tmp12,
    mobileQuestDockHeight,
    isConjureMobileEnabled,
    bottom,
  ];
  const items8 = [isConjureMobileEnabled];
  stateFromStoresArray3 = require("initialize").useStateFromStoresArray(
    items7,
    () => {
      const unreadPrivateChannelIds = PrivateChannelReadStateStore.getUnreadPrivateChannelIds();
      items = [MessageRequestStore, SpamMessageRequestStore];
      const result = MessageRequestUtils.filterOutMessageRequestsAndSpamById(unreadPrivateChannelIds, items);
      if (isConjureMobileEnabled) {
        const pinnedConjureAppDmChannelIds = conjurePinnedAppUnread.getPinnedConjureAppDmChannelIds();
        let found = result;
        if (0 !== pinnedConjureAppDmChannelIds.size) {
          found = result.filter((item) => !pinnedConjureAppDmChannelIds.has(item));
        }
        return found;
      } else {
        return result;
      }
    },
    items8,
  );
  const tmp2Result19 = require("initialize");
  const items9 = [youBarTotalHeight1];
  const stateFromStores = require("initialize").useStateFromStores(items9, () => youBarTotalHeight1.isConnected());
  const tmp2Result20 = require("initialize");
  const items10 = [stateFromStoresArray1];
  const stateFromStoresArray4 = require("initialize").useStateFromStoresArray(items10, () =>
    stateFromStoresArray1.getGeoRestrictedGuilds(),
  );
  const tmp2Result21 = require("initialize");
  const items11 = [waterwheelsDiscoverEnabled];
  const stateFromStores1 = require("initialize").useStateFromStores(items11, () =>
    waterwheelsDiscoverEnabled.lurkingGuildIds(),
  );
  const tmp2Result22 = require("initialize");
  const items12 = [markAsDismissed, visible];
  const stateFromStoresArray5 = require("initialize").useStateFromStoresArray(items12, () => {
    const guildIds = markAsDismissed.getGuildIds();
    return guildIds.filter((item) => currentUserGuest.isCurrentUserGuest(item));
  });
  const tmp2Result23 = require("initialize");
  const items13 = [stateFromStoresArray4];
  const stateFromStores2 = require("initialize").useStateFromStores(
    items13,
    () => ({
      guildsNFolders: stateFromStoresArray4.getFastListGuildFolders(),
      version: stateFromStoresArray4.getGuildsTree().version,
    }),
    [],
    tmp4(tmp3[51]),
  );
  const guildsNFolders = stateFromStores2.guildsNFolders;
  const tmp24 = require("useGuildsBarCreatePendingFolderNode")();
  expanded = tmp24.expanded;
  const pendingFolderNode = tmp24.pendingFolderNode;
  const tmp2Result24 = require("initialize");
  const items14 = [stateFromStoresArray2];
  const stateFromStores3 = require("initialize").useStateFromStores(
    items14,
    () => stateFromStoresArray2.totalUnavailableGuilds,
  );
  const tmp2Result25 = require("initialize");
  const isScreenReaderEnabled = require("useIsScreenReaderEnabled").useIsScreenReaderEnabled();
  const height = tmp4(tmp3[54])({ ignoreKeyboard: true }).height;
  const items15 = [
    isScreenReaderEnabled,
    token,
    youBarTotalHeight,
    bottom,
    top,
    mobileQuestDockHeight,
    youBarTotalHeight1,
    height,
  ];
  const memo = obj5.useMemo(() => {
    const obj = {
      showsVerticalScrollIndicator: !isScreenReaderEnabled,
      scrollIndicatorInsets: null,
      insetStart: null,
      insetEnd: null,
      chunkBase: null,
    };
    const rect = { top: 3 * token, bottom: null };
    if (youBarTotalHeight > 0) {
      let diff = tmp2 - 16;
    } else {
      diff = bottom + 3 * token;
    }
    rect.bottom = diff;
    obj.scrollIndicatorInsets = rect;
    obj.insetStart = top;
    obj.insetEnd = mobileQuestDockHeight + 2 * token + youBarTotalHeight1;
    obj.chunkBase = height;
    return obj;
  }, items15);
  const items16 = [, ,];
  ({ insetStart: arr18[0], insetEnd: arr18[1] } = memo);
  items16[2] = arg0;
  const callback = obj5.useCallback((arg0, arg1) => {
    if (null != arg0) {
      const tmp5 = findGuildSectionIndex(arg0);
      if (null != tmp5) {
        const current2 = ref.current;
        if (current2 != null) {
          const obj = {};
          const merged = Object.assign(tmp5);
          obj.orientation = "visible";
          ({ insetStart: obj.paddingStart, insetEnd: obj.paddingEnd } = memo);
          current2.scrollToLocation(obj);
        }
      }
    } else {
      const current = ref.current;
      if (current != null) {
        current.scrollTo(0, arg1);
      }
    }
  }, items16);
  require("useGuildsBarSelectedGuildScroller")(callback);
  const memo1 = obj5.useMemo(() => {
    const guildId = stateFromStores.getGuildId();
    let tmp2;
    if (null != guildId) {
      tmp2 = height(guildId);
    }
    if (null != tmp2) {
      const obj = { initialScrollItem: null, initialScrollSection: null };
      ({ item: obj.initialScrollItem, section: obj.initialScrollSection } = tmp2);
      return obj;
    }
  }, []);
  const items17 = [
    num,
    stateFromStoresArray2,
    pendingFolderNode,
    stateFromStores1,
    stateFromStoresArray5,
    stateFromStoresArray3,
    stateFromStoresArray4,
    stateFromStores3,
    stateFromStores,
    guildsNFolders,
    memo1,
    stateFromStores2.version,
    expanded,
    token,
    tmp,
    waterwheelsDiscoverEnabled,
    visible,
    markAsDismissed,
  ];
  const tmp2Result26 = require("useIsScreenReaderEnabled");
  return {
    listProps: memo,
    listDataProps: top.useMemo(() => {
      items = [1, num, stateFromStoresArray2.length];
      num = 0;
      if (null != pendingFolderNode) {
        let num2 = 1;
        if (expanded) {
          num2 = tmp.children.length;
        }
        num = num2;
      }
      items[3] = num;
      items[4] = stateFromStores1.length;
      items[5] = stateFromStoresArray5.length;
      items[6] = Math.min(stateFromStoresArray3.length, 10);
      let num3 = 0;
      if (visible) {
        num3 = 1;
      }
      items[7] = num3;
      items[8] = 1;
      for (const item10032 of guildsNFolders) {
        let element = item10032;
        if (item10032.type === stateFromStores1.GUILD) {
          let arr = items.push(1);
        } else if (element.type === tmp3.FOLDER) {
          let push = items.push;
          if (element.expanded) {
            let arr3 = push(element.children.length);
          } else {
            let arr11 = push(1);
          }
        }
        continue;
      }
      if (stateFromStoresArray4.length > 0) {
        items.push(arr2.length);
      }
      const items1 = [];
      if (stateFromStores3 > 0) {
        items1.push("unavailable-guilds");
      }
      let tmp13 = stateFromStores;
      if (stateFromStores) {
        tmp13 = 0 === guildsNFolders.length;
      }
      if (tmp13) {
        tmp13 = 0 === stateFromStores3;
      }
      if (tmp13) {
        items1.push("empty-nux");
      }
      if (waterwheelsDiscoverEnabled) {
        items1.push("waterwheels");
      }
      items1.push("create-join-guild");
      let obj = {};
      const merged = Object.assign(memo1);
      obj.sections = items;
      obj.sectionSize = function sectionSize(arg0) {
        if (arg0 !== guildsNFolders.PENDING_JOIN_REQUESTS) {
          num = 0;
          if (arg0 >= guildsNFolders.GUILDS) {
            let num2 = 0;
            if (null != tmp[arg0 - guildsNFolders.GUILDS]) {
              num2 = 0;
              if (tmp6.type === stateFromStores1.FOLDER) {
                num2 = closure_1_1;
              }
            }
            num = num2;
          }
        } else {
          num = closure_1_1;
        }
        return num;
      };
      obj.itemSize = function itemSize(SPEAKER, arg1) {
        num = closure_1_1;
        if (guildsNFolders.MESSAGES !== SPEAKER) {
          num = closure_1_1;
          if (guildsNFolders.FAVORITES !== SPEAKER) {
            num = closure_1_1;
            if (guildsNFolders.CONJURE_PINNED_APPS !== SPEAKER) {
              num = closure_1_1;
              if (guildsNFolders.LURKING_GUILDS !== SPEAKER) {
                num = closure_1_1;
                if (guildsNFolders.GUEST_GUILDS !== SPEAKER) {
                  num = closure_1_1;
                  if (guildsNFolders.CHECKPOINT_INTRO !== SPEAKER) {
                    let num6 = arg1;
                    if (guildsNFolders.UNREAD_PRIVATE_CHANNELS === SPEAKER) {
                      if (num6 == null) {
                        num6 = -1;
                      }
                      let num7 = 0;
                      if (null != tmp2[num6]) {
                        num7 = closure_1_1;
                      }
                      num = num7;
                    } else if (guildsNFolders.SEPARATOR === SPEAKER) {
                      num = 1 + 2 * tmp5;
                    } else if (guildsNFolders.PENDING_JOIN_REQUESTS === SPEAKER) {
                      let num3 = 0;
                      if (null != num6) {
                        num3 = 0;
                        if (null != pendingFolderNode) {
                          num3 = 0;
                          if (pendingFolderNode.expanded) {
                            num3 = 0;
                            if (null != pendingFolderNode.children[num6]) {
                              num3 = closure_1_1;
                            }
                          }
                        }
                      }
                      num = num3;
                    } else {
                      num = 0;
                      if (null != num6) {
                        const diff = SPEAKER - guildsNFolders.GUILDS;
                        if (guildsNFolders.length < diff) {
                          const element = guildsNFolders[diff];
                          let num2 = 0;
                          if (null != element) {
                            num2 = 0;
                            if (element.type !== stateFromStores1.ROOT) {
                              if (element.type !== stateFromStores1.GUILD) {
                                if (element.type !== stateFromStores1.FOLDER) {
                                  num2 = closure_1_1;
                                } else {
                                  num2 = 0;
                                  if (element.expanded) {
                                    num2 = 0;
                                  }
                                }
                              } else {
                                num2 = 0;
                              }
                            }
                          }
                          num = num2;
                        } else {
                          num = closure_1_1;
                        }
                      }
                    }
                  }
                }
              }
            }
          }
        }
        return num;
      };
      obj.footerSize = function footerSize() {
        const result = items1.length * closure_1;
        const result1 = 2 * token;
        let sum = result;
        if (items1.includes("waterwheels")) {
          sum = result + (1 + result1);
        }
        return sum + 8;
      };
      obj.renderSection = function renderSection(arg0) {
        if (arg0 >= guildsNFolders.GUILDS) {
          let tmp5 = null;
          if (tmp[arg0 - guildsNFolders.GUILDS].type === stateFromStores1.FOLDER) {
            ({
              id: obj2.id,
              expanded: obj2.expanded,
              name: obj2.name,
              color: obj2.color,
              children: obj2.childNodes,
            } = tmp9);
            tmp5 = pendingFolderNode(closure_1(token[19]), {
              id: null,
              expanded: null,
              name: null,
              color: null,
              childNodes: null,
            });
            const obj3 = { id: null, expanded: null, name: null, color: null, childNodes: null };
          }
        } else {
          tmp5 = null;
          if (arg0 === guildsNFolders.PENDING_JOIN_REQUESTS) {
            tmp5 = null;
            if (null != closure_1_23) {
              const obj = { id: null, expanded: null, childNodes: null };
              ({ id: obj.id, expanded: obj.expanded, children: obj.childNodes } = closure_1_23);
              tmp5 = pendingFolderNode(closure_1(token[20]), obj);
            }
          }
        }
        return tmp5;
      };
      obj.renderItem = function renderItem(arg0, arg1) {
        if (guildsNFolders.MESSAGES === arg0) {
          let tmp10 = pendingFolderNode(closure_1(token[21]), {});
        } else if (guildsNFolders.FAVORITES === arg0) {
          tmp10 = pendingFolderNode(closure_1(token[22]), {});
        } else if (guildsNFolders.CONJURE_PINNED_APPS === arg0) {
          let tmp50 = null;
          if (null != tmp[arg1]) {
            const obj2 = { projectId: tmp49 };
            tmp50 = pendingFolderNode(closure_1(token[23]), obj2);
          }
          tmp10 = tmp50;
        } else if (guildsNFolders.LURKING_GUILDS === arg0) {
          let tmp45 = null;
          if (null != tmp3[arg1]) {
            const obj3 = { guildId: tmp44 };
            tmp45 = pendingFolderNode(closure_1(token[24]), obj3);
          }
          tmp10 = tmp45;
        } else if (guildsNFolders.GUEST_GUILDS === arg0) {
          let tmp40 = null;
          if (null != tmp4[arg1]) {
            const obj4 = { guildId: tmp39 };
            tmp40 = pendingFolderNode(closure_1(token[24]), obj4);
          }
          tmp10 = tmp40;
        } else if (guildsNFolders.UNREAD_PRIVATE_CHANNELS === arg0) {
          let tmp35 = null;
          if (null != tmp2[arg1]) {
            const obj5 = { channelId: tmp34 };
            tmp35 = pendingFolderNode(closure_1(token[25]), obj5);
          }
          tmp10 = tmp35;
        } else if (guildsNFolders.CHECKPOINT_INTRO === arg0) {
          const obj6 = { markAsDismissed: tmp7 };
          tmp10 = pendingFolderNode(closure_1(token[26]), obj6);
        } else if (guildsNFolders.SEPARATOR === arg0) {
          tmp10 = pendingFolderNode(closure_1(token[27]), {});
        } else if (guildsNFolders.PENDING_JOIN_REQUESTS === arg0) {
          tmp10 = null;
          if (null != pendingFolderNode) {
            let tmp23 = null;
            if (null != pendingFolderNode.children[arg1]) {
              tmp23 = null;
              if (tmp22.type === stateFromStores1.GUILD) {
                const obj7 = { guildId: tmp22.id };
                tmp23 = pendingFolderNode(closure_1(token[28]), obj7);
              }
            }
            tmp10 = tmp23;
          }
        } else {
          const diff = arg0 - guildsNFolders.GUILDS;
          if (diff >= guildsNFolders.length) {
            let tmp17 = null;
            if (null != tmp5[arg1]) {
              const obj8 = { restrictedGuild: tmp16 };
              tmp17 = pendingFolderNode(closure_1(token[29]), obj8);
            }
            tmp10 = tmp17;
          } else {
            const element = guildsNFolders[diff];
            tmp10 = null;
            if (null != element) {
              tmp10 = null;
              if (element.type !== stateFromStores1.ROOT) {
                if (element.type !== stateFromStores1.GUILD) {
                  let tmp11 = element;
                  if (element.type === stateFromStores1.FOLDER) {
                    tmp11 = element.children[arg1];
                  }
                  let tmp12 = null;
                  if (null != tmp11) {
                    tmp12 = null;
                    if (tmp11.type === stateFromStores1.GUILD) {
                      const obj = { guildId: tmp11.id };
                      tmp12 = pendingFolderNode(closure_1(token[24]), obj);
                    }
                  }
                  tmp10 = tmp12;
                } else {
                  tmp10 = null;
                }
              }
            }
          }
        }
        return tmp10;
      };
      obj.renderFooter = function renderFooter() {
        const obj = {
          children: items1.map((item) => {
            if ("unavailable-guilds" === item) {
              return pendingFolderNode(closure_1_1(19238), {}, item);
            } else if ("empty-nux" === item) {
              return pendingFolderNode(closure_1_1(19239), {}, item);
            } else if ("waterwheels" === item) {
              return pendingFolderNode(closure_1_1(19240), {}, item);
            } else if ("create-join-guild" === item) {
              return pendingFolderNode(closure_1_1(19241), {}, item);
            }
          }),
        };
        return dependencyMap(GuildsBarFooterWrapperDefault, obj);
      };
      obj.getRecyclerKey = function getRecyclerKey(SECTION, section, item1) {
        if (section >= guildsNFolders.GUILDS) {
          const element = guildsNFolders[section - tmp3.GUILDS];
          if (null != element) {
            if (element.type !== stateFromStores1.ROOT) {
              if (element.type === stateFromStores1.FOLDER) {
                if (null == item1) {
                  const _HermesInternal2 = HermesInternal;
                  return "" + element.id;
                }
              }
              const _HermesInternal = HermesInternal;
              return "" + element.id;
            }
          }
        }
      };
      obj.renderAccessory = function renderAccessory(memo1) {
        const obj = { children: null };
        items = [
          pendingFolderNode(closure_1_1(19243), { scrollPosition: memo1.scrollPosValue }),
          pendingFolderNode(closure_1_1(19244), { fastList: memo1 }),
        ];
        obj.children = items;
        return isScreenReaderEnabled(stateFromStores3, obj);
      };
      obj.getAnchorIdFromIndex = function getAnchorIdFromIndex(section, item) {
        if (null == stateFromStoresArray5.getState().dropSpecs) {
          if (null == stateFromStoresArray5.getState().dragSpecs) {
            if (guildsNFolders.MESSAGES === section) {
              let SEPARATOR = memo.MESSAGES;
            } else if (guildsNFolders.FAVORITES === section) {
              SEPARATOR = memo.FAVORITES;
            } else if (guildsNFolders.CONJURE_PINNED_APPS === section) {
              if (null == item) {
                let CONJURE_PINNED_APPS = memo.CONJURE_PINNED_APPS;
              } else {
                const _HermesInternal6 = HermesInternal;
                CONJURE_PINNED_APPS = "" + memo.CONJURE_PINNED_APPS + ":" + tmp2[item];
              }
              SEPARATOR = CONJURE_PINNED_APPS;
            } else if (guildsNFolders.PENDING_JOIN_REQUESTS === section) {
              if (null == item) {
                SEPARATOR = memo.PENDING_JOIN_REQUESTS;
              } else {
                let id1;
                if (pendingFolderNode != null) {
                  if (pendingFolderNode.children[item] != null) {
                    id1 = tmp27.id;
                  }
                }
                let combined;
                if (null != id1) {
                  const _HermesInternal5 = HermesInternal;
                  combined = "" + memo.PENDING_JOIN_REQUESTS + ":" + id1;
                }
                SEPARATOR = combined;
              }
            } else if (guildsNFolders.LURKING_GUILDS === section) {
              if (null == item) {
                let LURKING_GUILDS = memo.LURKING_GUILDS;
              } else {
                const _HermesInternal4 = HermesInternal;
                LURKING_GUILDS = "" + memo.LURKING_GUILDS + ":" + tmp3[item];
              }
              SEPARATOR = LURKING_GUILDS;
            } else if (guildsNFolders.GUEST_GUILDS === section) {
              if (null == item) {
                let GUEST_GUILDS = memo.GUEST_GUILDS;
              } else {
                const _HermesInternal3 = HermesInternal;
                GUEST_GUILDS = "" + memo.GUEST_GUILDS + ":" + tmp4[item];
              }
              SEPARATOR = GUEST_GUILDS;
            } else if (guildsNFolders.UNREAD_PRIVATE_CHANNELS === section) {
              if (null == item) {
                let UNREAD_PRIVATE_CHANNELS = memo.UNREAD_PRIVATE_CHANNELS;
              } else {
                const _HermesInternal2 = HermesInternal;
                UNREAD_PRIVATE_CHANNELS = "" + memo.UNREAD_PRIVATE_CHANNELS + ":" + tmp5[item];
              }
              SEPARATOR = UNREAD_PRIVATE_CHANNELS;
            } else if (guildsNFolders.CHECKPOINT_INTRO === section) {
              SEPARATOR = memo.CHECKPOINT_INTRO;
            } else if (guildsNFolders.SEPARATOR === section) {
              SEPARATOR = memo.SEPARATOR;
            } else {
              const GUILDS = guildsNFolders.GUILDS;
              const diff = section - guildsNFolders.GUILDS;
              if (null == guildsNFolders[diff]) {
                let tmp10;
                if (diff >= guildsNFolders.length) {
                  if (null != item) {
                    let id2;
                    if (tmp7[item] != null) {
                      id2 = tmp11.id;
                    }
                    tmp10 = id2;
                  }
                }
                let id = tmp10;
              } else if (null == item) {
                id = tmp39.id;
              } else if (tmp39.children[item] != null) {
                id = tmp9.id;
              }
              if (null != id) {
                const _HermesInternal = HermesInternal;
                SEPARATOR = "" + memo.GUILDS + ":" + id;
              }
            }
            return SEPARATOR;
          }
        }
      };
      obj.getAnchorIndexFromId = function getAnchorIndexFromId(id) {
        return (function getAnchorIndexFromId(arg0) {
          ({
            id,
            conjurePinnedProjectIds,
            lurkingGuildsIds,
            guestGuildIds,
            privateChannelIds,
            guildsNFolders,
            pendingFolderNode,
            geoRestrictedGuilds,
          } = arg0);
          if (constants2.MESSAGES === id) {
            const obj3 = { section: constants.MESSAGES };
            return obj3;
          } else if (constants2.FAVORITES === id) {
            const obj6 = { section: constants.FAVORITES };
            return obj6;
          } else if (constants2.CONJURE_PINNED_APPS === id) {
            const obj7 = { section: constants.CONJURE_PINNED_APPS };
            return obj7;
          } else if (constants2.PENDING_JOIN_REQUESTS === id) {
            const obj9 = { section: constants.PENDING_JOIN_REQUESTS };
            return obj9;
          } else if (constants2.LURKING_GUILDS === id) {
            const obj11 = { section: constants.LURKING_GUILDS };
            return obj11;
          } else if (constants2.GUEST_GUILDS === id) {
            const obj13 = { section: constants.GUEST_GUILDS };
            return obj13;
          } else if (constants2.UNREAD_PRIVATE_CHANNELS === id) {
            const obj15 = { section: constants.UNREAD_PRIVATE_CHANNELS };
            return obj15;
          } else if (constants2.CHECKPOINT_INTRO === id) {
            const obj16 = { section: constants.CHECKPOINT_INTRO };
            return obj16;
          } else if (constants2.SEPARATOR === id) {
            const obj17 = { section: constants.SEPARATOR };
            return obj17;
          } else if (id.startsWith(constants2.CONJURE_PINNED_APPS)) {
            let num14 = 0;
            for (const item10188 of conjurePinnedProjectIds) {
              if (closure_1_28(constants2.CONJURE_PINNED_APPS, id, item10188)) {
                let obj18 = { section: constants.CONJURE_PINNED_APPS, item: num14 };
                obj14.return();
                return obj18;
              } else {
                num14 = num14 + 1;
                continue;
              }
            }
          } else if (id.startsWith(constants2.LURKING_GUILDS)) {
            let num12 = 0;
            for (const item10170 of lurkingGuildsIds) {
              if (closure_1_28(constants2.LURKING_GUILDS, id, item10170)) {
                let obj19 = { section: constants.LURKING_GUILDS, item: num12 };
                obj12.return();
                return obj19;
              } else {
                num12 = num12 + 1;
                continue;
              }
            }
          } else {
            if (id.startsWith(constants2.PENDING_JOIN_REQUESTS)) {
              if (null != pendingFolderNode) {
                num = 0;
                const children2 = pendingFolderNode.children;
                for (const item10031 of children2) {
                  if (closure_1_28(constants2.PENDING_JOIN_REQUESTS, id, item10031.id)) {
                    let obj = { section: constants.PENDING_JOIN_REQUESTS, item: null };
                    obj.item = num;
                    obj25.return();
                    return obj;
                  } else {
                    num = num + 1;
                    continue;
                  }
                }
              }
            }
            if (id.startsWith(constants2.GUEST_GUILDS)) {
              let num10 = 0;
              for (const item10152 of guestGuildIds) {
                if (closure_1_28(constants2.GUEST_GUILDS, id, item10152)) {
                  let obj20 = { section: constants.GUEST_GUILDS, item: num10 };
                  obj10.return();
                  return obj20;
                } else {
                  num10 = num10 + 1;
                  continue;
                }
              }
            } else {
              if (id.startsWith(constants2.UNREAD_PRIVATE_CHANNELS)) {
                let num4 = 0;
                for (const item10063 of privateChannelIds) {
                  if (closure_1_28(constants2.UNREAD_PRIVATE_CHANNELS, id, item10063)) {
                    let obj21 = { section: constants.UNREAD_PRIVATE_CHANNELS, item: num4 };
                    obj2.return();
                    return obj21;
                  } else {
                    num4 = num4 + 1;
                    continue;
                  }
                }
              }
              if (id.startsWith(constants2.GUILDS)) {
                let num6 = 0;
                let num7 = 0;
                for (const item10087 of guildsNFolders) {
                  if (closure_1_28(constants2.GUILDS, id, item10087.id)) {
                    let obj22 = { section: null };
                    obj22.section = num6 + constants.GUILDS;
                    obj4.return();
                    return obj22;
                  } else {
                    let children = item10087.children;
                    for (const item10101 of children) {
                      if (closure_1_28(constants2.GUILDS, id, item10101.id)) {
                        let obj23 = { section: null, item: null };
                        obj23.section = num6 + constants.GUILDS;
                        obj23.item = num7;
                        obj5.return();
                        obj4.return();
                        return obj23;
                      } else {
                        num7 = num7 + 1;
                        continue;
                      }
                    }
                    num6 = num6 + 1;
                    num7 = 0;
                    continue;
                  }
                }
                let num8 = 0;
                for (const item10131 of geoRestrictedGuilds) {
                  if (closure_1_28(constants2.GUILDS, id, item10131.id)) {
                    let obj24 = { section: null, item: null };
                    obj24.section = num6 + constants.GUILDS;
                    obj24.item = num8;
                    obj8.return();
                    return obj24;
                  } else {
                    num8 = num8 + 1;
                    continue;
                  }
                }
              }
            }
          }
        })({
          id,
          conjurePinnedProjectIds,
          lurkingGuildsIds,
          guestGuildIds,
          privateChannelIds,
          guildsNFolders,
          pendingFolderNode,
          geoRestrictedGuilds,
        });
      };
      return obj;
    }, items17),
  };
}
