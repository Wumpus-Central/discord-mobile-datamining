// discord_app/modules/conjure/rail/useConjureProjectInteractiveTargets.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4499 from "../intl/ConjureUntranslated.messages.js";
import shared from "../../../design/shared.tsx";
import EmbeddedSurfaceType from "../../../../discord_common/js/shared/shared-constants/EmbeddedSurfaceType.tsx";
import conjurePreviewTargets from "../preview/conjurePreviewTargets.tsx";
import conjurePinnableProject from "conjurePinnableProject.tsx";
import conjurePreviewConnection from "../preview/conjurePreviewConnection.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjurePreviewSurfaceOrderStore from "../preview/ConjurePreviewSurfaceOrderStore.tsx";
import ConjureLastPublishStatusStore from "../publish/ConjureLastPublishStatusStore.tsx";
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";

require = fn;
function buildConjureInteractiveTargets(project, views1, previewAppChannels, stateFromStores2) {
  if (null == project) {
    const obj = { interactiveTargets: [], frameTargets: [] };
    return obj;
  } else {
    let result = conjurePinnableProject.projectHasFrameSurface(project);
    if (!result) {
      let tmp = null != views1;
      if (tmp) {
        tmp = views1.length > 0;
      }
      result = tmp;
    }
    items = [];
    const tmp7Result = conjurePinnableProject;
    if (result) {
      items.push("frame");
    }
    if (projectHasBotSurfaceResult) {
      items.push("bot");
    }
    if (0 === items.length) {
      const obj2 = { interactiveTargets: [], frameTargets: [] };
      return obj2;
    } else {
      const items1 = [EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL];
      const tmp7Result3 = conjurePreviewTargets;
      const found = tmp7Result3.previewTargets(items, items1, previewAppChannels, views1).filter((mode) => {
        let tmp = "frame" === mode.mode;
        if (!tmp) {
          tmp = "bot" === mode.mode;
        }
        return tmp;
      });
      const previewTargetsResult = tmp7Result3.previewTargets(items, items1, previewAppChannels, views1);
      const tmp7Result4 = conjurePreviewTargets;
      const found1 = conjurePreviewTargets.orderPreviewTargets(found, stateFromStores2).filter((mode) => {
        let tmp = "frame" === mode.mode;
        if (!tmp) {
          tmp = "bot" === mode.mode;
        }
        return tmp;
      });
      const obj3 = { interactiveTargets: found1, frameTargets: found1.filter((mode) => "frame" === mode.mode) };
      return obj3;
    }
    projectHasBotSurfaceResult = conjurePinnableProject.projectHasBotSurface(project);
  }
}
function useConjureProjectInteractiveTargets(id, arg1) {
  _require = id;
  id = undefined;
  if (id != null) {
    id = id.id;
  }
  if (id == null) {
    id = null;
  }
  let flag;
  if (arg1 != null) {
    flag = arg1.connect;
  }
  if (flag == null) {
    flag = true;
  }
  items = [flag, id];
  const effect = views1.useEffect(() => {
    let tmp = flag;
    if (flag) {
      tmp = null != id;
    }
    if (tmp) {
      ensureConnection(id);
    }
  }, items);
  const items1 = [ConjurePublishStatusStore];
  const items2 = [id];
  const stateFromStores = require("initialize").useStateFromStores(
    items1,
    () => {
      let publishStatus = null;
      if (null != id) {
        publishStatus = ConjurePublishStatusStore.getPublishStatus(tmp);
      }
      return publishStatus;
    },
    items2,
  );
  let obj2 = require("initialize");
  const items3 = [ConjureLastPublishStatusStore];
  const items4 = [id];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items3,
    () => {
      let publishStatus = null;
      if (null != id) {
        publishStatus = ConjureLastPublishStatusStore.getPublishStatus(tmp);
      }
      return publishStatus;
    },
    items4,
  );
  const obj3 = require("initialize");
  const items5 = [ConjurePreviewSurfaceOrderStore];
  const items6 = [id];
  const stateFromStores2 = require("initialize").useStateFromStores(
    items5,
    () => {
      let order = null;
      if (null != id) {
        order = ConjurePreviewSurfaceOrderStore.getOrder(tmp);
      }
      return order;
    },
    items6,
  );
  const obj4 = require("initialize");
  let tmp6 = id;
  if (id == null) {
    tmp6 = null;
  }
  const fallbackConjurePublishStatus = require("ConjurePublishTypes").resolveFallbackConjurePublishStatus(
    stateFromStores,
    stateFromStores1,
    tmp6,
    null,
  );
  views1 = undefined;
  if (fallbackConjurePublishStatus != null) {
    const views = fallbackConjurePublishStatus.views;
    if (views != null) {
      views1 = views.views;
    }
  }
  let previewAppChannels;
  if (stateFromStores != null) {
    previewAppChannels = stateFromStores.previewAppChannels;
  }
  if (previewAppChannels == null) {
    let previewAppChannels1;
    if (stateFromStores1 != null) {
      previewAppChannels1 = stateFromStores1.previewAppChannels;
    }
    previewAppChannels = previewAppChannels1;
  }
  const items7 = [id, views1, previewAppChannels, stateFromStores2];
  const memo = obj.useMemo(
    () => buildConjureInteractiveTargets(closure_0, views1, previewAppChannels, stateFromStores2),
    items7,
  );
  const interactiveTargets = memo.interactiveTargets;
  const items8 = [id, stateFromStores2];
  const obj5 = require("ConjurePublishTypes");
  return {
    interactiveTargets,
    frameTargets: memo.frameTargets,
    surfaceOrder: stateFromStores2,
    canReorder: interactiveTargets.length >= 2,
    saveOrder: views1.useCallback((arr) => {
      if (null != id) {
        const result = conjurePreviewTargets.mergePreviewTargetOrder(stateFromStores2, arr);
        const result1 = conjurePreviewConnection.savePreviewSurfaceOrder(id, result);
        ensureConnection(id);
      }
    }, items8),
  };
}
const ensureConnection = fn(8052).ensureConnection;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/rail/useConjureProjectInteractiveTargets.tsx");

export default useConjureProjectInteractiveTargets;
export { buildConjureInteractiveTargets };
export function resolveActiveFrameTarget(frameTargets, arg1, arg2) {
  closure_0 = arg1;
  closure_1 = arg2;
  if (0 === frameTargets.length) {
    return null;
  } else {
    if (null != arg1) {
      const found = frameTargets.find((item) => conjurePreviewTargets.previewTargetKey(item) === closure_0);
      if (null != found) {
        return found;
      }
    }
    if (null != arg2) {
      const found1 = frameTargets.find((view) => {
        view = view.view;
        let id;
        if (view != null) {
          id = view.id;
        }
        return id === closure_1 || view.appChannel === tmp2;
      });
      if (null != found1) {
        return found1;
      }
    }
    return frameTargets[0];
  }
}
export function getConjureInteractiveTargetLabel(mode, name) {
  if ("bot" === mode.mode) {
    const intl = util.intl;
    return intl.string(_modDef4499.aNGe6r);
  } else if (null != mode.view) {
    return mode.view.name;
  } else if (null != mode.appChannel) {
    const _HermesInternal = HermesInternal;
    return "#" + mode.appChannel;
  } else {
    let trimmed = name.trim();
    if ("" === trimmed) {
      trimmed = conjurePreviewTargets.getPreviewTargetLabel(mode);
    }
    return trimmed;
  }
}
export function useConjureSurfaceOrderDraft(project) {
  const tmp = useConjureProjectInteractiveTargets(project);
  const interactiveTargets = tmp.interactiveTargets;
  const saveOrder = tmp.saveOrder;
  [tmp3, _slicedToArray] = memo.useState(null);
  items = [interactiveTargets];
  memo = memo.useMemo(() => {
    const mapped = interactiveTargets.map((item) => project(saveOrder[8]).previewTargetKey(item));
    const sorted = mapped.sort();
    return sorted.join("\0");
  }, items);
  const items1 = [interactiveTargets];
  const memo1 = memo.useMemo(
    () =>
      new Map(
        interactiveTargets.map((item) => {
          items = [project(saveOrder[8]).previewTargetKey(item), item];
          return items;
        }),
      ),
    items1,
  );
  let keys = null;
  if (null != tmp3) {
    keys = null;
    if (tmp3.signature === memo) {
      keys = tmp3.keys;
    }
  }
  const items2 = [keys, interactiveTargets, memo1];
  const memo2 = obj.useMemo(() => {
    if (null == keys) {
      return interactiveTargets;
    } else {
      items = [];
      for (const item10008 of tmp) {
        value = memo1.get(item10008);
        if (null != value) {
          let arr = items.push(tmp6);
        }
        continue;
      }
      return items;
    }
  }, items2);
  const items3 = [memo, memo2, project.name];
  const items4 = [memo2, saveOrder];
  const callback = obj.useCallback((arg0, arg1) => {
    let sum = arg1;
    view = memo2[arg0];
    let movePreviewTargetResult = conjurePreviewTargets.movePreviewTarget(memo2, arg0, arg1);
    _slicedToArray({
      signature: memo,
      keys: movePreviewTargetResult.map((item) => project(saveOrder[8]).previewTargetKey(item)),
    });
    if (null != view) {
      const AccessibilityAnnouncer = shared.AccessibilityAnnouncer;
      const intl2 = util.intl;
      let ycJyGw = _modDef4499.ycJyGw;
      if ("bot" === view.mode) {
        const intl = util.intl;
        name = intl.string(_modDef4499.aNGe6r);
      } else {
        if (null != view.view) {
          ({ view, name } = view);
        } else if (null == view.appChannel) {
          name = str4.trim();
          if ("" === name) {
            name = conjurePreviewTargets.getPreviewTargetLabel(view);
            const tmp2Result = conjurePreviewTargets;
          }
        }
        const _HermesInternal = HermesInternal;
        name = "#" + view.appChannel;
      }
      const obj3 = { label: name, position: null, total: null };
      sum = sum + 1;
      obj3.position = sum;
      movePreviewTargetResult = movePreviewTargetResult.length;
      obj3.total = movePreviewTargetResult;
      ycJyGw = intl2.formatToPlainString(ycJyGw, obj3);
      AccessibilityAnnouncer.announce(ycJyGw, "polite");
      str4 = project.name;
    }
    const obj2 = {
      signature: memo,
      keys: movePreviewTargetResult.map((item) => project(saveOrder[8]).previewTargetKey(item)),
    };
  }, items3);
  const tmp2 = _slicedToArray(memo.useState(null), 2);
  return {
    orderedTargets: memo2,
    move: callback,
    save: memo.useCallback(() => {
      saveOrder(memo2.map((item) => project(saveOrder[8]).previewTargetKey(item)));
    }, items4),
  };
}
