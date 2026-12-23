// === Module 8010: withTraceGrant ===

// Module 8010 (withTraceGrant)
import FrameTraceGrantConstants from "FrameTraceGrantConstants" /* 8011 */;
import frameLaunchTracing from "frameLaunchTracing" /* 8012 */;
import size from "module_2" /* 2 */;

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