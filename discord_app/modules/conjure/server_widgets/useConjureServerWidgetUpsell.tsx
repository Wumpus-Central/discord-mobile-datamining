// discord_app/modules/conjure/server_widgets/useConjureServerWidgetUpsell.tsx
import Storage4 from "../../../../discord_common/js/packages/storage/Storage.tsx";
import preloaded_user_settings from "../../../../discord_common/js/packages/protos/discord_protos/discord_users/v1/preloaded_user_settings.tsx";
import utils_FunctionUtils from "../../../../discord_common/js/shared/utils/FunctionUtils.tsx";
import useConjureCopyWidgetSetup from "../remix/useConjureCopyWidgetSetup.tsx";
import ApplicationWidgetConfigActions from "../../application_widget/ApplicationWidgetConfigActions.tsx";
import useUserProfileWidgetsDefault from "../../user_profile/hooks/useUserProfileWidgets.tsx";
import useConjureServerWidgetOffers from "useConjureServerWidgetOffers.tsx";
import useIsWidgetLimitReachedDefault from "../../user_profile/hooks/useIsWidgetLimitReached.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ApplicationWidgetConfigStore from "../../application_widget/ApplicationWidgetConfigStore.tsx";
import UserSettingsProtoStore from "../../user_settings/UserSettingsProtoStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import ConjureRemixStore from "../remix/ConjureRemixStore.tsx";
import ConjureServerWidgetStore from "ConjureServerWidgetStore.tsx";

const require = globalThis.__r;

require = fn;
function getLegacyDismissedGuildIds(arg0) {
  if (null == arg0) {
    let tmp5 = closure_14;
  } else {
    const Storage = Storage4.Storage;
    value = Storage.get(conjureServerWidgetUpsellDismissals);
    tmp5 = undefined;
    if (value != null) {
      tmp5 = value[arg0];
    }
    if (tmp5 == null) {
      tmp5 = closure_14;
    }
  }
  return tmp5;
}
function migrateLegacyServerWidgetUpsellDismissals() {
  const self = this;
  const apply = closure_17.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_17 = async function _migrateLegacyServerWidgetUpsellDismissals(arg0) {
  if (c4 === 2) {
    c4 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp4 === 3) {
    if (arg0 === 1) {
      throw value;
    } else if (arg0 === 2) {
      const obj2 = { value, done: true };
      return obj2;
    } else {
      return { value: "IconComponent", done: "IconComponent" };
    }
  } else {
    try {
      c4 = 2;
      if (0 === c3) {
        if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp2;
          closure_130_0 = closure_0;
          closure_130_1 = undefined;
          closure_130_2 = undefined;
          const arr3 = getLegacyDismissedGuildIds(closure_0);
          closure_130_1 = arr3;
          if (0 !== arr3.length) {
            let found = importDefault.filter(
              (guild_id) => null != guild_id.guild_id && closure_1_1.includes(guild_id.guild_id),
            );
            closure_130_2 = found;
            if (found.length > 0) {
              const PreloadedUserSettingsActionCreators =
                require("UserSettingsProtoActionCreators").PreloadedUserSettingsActionCreators;
              c3 = 1;
              c4 = 1;
              const obj4 = {
                value: PreloadedUserSettingsActionCreators.updateAsync(
                  "applications",
                  async (appSettings) => {
                    const found = closure_1_2.filter((item) => {
                      let prop;
                      if (appSettings.appSettings[item.application_id] != null) {
                        prop = tmp.serverWidgetUpsellDismissed;
                      }
                      return !prop;
                    });
                    if (0 === found.length) {
                      return false;
                    } else {
                      const iter = found[Symbol.iterator]();
                      const nextResult = iter.next();
                      while (iter !== undefined) {
                        let ApplicationSettings = appSettings(closure_2[10]).ApplicationSettings;
                        let obj = {};
                        let merged = Object.assign(appSettings.appSettings[nextResult.application_id]);
                        obj.serverWidgetUpsellDismissed = true;
                        appSettings.appSettings[nextResult.application_id] = ApplicationSettings.create(obj);
                        continue;
                      }
                    }
                  },
                  require("UserSettingsProtoActionCreators").UserSettingsDelay.INFREQUENT_USER_ACTION,
                ),
                done: false,
              };
              return obj4;
            }
          }
          c4 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else if (arg0 === 1) {
        c4 = 3;
        throw value;
      } else if (arg0 === 2) {
        c4 = 3;
        let obj = { value, done: true };
        return obj;
      }
      (function removeLegacyDismissals(arg0) {
        closure_0 = arg0;
        const Storage = closure_1_0(closure_1_2[11]).Storage;
        let obj = Storage.get(closure_1_13);
        if (obj == null) {
          obj = {};
        }
        const entries = Object.entries(obj);
        const fromEntriesResult = Object.fromEntries(
          entries.filter((item) => {
            [tmp] = item;
            return tmp !== closure_0;
          }),
        );
        if (0 === Object.keys(fromEntriesResult).length) {
          const Storage3 = closure_1_0(closure_1_2[11]).Storage;
          Storage3.remove(closure_1_13);
        } else {
          const Storage2 = closure_1_0(closure_1_2[11]).Storage;
          const result = Storage2.set(closure_1_13, fromEntriesResult);
        }
      })(closure_130_0);
    } catch (tmp11) {
      c4 = tmp;
      throw tmp11;
    }
  }
};
const FetchState = fn(10835).FetchState;
const conjureServerWidgetUpsellDismissals = "conjureServerWidgetUpsellDismissals";
let closure_14 = [];
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/server_widgets/useConjureServerWidgetUpsell.tsx");

export function dismissServerWidgetUpsell(applicationId) {
  _require = applicationId;
  const PreloadedUserSettingsActionCreators =
    require("UserSettingsProtoActionCreators").PreloadedUserSettingsActionCreators;
  PreloadedUserSettingsActionCreators.updateAsync(
    "applications",
    async (appSettings) => {
      let prop;
      if (appSettings.appSettings[closure_0] != null) {
        prop = tmp2.serverWidgetUpsellDismissed;
      }
      if (prop) {
        return false;
      } else {
        const ApplicationSettings = preloaded_user_settings.ApplicationSettings;
        const obj = {};
        const merged = Object.assign(tmp2);
        obj.serverWidgetUpsellDismissed = true;
        appSettings.appSettings[closure_0] = ApplicationSettings.create(obj);
      }
    },
    require("UserSettingsProtoActionCreators").UserSettingsDelay.INFREQUENT_USER_ACTION,
  );
}
export { migrateLegacyServerWidgetUpsellDismissals };
export function useConjureServerWidgetUpsellOffers() {
  const tmp = require("useConjureServerWidgetOffers")();
  _require = tmp;
  const tmp2 = require("useIsWidgetLimitReached")();
  importDefault = tmp2;
  items = [UserSettingsProtoStore];
  stateFromStores = require("initialize").useStateFromStores(items, () => {
    const applications = settings.settings.applications;
    let appSettings;
    if (applications != null) {
      appSettings = applications.appSettings;
    }
    return appSettings;
  });
  let obj = require("initialize");
  const items1 = [UserStore];
  const stateFromStores1 = require("initialize").useStateFromStores(items1, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  let obj2 = require("initialize");
  const items2 = [ConjureServerWidgetStore];
  const stateFromStores2 = require("initialize").useStateFromStores(items2, () => {
    let projects = null;
    if ("success" === fetchState.getFetchState()) {
      projects = fetchState.getProjects();
    }
    return projects;
  });
  let tmp6 = stateFromStores1(
    first.useState(() => {
      if (null == stateFromStores1) {
        let tmp6 = closure_14;
      } else {
        const Storage = Storage4.Storage;
        value = Storage.get(conjureServerWidgetUpsellDismissals);
        tmp6 = undefined;
        if (value != null) {
          tmp6 = value[tmp];
        }
        if (tmp6 == null) {
          tmp6 = closure_14;
        }
      }
      return tmp6;
    }),
    2,
  );
  first = tmp6[0];
  closure_6 = tmp6[1];
  const items3 = [stateFromStores1, stateFromStores2, first];
  const effect = first.useEffect(() => {
    if (null != stateFromStores1) {
      if (null != stateFromStores2) {
        if (0 !== first.length) {
          closure_0 = stateFromStores2(function* () {
            if (c2 === 2) {
              c2 = 3;
              throw new TypeError("Generator functions may not be called on executing generators");
            } else if (tmp4 === 3) {
              if (arg0 === 1) {
                throw value;
              } else if (arg0 === 2) {
                const obj2 = { value, done: true };
                return obj2;
              } else {
                return { value: "IconComponent", done: "IconComponent" };
              }
            } else {
              try {
                c2 = 2;
                if (0 === c1) {
                  if (arg0 === 1) {
                    c2 = 3;
                    throw value;
                  } else if (arg0 === 2) {
                    c2 = 3;
                    const obj3 = { value, done: true };
                    return obj3;
                  } else {
                    closure_0 = tmp2;
                    c1 = 1;
                    c2 = 1;
                    const obj4 = {
                      value: migrateLegacyServerWidgetUpsellDismissals(stateFromStores1, stateFromStores2),
                      done: false,
                    };
                    return obj4;
                  }
                } else if (arg0 === 1) {
                  c2 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c2 = 3;
                  const obj = { value, done: true };
                  return obj;
                } else {
                  closure_1_6(getLegacyDismissedGuildIds(stateFromStores1));
                  c2 = 3;
                  return { value: "IconComponent", done: "IconComponent" };
                }
              } catch (tmp14) {
                c2 = tmp;
                throw tmp14;
              }
            }
          });
          (function migrate() {
            const self = this;
            const apply = closure_0.apply;
            if (typeof apply === "unknown") {
              let applyArgumentsResult = HermesBuiltin.applyArguments(self);
            } else {
              applyArgumentsResult = apply(self, arguments);
            }
            return applyArgumentsResult;
          })();
        }
      }
    }
  }, items3);
  const items4 = [tmp, stateFromStores, tmp2, first];
  return first.useMemo(() => {
    if (closure_1) {
      items = [];
    } else {
      let found = closure_0.filter((guildId) => !first.includes(guildId.guildId));
      items = found.flatMap((item) => {
        ({ guildId: closure_0, widgets } = item);
        const found = widgets.filter((item) => {
          let prop;
          if (closure_1_2 != null) {
            if (tmp[item.applicationId] != null) {
              prop = tmp4.serverWidgetUpsellDismissed;
            }
          }
          return !prop;
        });
        return found.map((widget) => ({ guildId, widget }));
      });
    }
    return items;
  }, items4);
}
export function useConjureCopyWidgetUpsellOffers() {
  items = [ConjureRemixStore];
  stateFromStores = stateFromStores(504).useStateFromStores(items, () =>
    offeredCopyWidgetApplicationIds.getOfferedCopyWidgetApplicationIds(),
  );
  closure_129_0 = stateFromStores;
  let obj = stateFromStores(504);
  closure_129_1 = noop.useRef(new Set());
  const items1 = [stateFromStores];
  const effect = noop.useEffect(() => {
    for (const item10007 of stateFromStores) {
      let current = ref.current;
      if (!current.has(item10007)) {
        let fetchState = ApplicationWidgetConfigStore.getFetchState(item10007);
        let tmp8 = fetchState !== FetchState.NOT_FETCHED;
        if (tmp8) {
          tmp8 = tmp6 !== tmp7.FAILURE;
        }
        if (!tmp8) {
          let current2 = ref.current;
          let addResult = current2.add(item10007);
          let obj = utils_FunctionUtils;
          let obj2 = ApplicationWidgetConfigActions;
          let ignoreErrorsResult = obj.ignoreErrors(obj2.fetchWidgetConfigs(item10007));
        }
      }
      continue;
    }
  }, items1);
  const tmp4 = useIsWidgetLimitReachedDefault();
  importDefault = tmp4;
  set = new Set();
  const items2 = [UserStore];
  const stateFromStores1 = stateFromStores(504).useStateFromStores(items2, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    return id;
  });
  const tmp6 = useUserProfileWidgetsDefault(stateFromStores1);
  dependencyMap = tmp6;
  let obj2 = stateFromStores(504);
  const items3 = [ApplicationWidgetConfigStore];
  const stateFromStores2 = stateFromStores(504).useStateFromStores(items3, () =>
    allConfigsByApplication.getAllConfigsByApplication(),
  );
  const items4 = [stateFromStores, tmp4, tmp6, stateFromStores2];
  return noop.useMemo(() => {
    if (!closure_1) {
      if (0 !== set.length) {
        const _Set = Set;
        const found = dependencyMap.filter((item) => item instanceof set(7851).ApplicationWidget);
        set = new Set(found.map((applicationId) => applicationId.applicationId));
        const found1 = arr.filter((item) => {
          const hasItem = set.has(item);
          let result = !hasItem;
          if (!hasItem) {
            result = useConjureServerWidgetOffers.hasOfferableWidgetConfig(stateFromStores2[item]);
          }
          return result;
        });
        return found1.map((applicationId) => {
          const applicationWidget = new set(7851).ApplicationWidget({ applicationId });
          return applicationWidget;
        });
      }
      arr = set;
    }
    return [];
  }, items4);
}
export function useConjureCopyWidgetUpsellCard(userId, widget, showToast) {
  _require = showToast;
  function dismiss() {
    const result = useConjureCopyWidgetSetup.setConjureCopyWidgetOffered(applicationId, false);
  }
  const applicationId = widget.applicationId;
  const getOrFetchApplication = require("useGetOrFetchApplications").useGetOrFetchApplication(applicationId);
  const tmp5 = applicationId(dismiss[19])(userId, applicationId);
  _require = tmp5;
  items = [tmp5];
  const memo = noop.useMemo(() => {
    const obj = {};
    const merged = Object.assign(closure_0);
    obj.isLoading = false;
    obj.hasIdentity = true;
    return obj;
  }, items);
  let obj = require("useGetOrFetchApplications");
  const tmp = _require;
  const tmp4 = applicationId;
  const conjureWidgetAdd = require("useConjureAddWidgetToProfile").useConjureWidgetAdd(
    asyncGeneratorStep(async () => {
      if (dismiss === 2) {
        dismiss = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp3 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj3 = { value, done: true };
          return obj3;
        } else {
          return { value: "IconComponent", done: "IconComponent" };
        }
      } else {
        try {
          dismiss = 2;
          if (0 === c1) {
            if (arg0 === 1) {
              dismiss = 3;
              throw value;
            } else if (arg0 === 2) {
              dismiss = 3;
              const obj4 = { value, done: true };
              return obj4;
            } else {
              c1 = 1;
              dismiss = 1;
              const obj5 = { value: tmp4(dismiss[23]).addOwnConjureWidgetToProfile(applicationId, tmp4), done: false };
              return obj5;
            }
          } else if (arg0 === 1) {
            dismiss = 3;
            throw value;
          } else if (arg0 === 2) {
            dismiss = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            if (value) {
              closure_128_2();
            }
            dismiss = 3;
            return { value: "IconComponent", done: "IconComponent" };
          }
        } catch (tmp12) {
          dismiss = tmp;
          throw tmp12;
        }
      }
    }),
  );
  let tmp8 = null;
  if (null != getOrFetchApplication) {
    let obj3 = {};
    let merged = Object.assign(conjureWidgetAdd);
    obj3.rendererProps = memo;
    const intl = tmp(tmp2[24]).intl;
    let obj4 = { applicationName: getOrFetchApplication.name };
    obj3.description = intl.formatToPlainString(tmp4(tmp2[25]).Kj3y54, obj4);
    obj3.dismiss = dismiss;
    obj3.dismissDisabled = conjureWidgetAdd.adding;
    tmp8 = obj3;
  }
  return tmp8;
}
export function useConjureServerWidgetUpsellDetails(userId, widget, guildId) {
  _require = guildId;
  const applicationId = widget.applicationId;
  items = [GuildStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => GuildStore.getGuild(closure_0));
  const obj = require("initialize");
  const tmp = _require;
  const getOrFetchApplication = require("useGetOrFetchApplications").useGetOrFetchApplication(applicationId);
  const obj2 = require("useGetOrFetchApplications");
  const items1 = [ConjureServerWidgetStore];
  const items2 = [applicationId];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items1,
    () => {
      const project = ConjureServerWidgetStore.getProject(applicationId);
      let owner_user_id;
      if (project != null) {
        owner_user_id = project.owner_user_id;
      }
      return owner_user_id;
    },
    items2,
  );
  const obj3 = require("initialize");
  let tmp6;
  if (obj4.useIsConjureGuildEnabled(obj5)) {
    tmp6 = stateFromStores1;
  }
  obj4 = require("ConjureGuildExperiment");
  obj5 = { guildId, location: "ConjureServerWidgetUpsell" };
  const messageAuthorUser = tmp(11913).useMessageAuthorUser(tmp6);
  const tmp8 = applicationId(15084)(userId, applicationId);
  _require = tmp8;
  [][0] = tmp8;
  let tmp10 = null;
  if (null != stateFromStores) {
    tmp10 = null;
    if (null != getOrFetchApplication) {
      const obj6 = { guild: stateFromStores, application: getOrFetchApplication, creator: null, rendererProps: null };
      let tmp11 = null;
      if (null != tmp6) {
        tmp11 = messageAuthorUser;
      }
      obj6.creator = tmp11;
      obj6.rendererProps = tmp9;
      tmp10 = obj6;
    }
  }
  return tmp10;
}
