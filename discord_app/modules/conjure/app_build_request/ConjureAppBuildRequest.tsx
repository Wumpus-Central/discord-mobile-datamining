// discord_app/modules/conjure/app_build_request/ConjureAppBuildRequest.tsx
import util from "../../../intl/index.native.tsx";
import _modDef4451 from "../intl/ConjureUntranslated.messages.js";
import createNonce from "../../messages/createNonce.tsx";
import conjureSendToProject from "../connection/conjureSendToProject.tsx";
import useConjureProjectPickerOptionsDefault from "../clarification/useConjureProjectPickerOptions.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";
import ConjurePublishStatusStore from "../publish/ConjurePublishStatusStore.tsx";

const require = globalThis.__r;

require = fn;
const canPublishProject = fn(5489).canPublishProject;
const size = fn(2);
let result = size.fileFinishedImporting("modules/conjure/app_build_request/ConjureAppBuildRequest.tsx");

export const CONJURE_APP_BUILD_PROMPT_MAX_LENGTH = 4000;
export const CONJURE_APP_BUILD_MAX_TARGETS = 10;
export function appBuildRequestSentToast(arr) {
  const intl = util.intl;
  const obj = { names: null };
  const mapped = arr.map((name) => name.name);
  obj.names = mapped.join(", ");
  return intl.formatToPlainString(_modDef4451.RZO35O, obj);
}
export function appBuildRequestTitle(targets, summary) {
  if (1 === targets.length) {
    const intl2 = util.intl;
    const obj2 = { name: targets[0].name };
    let formatToPlainStringResult = intl2.formatToPlainString(_modDef4451["7QrosO"], obj2);
  } else {
    formatToPlainStringResult = summary;
    if (targets.length > 1) {
      const intl = util.intl;
      const obj = { count: targets.length };
      formatToPlainStringResult = intl.formatToPlainString(_modDef4451["xFr/Q+"], obj);
    }
  }
  return formatToPlainStringResult;
}
export function appBuildRequestSubmitLabel(targets) {
  if (targets.length > 0) {
    const intl2 = util.intl;
    let stringResult = intl2.string(_modDef4451.huArw2);
  } else {
    const intl = util.intl;
    stringResult = intl.string(_modDef4451.gG4j6o);
  }
  return stringResult;
}
export function appBuildRequestPublishLabel(driftTargets) {
  if (1 === driftTargets.length) {
    const intl2 = util.intl;
    const obj = { name: driftTargets[0].name };
    let formatToPlainStringResult = intl2.formatToPlainString(_modDef4451.lOHlck, obj);
  } else {
    const intl = util.intl;
    formatToPlainStringResult = intl.string(_modDef4451["6rbn4J"]);
  }
  return formatToPlainStringResult;
}
export function appBuildRequestPublishWarning(driftTargets) {
  if (1 === driftTargets.length) {
    const intl2 = util.intl;
    const obj = { name: driftTargets[0].name };
    let formatToPlainStringResult = intl2.formatToPlainString(_modDef4451.am3RPD, obj);
  } else {
    const intl = util.intl;
    formatToPlainStringResult = intl.string(_modDef4451.PpgWc1);
  }
  return formatToPlainStringResult;
}
export function appBuildRequestSeeMessageLabel(targets) {
  const intl = util.intl;
  if (1 === targets.length) {
    let hGUZMk = _modDef4451.Yj0oT9;
  } else {
    hGUZMk = _modDef4451.hGUZMk;
  }
  return intl.string(hGUZMk);
}
export function appBuildRequestPreviewNote(targets) {
  if (1 === targets.length) {
    const intl2 = util.intl;
    const obj = { name: targets[0].name };
    let formatToPlainStringResult = intl2.formatToPlainString(_modDef4451["6HM3q+"], obj);
  } else {
    formatToPlainStringResult = null;
    if (targets.length > 1) {
      const intl = util.intl;
      formatToPlainStringResult = intl.string(_modDef4451["8uZLia"]);
    }
  }
  return formatToPlainStringResult;
}
export function useConjureAppBuildRequestForm(projectId, request, canSend, onDismiss, onSent) {
  _require = projectId;
  importDefault = request;
  let tmp = canSend;
  dependencyMap = onDismiss;
  _slicedToArray = onSent;
  let tmp2 = useConjureProjectPickerOptionsDefault(projectId);
  noop = tmp2;
  [first, closure_6] = noop.useState(null);
  [first1, closure_8] = noop.useState([]);
  const tmp6 = _slicedToArray(noop.useState(request.prompt), 2);
  const tmp7 = _slicedToArray(noop.useState(true), 2);
  const first2 = tmp7[0];
  [first3, closure_11] = noop.useState(false);
  const tmp11 = _slicedToArray(noop.useState(false), 2);
  closure_12 = tmp11[1];
  closure_13 = noop.useRef(new Map());
  closure_14 = noop.useRef(false);
  noop.useRef(false);
  items = [tmp2, first1];
  const memo = noop.useMemo(
    () => closure_4.filter((item) => !first1.some((target) => target.target.projectId === item.projectId)),
    items,
  );
  let items1 = [request];
  const memo1 = noop.useMemo(() => {
    if (null != closure_1.project_ids) {
      let project_ids = closure_1.project_ids;
    } else if (null != closure_1.project_id) {
      items = [closure_1.project_id];
      project_ids = items;
    } else {
      project_ids = [];
    }
    return project_ids;
  }, items1);
  const items2 = [first, memo1, memo];
  const memo2 = noop.useMemo(() => {
    const found = memo.filter((projectId) => {
      let obj = first;
      if (first == null) {
        obj = memo1;
      }
      return obj.includes(projectId.projectId);
    });
    return found.map((projectId) => projectId.projectId);
  }, items2);
  const items3 = [memo, memo2];
  const memo3 = noop.useMemo(() => memo.filter((projectId) => memo2.includes(projectId.projectId)), items3);
  let map = new Map();
  const items4 = [first];
  const items5 = [memo3];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(
    items4,
    () =>
      Object.fromEntries(
        memo3.map((projectId) => {
          items = [projectId.projectId];
          project = project.getProject(projectId.projectId);
          if (project == null) {
            project = null;
          }
          items[1] = project;
          return items;
        }),
      ),
    items5,
  );
  let obj2 = require("initialize");
  const items6 = [first1];
  const items7 = [memo3];
  const stateFromStoresObject1 = require("initialize").useStateFromStoresObject(
    items6,
    () =>
      Object.fromEntries(
        memo3.map((projectId) => {
          items = [projectId.projectId, publishStatus.getPublishStatus(projectId.projectId)];
          return items;
        }),
      ),
    items7,
  );
  const items8 = [request.live_project_ids];
  const memo4 = noop.useMemo(() => {
    let live_project_ids = closure_1.live_project_ids;
    if (live_project_ids == null) {
      live_project_ids = [];
    }
    return new Set(live_project_ids);
  }, items8);
  const items9 = [request.drift_project_ids];
  const memo5 = noop.useMemo(() => {
    let drift_project_ids = closure_1.drift_project_ids;
    if (drift_project_ids == null) {
      drift_project_ids = [];
    }
    return new Set(drift_project_ids);
  }, items9);
  const items10 = [memo4, onSent, stateFromStoresObject, stateFromStoresObject1, memo3];
  const memo6 = noop.useMemo(() => {
    if (null != closure_3) {
      items = [];
    } else {
      items = memo3.filter((projectId) => {
        if (null != stateFromStoresObject[projectId.projectId]) {
          if (closure_6(tmp)) {
            if (stateFromStoresObject1[projectId.projectId] != null) {
              const publishState = tmp4.publishState;
            }
            let hasItem = set.has(projectId.projectId);
            if (!hasItem) {
              hasItem = "live_current" === publishState;
            }
            if (!hasItem) {
              hasItem = "live_outdated" === publishState;
            }
            return hasItem;
          }
        }
        return false;
      });
    }
    return items;
  }, items10);
  const items11 = [memo5, memo6, stateFromStoresObject1];
  const memo7 = noop.useMemo(
    () =>
      memo6.filter((projectId) => {
        let hasItem = set.has(projectId.projectId);
        if (!hasItem) {
          let publishState;
          if (stateFromStoresObject1[projectId.projectId] != null) {
            publishState = tmp3.publishState;
          }
          hasItem = "live_outdated" === publishState;
        }
        return hasItem;
      }),
    items11,
  );
  const callback = noop.useCallback((arr) => {
    closure_6(arr.slice(0, 10));
  }, []);
  const trimmed = str.trim();
  if (canSend) {
    tmp = !first3;
  }
  if (!tmp) {
    closure_27 = tmp;
    const items12 = [memo7, onSent, projectId, first2, memo6];
    const callback1 = obj.useCallback((arr) => {
      if (!ref.current) {
        tmp.current = true;
        closure_11(true);
        if (null != closure_3) {
          tmp5(arr.map((target) => target.target));
        } else {
          const _Set = Set;
          set = new Set(memo7.map((projectId) => projectId.projectId));
          const _Set2 = Set;
          const found = memo6.filter((projectId) => {
            let tmp = first2;
            if (!first2) {
              tmp = !set.has(projectId.projectId);
            }
            return tmp;
          });
          const set1 = new Set(found.map((projectId) => projectId.projectId));
          const obj2 = { publishAfterUpdate: set1.size > 0 };
          let mapped = arr.map((target) => target.target);
          if (set1.size > 0) {
            const obj3 = { publishProjectIds: set1 };
            let obj = obj3;
          } else {
            obj = {};
          }
          const merged = Object.assign(obj);
          let result = projectId(onDismiss[8]).startConjureAppBuildProgress(tmp27, mapped, obj2);
          const obj4 = projectId(onDismiss[8]);
          projectId(onDismiss[9]).sendConjureCardReply(
            set,
            (function sentMessage(arr) {
              const map = new Map();
              const iter = arr[Symbol.iterator]();
              while (iter !== undefined) {
                ({ target, prompt: _prompt } = nextResult);
                let items1 = map.get(_prompt);
                if (items1 == null) {
                  items1 = [];
                }
                items = [];
                items[HermesBuiltin.arraySpread(items1, 0)] = target;
                let result = map.set(_prompt, items);
                continue;
              }
              arr = Array.from(map, (arg0) => {
                [tmp, arr] = arg0;
                const mapped = arr.map((name) => {
                  const intl = closure_1_0(1114).intl;
                  return intl.formatToPlainString(closure_1_1(4451).tcDZw9, {
                    name: name.name,
                    projectId: name.projectId,
                  });
                });
                const targets = mapped.join(", ");
                let intl = set(1114).intl;
                return "" + intl.formatToPlainString(closure_1_1(4451).jZlNst, { targets }) + "\n\n" + tmp;
              });
              return arr.join("\n\n");
            })(arr),
          );
          const tmp25Result = projectId(onDismiss[9]);
        }
      }
    }, items12);
    const items13 = [tmp, callback1, first1, projectId, memo3, trimmed];
    const items14 = [callback1, first1, onDismiss, first3];
    const callback2 = obj.useCallback(() => {
      if (closure_27) {
        if (0 !== memo3.length) {
          closure_11(true);
          closure_12(false);
          const project = first.getProject(projectId);
          let name;
          if (project != null) {
            name = project.name;
          }
          if (name == null) {
            name = tmp8;
          }
          const intl = projectId(onDismiss[4]).intl;
          let obj = { name, projectId };
          const _HermesInternal = HermesInternal;
          projectId = "" + trimmed + "\n\n" + intl.formatToPlainString(closure_1(onDismiss[5]).ScoZLp, obj);
          Promise.allSettled(
            memo3.map((projectId) => {
              const current = ref.current;
              value = current.get(projectId.projectId);
              content = undefined;
              if (value != null) {
                content = value.content;
              }
              if (content !== content) {
                const obj = { content, nonce: createNonce.createNonce() };
                const current2 = ref.current;
                const result = current2.set(projectId.projectId, obj);
                value = obj;
              }
              return conjureSendToProject.sendConjureMessageToProject(projectId.projectId, content, value.nonce);
            }),
          ).then((result) => {
            closure_0 = result;
            const found = closure_19.filter((item, index) => "fulfilled" === closure_0[index].status);
            items = [...closure_7, ...found.map((target) => ({ target, prompt: _prompt }))];
            if (found.length !== closure_19.length) {
              if (!ref2.current) {
                closure_8(items);
                const found1 = closure_19.filter((item) => !found.includes(item));
                closure_6(found1.map((projectId) => projectId.projectId));
                closure_11(false);
                closure_12(true);
              }
            }
            if (items.length > 0) {
              closure_28(items);
            }
          });
          const allSettledResult = Promise.allSettled(
            memo3.map((projectId) => {
              const current = ref.current;
              value = current.get(projectId.projectId);
              content = undefined;
              if (value != null) {
                content = value.content;
              }
              if (content !== content) {
                const obj = { content, nonce: createNonce.createNonce() };
                const current2 = ref.current;
                const result = current2.set(projectId.projectId, obj);
                value = obj;
              }
              return conjureSendToProject.sendConjureMessageToProject(projectId.projectId, content, value.nonce);
            }),
          );
        } else {
          callback1(first1);
        }
      }
    }, items13);
    let obj4 = {
      projects: memo,
      targets: memo3,
      targetProjects: stateFromStoresObject,
      targetIds: memo2,
      setTargetIds: callback,
      prompt: str,
      setPrompt: tmp6[1],
      canPublishTargets: tmp21,
      driftTargets: memo7,
      publishAfterUpdate: first2,
      setPublishAfterUpdate: tmp7[1],
      sending: first3,
      failed: tmp11[0],
      canSubmit: tmp,
      submit: callback2,
      dismiss: obj.useCallback(() => {
        closure_14.current = true;
        let tmp2 = first1.length > 0;
        if (tmp2) {
          tmp2 = !first3;
        }
        if (tmp2) {
          callback1(first1);
        }
        onDismiss();
      }, items14),
    };
    return obj4;
  } else if (memo3.length > 0) {
    let tmp24 = "" !== trimmed;
  } else {
    tmp24 = first1.length > 0;
  }
}
