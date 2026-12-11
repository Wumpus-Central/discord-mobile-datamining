// === Module 14997: SortableAnnouncements ===

// Module 14997 (SortableAnnouncements)
import debounceDefault from "debounce" /* 551 */;
import util from "util" /* 1113 */;
import _modDef2265 from "module_2265" /* 2265 */;
import shared from "shared" /* 5245 */;

require = fn;
let closure_3 = debounceDefault((intl) => {
  const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
  AccessibilityAnnouncer.announce(intl);
}, 200);
const size = fn(2);
const result = size.fileFinishedImporting("design/components/DragAndDrop/native/SortableAnnouncements.native.tsx");

export function announcePickUp(itemName) {
  let tmp = null != itemName;
  if (tmp) {
    tmp = "" !== itemName;
  }
  if (tmp) {
    const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
    const intl = util.intl;
    const obj = { itemName };
    AccessibilityAnnouncer.announce(intl.formatToPlainString(_modDef2265["nZJq+A"], obj));
  }
}
export function announceMove(itemName, before) {
  let tmp = null != itemName;
  if (tmp) {
    tmp = "" !== itemName;
  }
  if (tmp) {
    if ("before" === before) {
      const intl = util.intl;
      const obj = { itemName };
      let formatToPlainStringResult = intl.formatToPlainString(_modDef2265.bZpyGN, obj);
    } else if ("after" === before) {
      const intl2 = util.intl;
      const obj2 = { itemName };
      formatToPlainStringResult = intl2.formatToPlainString(_modDef2265.YZ6nme, obj2);
    }
    if (null != formatToPlainStringResult) {
      closure_3(formatToPlainStringResult);
    }
  }
}
export function announceMoved(accessibilityLabel, before) {
  let tmp = null != accessibilityLabel;
  if (tmp) {
    tmp = "" !== accessibilityLabel;
  }
  if (tmp) {
    if ("before" === before) {
      const intl = util.intl;
      const obj = { itemName: accessibilityLabel };
      let formatToPlainStringResult = intl.formatToPlainString(_modDef2265.bZpyGN, obj);
    } else if ("after" === before) {
      const intl2 = util.intl;
      const obj2 = { itemName: accessibilityLabel };
      formatToPlainStringResult = intl2.formatToPlainString(_modDef2265.YZ6nme, obj2);
    }
    if (null != formatToPlainStringResult) {
      const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
      AccessibilityAnnouncer.announce(formatToPlainStringResult);
    }
  }
}
export function announceDrop() {
  closure_3.flush();
  const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
  const intl = util.intl;
  AccessibilityAnnouncer.announce(intl.string(_modDef2265.HfIHG1));
}