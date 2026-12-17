// === Module 20216: getFrameIFrameQueryParams ===

// Module 20216 (getFrameIFrameQueryParams)
import frameLaunchTracing from "frameLaunchTracing" /* 7924 */;
import DiscordEnvironment from "DiscordEnvironment" /* 14465 */;
import _mod20213 from "module_20213" /* 20213 */;
import getFrameLaunchContextQueryParamsDefault from "getFrameLaunchContextQueryParams" /* 20217 */;
import getFrameSurfaceQueryParamsDefault from "getFrameSurfaceQueryParams" /* 20218 */;
import size from "module_2" /* 2 */;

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
  if (data.data.proxyTicketForRefresh) {
    obj2.discord_frame_refresh = "true";
  }
  return obj2;
};
export function useFrameIFrameQueryParams(data, platform) {
  items = [data.data.url];
  const memoOne = _mod20213.useMemoOne(() => DiscordEnvironment.getDiscordEnvQueryParams(), items);
  const items1 = [data.data.proxyTicket];
  const memoOne1 = _mod20213.useMemoOne(() => frameLaunchTracing.getLaunchTraceGrant(), items1);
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
  if (data.data.proxyTicketForRefresh) {
    obj3.discord_frame_refresh = "true";
  }
  return obj3;
}