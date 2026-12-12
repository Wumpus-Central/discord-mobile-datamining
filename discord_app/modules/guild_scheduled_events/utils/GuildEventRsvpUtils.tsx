// discord_app/modules/guild_scheduled_events/utils/GuildEventRsvpUtils.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4989 from "../../copy_experiments/copy_refresh_v2/CopyRefreshV3Splits.messages.js";
import CopyRefreshV3Split from "../../copy_experiments/copy_refresh_v2/CopyRefreshV3Split.tsx";
import ScheduleUtils from "ScheduleUtils.tsx";
import useEventSchedule from "../useEventSchedule.tsx";
import useEventException from "../useEventException.tsx";
import AuthenticationStore from "../../../stores/AuthenticationStore.tsx";
import GuildScheduledEventStore from "../GuildScheduledEventStore.tsx";

require = fn;
const GuildScheduledEventsConstants = fn(5099);
({ GuildScheduledEventUserResponses: hasOwnProperty, GuildScheduledEventStatusDone: closure_6 } =
  GuildScheduledEventsConstants);
const ResponseOptions = { SERIES: 0, [0]: "SERIES", RECURRENCE: 1, [1]: "RECURRENCE" };
const size = fn(2);
const result = size.fileFinishedImporting("modules/guild_scheduled_events/utils/GuildEventRsvpUtils.tsx");

export function getExistingRsvp(id, c1) {
  return GuildScheduledEventStore.getRsvp(id, c1, AuthenticationStore.getId());
}
export { ResponseOptions };
export function getResponseOptions() {
  const obj = { name: null, value: null };
  const intl = util.intl;
  obj.name = intl.string(CopyRefreshV3Split.pickCopyRefreshV3Split(util.t.uoorxi, _modDef4989.kTCAOR));
  obj.value = obj.SERIES;
  items = [obj];
  const obj3 = { name: null, value: null };
  const intl2 = util.intl;
  obj3.name = intl2.string(CopyRefreshV3Split.pickCopyRefreshV3Split(util.t.lwZCFT, _modDef4989.hMtFpI));
  obj3.value = obj.RECURRENCE;
  items[1] = obj3;
  return items;
}
export function handleRsvp(openRsvpPicker) {
  ({ eventId, recurrenceId, guildId, updateRsvp, onRsvp } = openRsvpPicker);
  const guildScheduledEvent = GuildScheduledEventStore.getGuildScheduledEvent(eventId);
  if (null != guildScheduledEvent) {
    const eventException = useEventException.getEventException(recurrenceId, eventId);
    let scheduled_start_time;
    if (guildScheduledEvent != null) {
      scheduled_start_time = guildScheduledEvent.scheduled_start_time;
    }
    let recurrenceStatus = null;
    if (null != scheduled_start_time) {
      let scheduled_start_time1;
      if (guildScheduledEvent != null) {
        scheduled_start_time1 = guildScheduledEvent.scheduled_start_time;
      }
      const date = new Date(scheduled_start_time1);
      recurrenceStatus = ScheduleUtils.getRecurrenceStatus(
        eventException,
        obj5.getEventSchedule(guildScheduledEvent, recurrenceId).startTime,
        date,
      );
      const tmp33Result = ScheduleUtils;
    }
    if (null == recurrenceStatus) {
      if (recurrenceId == null) {
        recurrenceId = ScheduleUtils.getNextRecurrenceIdInEvent(guildScheduledEvent);
        const tmp33Result2 = ScheduleUtils;
      }
      let tmp12 = recurrenceId;
    } else {
      tmp12 = null;
    }
    const rsvp = GuildScheduledEventStore.getRsvp(guildScheduledEvent.id, undefined, AuthenticationStore.getId());
    const id = guildScheduledEvent.id;
    if (null == tmp12) {
      if (null != rsvp) {
        let INTERESTED = constants.UNINTERESTED;
      } else {
        INTERESTED = constants.INTERESTED;
      }
      updateRsvp(eventId, null, guildId, INTERESTED);
      if (onRsvp != null) {
        onRsvp();
      }
    } else if (null != tmp15) {
      if (null != rsvp) {
        let UNINTERESTED = constants.INTERESTED;
      } else {
        UNINTERESTED = constants.UNINTERESTED;
      }
      updateRsvp(eventId, tmp12, guildId, UNINTERESTED);
      if (onRsvp != null) {
        onRsvp();
      }
    } else {
      openRsvpPicker.openRsvpPicker(guildScheduledEvent, tmp12);
    }
    obj5 = useEventSchedule;
  }
}
