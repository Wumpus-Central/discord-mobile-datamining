// === Module 8059: getOnClick ===

// Module 8059 (getOnClick)
import DispatcherDefault from "Dispatcher" /* 572 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import URLUtilsDefault from "URLUtils" /* 1383 */;
import asyncRequireImpl from "asyncRequireImpl" /* 2126 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5690 */;
import CodedLink from "CodedLink" /* 5932 */;
import storefrontMessageEmbedCodedLink from "storefrontMessageEmbedCodedLink" /* 5951 */;
import storefrontCodedLink from "storefrontCodedLink" /* 5952 */;
import conjureProjectLink from "conjureProjectLink" /* 5953 */;
import openURLDefault from "openURL" /* 6015 */;
import QuestContent from "QuestContent" /* 6181 */;
import safeTransitionToDefault from "safeTransitionTo" /* 7804 */;
import InstantInviteActionCreatorsDefault from "InstantInviteActionCreators" /* 8060 */;
import QuestUtils from "QuestUtils" /* 9811 */;
import SocialLayerStorefrontNativeActionCreators from "SocialLayerStorefrontNativeActionCreators" /* 10634 */;
import SuspiciousDownloadModalActionCreatorsDefault from "SuspiciousDownloadModalActionCreators" /* 12280 */;
import GamesActionCreatorsDefault from "GamesActionCreators" /* 12411 */;
import activityBookmarkUtils from "activityBookmarkUtils" /* 13100 */;
import openConjureProjectLinkSheet from "openConjureProjectLinkSheet" /* 15251 */;
import _slicedToArray from "module_32" /* 32 */;
import asyncGeneratorStep from "asyncGeneratorStep" /* 5 */;
import ApplicationStore from "ApplicationStore" /* 2172 */;
import GuildScheduledEventStore from "GuildScheduledEventStore" /* 5941 */;
import SocialLayerStorefrontStore from "SocialLayerStorefrontStore" /* 7823 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import GuildMemberStore from "GuildMemberStore" /* 5223 */;
import GuildStore from "GuildStore" /* 5174 */;
import InviteStore from "InviteStore" /* 5929 */;
import MessageStore from "MessageStore" /* 6238 */;
import SelectedChannelStore from "SelectedChannelStore" /* 5214 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5342 */;
import SortedGuildStore from "SortedGuildStore" /* 6167 */;

const require = globalThis.__r;

require = fn;
function openInviteModal() {
  const self = this;
  const apply = closure_19.apply;
  if (typeof apply === "unknown") {
    let applyArgumentsResult = HermesBuiltin.applyArguments(self);
  } else {
    applyArgumentsResult = apply(self, arguments);
  }
  return applyArgumentsResult;
}
let closure_19 = async function _openInviteModal() {
  c3 = 0;
  c2 = 0;
  return (async (arg0, value, arg2) => {
    if (c2 === 2) {
      c2 = 3;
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
        c2 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c2 = 3;
            throw value;
          } else if (arg0 === 2) {
            c2 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            const obj5 = { type: "DISPLAYED_INVITE_SHOW", code, username: "t", deeplinkAttemptId: "assign", invite_instance_id };
            c3 = 1;
            c2 = 1;
            const obj6 = { value: DispatcherDefault.dispatch(obj5), done: false };
            return obj6;
          }
        } else if (arg0 === 1) {
          c2 = 3;
          throw value;
        } else if (arg0 === 2) {
          c2 = 3;
          obj = { value, done: true };
          return obj;
        } else {
          c2 = 3;
          return { value: "IconComponent", done: "IconComponent" };
        }
      } catch (tmp9) {
        c2 = tmp;
        throw tmp9;
      }
    }
  })();
};
let closure_20 = async function _handleInviteCodedLink(arg0, arg1) {
  let code = arg0;
  closure_1 = arg1;
  c6 = 0;
  c7 = 0;
  return (async (arg0, value) => {
    if (c7 === 2) {
      c7 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp5 === 3) {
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
        c7 = 2;
        if (0 === c6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_5 = tmp2;
            closure_4 = tmp3;
            closure_132_0 = undefined;
            closure_132_1 = undefined;
            let invite2;
            let flattenedGuildIds;
            closure_132_4 = undefined;
            closure_132_5 = undefined;
            closure_132_6 = undefined;
            let id2;
            let member;
            closure_132_9 = undefined;
            code = code.code;
            closure_132_0 = code;
            const inviteInstanceId = require("InviteCodeUtils").getInviteInstanceId(code, closure_1);
            closure_132_1 = inviteInstanceId;
            invite2 = invite.getInvite(code);
            let tmp16 = null != invite2;
            if (tmp16) {
              tmp16 = invite2.state !== constants.ERROR;
            }
            if (tmp16) {
              tmp16 = invite2.state !== constants.RESOLVING;
            }
            if (tmp16) {
              if (null != invite2) {
                if (invite2.state !== closure_133_14.EXPIRED) {
                  if (invite2.state !== closure_133_14.BANNED) {
                    if (invite2.state !== closure_133_14.ERROR) {
                      flattenedGuildIds = closure_133_12.getFlattenedGuildIds();
                      let id;
                      if (invite2 != null) {
                        const guild = invite2.guild;
                        if (guild != null) {
                          id = guild.id;
                        }
                      }
                      closure_132_4 = id;
                      let hasItem = null != closure_132_4;
                      if (hasItem) {
                        hasItem = flattenedGuildIds.includes(closure_132_4);
                      }
                      closure_132_5 = hasItem;
                      closure_132_6 = false;
                      if (closure_132_5) {
                        if (null != invite2.roles) {
                          if (invite2.roles.length > 0) {
                            id2 = closure_133_6.getId();
                            member = closure_133_7.getMember(closure_132_4, id2);
                            let roles1;
                            if (member != null) {
                              roles1 = member.roles;
                            }
                            closure_3 = roles1;
                            if (roles1 == null) {
                              closure_3 = [];
                            }
                            set = new Set(closure_3);
                            closure_132_9 = set;
                            const roles = invite2.roles;
                            closure_132_6 = roles.some((id) => !set.has(id.id));
                          }
                        }
                      }
                      if (closure_132_5) {
                        if (!closure_132_6) {
                          closure_133_1(closure_133_2[18]).transitionToInvite(invite2, { forceTransition: true });
                          const obj8 = closure_133_1(closure_133_2[18]);
                        }
                      }
                      c6 = 3;
                      c7 = 1;
                      const obj5 = { value: closure_133_18(invite2, closure_132_0, closure_132_1), done: false };
                      return obj5;
                    }
                  }
                }
                c6 = 2;
                c7 = 1;
                const obj6 = { value: closure_133_18(invite2, closure_132_0, closure_132_1), done: false };
                return obj6;
              }
            } else {
              const obj7 = { inviteInstanceId };
              c6 = 1;
              c7 = 1;
              const obj9 = { value: InstantInviteActionCreatorsDefault.resolveInvite(code, "Markdown Link", obj7), done: false };
              return obj9;
            }
            const obj12 = require("InviteCodeUtils");
          }
        } else if (1 === tmp6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj10 = { value, done: true };
            return obj10;
          } else {
            invite = value.invite;
            let invite3 = invite;
            if (invite == null) {
              invite3 = closure_133_9.getInvite(closure_132_0);
            }
            invite2 = invite3;
          }
        } else if (2 === tmp6) {
          if (arg0 === 1) {
            c7 = 3;
            throw value;
          } else if (arg0 === 2) {
            c7 = 3;
            const obj11 = { value, done: true };
            return obj11;
          }
        } else if (arg0 === 1) {
          c7 = 3;
          throw value;
        } else if (arg0 === 2) {
          c7 = 3;
          obj = { value, done: true };
          return obj;
        }
        c7 = 3;
        return { value: "IconComponent", done: "IconComponent" };
      } catch (tmp72) {
        c7 = tmp;
        throw tmp72;
      }
    }
  })();
};
const Constants = fn(1071);
({ AbortCodes, AnalyticEvents: map1, AppContext, InviteStates: closure_14, JoinGuildSources, Routes } = Constants);
const CollectiblesShopConstants = fn(1073);
({ CollectibleShopTab: closure_15, CollectiblesMobileShopScreen: closure_16 } = CollectiblesShopConstants);
const isGameShopPath = fn(7824).isGameShopPath;
let obj = { skipExtensionCheck: "t", analyticsLocations: [] };
const size = fn(2);
let result = size.fileFinishedImporting("lib/getOnClick.tsx");

export default function getOnClick(assetURL) {
  _require = assetURL;
  let tmp = arg1;
  if (arg1 === undefined) {
    tmp = obj;
  }
  ({ analyticsLocations: importDefault, messageId: dependencyMap, channelId } = tmp);
  pathname = undefined;
  let obj2;
  obj = require("findCodedLinks");
  const findCodedLinkResult = obj.findCodedLink(assetURL);
  c3 = findCodedLinkResult;
  if (null != findCodedLinkResult) {
    return (preventDefault) => {
      if (preventDefault != null) {
        preventDefault.preventDefault();
      }
      (function handleInviteCodedLink() {
        const self = this;
        const apply = closure_1_20.apply;
        if (typeof apply === "unknown") {
          let applyArgumentsResult = HermesBuiltin.applyArguments(self);
        } else {
          applyArgumentsResult = apply(self, arguments);
        }
        return applyArgumentsResult;
      })(c3, paths);
      return true;
    };
  }
  if (null != findCodedLinkResult) {
    return (preventDefault) => {
      if (preventDefault != null) {
        preventDefault.preventDefault();
      }
      const code = _undefined.code;
      if (_undefined.type !== CodedLink.CodedLinkType.APP_DIRECTORY_PROFILE) {
        if (_undefined.type !== CodedLink.CodedLinkType.APP_DIRECTORY_STOREFRONT) {
          let result = storefrontMessageEmbedCodedLink.parseStorefrontSkuCodedLink(code);
          if (result == null) {
            result = { applicationId: "fileFinishedImporting", skuId: "AnalyticEvents" };
          }
          const tmp3Result = storefrontMessageEmbedCodedLink;
        }
        ({ applicationId, skuId } = result);
        const guildId = SelectedGuildStore.getGuildId();
        if (null != applicationId) {
          obj = { application_id: applicationId, device_platform: "mobile_native", guild_id: guildId, channel_id: SelectedChannelStore.getChannelId() };
          AnalyticsUtilsDefault.track(state.APP_DIRECTORY_PROFILE_EMBED_URL_CLICKED, obj);
        }
        openURLDefault(closure_0);
        return true;
      }
      result = { applicationId: code, skuId: "isArray" };
    };
  }
  if (null != findCodedLinkResult) {
    if (findCodedLinkResult.type === tmp2(5932).CodedLinkType.ACTIVITY_BOOKMARK) {
      return (preventDefault) => {
        if (preventDefault != null) {
          preventDefault.preventDefault();
        }
        const code = _undefined.code;
        const application = obj2.getApplication(code);
        const uRL = new URL(_undefined.url);
        const searchParams = uRL.searchParams;
        value = searchParams.get("referrer_id");
        closure_2 = value;
        const playInContext = assetURL(paths[29]).getPlayInContext(code);
        ({ currentChannelId: c3, isCurrentlyInInstance, canLaunchInChannel } = playInContext);
        if (!isCurrentlyInInstance) {
          let tmp8 = !canLaunchInChannel;
          if (!canLaunchInChannel) {
            let bot;
            if (application != null) {
              bot = application.bot;
            }
            tmp8 = null == bot;
          }
          if (tmp8) {
            tmp8 = !assetURL(paths[30]).canOpenFrame(application);
            const tmp5Result = assetURL(paths[30]);
          }
          isCurrentlyInInstance = tmp8;
        }
        let flag = !isCurrentlyInInstance;
        if (!isCurrentlyInInstance) {
          const searchParams2 = uRL.searchParams;
          const searchParams3 = uRL.searchParams;
          const value2 = searchParams2.get("link_id");
          const customActivityLinkParams = assetURL(paths[31]).getCustomActivityLinkParams(code, value2, searchParams3.get("custom_id"));
          const tmp5Result2 = assetURL(paths[31]);
          customActivityLinkParams.then((customId) => {
            obj2 = { applicationId: code, channelId: null, fromLink: true, linkChannelId: null, customId: null, referrerId: null, analyticsLocations: null };
            let tmp2 = null;
            if (canLaunchInChannel) {
              tmp2 = _undefined;
            }
            obj2.channelId = tmp2;
            obj = GamesActionCreatorsDefault;
            obj2.linkChannelId = activityBookmarkUtils.getLinkChannelId(uRL);
            obj2.customId = customId.customId;
            obj2.referrerId = value;
            obj2.analyticsLocations = analyticsLocations;
            return obj.launch(obj2);
          }).catch(() => {

          });
          flag = true;
          const nextPromise = customActivityLinkParams.then((customId) => {
            obj2 = { applicationId: code, channelId: null, fromLink: true, linkChannelId: null, customId: null, referrerId: null, analyticsLocations: null };
            let tmp2 = null;
            if (canLaunchInChannel) {
              tmp2 = _undefined;
            }
            obj2.channelId = tmp2;
            obj = GamesActionCreatorsDefault;
            obj2.linkChannelId = activityBookmarkUtils.getLinkChannelId(uRL);
            obj2.customId = customId.customId;
            obj2.referrerId = value;
            obj2.analyticsLocations = analyticsLocations;
            return obj.launch(obj2);
          });
        }
        return flag;
      };
    }
  }
  if (null != findCodedLinkResult) {
    if (findCodedLinkResult.type === tmp2(5932).CodedLinkType.GUILD_PRODUCT) {
      return (preventDefault) => {
        if (preventDefault != null) {
          preventDefault.preventDefault();
        }
        [closure_0, closure_1] = _undefined.code.split("-");
        const tmp2 = _slicedToArray(_undefined.code.split("-"), 2);
        asyncRequireImpl(15250, dependencyMap.paths).then((openGuildProductLink) => {
          openGuildProductLink.openGuildProductLink(assetURL, analyticsLocations);
        });
        return true;
      };
    }
  }
  if (null != findCodedLinkResult) {
    if (findCodedLinkResult.type === tmp2(5932).CodedLinkType.SOCIAL_LAYER_STOREFRONT) {
      return (preventDefault) => {
        const result = storefrontCodedLink.parseStorefrontCodedLink(_undefined.code);
        if (null == result) {
          return false;
        } else {
          const scopeId = result.scopeId;
          if (result.skuIds.length > 1) {
            return false;
          } else {
            if (preventDefault != null) {
              preventDefault.preventDefault();
            }
            obj2 = { skuId: _slicedToArray(result.skuIds, 1)[0], analyticsLocations };
            const result1 = SocialLayerStorefrontNativeActionCreators.openSocialLayerStorefrontProductDetailsModal(obj2);
            return true;
          }
        }
      };
    }
  }
  if (null != findCodedLinkResult) {
    if (findCodedLinkResult.type === tmp2(5932).CodedLinkType.SOCIAL_LAYER_STOREFRONT_APP) {
      return (preventDefault) => {
        const result = storefrontCodedLink.parseStorefrontCodedLink(_undefined.code);
        if (null == result) {
          return false;
        } else {
          const scopeId = result.scopeId;
          if (result.skuIds.length > 1) {
            return false;
          } else {
            if (preventDefault != null) {
              preventDefault.preventDefault();
            }
            obj2 = { skuId: _slicedToArray(result.skuIds, 1)[0], analyticsLocations };
            const result1 = SocialLayerStorefrontNativeActionCreators.openSocialLayerStorefrontProductDetailsModal(obj2);
            return true;
          }
        }
      };
    }
  }
  if (null != findCodedLinkResult) {
    if (findCodedLinkResult.type === tmp2(5932).CodedLinkType.QUESTS_EMBED) {
      if (tmp2Result.getIsEligibleForQuests()) {
        return (preventDefault) => {
          if (preventDefault != null) {
            preventDefault.preventDefault();
          }
          let toURLSafeResult = URLUtilsDefault.toURLSafe(_undefined.url);
          if (toURLSafeResult == null) {
            toURLSafeResult = {};
          }
          const search = toURLSafeResult.search;
          let tmp4;
          let tmp5;
          if (null != search) {
            const _URLSearchParams = URLSearchParams;
            const uRLSearchParams = new URLSearchParams(search);
            value = uRLSearchParams.get("sort");
            const value2 = uRLSearchParams.get("filter");
            tmp4 = value2;
            tmp5 = value;
          }
          obj2 = { scrollToQuestId: _undefined.code, sort: null, filter: null, fromContent: null };
          if (tmp5 == null) {
            tmp5 = null;
          }
          obj2.sort = tmp5;
          if (tmp4 == null) {
            tmp4 = null;
          }
          obj2.filter = tmp4;
          obj2.fromContent = QuestContent.QuestContent.QUEST_SHARE_LINK;
          QuestUtils.openQuestHome(obj2);
          return true;
        };
      }
      tmp2Result = tmp2(9806);
    }
  }
  if (null != findCodedLinkResult) {
    if (findCodedLinkResult.type === tmp2(5932).CodedLinkType.CONJURE_PROJECT) {
      const _Object = Object;
      if (tmp2Result4.hasConjureGuild(Object.values(GuildStore.getGuilds()), "getOnClick")) {
        return (preventDefault) => {
          if (preventDefault != null) {
            preventDefault.preventDefault();
          }
          openConjureProjectLinkSheet.default(_undefined.code, conjureProjectLink.conjureProjectLinkTicket(_undefined.url));
          return true;
        };
      }
      tmp2Result4 = tmp2(5696);
    }
  }
  if (null != findCodedLinkResult) {
    if (findCodedLinkResult.type === tmp2(5932).CodedLinkType.COLLECTIBLES_SHOP) {
      return (preventDefault) => {
        if (preventDefault != null) {
          preventDefault.preventDefault();
        }
        const enabled = assetURL(paths[44]).isVirtualCurrencyEnabled().enabled;
        obj = assetURL(paths[44]);
        assetURL(paths[20])(paths[45], paths.paths).then((openCollectiblesShopMobile) => {
          const tmp3 = _slicedToArray(code.code.split("-"), 2)[1];
          if (enabled) {
            if (tmp2 === constants.ORBS) {
              let ORBS = constants2.ORBS;
            }
            obj = { analyticsSource: analyticsLocations[analyticsLocations.length - 1], analyticsLocations, screen: ORBS, initialProductSkuId: null };
            let tmp9;
            if (tmp4) {
              tmp9 = tmp3;
            }
            obj.initialProductSkuId = tmp9;
            const result = openCollectiblesShopMobile.openCollectiblesShopMobile(obj);
          }
          ORBS = tmp4 ? constants2.SHOP_ALL : constants2.FEATURED_PAGE;
          const tmp = _slicedToArray(code.code.split("-"), 2);
        });
        return true;
      };
    }
  }
  let toURLSafeResult = URLUtilsDefault.toURLSafe(assetURL);
  if (toURLSafeResult == null) {
    toURLSafeResult = {};
  }
  ({ host, hostname, pathname } = toURLSafeResult);
  ({ search, hash } = toURLSafeResult);
  let tmp8 = hostname;
  if (hostname == null) {
    tmp8 = null;
  }
  let isDiscordHostnameResult = URLUtilsDefault.isDiscordHostname(tmp8);
  if (!isDiscordHostnameResult) {
    if (host == null) {
      host = null;
    }
    if (hostname == null) {
      hostname = null;
    }
    isDiscordHostnameResult = URLUtilsDefault.isDiscordLocalhost(host, hostname);
    const tmp7Result3 = URLUtilsDefault;
  }
  if (isDiscordHostnameResult) {
    if (null != pathname) {
      if (isGameShopPath(pathname)) {
        return (preventDefault) => {
          if (preventDefault != null) {
            preventDefault.preventDefault();
          }
          const result = assetURL(paths[36]).openSocialLayerStorefrontUnsupportedOnMobileAlert();
          return true;
        };
      }
    }
  }
  if (null != pathname) {
    if (isDiscordHostnameResult) {
      if (tmp7Result4.isAppRoute(pathname)) {
        obj2 = { navigationReplace: false, openChannel: true };
        if (null != search) {
          obj2.search = search;
        }
        if (null != hash) {
          obj2.hash = hash;
        }
        return (preventDefault) => {
          if (preventDefault != null) {
            preventDefault.preventDefault();
          }
          safeTransitionToDefault(pathname, obj2);
          return true;
        };
      }
      tmp7Result4 = URLUtilsDefault;
    }
  }
  if (null != findCodedLinkResult) {
    if (findCodedLinkResult.type === tmp2(5932).CodedLinkType.APP_OAUTH2_LINK) {
      let fn = (preventDefault) => {
        if (preventDefault != null) {
          preventDefault.preventDefault();
        }
        AppAnalyticsUtilsDefault.trackWithMetadata(state.APP_OAUTH2_LINK_EMBED_URL_CLICKED, { application_id: _undefined.code });
        openURLDefault(closure_0);
        return true;
      };
    }
    return fn;
  }
  const tmp7Result = URLUtilsDefault;
  let result = require("LinkUtils").tryParseEventDetailsPath(pathname);
  if (!tmp.skipExtensionCheck) {
    if (null != tmp2Result6.isSuspiciousDownload(assetURL)) {
      fn = (preventDefault) => {
        if (preventDefault != null) {
          preventDefault.preventDefault();
        }
        SuspiciousDownloadModalActionCreatorsDefault.show(closure_0);
        return true;
      };
    }
    tmp2Result6 = tmp2(8774);
  }
  const tmp2Result5 = require("LinkUtils");
};