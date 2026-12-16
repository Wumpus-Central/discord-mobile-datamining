// discord_app/modules/waterwheels/discover/DiscoverAnnouncement.tsx
import DurationsDefault from "../../../utils/Durations.tsx";
import _modDef2176 from "../../../../_runtime/metro/02176__.js";
import WaterwheelsDiscoverContentTypesExperiment from "WaterwheelsDiscoverContentTypesExperiment.tsx";
import parseWaterwheelsCard from "../cards/parseWaterwheelsCard.tsx";
import WaterwheelsCardTypes from "../cards/WaterwheelsCardTypes.tsx";
import size from "../../../../_runtime/metro/00002__.js";

let result = size.fileFinishedImporting("modules/waterwheels/discover/DiscoverAnnouncement.tsx");

export function parseDiscoverAnnouncement(announcement) {
  if (null == announcement) {
    return null;
  } else {
    const parseWaterwheelsCardResult = parseWaterwheelsCard.parseWaterwheelsCard(announcement);
    if (parseWaterwheelsCardResult.ok) {
      if (
        parseWaterwheelsCardResult.card.type === WaterwheelsDiscoverContentTypesExperiment.ANNOUNCEMENT_CONTENT_TYPE
      ) {
        if ("post" === parseWaterwheelsCardResult.card.layout.type) {
          const layout = announcement.layout;
          ({ title, body } = parseWaterwheelsCardResult.card.layout);
          ({ message_id, guild_icon_url, expires_in_seconds } = layout);
          const actions = parseWaterwheelsCardResult.card.actions;
          const iter = actions.find((type) => type.type === WaterwheelsCardTypes.WaterwheelsActionType.JOIN_GUILD);
          if (typeof title === "string") {
            if (typeof body === "string") {
              if (typeof message_id === "string") {
                if (obj3.test(message_id)) {
                  const _HermesInternal = HermesInternal;
                  if (
                    "" + WaterwheelsDiscoverContentTypesExperiment.ANNOUNCEMENT_CONTENT_TYPE + ":" + message_id ===
                    parseWaterwheelsCardResult.card.id
                  ) {
                    if (null == guild_icon_url) {
                      if (typeof expires_in_seconds === "number") {
                        const _Number = Number;
                        if (Number.isFinite(expires_in_seconds)) {
                          if (expires_in_seconds > 0) {
                            if (null != iter) {
                              let tmp3Result = null;
                              if (typeof layout.timestamp === "string") {
                                tmp3Result = null;
                                if (obj4.test(layout.timestamp)) {
                                  tmp3Result = _modDef2176(layout.timestamp, _modDef2176.ISO_8601, true);
                                }
                                obj4 = /(?:Z|[\+\x2D]00(?::?00)?)$/;
                              }
                              const obj = {
                                title,
                                body,
                                itemId: parseWaterwheelsCardResult.card.id,
                                messageId: message_id,
                                guildId: iter.value.guild_id,
                                iconUrl: null,
                                channelName: null,
                                timestamp: null,
                                guildVerified: null,
                                guildPartnered: null,
                                expiresInMs: null,
                              };
                              if (guild_icon_url == null) {
                                guild_icon_url = null;
                              }
                              obj.iconUrl = guild_icon_url;
                              let channel_name = null;
                              if (typeof layout.channel_name === "string") {
                                channel_name = null;
                                if ("" !== str4.trim()) {
                                  channel_name = layout.channel_name;
                                }
                                str4 = layout.channel_name;
                              }
                              obj.channelName = channel_name;
                              let valueOfResult = null;
                              if (null != tmp3Result) {
                                valueOfResult = null;
                                if (tmp3Result.isValid()) {
                                  valueOfResult = tmp3Result.valueOf();
                                }
                              }
                              obj.timestamp = valueOfResult;
                              obj.guildVerified = true === layout.guild_verified;
                              obj.guildPartnered = true === layout.guild_partnered;
                              const _Math = Math;
                              const result = expires_in_seconds * DurationsDefault.Millis.SECOND;
                              obj.expiresInMs = Math.min(
                                result,
                                WaterwheelsDiscoverContentTypesExperiment.DISCOVER_ANNOUNCEMENT_TTL_MS,
                              );
                              return obj;
                            }
                          }
                        }
                      }
                    }
                  }
                }
                obj3 = /^[0-9]+$/;
              }
            }
          }
          return null;
        }
      }
    }
    return null;
  }
}
