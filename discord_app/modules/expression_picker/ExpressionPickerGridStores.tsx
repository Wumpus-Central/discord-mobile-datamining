// discord_app/modules/expression_picker/ExpressionPickerGridStores.tsx
import identity_mod from "../../../_runtime/metro/01260__.js";
import module_5832_mod from "../../../_runtime/metro/05832__.js";
import size from "../../../_runtime/metro/00002__.js";

let closure_2 = Object.freeze({
  inspectedExpressionPosition: { rowIndex: 0, columnIndex: 0 },
  hasInteracted: false,
  activeCategoryIndex: 0,
  searchPlaceholder: null,
  bottomPosition: null,
  analyticsId: null,
});
let identity = identity_mod;
identity = identity.createWithEqualityFn();
let module_5832 = module_5832_mod;
let withEqualityFnResult = identity(module_5832.subscribeWithSelector(() => closure_1_2));
let store = {
  useStore: withEqualityFnResult,
  getState() {
    return withEqualityFnResult.getState();
  },
  subscribe(arg0, arg1) {
    return withEqualityFnResult.subscribe(arg0, arg1);
  },
  setInspectedExpressionPosition(columnIndex, rowIndex, source) {
    withEqualityFnResult(1265).batchUpdates(() => {
      const obj = { inspectedExpressionPosition: { rowIndex, columnIndex, source }, hasInteracted: true };
      return withEqualityFnResult.setState(obj);
    });
  },
  setInitialExpressionPosition() {
    withEqualityFnResult(1265).batchUpdates(() => {
      const obj = {
        inspectedExpressionPosition: {
          rowIndex: 0,
          columnIndex: 0,
          source: withEqualityFnResult(11097).InspectedExpressionChangeSource.INITIAL_FOCUS,
        },
      };
      return state.setState(obj);
    });
  },
  setActiveCategoryIndex(activeCategoryIndex) {
    withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ activeCategoryIndex }));
  },
  setSearchPlaceholder(searchPlaceholder) {
    withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ searchPlaceholder }));
  },
  resetStoreState() {
    withEqualityFnResult(1265).batchUpdates(() => state.setState(closure_2_2));
  },
  setBottomPosition(bottomPosition) {
    withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ bottomPosition }));
  },
  setAnalyticsId(replaced) {
    const analyticsId = replaced;
    withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ analyticsId }));
  },
  getAnalyticsId() {
    return withEqualityFnResult.getState().analyticsId;
  },
};
let identity = identity_mod;
identity = identity.createWithEqualityFn();
let module_5832 = module_5832_mod;
const withEqualityFn1Result = identity(module_5832.subscribeWithSelector(() => closure_1_2));
const store1 = {
  useStore: withEqualityFn1Result,
  getState() {
    return withEqualityFnResult.getState();
  },
  subscribe(arg0, arg1) {
    return withEqualityFnResult.subscribe(arg0, arg1);
  },
  setInspectedExpressionPosition(columnIndex, rowIndex, source) {
    withEqualityFnResult(1265).batchUpdates(() => {
      const obj = { inspectedExpressionPosition: { rowIndex, columnIndex, source }, hasInteracted: true };
      return withEqualityFnResult.setState(obj);
    });
  },
  setInitialExpressionPosition() {
    withEqualityFnResult(1265).batchUpdates(() => {
      const obj = {
        inspectedExpressionPosition: {
          rowIndex: 0,
          columnIndex: 0,
          source: withEqualityFnResult(11097).InspectedExpressionChangeSource.INITIAL_FOCUS,
        },
      };
      return state.setState(obj);
    });
  },
  setActiveCategoryIndex(activeCategoryIndex) {
    withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ activeCategoryIndex }));
  },
  setSearchPlaceholder(searchPlaceholder) {
    withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ searchPlaceholder }));
  },
  resetStoreState() {
    withEqualityFnResult(1265).batchUpdates(() => state.setState(closure_2_2));
  },
  setBottomPosition(bottomPosition) {
    withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ bottomPosition }));
  },
  setAnalyticsId(replaced) {
    const analyticsId = replaced;
    withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ analyticsId }));
  },
  getAnalyticsId() {
    return withEqualityFnResult.getState().analyticsId;
  },
};
let identity = identity_mod;
identity = identity.createWithEqualityFn();
let module_5832 = module_5832_mod;
const withEqualityFn2Result = identity(module_5832.subscribeWithSelector(() => closure_1_2));
const store2 = {
  useStore: withEqualityFn2Result,
  getState() {
    return withEqualityFnResult.getState();
  },
  subscribe(arg0, arg1) {
    return withEqualityFnResult.subscribe(arg0, arg1);
  },
  setInspectedExpressionPosition(columnIndex, rowIndex, source) {
    withEqualityFnResult(1265).batchUpdates(() => {
      const obj = { inspectedExpressionPosition: { rowIndex, columnIndex, source }, hasInteracted: true };
      return withEqualityFnResult.setState(obj);
    });
  },
  setInitialExpressionPosition() {
    withEqualityFnResult(1265).batchUpdates(() => {
      const obj = {
        inspectedExpressionPosition: {
          rowIndex: 0,
          columnIndex: 0,
          source: withEqualityFnResult(11097).InspectedExpressionChangeSource.INITIAL_FOCUS,
        },
      };
      return state.setState(obj);
    });
  },
  setActiveCategoryIndex(activeCategoryIndex) {
    withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ activeCategoryIndex }));
  },
  setSearchPlaceholder(searchPlaceholder) {
    withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ searchPlaceholder }));
  },
  resetStoreState() {
    withEqualityFnResult(1265).batchUpdates(() => state.setState(closure_2_2));
  },
  setBottomPosition(bottomPosition) {
    withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ bottomPosition }));
  },
  setAnalyticsId(replaced) {
    const analyticsId = replaced;
    withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ analyticsId }));
  },
  getAnalyticsId() {
    return withEqualityFnResult.getState().analyticsId;
  },
};
let identity = identity_mod;
identity = identity.createWithEqualityFn();
let module_5832 = module_5832_mod;
const withEqualityFn3Result = identity(module_5832.subscribeWithSelector(() => closure_1_2));
let c0 = withEqualityFn3Result;
const store3 = {
  useStore: withEqualityFn3Result,
  getState() {
    return withEqualityFnResult.getState();
  },
  subscribe(arg0, arg1) {
    return withEqualityFnResult.subscribe(arg0, arg1);
  },
  setInspectedExpressionPosition(columnIndex, rowIndex, source) {
    withEqualityFnResult(1265).batchUpdates(() => {
      const obj = { inspectedExpressionPosition: { rowIndex, columnIndex, source }, hasInteracted: true };
      return withEqualityFnResult.setState(obj);
    });
  },
  setInitialExpressionPosition() {
    withEqualityFnResult(1265).batchUpdates(() => {
      const obj = {
        inspectedExpressionPosition: {
          rowIndex: 0,
          columnIndex: 0,
          source: withEqualityFnResult(11097).InspectedExpressionChangeSource.INITIAL_FOCUS,
        },
      };
      return state.setState(obj);
    });
  },
  setActiveCategoryIndex(activeCategoryIndex) {
    withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ activeCategoryIndex }));
  },
  setSearchPlaceholder(searchPlaceholder) {
    withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ searchPlaceholder }));
  },
  resetStoreState() {
    withEqualityFnResult(1265).batchUpdates(() => state.setState(closure_2_2));
  },
  setBottomPosition(bottomPosition) {
    withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ bottomPosition }));
  },
  setAnalyticsId(replaced) {
    const analyticsId = replaced;
    withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ analyticsId }));
  },
  getAnalyticsId() {
    return withEqualityFnResult.getState().analyticsId;
  },
};
const result = size.fileFinishedImporting("modules/expression_picker/ExpressionPickerGridStores.tsx");

export default function createStore() {
  const withEqualityFn = _undefined(1260).createWithEqualityFn();
  let obj = _undefined(1260);
  const withEqualityFnResult = withEqualityFn(_undefined(5832).subscribeWithSelector(() => closure_1_2));
  _undefined = withEqualityFnResult;
  const store = {
    useStore: withEqualityFnResult,
    getState() {
      return withEqualityFnResult.getState();
    },
    subscribe(arg0, arg1) {
      return withEqualityFnResult.subscribe(arg0, arg1);
    },
    setInspectedExpressionPosition(columnIndex, rowIndex, source) {
      withEqualityFnResult(1265).batchUpdates(() => {
        const obj = { inspectedExpressionPosition: { rowIndex, columnIndex, source }, hasInteracted: true };
        return withEqualityFnResult.setState(obj);
      });
    },
    setInitialExpressionPosition() {
      withEqualityFnResult(1265).batchUpdates(() => {
        const obj = {
          inspectedExpressionPosition: {
            rowIndex: 0,
            columnIndex: 0,
            source: withEqualityFnResult(11097).InspectedExpressionChangeSource.INITIAL_FOCUS,
          },
        };
        return state.setState(obj);
      });
    },
    setActiveCategoryIndex(activeCategoryIndex) {
      withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ activeCategoryIndex }));
    },
    setSearchPlaceholder(searchPlaceholder) {
      withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ searchPlaceholder }));
    },
    resetStoreState() {
      withEqualityFnResult(1265).batchUpdates(() => state.setState(closure_2_2));
    },
    setBottomPosition(bottomPosition) {
      withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ bottomPosition }));
    },
    setAnalyticsId(replaced) {
      const analyticsId = replaced;
      withEqualityFnResult(1265).batchUpdates(() => withEqualityFnResult.setState({ analyticsId }));
    },
    getAnalyticsId() {
      return withEqualityFnResult.getState().analyticsId;
    },
  };
  return store;
}
export const INACTIVE_CATEGORY_INDEX = -1;
export const EmojiPickerStore = store;
export const StickerPickerStore = store1;
export const SoundboardPickerStore = store2;
export const ApplicationCommandDiscoveryPickerStore = store3;
