// discord_app/modules/conjure/agent_activity/ConjureTodoState.tsx
import conjureChatTurns from "../chat/conjureChatTurns.tsx";
import ConjureTimelineTree from "ConjureTimelineTree.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/conjure/agent_activity/ConjureTodoState.tsx");

export function todoMark(status, flag2) {
  if ("completed" === status) {
    let str = status;
  } else {
    str = "unfinished";
  }
  return str;
}
export function todoLabel(activeForm, todoMarkResult) {
  if ("in_progress" === todoMarkResult) {
    if (null != activeForm.activeForm) {
      if ("" !== activeForm.activeForm) {
        let text = activeForm.activeForm;
      }
      return text;
    }
  }
  text = activeForm.text;
}
export function checklistLive(message) {
  const turnSettledResult = conjureChatTurns.turnSettled(message);
  let tmp2 = !turnSettledResult;
  if (!turnSettledResult) {
    tmp2 = true !== message.stopRequested;
  }
  return tmp2;
}
export function todoProgress(todos) {
  return { completed: todos.filter((status) => "completed" === status.status).length, total: todos.length };
}
export function messageChecklist(role) {
  if ("assistant" !== role.role) {
    return null;
  } else {
    let latestTodosResult = ConjureTimelineTree.latestTodos(role.steps);
    if (null == latestTodosResult) {
      let todos = null;
      if (null != role.todos) {
        todos = null;
        if (role.todos.length > 0) {
          todos = role.todos;
        }
      }
      latestTodosResult = todos;
    }
    return latestTodosResult;
  }
}
export function supersededChecklists(memo) {
  set = new Set();
  let diff = memo.length - 1;
  let flag = false;
  if (0 <= diff) {
    do {
      let tmp2 = memo[diff];
      let tmp3 = null != tmp2;
      if (tmp3) {
        let tmp6 = null;
        if ("assistant" === tmp2.role) {
          let obj2 = ConjureTimelineTree;
          let latestTodosResult = obj2.latestTodos(tmp2.steps);
          if (null == latestTodosResult) {
            let todos = null;
            if (null != tmp2.todos) {
              todos = null;
              if (tmp2.todos.length > 0) {
                todos = tmp2.todos;
              }
            }
            latestTodosResult = todos;
          }
          tmp6 = latestTodosResult;
        }
        tmp3 = null != tmp6;
      }
      let flag2 = flag;
      if (tmp3) {
        flag2 = true;
        if (flag) {
          let addResult = set.add(tmp2.render_id);
          flag2 = true;
        }
      }
      diff = diff - 1;
      flag = flag2;
    } while (0 <= diff);
  }
  return set;
}
