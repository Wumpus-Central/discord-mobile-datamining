// discord_app/modules/waterwheels/discover/WaterwheelsDiscoverAnalytics.tsx
import Constants from "../../../Constants.tsx";
import AnalyticsUtilsDefault from "../../../utils/AnalyticsUtils.tsx";
import WaterwheelsCardTypes from "../cards/WaterwheelsCardTypes.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const AnalyticEvents = Constants.AnalyticEvents;
const gravity = "gravity";
const waterwheels_discover = "waterwheels_discover";
const result = size.fileFinishedImporting("modules/waterwheels/discover/WaterwheelsDiscoverAnalytics.tsx");

export const DISCOVER_HOME_SESSION_ID = "gravity";
export const DISCOVER_UX_VARIATION = "waterwheels_discover";
export function getDiscoverActionParameters(type, arg1) {
  let str = "item_body";
  if ("identity" === arg1) {
    str = "item_header";
  }
  type = type.type;
  if ("expand_announcement" === type) {
    const obj2 = {
      actionType: "expand_announcement",
      gestureType: "press",
      targetElement: str,
      intentType: "open",
      destinationType: "none",
      guildId: type.guildId,
    };
    return obj2;
  } else if ("add_game" === type) {
    const obj3 = {
      actionType: "add_game",
      gestureType: "press",
      targetElement: str,
      intentType: "configure",
      destinationType: "none",
      guildId: null,
      gameId: type.gameId,
    };
    return obj3;
  } else if ("guild_profile" === type) {
    const obj4 = {
      actionType: "press_guild_profile",
      gestureType: "press",
      targetElement: str,
      intentType: "navigate",
      destinationType: "guild_profile",
      guildId: type.guildId,
    };
    return obj4;
  } else if ("connection_settings" === type) {
    const obj5 = {
      actionType: "press_connect_account",
      gestureType: "press",
      targetElement: str,
      intentType: "navigate",
      destinationType: "unknown",
      guildId: null,
      connectionProvider: type.provider,
    };
    return obj5;
  } else if (WaterwheelsCardTypes.WaterwheelsActionType.JOIN_GUILD === type) {
    const obj6 = {
      actionType: "press_join_guild",
      gestureType: "press",
      targetElement: str,
      intentType: "join",
      destinationType: "guild",
      guildId: type.value.guild_id,
    };
    return obj6;
  } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GUILD === type) {
    let str3 = "press";
    if (tmp) {
      str3 = "press_header";
    }
    const obj7 = {
      actionType: str3,
      gestureType: "press",
      targetElement: str,
      intentType: "navigate",
      destinationType: "guild",
      guildId: type.value.guild_id,
    };
    return obj7;
  } else if (WaterwheelsCardTypes.WaterwheelsActionType.OPEN_NUDGE === type) {
    const obj8 = {
      actionType: "press",
      gestureType: "press",
      targetElement: str,
      intentType: "configure",
      destinationType: "none",
      guildId: null,
    };
    return obj8;
  } else {
    let str2 = "press";
    if (type.type === WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GAME) {
      str2 = "press_game_profile";
    }
    const obj = {
      actionType: str2,
      gestureType: "press",
      targetElement: str,
      intentType: "open",
      destinationType: "unknown",
      guildId: null,
      gameId: null,
      connectionProvider: null,
    };
    let game_id;
    if (type.type === WaterwheelsCardTypes.WaterwheelsActionType.OPEN_GAME) {
      game_id = type.value.game_id;
    }
    obj.gameId = game_id;
    let provider;
    if (type.type === WaterwheelsCardTypes.WaterwheelsActionType.OPEN_CONNECTION) {
      provider = type.value.provider;
    }
    obj.connectionProvider = provider;
    return obj;
  }
}
export const discoverAnalyticsTracker = {
  sessionStarted(arg0) {
    ({ sessionId, loadId, startMs, previousSessionCount } = arg0);
    return AnalyticsUtilsDefault.track(AnalyticEvents.FEED_SESSION_STARTED, {
      load_id: loadId,
      session_start_time_ms: startMs,
      icymi_session_id: sessionId,
      previous_icymi_session_count: previousSessionCount,
      ux_variation: waterwheels_discover,
    });
  },
  sessionCompleted(loadId) {
    return AnalyticsUtilsDefault.track(AnalyticEvents.FEED_SESSION_COMPLETED, {
      load_id: loadId.loadId,
      session_duration_ms: loadId.endMs - loadId.startMs,
      session_start_time_ms: loadId.startMs,
      session_end_time_ms: loadId.endMs,
      impression_count: loadId.impressionCount,
      unique_impression_count: loadId.uniqueImpressionCount,
      feed_reload_count: loadId.feedReloadCount,
      icymi_session_id: loadId.sessionId,
      feed_visible_items_changed_count: loadId.visibleItemsChangedCount,
      impression_item_types: loadId.impressionItemTypes,
      latest_dwell_start_time_ms: loadId.latestDwellStartMs,
      previous_icymi_session_count: loadId.previousSessionCount,
      ux_variation: waterwheels_discover,
      interaction_count: loadId.interactionCount,
      dwelled_count: loadId.dwellCount,
    });
  },
  seenBatch(items) {
    items = items.items;
    const first = items[0];
    let loadId;
    if (first != null) {
      loadId = first.loadId;
    }
    if (loadId == null) {
      loadId = null;
    }
    const obj = AnalyticsUtilsDefault;
    return obj.track(AnalyticEvents.FEED_ITEM_SEEN_BATCH, {
      load_id: loadId,
      home_session_id: gravity,
      feed_item_ids: items.map((itemId) => itemId.itemId),
      feed_item_types: items.map((cardType) => cardType.cardType),
      feed_item_indices: items.map((brokerPosition) => brokerPosition.brokerPosition),
      num_items: items.length,
      version: 3,
    });
  },
  dwell1s(load_id) {
    return AnalyticsUtilsDefault.track(AnalyticEvents.FEED_ITEM_1S_DWELLED, {
      load_id: load_id.item.loadId,
      impression_id: load_id.impressionId,
      item_id: load_id.item.itemId,
      item_type: load_id.item.cardType,
      dwell_start_time_ms: load_id.startMs,
      icymi_session_id: load_id.sessionId,
      trigger_type: load_id.triggerType,
      item_feed_index: load_id.item.brokerPosition,
      is_initially_visible: load_id.isInitiallyVisible,
      item_score: load_id.item.score,
      item_channel_type: null,
      item_card_height: null,
      is_dwelling: load_id.isDwelling,
      interaction_action_types: load_id.interactionActionTypes,
      interaction_count: load_id.interactionCount,
      ux_variation: waterwheels_discover,
      session_impression_index: load_id.sessionImpressionIndex,
    });
  },
  dwelled(load_id) {
    return AnalyticsUtilsDefault.track(AnalyticEvents.FEED_ITEM_DWELLED, {
      load_id: load_id.item.loadId,
      impression_id: load_id.impressionId,
      dwell_time_ms: load_id.endMs - load_id.startMs,
      item_id: load_id.item.itemId,
      item_type: load_id.item.cardType,
      dwell_start_time_ms: load_id.startMs,
      dwell_end_time_ms: load_id.endMs,
      icymi_session_id: load_id.sessionId,
      trigger_type: load_id.triggerType,
      item_feed_index: load_id.item.brokerPosition,
      is_initially_visible: load_id.isInitiallyVisible,
      item_score: load_id.item.score,
      item_channel_type: null,
      item_card_height: null,
      ux_variation: waterwheels_discover,
      interaction_action_types: load_id.interactionActionTypes,
      interaction_count: load_id.interactionCount,
      session_impression_index: load_id.sessionImpressionIndex,
    });
  },
  interacted(arg0) {
    ({ item, parameters } = arg0);
    ({ sessionId, impressionId, sessionInteractionIndex } = arg0);
    if (null != item.messageId) {
      const obj4 = { message_id: item.messageId };
      let obj7 = obj4;
    } else {
      obj7 = {};
    }
    const merged = Object.assign(obj7);
    ({ gameId: obj2.game_id, connectionProvider: obj2.connection_provider } = parameters);
    return AnalyticsUtilsDefault.track(AnalyticEvents.FEED_ITEM_INTERACTED, {
      load_id: item.loadId,
      feed_item_type: item.cardType,
      feed_item_id: item.itemId,
      home_session_id: gravity,
      action_type: parameters.actionType,
      feed_item_index: item.brokerPosition,
      icymi_session_id: sessionId,
      impression_id: impressionId,
      ux_variation: waterwheels_discover,
      session_interaction_index: sessionInteractionIndex,
      guild_id: parameters.guildId,
    });
  },
  actioned(arg0) {
    ({ item, parameters, outcome } = arg0);
    ({ sessionId, impressionId, sessionActionIndex } = arg0);
    const obj2 = {
      load_id: item.loadId,
      icymi_session_id: sessionId,
      ux_variation: waterwheels_discover,
      session_action_index: sessionActionIndex,
      item_id: item.itemId,
      item_type: item.cardType,
      impression_id: impressionId,
      action_gesture_type: parameters.gestureType,
      action_target_element: parameters.targetElement,
      action_intent_type: parameters.intentType,
      action_destination_type: parameters.destinationType,
      guild_id: parameters.guildId,
      item_feed_index: item.brokerPosition,
      item_card_type: item.cardType,
      action_outcome: null,
      action_failure_reason: null,
    };
    let outcome1;
    if (outcome != null) {
      outcome1 = outcome.outcome;
    }
    obj2.action_outcome = outcome1;
    let outcome2;
    if (outcome != null) {
      outcome2 = outcome.outcome;
    }
    let reason;
    if ("failed" === outcome2) {
      reason = outcome.reason;
    }
    obj2.action_failure_reason = reason;
    return AnalyticsUtilsDefault.track(AnalyticEvents.FEED_ITEM_ACTIONED, obj2);
  },
};
