// discord_app/modules/conjure/remix/conjureCopyNotice.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import showConjureCopyToast from "showConjureCopyToast.native.tsx";
import SelectedGuildStore from "../../../stores/SelectedGuildStore.tsx";
import ConjurePagesStore from "../pages/ConjurePagesStore.tsx";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import Dispatcher from "../../../Dispatcher.tsx";

const require = globalThis.__r;

require = fn;
const module_560 = fn(560);
let closure_6 = module_560.create(() => ({ notice: null }));
let closure_7 = 1;
let closure_8 = 0;
const subscription = Dispatcher.subscribe("LOGOUT", () => {
  closure_6.setState({ notice: null });
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/remix/conjureCopyNotice.tsx");

export function registerConjureCopyTooltipAnchor() {
  closure_8 = closure_8 + 1;
  return () => {
    closure_8 = Math.max(0, closure_8 - 1);
  };
}
export function isViewingConjureCopyDestination(arg0) {
  if (null != arg0) {
    let tmp5 = SelectedGuildStore.getGuildId() === arg0;
    if (tmp5) {
      tmp5 = !ConjurePagesStore.isOnPage();
    }
    let isOnPageResult = tmp5;
  } else {
    isOnPageResult = ConjurePagesStore.isOnPage();
    if (!isOnPageResult) {
      isOnPageResult = null != ConjureProjectStore.getGlobalSelectedProjectId();
    }
  }
  return isOnPageResult;
}
export function useIsViewingConjureCopyDestination(conjureCopyNotice) {
  _require = conjureCopyNotice;
  items = [SelectedGuildStore, ConjurePagesStore, ConjureProjectStore];
  const items1 = [conjureCopyNotice];
  return require("initialize").useStateFromStores(
    items,
    () => {
      let guildId = closure_0;
      if (null == closure_0) {
        return tmp;
      } else if (null != guildId.guildId) {
        guildId = guildId.guildId;
        let tmp6 = SelectedGuildStore.getGuildId() === guildId;
        if (tmp6) {
          guildId = ConjurePagesStore;
          tmp6 = !ConjurePagesStore.isOnPage();
        }
        let isOnPageResult = tmp6;
      } else {
        isOnPageResult = ConjurePagesStore.isOnPage();
        if (!isOnPageResult) {
          isOnPageResult = null != ConjureProjectStore.getGlobalSelectedProjectId();
        }
      }
    },
    items1,
  );
}
export function showConjureCopyNoticeToast(kind) {
  if ("failed" !== kind.kind) {
    const obj2 = { text: null, variant: "success" };
    const intl2 = util.intl;
    const obj3 = { projectName: kind.name };
    obj2.text = intl2.formatToPlainString(_modDef4499.CC0xVC, obj3);
    showConjureCopyToast.showConjureCopyToast(obj2);
  } else {
    const obj5 = { text: null, variant: "critical" };
    const intl = util.intl;
    const obj6 = { projectName: kind.name };
    obj5.text = intl.formatToPlainString(_modDef4499.ZM4ELp, obj6);
    showConjureCopyToast.showConjureCopyToast(obj5);
  }
}
export function notifyDismissedConjureCopy(kind) {
  if ("failed" !== kind.kind) {
    const guildId = kind.guildId;
    if (null != guildId) {
      let tmp5 = SelectedGuildStore.getGuildId() === guildId;
      if (tmp5) {
        tmp5 = !ConjurePagesStore.isOnPage();
      }
      let isOnPageResult = tmp5;
    } else {
      isOnPageResult = ConjurePagesStore.isOnPage();
      if (!isOnPageResult) {
        isOnPageResult = null != ConjureProjectStore.getGlobalSelectedProjectId();
      }
    }
    if (!isOnPageResult) {
      if (0 !== closure_8) {
        const obj = { notice: null };
        const obj2 = {};
        const merged = Object.assign(kind);
        closure_7 = tmp13 + 1;
        obj2.id = +closure_7;
        obj.notice = obj2;
        closure_6.setState(obj);
      }
    }
  }
  if ("failed" !== kind.kind) {
    const obj4 = { text: null, variant: "success" };
    const intl2 = util.intl;
    const obj5 = { projectName: kind.name };
    obj4.text = intl2.formatToPlainString(_modDef4499.CC0xVC, obj5);
    showConjureCopyToast.showConjureCopyToast(obj4);
  } else {
    const obj7 = { text: null, variant: "critical" };
    const intl = util.intl;
    const obj8 = { projectName: kind.name };
    obj7.text = intl.formatToPlainString(_modDef4499.ZM4ELp, obj8);
    showConjureCopyToast.showConjureCopyToast(obj7);
  }
}
export function dismissConjureCopyNotice(id) {
  const notice = closure_6.getState().notice;
  let tmp = null == notice;
  if (!tmp) {
    tmp = null != id && notice.id !== id;
    const tmp3 = null != id && notice.id !== id;
  }
  if (!tmp) {
    closure_6.setState({ notice: null });
  }
}
export function useConjureCopyNotice() {
  return closure_6((notice) => notice.notice);
}
