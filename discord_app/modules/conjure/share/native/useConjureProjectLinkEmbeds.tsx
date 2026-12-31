// === Module 12572: useConjureProjectLinkEmbeds ===

// Module 12572 (useConjureProjectLinkEmbeds)
import conjureMessageAuthors from "conjureMessageAuthors" /* 11026 */;
import conjureProjectLinkCard2 from "conjureProjectLinkCard" /* 12574 */;
import loadConjureSharedProjectDefault from "loadConjureSharedProject" /* 12577 */;
import _slicedToArray from "module_32" /* 32 */;
import noop from "module_19" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5399 */;
import ApplicationStore from "ApplicationStore" /* 2174 */;
import ChannelStore from "ChannelStore" /* 5250 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import GuildStore from "GuildStore" /* 5262 */;
import PermissionStore from "PermissionStore" /* 5330 */;
import UserStore from "UserStore" /* 1392 */;
import ConjureProjectStore from "ConjureProjectStore" /* 5552 */;
import ConjureSharedProjectStore from "ConjureSharedProjectStore" /* 12573 */;

const require = globalThis.__r;

require = fn;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/share/native/useConjureProjectLinkEmbeds.tsx");

export default function useConjureProjectLinkEmbeds(channelId) {
  _require = channelId;
  items = [channelId];
  const memo = channelId.useMemo(() => {
    const map = new Map();
    const item = channelId.forEach((item) => {
      const iter = item.getContentMessage().codedLinks[Symbol.iterator]();
      while (iter !== undefined) {
        ({ code, url, type } = nextResult);
        if (type === map(memo1[11]).CodedLinkType.CONJURE_PROJECT) {
          let tmp2Result = map(memo1[12]);
          let result = tmp2Result.conjureProjectLinkTicket(url);
          let str = result;
          let tmp6 = result;
          if (result == null) {
            str = "";
          }
          let _HermesInternal = HermesInternal;
          let obj = { applicationId: code, ticket: null };
          obj.ticket = tmp6;
          let result1 = map.set("" + code + "/" + str, obj);
        }
        continue;
      }
      nextResult = iter.next();
    }, null);
    items = [...map.values()];
    return JSON.stringify(items);
  }, items);
  const items1 = [memo];
  const memo1 = channelId.useMemo(() => JSON.parse(memo), items1);
  const items2 = [UserStore];
  const stateFromStores = require("initialize").useStateFromStores(items2, () => {
    currentUser = currentUser.getCurrentUser();
    let id;
    if (currentUser != null) {
      id = currentUser.id;
    }
    if (id == null) {
      id = null;
    }
    return id;
  });
  channelId = channelId.channelId;
  let obj = require("initialize");
  const items3 = [hasConjureGuild];
  const items4 = [channelId];
  const stateFromStores1 = require("initialize").useStateFromStores(items3, () => {
    const channel = ChannelStore.getChannel(channelId);
    let guild_id;
    if (channel != null) {
      guild_id = channel.guild_id;
    }
    if (guild_id == null) {
      guild_id = null;
    }
    return guild_id;
  }, items4);
  const items5 = [stateFromStores1, channelId];
  const memo2 = channelId.useMemo(() => ({ guildId: stateFromStores1, channelId }), items5);
  let obj2 = require("initialize");
  hasConjureGuild = require("ConjureGuildExperiment").useHasConjureGuild("useConjureProjectLinkEmbeds", { autoTrackExposure: memo1.length > 0 });
  const obj3 = require("ConjureGuildExperiment");
  const obj4 = { autoTrackExposure: memo1.length > 0 };
  const items6 = [stateFromStores1, ConjureSharedProjectStore, memo2, ConjureProjectStore, UserStore, require("ApexExperiment").ApexExperimentStore, hasConjureGuild, stateFromStoresObject, conjureProjectLinkExpansionStore, PermissionStore];
  const items7 = [memo1, memo2, hasConjureGuild];
  stateFromStoresObject = require("initialize").useStateFromStoresObject(items6, () => {
    const obj = {};
    if (hasConjureGuild) {
      const iter = memo1[Symbol.iterator]();
      const nextResult = iter.next();
      while (iter !== undefined) {
        let applicationId = nextResult.applicationId;
        let obj2 = conjureProjectLinkCard2;
        let result = obj2.conjureProjectLinkCardKey(applicationId, nextResult.ticket, memo2);
        let tmp12 = obj[applicationId];
        if (null == tmp12) {
          let combined = result;
        } else {
          let _HermesInternal = HermesInternal;
          combined = "" + tmp13 + "\u0001" + result;
        }
        obj[applicationId] = combined;
        continue;
      }
      return obj;
    } else {
      return obj;
    }
  }, items7);
  const items8 = [memo1, stateFromStoresObject, memo2, stateFromStores, hasConjureGuild];
  const effect = channelId.useEffect(() => {
    if (null != stateFromStores) {
      if (hasConjureGuild) {
        const iter = memo1[Symbol.iterator]();
        while (iter !== undefined) {
          ({ applicationId, ticket } = nextResult);
          let tmp8 = loadConjureSharedProjectDefault(applicationId, ticket);
          let obj = conjureProjectLinkCard2;
          let conjureProjectLinkCard = obj.readConjureProjectLinkCard(applicationId, ticket, memo2);
          let tmp12 = conjureProjectLinkCard;
          let type;
          if (conjureProjectLinkCard != null) {
            type = conjureProjectLinkCard.type;
          }
          if ("ready" === type) {
            if (null == tmp12.creator) {
              let tmp9Result = conjureMessageAuthors;
              let messageAuthor = tmp9Result.requestMessageAuthor(tmp12.ownerId);
            }
            let tmp18 = null != tmp12.originalOwnerId;
            if (tmp18) {
              tmp18 = null == tmp12.originalCreator;
            }
            if (tmp18) {
              let tmp9Result2 = conjureMessageAuthors;
              let messageAuthor1 = tmp9Result2.requestMessageAuthor(tmp12.originalOwnerId);
            }
          }
          continue;
        }
        nextResult = iter.next();
      }
    }
  }, items8);
  const obj5 = require("initialize");
  conjureProjectLinkExpansionStore = require("conjureProjectLinkExpansion").useConjureProjectLinkExpansionStore((expanded) => expanded.expanded);
  const items9 = [stateFromStoresObject, conjureProjectLinkExpansionStore];
  return channelId.useMemo(() => {
    const obj = {};
    const merged = Object.assign(stateFromStoresObject);
    const entries = Object.entries(conjureProjectLinkExpansionStore);
    while (tmp3 !== undefined) {
      let tmp6 = _slicedToArray(tmp4, 2);
      [tmp7, tmp8] = tmp6;
      for (const item10029 of tmp8) {
        let tmp12 = obj[item10029];
        if (null != tmp12) {
          let _HermesInternal = HermesInternal;
          obj[tmp11] = "" + tmp13 + "\u0001" + tmp7;
        }
        continue;
      }
      continue;
    }
    return obj;
  }, items9);
};