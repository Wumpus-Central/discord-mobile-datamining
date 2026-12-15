// discord_app/modules/frames/timing/withTraceGrant.tsx
import FrameTraceGrantConstants from "FrameTraceGrantConstants.tsx";
import frameLaunchTracing from "frameLaunchTracing.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const TRACE_GRANT_PARAM = FrameTraceGrantConstants.TRACE_GRANT_PARAM;
let result = size.fileFinishedImporting("modules/frames/timing/withTraceGrant.tsx");

export function withTraceGrant(embeddedAppCSPURL) {
  const launchTraceGrant = frameLaunchTracing.getLaunchTraceGrant();
  if (null == launchTraceGrant) {
    return embeddedAppCSPURL;
  } else {
    try {
      const _URL = URL;
      const str = new URL(embeddedAppCSPURL);
      const searchParams = str.searchParams;
      const result = searchParams.set(TRACE_GRANT_PARAM, launchTraceGrant);
      return str.toString();
    } catch (err) {
      return tmp;
    }
  }
}
