// === Module 7830: withTraceGrant ===

// Module 7830 (withTraceGrant)
import FrameTraceGrantStore from "FrameTraceGrantStore" /* 7831 */;

const TRACE_GRANT_PARAM = fn(7832).TRACE_GRANT_PARAM;
const size = fn(2);
let result = size.fileFinishedImporting("modules/frames/timing/withTraceGrant.tsx");

export function withTraceGrant(embeddedAppCSPURL) {
  const grant = FrameTraceGrantStore.getGrant();
  if (null == grant) {
    return embeddedAppCSPURL;
  } else {
    try {
      const _URL = URL;
      const str = new URL(embeddedAppCSPURL);
      const searchParams = str.searchParams;
      const result = searchParams.set(TRACE_GRANT_PARAM, grant);
      return str.toString();
    } catch (err) {
      return tmp;
    }
  }
}