// discord_app/modules/expression_picker/ExpressionPickerStore.tsx
import ExpressionPickerConstants from "ExpressionPickerConstants.tsx";
import uniqueIdDefault from "../../../_runtime/05770_uniqueId.js";
import identity_mod from "../../../_runtime/metro/01260__.js";
import 05832__ from "../../../_runtime/metro/05832__.js";
import size from "../../../_runtime/metro/00002__.js";

const require = globalThis.__r;

const ExpressionPickerViewType = ExpressionPickerConstants.ExpressionPickerViewType;
let closure_3 = Object.freeze({ activeView: null, lastActiveView: null, activeViewType: null, activeChannelId: null, showEmojiPacks: false, searchQuery: "", isSearchSuggestion: false, pickerId: uniqueIdDefault("uid_"), isNitroLockedSectionVisible: false, areOnlyNitroLockedSectionsVisible: false });
let identity = identity_mod;
identity = identity.createWithEqualityFn();
const withEqualityFnResult = identity(module_5832.persist(() => closure_3, {
  name: "expression-picker-last-active-view",
  partialize(lastActiveView) {
    return { lastActiveView: lastActiveView.lastActiveView };
  }
}));
let result = size.fileFinishedImporting("modules/expression_picker/ExpressionPickerStore.tsx");

export function openExpressionPicker(arg0, arg1, arg2, arg3) {
  _require = arg0;
  dependencyMap = arg1;
  closure_2 = arg2;
  closure_3 = arg3;
  require("ReactBatchUpdates").batchUpdates(() => {
    const obj2 = { activeView, activeViewType, activeChannelId, showEmojiPacks: null, showSelectedEmojiPackId: null, lastActiveView: null };
    let flag;
    if (closure_1_3 != null) {
      flag = closure_1_3.showEmojiPacks;
    }
    if (flag == null) {
      flag = false;
    }
    obj2.showEmojiPacks = flag;
    let prop;
    if (closure_1_3 != null) {
      prop = closure_1_3.showSelectedEmojiPackId;
    }
    obj2.showSelectedEmojiPackId = prop;
    obj2.lastActiveView = withEqualityFnResult.getState().activeView;
    return withEqualityFnResult.setState(obj2);
  });
}
export function closeExpressionPicker(arg0, arg1, toggle) {
  state = withEqualityFnResult.getState();
  let tmp2 = undefined !== arg0 && arg0 !== state.activeViewType;
  if (!tmp2) {
    tmp2 = undefined !== arg1 && arg1 !== state.activeChannelId;
    const tmp4 = undefined !== arg1 && arg1 !== state.activeChannelId;
  }
  if (!tmp2) {
    if (null !== state.activeView) {
      if (null != toggle) {
        const result = state(11110).setExpressionPickerCloseReason(toggle);
        const obj = state(11110);
      }
      state(1265).batchUpdates(() => {
        const obj = { activeView: null, activeViewType: null, activeChannelId: null, showEmojiPacks: false, showSelectedEmojiPackId: "t", lastActiveView: activeView.activeView };
        return withEqualityFnResult.setState(obj);
      });
      const obj2 = state(1265);
    }
  }
}
export function toggleMultiExpressionPicker(arg0, arg1) {
  state = withEqualityFnResult.getState();
  if (null == state.activeView) {
    let EMOJI = state.lastActiveView;
    if (EMOJI == null) {
      EMOJI = ExpressionPickerViewType.EMOJI;
    }
    closure_130_0 = EMOJI;
    closure_130_1 = arg0;
    closure_130_2 = arg1;
    state1(1265).batchUpdates(() => {
      const obj2 = { activeView, activeViewType, activeChannelId, showEmojiPacks: null, showSelectedEmojiPackId: null, lastActiveView: null };
      let flag;
      if (closure_1_3 != null) {
        flag = closure_1_3.showEmojiPacks;
      }
      if (flag == null) {
        flag = false;
      }
      obj2.showEmojiPacks = flag;
      let prop;
      if (closure_1_3 != null) {
        prop = closure_1_3.showSelectedEmojiPackId;
      }
      obj2.showSelectedEmojiPackId = prop;
      obj2.lastActiveView = withEqualityFnResult.getState().activeView;
      return withEqualityFnResult.setState(obj2);
    });
    const obj3 = state1(1265);
  } else {
    if (state.activeViewType === arg0) {
      if (state.activeChannelId === arg1) {
        state1 = withEqualityFnResult.getState();
        if (null !== state1.activeView) {
          state1(1265).batchUpdates(() => {
            const obj = { activeView: null, activeViewType: null, activeChannelId: null, showEmojiPacks: false, showSelectedEmojiPackId: "t", lastActiveView: activeView.activeView };
            return withEqualityFnResult.setState(obj);
          });
          const obj4 = state1(1265);
        }
      }
    }
    const activeView = state.activeView;
    closure_129_1 = arg0;
    closure_129_2 = arg1;
    closure_129_3 = undefined;
    state1(1265).batchUpdates(() => {
      const obj2 = { activeView, activeViewType, activeChannelId, showEmojiPacks: null, showSelectedEmojiPackId: null, lastActiveView: null };
      let flag;
      if (closure_1_3 != null) {
        flag = closure_1_3.showEmojiPacks;
      }
      if (flag == null) {
        flag = false;
      }
      obj2.showEmojiPacks = flag;
      let prop;
      if (closure_1_3 != null) {
        prop = closure_1_3.showSelectedEmojiPackId;
      }
      obj2.showSelectedEmojiPackId = prop;
      obj2.lastActiveView = withEqualityFnResult.getState().activeView;
      return withEqualityFnResult.setState(obj2);
    });
    const obj2 = state1(1265);
  }
}
export function toggleExpressionPicker(activeView, activeViewType, activeChannelId) {
  state = withEqualityFnResult.getState();
  if (state.activeView === activeView) {
    if (state.activeViewType === activeViewType) {
      if (state.activeChannelId === activeChannelId) {
        const state1 = withEqualityFnResult.getState();
        closure_129_0 = state1;
        if (null !== state1.activeView) {
          const result = require("ExpressionPickerSession").setExpressionPickerCloseReason("toggle");
          const obj3 = require("ExpressionPickerSession");
          require("ReactBatchUpdates").batchUpdates(() => {
            const obj = { activeView: null, activeViewType: null, activeChannelId: null, showEmojiPacks: false, showSelectedEmojiPackId: "t", lastActiveView: activeView.activeView };
            return withEqualityFnResult.setState(obj);
          });
          const obj4 = require("ReactBatchUpdates");
        }
      }
    }
  }
  _require = activeView;
  dependencyMap = activeViewType;
  require("ReactBatchUpdates").batchUpdates(() => {
    const obj2 = { activeView, activeViewType, activeChannelId, showEmojiPacks: null, showSelectedEmojiPackId: null, lastActiveView: null };
    let flag;
    if (closure_1_3 != null) {
      flag = closure_1_3.showEmojiPacks;
    }
    if (flag == null) {
      flag = false;
    }
    obj2.showEmojiPacks = flag;
    let prop;
    if (closure_1_3 != null) {
      prop = closure_1_3.showSelectedEmojiPackId;
    }
    obj2.showSelectedEmojiPackId = prop;
    obj2.lastActiveView = withEqualityFnResult.getState().activeView;
    return withEqualityFnResult.setState(obj2);
  });
  let obj2 = require("ReactBatchUpdates");
}
export function setExpressionPickerView(activeView) {
  _require = activeView;
  require("ReactBatchUpdates").batchUpdates(() => withEqualityFnResult.setState({ activeView, lastActiveView: withEqualityFnResult.getState().activeView, showEmojiPacks: false, showSelectedEmojiPackId: "backgroundColor" }));
}
export function setShowEmojiPacks(showEmojiPacks) {
  _require = showEmojiPacks;
  require("ReactBatchUpdates").batchUpdates(() => withEqualityFnResult.setState({ showEmojiPacks, showSelectedEmojiPackId: "isArray" }));
}
export function setSearchQuery(searchQuery) {
  _require = searchQuery;
  let flag = arg1;
  if (arg1 === undefined) {
    flag = false;
  }
  require("ReactBatchUpdates").batchUpdates(() => withEqualityFnResult.setState({ searchQuery, isSearchSuggestion: flag }));
}
export const useExpressionPickerStore = withEqualityFnResult;