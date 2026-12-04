// === Module 20016: getFrameIFrameQueryParams ===

// Module 20016 (getFrameIFrameQueryParams)
import DiscordEnvironment from "DiscordEnvironment" /* 14120 */;
import _mod20013 from "module_20013" /* 20013 */;
import getFrameLaunchContextQueryParamsDefault from "getFrameLaunchContextQueryParams" /* 20017 */;
import getFrameSurfaceQueryParamsDefault from "getFrameSurfaceQueryParams" /* 20018 */;
import FrameTraceGrantStore from "FrameTraceGrantStore" /* 7804 */;

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/frames/getFrameIFrameQueryParams.tsx");

export default function getFrameIFrameQueryParams(data, platform, arg2) {
  let discordEnvQueryParams = arg2;
  if (arg2 === undefined) {
    discordEnvQueryParams = DiscordEnvironment.getDiscordEnvQueryParams();
  }
  const obj2 = { instance_id: "example-cl-instance", platform, discord_proxy_ticket: data.data.proxyTicket };
  const merged = Object.assign(getFrameLaunchContextQueryParamsDefault(data.data));
  const merged1 = Object.assign(discordEnvQueryParams);
  const merged2 = Object.assign(getFrameSurfaceQueryParamsDefault(data.surface));
  if (null != discord_trace_grant) {
    obj2.discord_trace_grant = discord_trace_grant;
  }
  return obj2;
};
export function useFrameIFrameQueryParams(data, platform) {
  items = [data.data.url];
  const memoOne = _mod20013.useMemoOne(() => DiscordEnvironment.getDiscordEnvQueryParams(), items);
  const items1 = [data.data.proxyTicket];
  const memoOne1 = _mod20013.useMemoOne(() => grant.getGrant(), items1);
  let discordEnvQueryParams = memoOne;
  if (memoOne === undefined) {
    discordEnvQueryParams = DiscordEnvironment.getDiscordEnvQueryParams();
    const tmpResult = DiscordEnvironment;
  }
  const obj3 = { instance_id: "example-cl-instance", platform, discord_proxy_ticket: data.data.proxyTicket };
  const merged = Object.assign(getFrameLaunchContextQueryParamsDefault(data.data));
  const merged1 = Object.assign(discordEnvQueryParams);
  const merged2 = Object.assign(getFrameSurfaceQueryParamsDefault(data.surface));
  if (null != memoOne1) {
    obj3.discord_trace_grant = memoOne1;
  }
  return obj3;
}