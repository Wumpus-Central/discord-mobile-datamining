// discord_app/modules/app_analytics/useTrackImpression.tsx
import DispatcherDefault from "../../Dispatcher.tsx";
import AnalyticsUtils2 from "../../utils/AnalyticsUtils.tsx";
import discord_common_AnalyticsUtils from "../../../discord_common/js/packages/analytics-utils/AnalyticsUtils.tsx";
import _modDef1346 from "../../../_runtime/metro/01346__.js";
import AppAnalyticsUtils from "AppAnalyticsUtils.tsx";
import uniqueIdDefault from "../../../_runtime/05719_uniqueId.js";
import noop from "../../../_runtime/metro/00019__.js";
import ChannelStore from "../../stores/ChannelStore.tsx";
import SelectedChannelStore from "../../stores/SelectedChannelStore.tsx";
import SelectedGuildStore from "../../stores/SelectedGuildStore.tsx";

require = fn;
function trackImpression(type) {
  let flag = disableTrack;
  if (disableTrack === undefined) {
    flag = false;
  }
  let flag2 = omitFromImpressionStack;
  if (omitFromImpressionStack === undefined) {
    flag2 = false;
  }
  ({ name, type, properties } = type);
  if (type.type === discord_common_AnalyticsUtils.ImpressionTypes.MODAL) {
    if (null == type.name) {
      closure_1_11();
    }
  }
  if (!flag2) {
    metroImportDefault(type);
  }
  let guild_id;
  if (properties != null) {
    guild_id = properties.guild_id;
  }
  if (guild_id == null) {
    guild_id = SelectedGuildStore.getGuildId();
  }
  let channel_id;
  if (properties != null) {
    channel_id = properties.channel_id;
  }
  if (channel_id == null) {
    channel_id = SelectedChannelStore.getChannelId(guild_id);
  }
  const tmpResult = AnalyticsUtils2;
  const obj2 = { impression_type: type, location: refs() };
  const merged = Object.assign(AppAnalyticsUtils.collectGuildAnalyticsMetadata(guild_id));
  const tmpResult4 = AppAnalyticsUtils;
  const merged1 = Object.assign(AppAnalyticsUtils.collectChannelAnalyticsMetadata(ChannelStore.getChannel(channel_id)));
  const merged2 = Object.assign(properties);
  const result = tmpResult.expandEventProperties(obj2);
  if (flag) {
    React6(null, null);
  } else {
    if (tmp15) {
      AnalyticsUtils2.debugLogEvent(name, result);
      closure_12(name, result);
      const tmpResult6 = AnalyticsUtils2;
    }
    React6(name, result);
    tmp15 = null != name && null != type;
  }
  const tmpResult5 = AppAnalyticsUtils;
}
const ImpressionStore = fn(1259);
({
  setCurrentImpression: metroImportDefault,
  cleanupImpression: closure_8,
  setDebugTrackedData: closure_9,
  getLocation: closure_10,
  getImpressionStack: closure_11,
} = ImpressionStore);
const AnalyticsUtils = fn(1266);
let closure_12 = AnalyticsUtils.trackMaker({
  analyticEventConfigs: fn(1258).AnalyticEventConfigs,
  dispatcher: DispatcherDefault,
  TRACK_ACTION_NAME: "TRACK",
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/app_analytics/useTrackImpression.tsx");

export default function useTrackImpression(current, arg1) {
  let obj = arg1;
  if (arg1 === undefined) {
    obj = { disableTrack: false, trackOnInitialLoad: false };
  }
  dependencyMap = items;
  noop = undefined;
  function cleanUpTrackedImpression() {
    current = ref3.current;
    if (current != null) {
      current();
    }
    ref3.current = undefined;
  }
  function trackImpressionEffect() {
    const tmp7 = _modDef1346(ref.current, current);
    if (!tmp7) {
      ref.current = current;
    }
    if (!tmp10) {
      ref2.current = current2;
    }
    if (!tmp7) {
      cleanUpTrackedImpression();
      obj = {};
      const merged = Object.assign(current);
      obj.sequenceId = uniqueIdDefault("impression_");
      try {
        trackImpression(obj, obj.disableTrack, obj.omitFromImpressionStack);
        if (!tmp17.omitFromImpressionStack) {
          closure_5.current = () => closure_2_8(obj);
        }
        tmp17 = obj;
      } catch (tmp20) {
        React5(tmp2);
        throw tmp20;
      }
    }
    tmp10 = _modDef1346(ref2.current, current2);
  }
  noop = noop.useRef(undefined);
  noop.useRef(undefined);
  noop.useRef(undefined);
  obj(5720)(() => {
    if (obj.trackOnInitialLoad) {
      trackImpressionEffect();
    }
  });
  const effect = noop.useEffect(() => {
    if (!obj.trackOnInitialLoad) {
      trackImpressionEffect();
    }
  });
  const effect1 = noop.useEffect(
    () => () => {
      current = ref.current;
      if (current != null) {
        current();
      }
      ref.current = undefined;
      closure_1_3.current = undefined;
      ref2.current = undefined;
    },
    [],
  );
}
export { trackImpression };
