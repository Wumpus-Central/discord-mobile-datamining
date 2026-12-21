// === Module 11892: MediaPlaybackFacts ===

// Module 11892 (MediaPlaybackFacts)
import size from "module_2" /* 2 */;

const map = new Map();
const re1 = /\/[^/?#]+\/\d+\/(\d+)\/[^/?#]+/;
let result = size.fileFinishedImporting("modules/messages/MediaPlaybackFacts.tsx");

export function rememberMediaPlaybackFacts(id) {
  id = id.id;
  if (null != id) {
    if ("" !== id) {
      if (map.has(id)) {
        map.delete(id);
      } else if (map.size >= 512) {
        const iter2 = map.keys().next();
        if (!iter2.done) {
          map.delete(iter2.value);
        }
        const iter = map.keys();
      }
      let size = id.size;
      if (size == null) {
        size = null;
      }
      const obj = { fileSize: size, fileDurationSec: null, flags: null };
      let duration_secs = id.duration_secs;
      if (duration_secs == null) {
        duration_secs = null;
      }
      obj.fileDurationSec = duration_secs;
      let flags = id.flags;
      if (flags == null) {
        flags = null;
      }
      obj.flags = flags;
      const result = map.set(id, obj);
    }
  }
}
export function mediaItemIdFromSource(arg0) {
  if (null != arg0) {
    if ("" !== arg0) {
      const match = re1.exec(arg0);
      let tmp3;
      if (match != null) {
        tmp3 = match[1];
      }
      if (tmp3 == null) {
        tmp3 = null;
      }
      return tmp3;
    }
  }
  return null;
}
export function getMediaPlaybackFacts(arg0) {
  let tmp = null;
  if (null != arg0) {
    tmp = null;
    if ("" !== arg0) {
      const match = re1.exec(arg0);
      let tmp4;
      if (match != null) {
        tmp4 = match[1];
      }
      if (tmp4 == null) {
        tmp4 = null;
      }
      tmp = tmp4;
    }
  }
  let tmp5 = null;
  if (null != tmp) {
    value = map.get(tmp);
    if (value == null) {
      value = null;
    }
    tmp5 = value;
  }
  return tmp5;
}
export function resolveReportedMediaFacts(mediaSource, fileDurationSec) {
  let tmp = null;
  if (null != mediaSource) {
    tmp = null;
    if ("" !== mediaSource) {
      const match = re1.exec(mediaSource);
      let tmp4;
      if (match != null) {
        tmp4 = match[1];
      }
      if (tmp4 == null) {
        tmp4 = null;
      }
      tmp = tmp4;
    }
  }
  let tmp5 = null;
  if (null != tmp) {
    value = map.get(tmp);
    if (value == null) {
      value = null;
    }
    tmp5 = value;
  }
  let tmp8 = null;
  if (null != fileDurationSec) {
    tmp8 = null;
    if (fileDurationSec > 0) {
      tmp8 = fileDurationSec;
    }
  }
  let fileSize;
  if (tmp5 != null) {
    fileSize = tmp5.fileSize;
  }
  if (fileSize == null) {
    fileSize = null;
  }
  const obj = { fileSize, fileDurationSec: null, attachmentId: null, attachmentFlags: null };
  fileDurationSec = undefined;
  if (tmp5 != null) {
    fileDurationSec = tmp5.fileDurationSec;
  }
  if (fileDurationSec == null) {
    fileDurationSec = tmp8;
  }
  obj.fileDurationSec = fileDurationSec;
  let tmp11 = null;
  if (null != tmp5) {
    tmp11 = tmp;
  }
  obj.attachmentId = tmp11;
  let flags;
  if (tmp5 != null) {
    flags = tmp5.flags;
  }
  if (flags == null) {
    flags = null;
  }
  obj.attachmentFlags = flags;
  return obj;
}
export function clearMediaPlaybackFactsForTest() {
  map.clear();
}