// === Module 15186: useAppChannelOverflowMenuItems ===

// Module 15186 (useAppChannelOverflowMenuItems)
import util from "util" /* 1114 */;
import _modDef4499 from "module_4499" /* 4499 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import CircleInformationIcon from "CircleInformationIcon" /* 6139 */;
import PlayIcon from "PlayIcon" /* 8143 */;
import ShieldIcon from "ShieldIcon" /* 11335 */;
import FlagIcon from "FlagIcon" /* 11628 */;
import closeFrameDefault from "closeFrame" /* 12172 */;
import RefreshIcon from "RefreshIcon" /* 12926 */;
import restartFrames from "restartFrames" /* 15189 */;
import StopIcon from "StopIcon" /* 15195 */;
import noop from "module_19" /* 19 */;

require = fn;
function useAppChannelAppActions(channel) {
  _require = channel;
  application_id = channel.application_id;
  if (application_id == null) {
    application_id = null;
  }
  items = [, ];
  ({ id: arr[0], guild_id: arr[1] } = channel);
  const memo = noop.useMemo(() => ({ type: EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL, channelId: channel.id, guildId: channel.guild_id }), items);
  const tmp5 = application_id(14353)(application_id, memo);
  dependencyMap = tmp5;
  let tmp6 = null;
  if (null != application_id) {
    tmp6 = bot(application_id, memo);
  }
  noop = tmp6;
  const isAppChannelClosed = require("useAppChannelClosed").useIsAppChannelClosed(tmp6);
  let obj = noop;
  const obj2 = require("useAppChannelClosed");
  const appChannelApplication = require("useAppChannelApplication").useAppChannelApplication(channel);
  bot = undefined;
  if (appChannelApplication != null) {
    bot = appChannelApplication.bot;
  }
  const tmp11 = application_id(15187)(application_id);
  closure_6 = tmp11;
  const tmp12 = application_id(15188)(application_id).length > 0;
  closure_7 = tmp12;
  const items1 = [application_id, bot, channel, tmp11, tmp5, tmp6, tmp12, isAppChannelClosed];
  return obj.useMemo(() => {
    let tmp2 = null;
    if (null != application_id) {
      tmp2 = null;
      if (isAppChannelClosed(dependencyMap)) {
        tmp2 = dependencyMap;
      }
    }
    closure_0 = tmp2;
    let fn = null;
    if (isAppChannelClosed) {
      fn = null;
      if (null == dependencyMap) {
        fn = null;
        if (null != closure_3) {
          fn = () => {
            const appChannelLaunch = closure_0(14352).requestAppChannelLaunch(closure_1_3);
            const obj = closure_0(14352);
            const result = closure_0(9311).dismissChannelSecondaryViewChat(closure_0.id);
          };
        }
      }
    }
    let obj = { launch: fn, reload: null, stop: null, devicePermissions: null, appInfo: null, report: null };
    let fn2 = null;
    if (null != tmp2) {
      fn2 = () => restartFrames.restartFrame(closure_0, { refresh: true });
    }
    obj.reload = fn2;
    let fn3 = null;
    if (null != tmp2) {
      fn3 = () => closeFrameDefault(closure_0.id);
    }
    obj.stop = fn3;
    let fn4 = null;
    if (null != application_id) {
      fn4 = null;
      if (null != appName) {
        fn4 = null;
        if (closure_7) {
          fn4 = () => application_id(15190)({ applicationId, appName });
        }
      }
    }
    obj.devicePermissions = fn4;
    let fn5 = null;
    if (null != application_id) {
      fn5 = null;
      if (null != bot) {
        fn5 = () => application_id(5978)({ userId: localUser.id, channelId: closure_0.id, localUser });
      }
    }
    obj.appInfo = fn5;
    let fn6 = null;
    if (null != application_id) {
      fn6 = () => application_id(15193)(applicationId, closure_0, "app_channel_header_mobile");
    }
    obj.report = fn6;
    return obj;
  }, items1);
}
const FramesConstants = fn(5580);
({ isLaunched: closure_4, makeFrameId: hasOwnProperty } = FramesConstants);
const size = fn(2);
let result = size.fileFinishedImporting("modules/app_channels/native/useAppChannelOverflowMenuItems.tsx");

export default function useAppChannelOverflowMenuItems(channel) {
  const tmp = useAppChannelAppActions(channel);
  const launch = tmp.launch;
  const reload = tmp.reload;
  const stop = tmp.stop;
  const devicePermissions = tmp.devicePermissions;
  const appInfo = tmp.appInfo;
  const report = tmp.report;
  items = [launch, reload, stop, devicePermissions, appInfo, report];
  return devicePermissions.useMemo(() => {
    if (null == report) {
      return [];
    } else {
      items = [];
      if (null != launch) {
        const obj = { label: null, IconComponent: null, action: null };
        const intl = util.intl;
        obj.label = intl.string(util.t.PPYvuv);
        obj.IconComponent = PlayIcon.PlayIcon;
        obj.action = tmp27;
        items.push(obj);
      }
      if (null != reload) {
        const obj2 = { label: null, IconComponent: null, action: null };
        const intl4 = util.intl;
        obj2.label = intl4.string(util.t.kHie4V);
        obj2.IconComponent = RefreshIcon.RefreshIcon;
        obj2.action = tmp9;
        items.push(obj2);
      }
      if (null != stop) {
        const obj3 = { label: null, IconComponent: null, action: null };
        const intl5 = util.intl;
        obj3.label = intl5.string(util.t.wP5B4S);
        obj3.IconComponent = StopIcon.StopIcon;
        obj3.action = tmp10;
        items.push(obj3);
      }
      const items1 = [];
      if (null != devicePermissions) {
        const obj4 = { label: null, IconComponent: null, action: null };
        const intl2 = util.intl;
        obj4.label = intl2.string(_modDef4499.wum6n2);
        obj4.IconComponent = ShieldIcon.ShieldIcon;
        obj4.action = tmp11;
        items1.push(obj4);
      }
      if (null != appInfo) {
        const obj5 = { label: null, IconComponent: null, action: null };
        const intl6 = util.intl;
        obj5.label = intl6.string(util.t.Sh2z9g);
        obj5.IconComponent = CircleInformationIcon.CircleInformationIcon;
        obj5.action = tmp19;
        items1.push(obj5);
      }
      const obj6 = { label: null, IconComponent: null, variant: "destructive", action: null };
      const intl3 = util.intl;
      obj6.label = intl3.string(util.t.NgA5vp);
      obj6.IconComponent = FlagIcon.FlagIcon;
      obj6.action = tmp;
      items1.push(obj6);
      const items2 = [items, items1];
      return items2.filter((item) => item.length > 0);
    }
  }, items);
};
export { useAppChannelAppActions };