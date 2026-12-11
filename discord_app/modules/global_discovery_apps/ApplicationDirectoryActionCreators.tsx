// discord_app/modules/global_discovery_apps/ApplicationDirectoryActionCreators.tsx
import asyncGeneratorStep from "../../../_runtime/00005_asyncGeneratorStep.js";
import DevSettingsStore from "../devtools/dev_settings/DevSettingsStore.tsx";
import LocaleStore from "../user_settings/LocaleStore.tsx";
import DeveloperOptionsStore from "../../stores/DeveloperOptionsStore.tsx";
import ApplicationDirectoryApplicationsStore from "stores/ApplicationDirectoryApplicationsStore.tsx";
import ApplicationDirectoryCategoriesStore from "stores/ApplicationDirectoryCategoriesStore.tsx";
import ApplicationDirectoryCollectionsStore from "stores/ApplicationDirectoryCollectionsStore.tsx";
import ApplicationDirectorySearchStore from "stores/ApplicationDirectorySearchStore.tsx";
import ApplicationDirectorySimilarApplicationsStore from "stores/ApplicationDirectorySimilarApplicationsStore.tsx";
import MyGuildApplicationsStore from "stores/MyGuildApplicationsStore.tsx";
import Dispatcher from "../../Dispatcher.tsx";

const require = globalThis.__r;

const require = fn;
let closure_22 = async function _getApplication(arg0) {
  if (c8 === 2) {
    c8 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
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
      c8 = 2;
      if (0 === c7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_4 = tmp3;
          closure_3 = tmp7;
          closure_131_1 = undefined;
          closure_131_0 = closure_0;
          let obj5 = closure_1;
          if (closure_1 === undefined) {
            obj5 = {};
          }
          closure_131_1 = obj5;
          closure_131_2 = undefined;
          let applicationFetchState;
          let applicationLastFetchTime;
          let dontRefetchMs;
          let noCache;
          closure_131_7 = undefined;
          c7 = 1;
          c8 = 1;
          return { value: "format", done: null };
        }
      } else {
        if (1 === tmp7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            const _Date = Date;
            closure_131_2 = Date.now();
            applicationFetchState = closure_132_6.getApplicationFetchState(closure_131_0);
            applicationLastFetchTime = closure_132_6.getApplicationLastFetchTime(closure_131_0);
            dontRefetchMs = closure_131_1.dontRefetchMs;
            noCache = closure_131_1.noCache;
            if (applicationFetchState !== closure_132_7.FETCHING) {
              if (null != applicationLastFetchTime) {
                closure_2 = dontRefetchMs;
                if (dontRefetchMs == null) {
                  closure_2 = closure_132_18;
                }
              }
              const obj8 = { type: "APPLICATION_DIRECTORY_FETCH_APPLICATION", applicationId: closure_131_0 };
              closure_132_1(closure_132_2[11]).dispatch(obj8);
              c6 = 1;
              const HTTP = closure_132_0(closure_132_2[13]).HTTP;
              const request = { url: closure_132_17.APPLICATION_DIRECTORY_APPLICATION(closure_131_0), query: null, rejectWithError: true };
              const obj9 = { locale: closure_132_5.locale, nocache: noCache };
              request.query = obj9;
              c7 = 3;
              c8 = 1;
              const obj10 = { value: HTTP.get(request), done: false };
              return obj10;
            }
          }
        } else {
          if (2 === tmp7) {
            c6 = 0;
            const obj11 = { type: "APPLICATION_DIRECTORY_FETCH_APPLICATION_FAILURE", applicationId: closure_131_0, isInvalidApplication: true };
            closure_132_1(closure_132_2[11]).dispatch(obj11);
            const obj4 = closure_132_1(closure_132_2[11]);
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_131_7 = value;
            const obj12 = { type: "APPLICATION_DIRECTORY_FETCH_APPLICATION_SUCCESS", application: closure_131_7.body };
            closure_132_1(closure_132_2[11]).dispatch(obj12);
            c6 = 0;
            const obj = closure_132_1(closure_132_2[11]);
          }
          c6 = 0;
          c8 = 3;
          const obj13 = { value, done: true };
          return obj13;
        }
        c8 = 3;
      }
    } catch (tmp44) {
      closure_5 = tmp44;
      if (tmp4 === c6) {
        c8 = tmp2;
        throw tmp44;
      } else {
        c7 = tmp;
      }
    }
  }
};
let closure_23 = async function _getCategories() {
  if (c3 === 2) {
    c3 = 3;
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
      c3 = 2;
      if (0 === c2) {
        if (arg0 === 1) {
          c3 = 3;
          throw value;
        } else if (arg0 === 2) {
          c3 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_1 = tmp2;
          closure_0 = tmp5;
          closure_128_0 = undefined;
          const _Date = Date;
          const timestamp = Date.now();
          lastFetchTimeMs = lastFetchTimeMs.getLastFetchTimeMs();
          if (null != lastFetchTimeMs) {
            if (lastFetchTimeMs + collapsedCategories > timestamp) {
              c3 = 3;
            }
          }
          const HTTP = require("HTTPUtils").HTTP;
          const request = { url: constants.APPLICATION_DIRECTORY_CATEGORIES, query: null, rejectWithError: null };
          const obj4 = { locale: locale.locale };
          request.query = obj4;
          request.rejectWithError = require("HTTPUtils").rejectWithMigratedError();
          c2 = 1;
          c3 = 1;
          const obj5 = { value: HTTP.get(request), done: false };
          return obj5;
        }
      } else if (arg0 === 1) {
        c3 = 3;
        throw value;
      } else if (arg0 !== 2) {
        closure_128_0 = value;
        const obj7 = { type: "APPLICATION_DIRECTORY_FETCH_CATEGORIES_SUCCESS", categories: closure_128_0.body };
        closure_129_1(closure_129_2[11]).dispatch(obj7);
        const obj = closure_129_1(closure_129_2[11]);
      }
      c3 = 3;
      const obj8 = { value, done: true };
      return obj8;
    } catch (tmp18) {
      c3 = tmp;
      throw tmp18;
    }
  }
};
let closure_24 = async function _getSimilarApplications(arg0) {
  if (c8 === 2) {
    c8 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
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
      c8 = 2;
      if (0 === c7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_4 = tmp3;
          closure_3 = tmp7;
          closure_131_0 = undefined;
          closure_131_1 = undefined;
          closure_131_2 = undefined;
          ({ applicationId: closure_131_0, guildId: closure_131_1, options: closure_131_2 } = closure_0);
          let page2;
          closure_131_4 = undefined;
          let fetchState;
          let lastFetchTimeMs2;
          closure_131_7 = undefined;
          c7 = 1;
          c8 = 1;
          return { value: "format", done: null };
        }
      } else {
        if (1 === tmp7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            let page = closure_131_2;
            if (closure_131_2 == null) {
              page = {};
            }
            page2 = page.page;
            const _Date = Date;
            closure_131_4 = Date.now();
            const obj7 = { applicationId: closure_131_0, guildId: closure_131_1 };
            fetchState = closure_132_13.getFetchState(obj7);
            const obj8 = { applicationId: closure_131_0, guildId: closure_131_1 };
            const similarApplications = closure_132_13.getSimilarApplications(obj8);
            let lastFetchTimeMs = similarApplications;
            if (similarApplications == null) {
              lastFetchTimeMs = {};
            }
            lastFetchTimeMs2 = lastFetchTimeMs.lastFetchTimeMs;
            if (fetchState !== closure_132_14.FETCHING) {
              const obj9 = { type: "APPLICATION_DIRECTORY_FETCH_SIMILAR_APPLICATIONS", applicationId: closure_131_0, guildId: closure_131_1, page: page2 };
              closure_132_1(closure_132_2[11]).dispatch(obj9);
              c6 = 1;
              const HTTP = closure_132_0(closure_132_2[13]).HTTP;
              const request = { url: closure_132_17.APPLICATION_DIRECTORY_SIMILAR(closure_131_0), query: null, rejectWithError: true };
              const obj10 = { guild_id: closure_131_1, page: page2, locale: closure_132_5.locale };
              request.query = obj10;
              c7 = 3;
              c8 = 1;
              const obj11 = { value: HTTP.get(request), done: false };
              return obj11;
            }
          }
        } else {
          if (2 === tmp7) {
            c6 = 0;
            const obj12 = { type: "APPLICATION_DIRECTORY_FETCH_SIMILAR_APPLICATIONS_FAILURE", applicationId: closure_131_0, guildId: closure_131_1, page: page2 };
            closure_132_1(closure_132_2[11]).dispatch(obj12);
            const obj2 = closure_132_1(closure_132_2[11]);
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_131_7 = value;
            const obj13 = { type: "APPLICATION_DIRECTORY_FETCH_SIMILAR_APPLICATIONS_SUCCESS", applicationId: closure_131_0, guildId: closure_131_1, similarApplications: closure_131_7.body.applications, loadId: closure_131_7.body.load_id, page: page2, totalPages: closure_131_7.body.num_pages };
            closure_132_1(closure_132_2[11]).dispatch(obj13);
            c6 = 0;
            const obj14 = closure_132_1(closure_132_2[11]);
          }
          c6 = 0;
          c8 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c8 = 3;
      }
    } catch (tmp54) {
      closure_5 = tmp54;
      if (tmp4 === c6) {
        c8 = tmp2;
        throw tmp54;
      } else {
        c7 = tmp;
      }
    }
  }
};
let closure_25 = async function _search(arg0) {
  if (c8 === 2) {
    c8 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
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
      c8 = 2;
      if (0 === c7) {
        if (arg0 === 1) {
          c8 = 3;
          throw value;
        } else if (arg0 === 2) {
          c8 = 3;
          const obj4 = { value, done: true };
          return obj4;
        } else {
          closure_4 = tmp3;
          closure_3 = tmp7;
          closure_131_0 = undefined;
          closure_131_1 = undefined;
          closure_131_2 = undefined;
          closure_131_3 = undefined;
          ({ query: closure_131_0, guildId: closure_131_1, options: closure_131_2, onSuccessCallback: closure_131_3 } = closure_0);
          closure_131_4 = undefined;
          let page;
          let pageSize;
          let categoryId;
          let integrationType;
          closure_131_9 = undefined;
          closure_131_10 = undefined;
          closure_131_11 = undefined;
          closure_131_12 = undefined;
          let source;
          closure_131_14 = undefined;
          closure_131_15 = undefined;
          let fetchState;
          let lastFetchTimeMs2;
          closure_131_18 = undefined;
          c7 = 1;
          c8 = 1;
          return { value: "format", done: null };
        }
      } else {
        if (1 === tmp7) {
          if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 === 2) {
            c8 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            closure_1 = closure_131_2;
            if (closure_131_2 == null) {
              closure_1 = {};
            }
            closure_131_4 = closure_1;
            page = closure_131_4.page;
            pageSize = closure_131_4.pageSize;
            categoryId = closure_131_4.categoryId;
            integrationType = closure_131_4.integrationType;
            closure_131_9 = closure_131_4.minUserInstallCommandCount;
            closure_131_10 = closure_131_4.excludeAppsWithCustomInstallUrl;
            closure_131_11 = closure_131_4.excludeNonEmbeddedApps;
            closure_131_12 = closure_131_4.excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand;
            source = closure_131_4.source;
            if (undefined === source) {
              let APP_DIRECTORY = closure_132_0(closure_132_2[14]).SearchAppsRequestSource.APP_DIRECTORY;
            } else {
              APP_DIRECTORY = source;
            }
            closure_131_14 = APP_DIRECTORY;
            const _Date = Date;
            closure_131_15 = Date.now();
            const obj7 = { query: closure_131_0, guildId: closure_131_1, page, pageSize, categoryId, integrationType };
            fetchState = closure_132_11.getFetchState(obj7);
            const obj8 = { query: closure_131_0, guildId: closure_131_1, page, pageSize, categoryId, integrationType };
            const searchResults = closure_132_11.getSearchResults(obj8);
            let lastFetchTimeMs = searchResults;
            if (searchResults == null) {
              lastFetchTimeMs = {};
            }
            lastFetchTimeMs2 = lastFetchTimeMs.lastFetchTimeMs;
            if (fetchState !== closure_132_12.FETCHING) {
              const obj9 = { type: "APPLICATION_DIRECTORY_FETCH_SEARCH", query: closure_131_0, guildId: closure_131_1, page, pageSize, categoryId, integrationType, minUserInstallCommandCount: closure_131_9, excludeAppsWithCustomInstallUrl: closure_131_10, excludeNonEmbeddedApps: closure_131_11, excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: closure_131_12, source: closure_131_14 };
              closure_132_1(closure_132_2[11]).dispatch(obj9);
              c6 = 1;
              const HTTP = closure_132_0(closure_132_2[13]).HTTP;
              const request = { url: closure_132_17.APPLICATION_DIRECTORY_SEARCH, query: null, rejectWithError: true };
              const obj10 = { query: closure_131_0, guild_id: closure_131_1, page, page_size: pageSize, category_id: categoryId, locale: closure_132_5.locale, integration_type: integrationType, min_user_install_command_count: closure_131_9, exclude_apps_with_custom_install_url: closure_131_10, exclude_non_embedded_apps: closure_131_11, exclude_embedded_apps_without_primary_entry_point_app_command: closure_131_12, source: closure_131_14 };
              request.query = obj10;
              c7 = 3;
              c8 = 1;
              const obj11 = { value: HTTP.get(request), done: false };
              return obj11;
            }
          }
        } else {
          if (2 === tmp7) {
            c6 = 0;
            const obj12 = { type: "APPLICATION_DIRECTORY_FETCH_SEARCH_FAILURE", query: closure_131_0, guildId: closure_131_1, page, pageSize, categoryId, integrationType, minUserInstallCommandCount: closure_131_9, excludeAppsWithCustomInstallUrl: closure_131_10, excludeNonEmbeddedApps: closure_131_11, excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: closure_131_12, source: closure_131_14 };
            closure_132_1(closure_132_2[11]).dispatch(obj12);
            const obj2 = closure_132_1(closure_132_2[11]);
          } else if (arg0 === 1) {
            c8 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_131_18 = value;
            const obj13 = { type: "APPLICATION_DIRECTORY_FETCH_SEARCH_SUCCESS", query: closure_131_0, guildId: closure_131_1, page, pageSize, categoryId, integrationType, result: null, minUserInstallCommandCount: null, excludeAppsWithCustomInstallUrl: null, excludeNonEmbeddedApps: null, excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand: null, source: null };
            const obj15 = { results: closure_131_18.body.results, countsByCategory: closure_131_18.body.counts_by_category, totalCount: closure_131_18.body.result_count, totalPages: closure_131_18.body.num_pages, type: closure_131_18.body.type, loadId: closure_131_18.body.load_id };
            obj13.result = obj15;
            obj13.minUserInstallCommandCount = closure_131_9;
            obj13.excludeAppsWithCustomInstallUrl = closure_131_10;
            obj13.excludeNonEmbeddedApps = closure_131_11;
            obj13.excludeEmbeddedAppsWithoutPrimaryEntryPointAppCommand = closure_131_12;
            obj13.source = closure_131_14;
            closure_132_1(closure_132_2[11]).dispatch(obj13);
            if (closure_131_3 != null) {
              tmp134(closure_131_18.body.result_count);
            }
            c6 = 0;
            const obj14 = closure_132_1(closure_132_2[11]);
          }
          c6 = 0;
          c8 = 3;
          const obj = { value, done: true };
          return obj;
        }
        c8 = 3;
      }
    } catch (tmp103) {
      closure_5 = tmp103;
      if (tmp4 === c6) {
        c8 = tmp2;
        throw tmp103;
      } else {
        c7 = tmp;
      }
    }
  }
};
let closure_26 = async function _fetchCollections() {
  if (c6 === 2) {
    c6 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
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
      c6 = 2;
      if (0 === c5) {
        if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c6 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_2 = tmp3;
          closure_1 = tmp7;
          closure_129_0 = undefined;
          closure_129_1 = undefined;
          let obj5 = closure_0;
          if (closure_0 === undefined) {
            obj5 = {};
          }
          let APPLICATION_DIRECTORY = obj5.surface;
          if (APPLICATION_DIRECTORY === undefined) {
            APPLICATION_DIRECTORY = require("ApplicationCollectionSurface").ApplicationCollectionSurface.APPLICATION_DIRECTORY;
          }
          closure_129_0 = APPLICATION_DIRECTORY;
          let ACTIVE = obj5.activeState;
          if (ACTIVE === undefined) {
            ACTIVE = require("ApplicationCollectionActiveState").ApplicationCollectionActiveState.ACTIVE;
          }
          closure_129_1 = ACTIVE;
          closure_129_2 = undefined;
          closure_129_3 = undefined;
          let fetchState;
          let lastFetchTimeMs;
          closure_129_6 = undefined;
          closure_129_7 = undefined;
          c5 = 1;
          c6 = 1;
          return { value: "format", done: null };
        }
      } else {
        if (1 === tmp7) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj7 = { value, done: true };
            return obj7;
          } else {
            closure_129_2 = closure_130_4.get("disable_app_collections_cache");
            const _Date = Date;
            closure_129_3 = Date.now();
            const obj8 = { surface: closure_129_0, activeState: closure_129_1 };
            fetchState = closure_130_9.getFetchState(obj8);
            const obj9 = { surface: closure_129_0, activeState: closure_129_1 };
            lastFetchTimeMs = closure_130_9.getLastFetchTimeMs(obj9);
            if (fetchState !== closure_130_10.FETCHING) {
              let tmp29 = !closure_129_2;
              if (!closure_129_2) {
                tmp29 = closure_129_1 === closure_130_0(closure_130_2[18]).ApplicationCollectionActiveState.ACTIVE;
              }
              closure_129_6 = tmp29;
              const obj11 = { type: "APPLICATION_DIRECTORY_FETCH_COLLECTIONS", surface: closure_129_0, activeState: closure_129_1 };
              closure_130_1(closure_130_2[11]).dispatch(obj11);
              c4 = 1;
              const HTTP = closure_130_0(closure_130_2[13]).HTTP;
              let get = HTTP.get;
              const request = { url: closure_130_17.APPLICATION_DIRECTORY_COLLECTIONS, query: null, rejectWithError: true };
              const obj12 = { surface: closure_129_0, active_state: closure_129_1, platform: null, locale: null, cache: null };
              const obj6 = closure_130_1(closure_130_2[11]);
              let locale = closure_130_0;
              let tmp55 = closure_130_2;
              if (obj10.isAndroid()) {
                let WEB = locale(tmp55[16]).ApplicationCollectionPlatforms.ANDROID;
              } else {
                const localeResult = locale(tmp55[15]);
                const ApplicationCollectionPlatforms = closure_130_0(closure_130_2[16]).ApplicationCollectionPlatforms;
                if (isIOSResult) {
                  WEB = ApplicationCollectionPlatforms.IOS;
                } else {
                  WEB = ApplicationCollectionPlatforms.WEB;
                }
                isIOSResult = locale(tmp55[15]).isIOS();
              }
              obj12.platform = WEB;
              locale = closure_130_5.locale;
              obj12.locale = locale;
              tmp55 = closure_129_6;
              obj12.cache = closure_129_6;
              request.query = obj12;
              get = get(request);
              c5 = 3;
              c6 = 1;
              obj10 = closure_130_0(closure_130_2[15]);
            }
          }
        } else {
          if (2 === tmp7) {
            c4 = 0;
            const obj13 = { type: "APPLICATION_DIRECTORY_FETCH_COLLECTIONS_FAILURE", surface: closure_129_0, activeState: closure_129_1 };
            closure_130_1(closure_130_2[11]).dispatch(obj13);
            const obj4 = closure_130_1(closure_130_2[11]);
          } else if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 !== 2) {
            closure_129_7 = value;
            const obj14 = { type: "APPLICATION_DIRECTORY_FETCH_COLLECTIONS_SUCCESS", collections: closure_129_7.body, surface: closure_129_0, activeState: closure_129_1 };
            closure_130_1(closure_130_2[11]).dispatch(obj14);
            c4 = 0;
            const obj = closure_130_1(closure_130_2[11]);
          }
          c4 = 0;
          c6 = 3;
          const obj15 = { value, done: true };
          return obj15;
        }
        c6 = 3;
      }
    } catch (tmp67) {
      closure_3 = tmp67;
      if (tmp4 === c4) {
        c6 = tmp2;
        throw tmp67;
      } else {
        c5 = tmp;
      }
    }
  }
};
let closure_27 = async function _fetchIntegrationApplicationIdsForMyGuilds() {
  if (c5 === 2) {
    c5 = 3;
    throw new TypeError("Generator functions may not be called on executing generators");
  } else if (tmp6 === 3) {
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
      c5 = 2;
      if (0 === c4) {
        if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 === 2) {
          c5 = 3;
          const obj3 = { value, done: true };
          return obj3;
        } else {
          closure_1 = tmp3;
          closure_0 = tmp7;
          closure_128_0 = undefined;
          closure_128_1 = undefined;
          const _Date = Date;
          const timestamp = Date.now();
          const fetchState = MyGuildApplicationsStore.getFetchState();
          const lastFetchTimeMs = MyGuildApplicationsStore.getLastFetchTimeMs();
          const nextFetchRetryTimeMs = MyGuildApplicationsStore.getNextFetchRetryTimeMs();
          if (fetchState !== constants.FETCHING) {
            if (null == lastFetchTimeMs) {
              Dispatcher.dispatch({ type: "FETCH_INTEGRATION_APPLICATION_IDS_FOR_MY_GUILDS" });
              c3 = 1;
              const HTTP = require("HTTPUtils").HTTP;
              const obj5 = { url: constants2.INTEGRATION_APPLICATION_IDS_FOR_MY_GUILDS, rejectWithError: null };
              obj5.rejectWithError = require("HTTPUtils").rejectWithMigratedError();
              c4 = 2;
              c5 = 1;
              const obj7 = { value: HTTP.get(obj5), done: false };
              return obj7;
            }
          }
          c5 = 3;
        }
      } else if (1 === tmp7) {
        c3 = 0;
        closure_128_2 = closure_2;
        let status;
        if (closure_128_2 != null) {
          status = closure_128_2.status;
        }
        closure_128_1 = 429 === status;
        let tmp23;
        if (closure_128_1) {
          let retry_after;
          if (closure_128_2 != null) {
            const body = closure_128_2.body;
            if (body != null) {
              retry_after = body.retry_after;
            }
          }
          tmp23 = retry_after;
        }
        const obj9 = { type: "FETCH_INTEGRATION_APPLICATION_IDS_FOR_MY_GUILDS_FAILURE", retryAfterSeconds: tmp23 };
        closure_129_1(closure_129_2[11]).dispatch(obj9);
        const obj4 = closure_129_1(closure_129_2[11]);
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 !== 2) {
        closure_128_0 = value;
        const obj10 = { type: "FETCH_INTEGRATION_APPLICATION_IDS_FOR_MY_GUILDS_SUCCESS", guildIdToApplicationIds: closure_128_0.body };
        closure_129_1(closure_129_2[11]).dispatch(obj10);
        c3 = 0;
        const obj = closure_129_1(closure_129_2[11]);
      }
      c3 = 0;
      c5 = 3;
      const obj11 = { value, done: true };
      return obj11;
    } catch (tmp34) {
      closure_2 = tmp34;
      if (tmp4 === c3) {
        c5 = tmp2;
        throw tmp34;
      } else {
        c4 = tmp;
      }
    }
  }
};
fn(7668).FetchState;
fn(13045).FetchState;
fn(13040).FetchState;
fn(13046).FetchState;
const FetchState = fn(13047).FetchState;
const Endpoints = fn(1071).Endpoints;
let c18 = 600000;
const map = new Map();
let closure_20 = 0;
const map1 = new Map();
const subscription = Dispatcher.subscribe("LOGOUT", () => {
  closure_20 = closure_20 + 1;
  map.clear();
  const item = map1.forEach((item) => clearTimeout(item));
  map1.clear();
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/global_discovery_apps/ApplicationDirectoryActionCreators.tsx");

export function getEmbedApplication(applicationId) {
  _require = applicationId;
  importDefault = false;
  const timestamp = Date.now();
  let num = map.get(applicationId);
  if (num == null) {
    num = 0;
  }
  if (ApplicationDirectoryApplicationsStore.getApplicationFetchState(applicationId) !== FetchState.FETCHING) {
    if (!ApplicationDirectoryApplicationsStore.isInvalidApplication(applicationId)) {
      if (timestamp >= num + c18) {
        const result = map.set(applicationId, timestamp);
        const obj4 = { type: "APPLICATION_DIRECTORY_FETCH_APPLICATION", applicationId };
        require("Dispatcher").dispatch(obj4);
        asyncGeneratorStep = closure_20;
        const obj3 = require("Dispatcher");
        const result1 = require("codedLinkQueue").queueMessageLinkFetch(asyncGeneratorStep(async () => {
          if (c5 === 2) {
            c5 = 3;
            throw new TypeError("Generator functions may not be called on executing generators");
          } else if (tmp6 === 3) {
            if (arg0 === 1) {
              throw value;
            } else if (arg0 === 2) {
              let obj2 = { value, done: true };
              return obj2;
            } else {
              return { value: "IconComponent", done: "IconComponent" };
            }
          } else {
            try {
              c5 = 2;
              if (0 === c4) {
                if (arg0 === 1) {
                  c5 = 3;
                  throw value;
                } else if (arg0 === 2) {
                  c5 = 3;
                  let obj3 = { value, done: true };
                  return obj3;
                } else {
                  closure_0 = tmp7;
                  closure_128_0 = undefined;
                  closure_128_1 = undefined;
                  closure_128_2 = undefined;
                  if (closure_3 === closure_1_20) {
                    c3 = 1;
                    let HTTP = closure_0(tmp45[13]).HTTP;
                    let obj5 = { url: closure_1_17.APPLICATION_DIRECTORY_EMBED_APPLICATION(closure_0), timeout: 30000, rejectWithError: closure_0(tmp45[13]).rejectWithMigratedError() };
                    c4 = 2;
                    c5 = 1;
                    let obj6 = { value: HTTP.get(obj5), done: false };
                    return obj6;
                  } else {
                    c5 = 3;
                  }
                }
              } else if (1 === tmp7) {
                c3 = 0;
                closure_128_3 = tmp45;
                if (closure_129_3 !== closure_1_20) {
                  c5 = 3;
                  return { value: "IconComponent", done: "IconComponent" };
                } else {
                  let status;
                  if (tmp45 != null) {
                    status = tmp45.status;
                  }
                  closure_128_1 = status;
                  let tmp25 = 400 === closure_128_1;
                  if (!tmp25) {
                    tmp25 = 404 === closure_128_1;
                  }
                  closure_128_2 = tmp25;
                  let obj8 = { type: "APPLICATION_DIRECTORY_FETCH_APPLICATION_FAILURE", applicationId: closure_129_0, isInvalidApplication: closure_128_2 };
                  tmp3(tmp45[11]).dispatch(obj8);
                  let tmp33 = closure_128_2;
                  if (!closure_128_2) {
                    tmp33 = closure_129_1;
                  }
                  if (!tmp33) {
                    (function scheduleEmbedApplicationRetry(arg0, arg1) {
                      closure_0 = arg0;
                      if (!set.has(arg0)) {
                        let _setTimeout = setTimeout;
                        let _Math = Math;
                        let _Date = Date;
                        let sum = arg1 + closure_18;
                        let _Math2 = Math;
                        let bound = Math.max(0, sum - Date.now());
                        let result = set.set(arg0, setTimeout(() => {
                          set.delete(closure_0);
                          if (null == application.getApplication(closure_0)) {
                            closure_0 = tmp;
                            c1 = true;
                            let _Date = Date;
                            let timestamp = Date.now();
                            closure_2_19.get(tmp) == null;
                            if (application.getApplicationFetchState(tmp) !== constants.FETCHING) {
                              if (!application.isInvalidApplication(tmp)) {
                                let result = closure_2_19.set(tmp, timestamp);
                                let obj3 = { type: "APPLICATION_DIRECTORY_FETCH_APPLICATION", applicationId: tmp };
                                closure_2_1(dependencyMap[11]).dispatch(obj3);
                                closure_3 = closure_2_20;
                                let obj2 = closure_2_1(dependencyMap[11]);
                                let result1 = closure_2_0(dependencyMap[12]).queueMessageLinkFetch(closure_2_3(async () => {
                                  if (c5 === 2) {
                                    c5 = 3;
                                    throw new TypeError("Generator functions may not be called on executing generators");
                                  } else if (tmp6 === 3) {
                                    if (arg0 === 1) {
                                      throw value;
                                    } else if (arg0 === 2) {
                                      let obj2 = { value, done: true };
                                      return obj2;
                                    } else {
                                      return { value: "IconComponent", done: "IconComponent" };
                                    }
                                  } else {
                                    try {
                                      c5 = 2;
                                      if (0 === c4) {
                                        if (arg0 === 1) {
                                          c5 = 3;
                                          throw value;
                                        } else if (arg0 === 2) {
                                          c5 = 3;
                                          let obj3 = { value, done: true };
                                          return obj3;
                                        } else {
                                          closure_0 = tmp7;
                                          closure_128_0 = undefined;
                                          closure_128_1 = undefined;
                                          closure_128_2 = undefined;
                                          if (closure_3 === closure_1_20) {
                                            c3 = 1;
                                            let HTTP = closure_0(tmp45[13]).HTTP;
                                            let obj5 = { url: closure_1_17.APPLICATION_DIRECTORY_EMBED_APPLICATION(closure_0), timeout: 30000, rejectWithError: closure_0(tmp45[13]).rejectWithMigratedError() };
                                            c4 = 2;
                                            c5 = 1;
                                            let obj6 = { value: HTTP.get(obj5), done: false };
                                            return obj6;
                                          } else {
                                            c5 = 3;
                                          }
                                        }
                                      } else if (1 === tmp7) {
                                        c3 = 0;
                                        closure_128_3 = tmp45;
                                        if (closure_129_3 !== closure_1_20) {
                                          c5 = 3;
                                          return { value: "IconComponent", done: "IconComponent" };
                                        } else {
                                          let status;
                                          if (tmp45 != null) {
                                            status = tmp45.status;
                                          }
                                          closure_128_1 = status;
                                          let tmp25 = 400 === closure_128_1;
                                          if (!tmp25) {
                                            tmp25 = 404 === closure_128_1;
                                          }
                                          closure_128_2 = tmp25;
                                          let obj8 = { type: "APPLICATION_DIRECTORY_FETCH_APPLICATION_FAILURE", applicationId: closure_129_0, isInvalidApplication: closure_128_2 };
                                          tmp3(tmp45[11]).dispatch(obj8);
                                          let tmp33 = closure_128_2;
                                          if (!closure_128_2) {
                                            tmp33 = closure_129_1;
                                          }
                                          if (!tmp33) {
                                            (function scheduleEmbedApplicationRetry() { ... })(closure_129_0, closure_129_2);
                                          }
                                          let obj4 = tmp3(tmp45[11]);
                                        }
                                      } else if (arg0 === 1) {
                                        c5 = 3;
                                        throw value;
                                      } else if (arg0 === 2) {
                                        c3 = 0;
                                        c5 = 3;
                                        let obj9 = { value, done: true };
                                        return obj9;
                                      } else {
                                        closure_128_0 = value;
                                        if (closure_129_3 === closure_1_20) {
                                          let obj10 = { type: "APPLICATION_DIRECTORY_FETCH_APPLICATION_SUCCESS", application: closure_128_0.body };
                                          tmp3(tmp45[11]).dispatch(obj10);
                                          c3 = 0;
                                          let obj = tmp3(tmp45[11]);
                                        }
                                      }
                                      c3 = 0;
                                      c5 = 3;
                                      return { value: "IconComponent", done: "IconComponent" };
                                    } catch (tmp45) {
                                      if (tmp4 === c3) {
                                        c5 = tmp2;
                                        throw tmp45;
                                      } else {
                                        c4 = tmp;
                                      }
                                    }
                                  }
                                }));
                                let obj4 = closure_2_0(dependencyMap[12]);
                              }
                            }
                          }
                        }, bound + 300000 * Math.random()));
                      }
                    })(closure_129_0, closure_129_2);
                  }
                  let obj4 = tmp3(tmp45[11]);
                }
              } else if (arg0 === 1) {
                c5 = 3;
                throw value;
              } else if (arg0 === 2) {
                c3 = 0;
                c5 = 3;
                let obj9 = { value, done: true };
                return obj9;
              } else {
                closure_128_0 = value;
                if (closure_129_3 === closure_1_20) {
                  let obj10 = { type: "APPLICATION_DIRECTORY_FETCH_APPLICATION_SUCCESS", application: closure_128_0.body };
                  tmp3(tmp45[11]).dispatch(obj10);
                  c3 = 0;
                  let obj = tmp3(tmp45[11]);
                }
              }
              c3 = 0;
              c5 = 3;
              return { value: "IconComponent", done: "IconComponent" };
            } catch (tmp45) {
              if (tmp4 === c3) {
                c5 = tmp2;
                throw tmp45;
              } else {
                c4 = tmp;
              }
            }
          }
        }));
        const obj5 = require("codedLinkQueue");
      }
    }
  }
}
export function getApplication() {
  const self = this;
  const apply = closure_22.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function getCategories() {
  const self = this;
  const apply = closure_23.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function getSimilarApplications() {
  const self = this;
  const apply = closure_24.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function search() {
  const self = this;
  const apply = closure_25.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function fetchCollections() {
  const self = this;
  const apply = closure_26.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
export function fetchIntegrationApplicationIdsForMyGuilds() {
  const self = this;
  const apply = closure_27.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}