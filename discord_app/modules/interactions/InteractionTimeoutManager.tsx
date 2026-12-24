// === Module 20778: InteractionTimeoutManager ===

// Module 20778 (InteractionTimeoutManager)
import DurationsDefault from "Durations" /* 1088 */;
import InteractionTypes from "InteractionTypes" /* 6342 */;
import InteractionActionCreators from "InteractionActionCreators" /* 8868 */;
import _slicedToArray from "module_32" /* 32 */;
import InteractionStore from "InteractionStore" /* 8610 */;
import AutomaticLifecycleManager from "AutomaticLifecycleManager" /* 7785 */;

require = fn;
let closure_4 = 10 * DurationsDefault.Millis.SECOND;
class InteractionTimeoutManager extends tmp2 {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    map = new Map();
    applyArgumentsResult.pendingInteractions = map;
    applyArgumentsResult.actions = {
      INTERACTION_QUEUE(arg0) {
            return applyArgumentsResult.handleInteractionQueue(arg0);
          },
      LOGOUT() {
            return applyArgumentsResult.clearTimeouts();
          },
      APP_STATE_UPDATE(state) {
            if ("active" === state.state) {
              applyArgumentsResult.refreshTimeouts();
            }
          },
      CONNECTION_RESUMED() {
            return applyArgumentsResult.refreshTimeouts();
          },
      POST_CONNECTION_OPEN() {
            return applyArgumentsResult.refreshTimeouts();
          }
    };
    items = [, ];
    items[0] = closure_3;
    items[1] = () => {
      while (tmp !== undefined) {
        let tmp4 = _slicedToArray(tmp2, 2);
        [tmp5, tmp7] = tmp4;
        if (InteractionStore.getPendingMessageComponentInteraction(tmp5) !== tmp7.interaction) {
          let _clearTimeout = clearTimeout;
          let clearTimeoutResult = clearTimeout(tmp7.timer);
          let pendingInteractions = applyArgumentsResult.pendingInteractions;
          let deleteResult = pendingInteractions.delete(tmp5);
        }
        continue;
      }
      tmp = applyArgumentsResult.pendingInteractions[Symbol.iterator]();
    };
    items1 = [];
    items1[0] = items;
    map1 = new Map(items1);
    applyArgumentsResult.stores = map1;
    return applyArgumentsResult;
  }
}
const prototype = InteractionTimeoutManager.prototype;
prototype["handleInteractionQueue"] = function handleInteractionQueue(nonce) {
  const self = this;
  nonce = nonce.nonce;
  let obj;
  if (nonce.data.interactionType === InteractionTypes.InteractionTypes.MESSAGE_COMPONENT) {
    const pendingMessageComponentInteraction = InteractionStore.getPendingMessageComponentInteraction(nonce);
    if (null != pendingMessageComponentInteraction) {
      const pendingInteractions2 = self.pendingInteractions;
      value = pendingInteractions2.get(nonce);
      let timer;
      if (value != null) {
        timer = value.timer;
      }
      clearTimeout(timer);
      obj = { interaction: pendingMessageComponentInteraction, deadline: null, timer: null };
      const _Date = Date;
      obj.deadline = Date.now() + closure_4;
      const _setTimeout = setTimeout;
      obj.timer = setTimeout(() => self.expireInteraction(nonce, obj), closure_4);
      const pendingInteractions = self.pendingInteractions;
      const result = pendingInteractions.set(nonce, obj);
    }
  }
};
prototype["expireInteraction"] = function expireInteraction(nonce, interaction) {
  const pendingInteractions = this.pendingInteractions;
  if (pendingInteractions.get(nonce) === interaction) {
    const pendingInteractions2 = this.pendingInteractions;
    pendingInteractions2.delete(nonce);
    if (InteractionStore.getPendingMessageComponentInteraction(nonce) === interaction.interaction) {
      InteractionActionCreators.setFailed(nonce);
    }
  }
};
prototype["refreshTimeouts"] = function refreshTimeouts() {
  const self = this;
  function _loop(arg0, timer) {
    closure_0 = arg0;
    closure_1 = timer;
    clearTimeout(timer.timer);
    timer.timer = setTimeout(() => self.expireInteraction(closure_0, closure_1), Math.max(0, timer.deadline - Date.now()));
  }
  while (tmp !== undefined) {
    let tmp4 = _slicedToArray(tmp2, 2);
    let _loopResult = _loop(tmp4[0], tmp4[1]);
    continue;
  }
  tmp = this.pendingInteractions[Symbol.iterator]();
};
prototype["clearTimeouts"] = function clearTimeouts() {
  const pendingInteractions = this.pendingInteractions;
  const values = pendingInteractions.values();
  while (tmp2 !== undefined) {
    let _clearTimeout = clearTimeout;
    let clearTimeoutResult = clearTimeout(tmp3.timer);
    continue;
  }
  const pendingInteractions2 = this.pendingInteractions;
  pendingInteractions2.clear();
};
prototype["_terminate"] = function _terminate() {
  this.clearTimeouts();
};
const interactionTimeoutManager = new InteractionTimeoutManager();
const size = fn(2);
let result = size.fileFinishedImporting("modules/interactions/InteractionTimeoutManager.tsx");

export default interactionTimeoutManager;