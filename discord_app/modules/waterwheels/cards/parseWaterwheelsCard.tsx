// discord_app/modules/waterwheels/cards/parseWaterwheelsCard.tsx
import LoggerDefault from "../../debug/Logger.tsx";
import apply from "../../../../_runtime/00012_apply.js";
import WaterwheelsCardTypes from "WaterwheelsCardTypes.tsx";
import _objectWithoutProperties from "../../../../_runtime/metro/00109__objectWithoutProperties.js";

require = fn;
function isRecord(arg0) {
  return apply.isPlainObject(arg0);
}
function isTypedWaterwheelsId(id, type) {
  if (0 !== type.length) {
    if (!re6.test(type)) {
      const _HermesInternal = HermesInternal;
      const combined = "" + type + ":";
      const substr = id.slice(combined.length);
      return id.startsWith(combined) && substr.length > 0 && !re6.test(substr);
    }
  }
  return false;
}
function isActionValid(value) {
  if (obj.isPlainObject(value.value)) {
    const type = value.type;
    if (WaterwheelsCardTypes.WaterwheelsActionType.JOIN_GUILD !== type) {
      if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GUILD !== type) {
        if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GAME === type) {
          return typeof value.value.game_id === "string";
        } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_CONNECTION === type) {
          return typeof value.value.provider === "string";
        } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_URI === type) {
          return typeof value.value.url === "string";
        } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_NUDGE === type) {
          return "enable_notifications" === value.value.nudge;
        } else {
          return false;
        }
      }
    }
    return typeof value.value.guild_id === "string";
  } else {
    return false;
  }
  obj = apply;
}
function mapGameCard(card) {
  ({ server, description, hero_url, l30_rank } = card);
  ({ game_id, cover_url } = card);
  const obj = {};
  const merged = Object.assign(
    Object.assign(
      card,
      Object.assign({ game_id: 0, cover_url: 0, server: 0, description: 0, hero_url: 0, l30_rank: 0 }),
    ),
  );
  obj.gameId = game_id;
  let tmp2 = null;
  if (typeof description === "string") {
    tmp2 = null;
    if ("" !== description.trim()) {
      tmp2 = description;
    }
  }
  obj.description = tmp2;
  let tmp3 = null;
  if (typeof hero_url === "string") {
    tmp3 = hero_url;
  }
  obj.heroUrl = tmp3;
  let tmp4 = null;
  if (typeof l30_rank === "number") {
    const _Number3 = Number;
    tmp4 = null;
    if (Number.isSafeInteger(l30_rank)) {
      tmp4 = null;
      if (l30_rank > 0) {
        tmp4 = l30_rank;
      }
    }
  }
  obj.l30Rank = tmp4;
  obj.coverUrl = cover_url;
  let tmp5 = null;
  if (null != server) {
    ({ banner_url, description: description2, guild_id, icon_url, online, members, partnered } = server);
    const obj3 = {};
    const merged1 = Object.assign(
      Object.assign(
        server,
        Object.assign({ guild_id: 0, icon_url: 0, banner_url: 0, online: 0, members: 0, description: 0, partnered: 0 }),
      ),
    );
    obj3.guildId = guild_id;
    obj3.iconUrl = icon_url;
    let tmp9 = null;
    if (typeof banner_url === "string") {
      tmp9 = banner_url;
    }
    obj3.bannerUrl = tmp9;
    let tmp10 = null;
    if (typeof description2 === "string") {
      tmp10 = description2;
    }
    obj3.description = tmp10;
    obj3.partnered = true === partnered;
    const _Number = Number;
    obj3.online = Number(online);
    const _Number2 = Number;
    obj3.members = Number(members);
    tmp5 = obj3;
  }
  obj.server = tmp5;
  return obj;
}
function mapLayout(layout) {
  const type = layout.type;
  if ("server_row" === type) {
    ({ banner_url, description } = layout);
    ({ guild_id, icon_url, online, members, partnered } = layout);
    const obj5 = {};
    const merged = Object.assign(
      Object.assign(
        layout,
        Object.assign({ guild_id: 0, icon_url: 0, banner_url: 0, online: 0, members: 0, description: 0, partnered: 0 }),
      ),
    );
    obj5.guildId = guild_id;
    obj5.iconUrl = icon_url;
    let tmp19 = null;
    if (typeof banner_url === "string") {
      tmp19 = banner_url;
    }
    obj5.bannerUrl = tmp19;
    let tmp20 = null;
    if (typeof description === "string") {
      tmp20 = description;
    }
    obj5.description = tmp20;
    obj5.partnered = true === partnered;
    const _Number = Number;
    obj5.online = Number(online);
    const _Number2 = Number;
    obj5.members = Number(members);
    return obj5;
  } else if ("post" === type) {
    const game_id = layout.game_id;
    const obj6 = {};
    ({ image_url, action_label } = layout);
    const merged1 = Object.assign(_objectWithoutProperties(layout, closure_2));
    obj6.imageUrl = image_url;
    obj6.actionLabel = action_label;
    let tmp14 = null;
    if (typeof game_id === "string") {
      tmp14 = game_id;
    }
    obj6.gameId = tmp14;
    return obj6;
  } else if ("game_card" === type) {
    const attribution = layout.attribution;
    const obj7 = { type: "game_card", card: mapGameCard(layout.card), reason: layout.reason, attribution: null };
    let tmp9;
    if (obj4.isPlainObject(attribution)) {
      if ("similar" === attribution.kind) {
        if (typeof attribution.game_id === "string") {
          const obj8 = { kind: "similar", gameId: attribution.game_id };
          tmp9 = obj8;
        }
      }
    }
    obj7.attribution = tmp9;
    return obj7;
  } else if ("carousel" === type) {
    ({ header, items } = layout);
    const obj = {};
    const merged2 = Object.assign(_objectWithoutProperties(layout, closure_3));
    ({ title: obj2.title, subtitle: obj2.subtitle, icon_url: obj2.iconUrl } = header);
    obj.header = { title: null, subtitle: null, iconUrl: null };
    obj.items = items.map(mapGameCard);
    return obj;
  }
}
function reject(reason) {
  logger.warn("Rejected Waterwheels card: " + reason);
  return { ok: false, reason };
}
let closure_2 = ["image_url", "action_label", "game_id"];
let closure_3 = ["header", "items"];
let closure_5 = ["post", "carousel", "server_row", "game_card"];
const re6 = /[\0- :\x7F\xA0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000\uFEFF]/;
const logger = new LoggerDefault("WaterwheelsCardParser");
const size = fn(2);
const result = size.fileFinishedImporting("modules/waterwheels/cards/parseWaterwheelsCard.tsx");

export const DISCOVER_SUPPORTED_ITEM_TYPES = ["server", "game", "connection"];
export function isSupportedDiscoverCard(card) {
  let tmp = "server" === card.type;
  if (tmp) {
    tmp = "server_row" === card.layout.type;
  }
  if (!tmp) {
    let tmp2 = "game" === card.type;
    if (tmp2) {
      tmp2 = "game_card" === card.layout.type;
    }
    tmp = tmp2;
  }
  if (!tmp) {
    let tmp3 = "connection" === card.type;
    if (tmp3) {
      tmp3 = "post" === card.layout.type;
    }
    tmp = tmp3;
  }
  return tmp;
}
export { isTypedWaterwheelsId };
export function parseWaterwheelsCard(id) {
  try {
    if (isRecord(id)) {
      if (typeof id.id === "string") {
        if (typeof id.type === "string") {
          if (isTypedWaterwheelsId(id.id, id.type)) {
            if (isRecord(id.layout)) {
              const _Array = Array;
              if (Array.isArray(id.actions)) {
                if (closure_5.includes(id.layout.type)) {
                  const actions = id.actions;
                  if (
                    actions.every((type) => {
                      let isPlainObjectResult = apply.isPlainObject(type);
                      if (isPlainObjectResult) {
                        const _Object = Object;
                        const values = Object.values(WaterwheelsCardTypes.WaterwheelsActionType);
                        isPlainObjectResult = values.includes(type.type);
                      }
                      return isPlainObjectResult;
                    })
                  ) {
                    if (undefined !== id.client_eligibility) {
                      if ("notifications_permission" !== id.client_eligibility) {
                        return reject("unknown_eligibility");
                      }
                    }
                    const actions2 = id.actions;
                    if (actions2.every(isActionValid)) {
                      const obj = { id: null, type: null, layout: null, actions: null, clientEligibility: null };
                      ({ id: obj.id, type: obj.type } = id);
                      obj.layout = mapLayout(id.layout);
                      ({ actions: obj.actions, client_eligibility } = id);
                      if (client_eligibility == null) {
                        client_eligibility = null;
                      }
                      const obj2 = { ok: true, card: null };
                      obj.clientEligibility = client_eligibility;
                      obj2.card = obj;
                      return obj2;
                    } else {
                      return reject("invalid_card");
                    }
                  } else {
                    return reject("unknown_action");
                  }
                } else {
                  return reject("unknown_layout");
                }
              }
            }
          }
        }
      }
    }
    return reject("invalid_card");
  } catch (err) {
    return reject("invalid_card");
  }
}
