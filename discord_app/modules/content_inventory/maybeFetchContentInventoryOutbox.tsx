// === Module 15814: maybeFetchContentInventoryOutbox ===

// Module 15814 (maybeFetchContentInventoryOutbox)
import DurationsDefault from "Durations" /* 1088 */;
import ContentInventoryHttpApi from "ContentInventoryHttpApi" /* 15815 */;
import ContentInventoryOutboxStore from "ContentInventoryOutboxStore" /* 8744 */;

require = fn;
const MINUTE = DurationsDefault.Millis.MINUTE;
const size = fn(2);
const result = size.fileFinishedImporting("modules/content_inventory/maybeFetchContentInventoryOutbox.tsx");

export default function maybeFetchContentInventoryOutbox(id, arg1) {
  if (!ContentInventoryOutboxStore.isFetchingUserOutbox(id)) {
    const userOutbox = ContentInventoryOutboxStore.getUserOutbox(id);
    let num;
    if (userOutbox != null) {
      num = userOutbox.lastFetched;
    }
    if (num == null) {
      num = 0;
    }
    const _Date = Date;
    if (Date.now() - num >= MINUTE) {
      return ContentInventoryHttpApi.getContentInventoryOutbox(id, arg1);
    }
  }
};