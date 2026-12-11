// discord_app/modules/orbs_arcade/hooks/useOrbsArcadeEnrollmentPause.tsx
import DurationsDefault from "../../../utils/Durations.tsx";
import DateUtils from "../../../utils/DateUtils.tsx";
import useIntervalDefault from "../../../hooks/useInterval.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/orbs_arcade/hooks/useOrbsArcadeEnrollmentPause.tsx");

export default function useOrbsArcadeEnrollmentPause(arg0, expiresAt) {
  ({ windowEndsAt, enrollmentClosesAt, endsAt } = arg0);
  if (null != expiresAt) {
    windowEndsAt = expiresAt.expiresAt;
  }
  [first, closure_1] = noop.useState(Date.now);
  items = [DurationsDefault.Millis.MINUTE];
  const items1 = [enrollmentClosesAt, windowEndsAt];
  const found = items1.filter((item) => null != item);
  const mapped = found.map((item) => Date.parse(item) - first);
  HermesBuiltin.arraySpread(
    mapped.filter((item) => item > 0),
    1,
  );
  useIntervalDefault(() => closure_1(Date.now()), Math.min.apply(items));
  if (null == windowEndsAt) {
    return null;
  } else {
    let tmp8 = null != endsAt;
    if (tmp8) {
      const _Date = Date;
      const _Date2 = Date;
      const parsed = Date.parse(windowEndsAt);
      tmp8 = parsed >= Date.parse(endsAt);
    }
    const _Date3 = Date;
    if (first >= Date.parse(windowEndsAt)) {
      let obj3 = null;
      if (!tmp8) {
        obj3 = { kind: "nextRoundStarting" };
      }
      let tmp9 = obj3;
    } else {
      tmp9 = null;
      if (null == expiresAt) {
        tmp9 = null;
        if (null != enrollmentClosesAt) {
          const _Date4 = Date;
          tmp9 = null;
          if (first >= Date.parse(enrollmentClosesAt)) {
            if (tmp8) {
              let obj = { kind: "gameEnding" };
            } else {
              obj = { kind: "enrollmentClosed", timeUntilNextRound: null };
              const _Date5 = Date;
              obj.timeUntilNextRound = DateUtils.diffAsUnits(first, Date.parse(windowEndsAt));
            }
          }
        }
      }
    }
    return tmp9;
  }
  const applyResult = Math.min.apply(items);
}
