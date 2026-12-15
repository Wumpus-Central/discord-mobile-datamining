// discord_app/modules/media_viewer/native/getMessageThumbnailRange.tsx
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/media_viewer/native/getMessageThumbnailRange.tsx");

export function getMessageThumbnailRange(arg0, start) {
  let first = tmp;
  if (Array.isArray(arg0[start])) {
    first = tmp[0];
  }
  let messageId;
  if (first != null) {
    messageId = first.messageId;
  }
  if (null == messageId) {
    const obj2 = { start, count: 1 };
    return obj2;
  } else {
    let tmp7 = start;
    if (start > 0) {
      const _Array3 = Array;
      let first1 = tmp21;
      if (Array.isArray(arg0[start - 1])) {
        first1 = tmp21[0];
      }
      let messageId1;
      if (first1 != null) {
        messageId1 = first1.messageId;
      }
      let tmp6 = start;
      tmp7 = start;
      if (messageId1 === messageId) {
        const diff = tmp6 - 1;
        tmp7 = diff;
        while (diff > 0) {
          let tmp9 = arg0[diff - 1];
          let _Array = Array;
          let first2 = tmp9;
          if (Array.isArray(tmp9)) {
            first2 = tmp9[0];
          }
          let messageId2;
          if (first2 != null) {
            messageId2 = first2.messageId;
          }
          tmp6 = diff;
          tmp7 = diff;
          if (messageId2 !== messageId) {
            break;
          }
        }
      }
    }
    const sum = start + 1;
    let tmp13 = sum;
    if (sum < arg0.length) {
      const _Array4 = Array;
      let first3 = tmp22;
      if (Array.isArray(arg0[sum])) {
        first3 = tmp22[0];
      }
      let messageId3;
      if (first3 != null) {
        messageId3 = first3.messageId;
      }
      let tmp16 = sum;
      tmp13 = sum;
      if (messageId3 === messageId) {
        const sum1 = tmp16 + 1;
        tmp13 = sum1;
        while (sum1 < arg0.length) {
          let tmp18 = arg0[sum1];
          let _Array2 = Array;
          let first4 = tmp18;
          if (Array.isArray(tmp18)) {
            first4 = tmp18[0];
          }
          let messageId4;
          if (first4 != null) {
            messageId4 = first4.messageId;
          }
          tmp16 = sum1;
          tmp13 = sum1;
          if (messageId4 !== messageId) {
            break;
          }
        }
      }
    }
    const obj = { start: tmp7, count: tmp13 - tmp7 };
    return obj;
  }
}
