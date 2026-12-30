// discord_app/modules/conjure/preview/ConjurePreviewSurfaceOrderStore.tsx
import initializeDefault from "../../../../discord_common/js/packages/flux/index.tsx";
import discord_common_shallowEqual from "../../../../discord_common/js/packages/shallow-equal/shallowEqual.tsx";
import DispatcherDefault from "../../../Dispatcher.tsx";

require = fn;
let obj = { orders: [] };
let closure_3 = obj;
const set = new Set();
const PersistedStore = initializeDefault.PersistedStore;
class ConjurePreviewSurfaceOrderStore extends PersistedStore {}
const prototype = ConjurePreviewSurfaceOrderStore.prototype;
prototype["initialize"] = function initialize(arg0) {
  let tmp = arg0;
  if (arg0 == null) {
    tmp = obj;
  }
  closure_3 = tmp;
};
prototype["getState"] = function getState() {
  return closure_3;
};
prototype["getOrder"] = function getOrder(arg0) {
  closure_0 = arg0;
  const orders = closure_3.orders;
  const found = orders.find((projectId) => projectId.projectId === closure_0);
  let order;
  if (found != null) {
    order = found.order;
  }
  if (order == null) {
    order = null;
  }
  return order;
};
prototype["hasSynced"] = function hasSynced(c4) {
  let hasItem = set.has(c4);
  if (!hasItem) {
    const self = this;
    hasItem = null != this.getOrder(c4);
  }
  return hasItem;
};
ConjurePreviewSurfaceOrderStore.displayName = "ConjurePreviewSurfaceOrderStore";
ConjurePreviewSurfaceOrderStore.persistKey = "ConjurePreviewSurfaceOrder";
const conjurePreviewSurfaceOrderStore = new ConjurePreviewSurfaceOrderStore(DispatcherDefault, {
  CONJURE_PREVIEW_SURFACE_ORDER_SET: function handlePreviewSurfaceOrderSet(projectId) {
    projectId = projectId.projectId;
    const order = projectId.order;
    const hasItem = set.has(projectId);
    set.add(projectId);
    const orders = closure_3.orders;
    const findIndexResult = orders.findIndex((projectId) => projectId.projectId === projectId);
    if (0 === order.length) {
      if (-1 === findIndexResult) {
        const tmp18 = !hasItem;
      } else {
        const obj2 = { orders: null };
        const orders1 = closure_3.orders;
        obj2.orders = orders1.filter((projectId) => projectId.projectId !== projectId);
        closure_3 = obj2;
      }
      return tmp18;
    } else {
      let order1;
      if (findIndexResult >= 0) {
        order1 = closure_3.orders[findIndexResult].order;
      }
      let result = null != order1;
      if (result) {
        result = discord_common_shallowEqual.areArraysShallowEqual(order1, order);
      }
      if (result) {
        if (findIndexResult === closure_3.orders.length - 1) {
          return !hasItem;
        }
      }
      let tmp11 = order1;
      if (!result) {
        items = [];
        HermesBuiltin.arraySpread(order, 0);
        tmp11 = items;
      }
      const orders2 = closure_3.orders;
      const obj3 = { orders: null };
      const items1 = [];
      const obj4 = { projectId, order: tmp11 };
      items1[
        HermesBuiltin.arraySpread(
          orders2.filter((projectId) => projectId.projectId !== projectId),
          0,
        )
      ] = obj4;
      obj3.orders = items1.slice(-50);
      closure_3 = obj3;
    }
  },
  CONJURE_PROJECT_DELETE_SUCCESS: function handleProjectDeleteSuccess(projectId) {
    projectId = projectId.projectId;
    const orders = closure_3.orders;
    if (orders.some((projectId) => projectId.projectId === projectId)) {
      obj = { orders: null };
      const orders1 = closure_3.orders;
      obj.orders = orders1.filter((projectId) => projectId.projectId !== projectId);
      closure_3 = obj;
    } else {
      return deleteResult;
    }
    deleteResult = set.delete(projectId);
  },
  LOGOUT: function handleLogout() {
    closure_3 = obj;
    set.clear();
  },
});
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewSurfaceOrderStore.tsx");

export default conjurePreviewSurfaceOrderStore;
