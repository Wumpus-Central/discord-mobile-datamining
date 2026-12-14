// discord_app/modules/conjure/clarification/useConjureClarificationLinks.tsx
import ConjureProjectTypes from "../projects/ConjureProjectTypes.tsx";
import conjureLinkedAppData from "../linked_apps/conjureLinkedAppData.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ConjureProjectStore from "../projects/ConjureProjectStore.tsx";

const require = globalThis.__r;

require = fn;
let builds = {};
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/clarification/useConjureClarificationLinks.tsx");

export default function useConjureClarificationLinks(arg0, arg1, arg2) {
  _require = arg0;
  dependencyMap = arg1;
  closure_2 = arg2;
  items = [arg1, arg2, arg0];
  const memo = first.useMemo(() => {
    const questions = closure_1.questions;
    return Object.fromEntries(
      questions.flatMap((id) => {
        items = closure_1_2[id.id];
        if (items == null) {
          items = [];
        }
        const linkedPairResult = closure_0(closure_1[4]).linkedPair(closure_1_0, id, items);
        if (null == linkedPairResult) {
          let items1 = [];
        } else {
          const items2 = [id.id, linkedPairResult];
          items1 = [items2];
        }
        return items1;
      }),
    );
  }, items);
  let tmp2 = memo(first.useState({}), 2);
  first = tmp2[0];
  closure_5 = tmp2[1];
  builds = first.useRef(new Set());
  let items1 = [memo];
  const effect = first.useEffect(() => {
    closure_0 = async function _readStart(arg0) {
      closure_4 = tmp3;
      closure_131_0 = closure_2;
      let v0 = 1;
      await closure_2_0(closure_2_1[5]).fetchLinkedAppStart(closure_0, closure_1);
      if (1 === tmp7) {
        v0 = 0;
        c7 = 3;
      } else if (arg0 === 1) {
        c7 = 3;
        throw value;
      } else if (arg0 !== 2) {
        closure_131_1 = value;
        v0((arg0) => {
          const obj = {};
          const merged = Object.assign(arg0);
          obj[closure_1_0] = closure_1_1;
          return obj;
        });
        v0 = 0;
      }
      v0 = 0;
      return value;
    };
    function readStart(target, caller, key) {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    }
    const values = Object.values(memo);
    for (const item10012 of values) {
      let current = ref.current;
      if (!current.has(item10012.key)) {
        let current2 = ref.current;
        let addResult = current2.add(item10012.key);
        let start = readStart(item10012.target, item10012.caller, item10012.key);
      }
      continue;
    }
  }, items1);
  set = new Set();
  let items2 = [closure_5];
  const items3 = [memo];
  const stateFromStoresObject = require("initialize").useStateFromStoresObject(
    items2,
    () => {
      const values = Object.values(memo);
      return Object.fromEntries(
        values.flatMap((item) => {
          items = [,];
          ({ target: arr[0], caller: arr[1] } = item);
          return items.map((item) => {
            items = [item, project.getProject(item)];
            return items;
          });
        }),
      );
    },
    items3,
  );
  const items4 = [arg1, arg2, memo, arg0, stateFromStoresObject, first];
  let obj = require("initialize");
  return {
    builds,
    linkFor: first.useCallback((arg0) => {
      closure_0 = arg0;
      let tmp2 = null;
      if (null != memo[arg0]) {
        tmp2 = first[tmp.key];
      }
      if (closure_2[arg0] != null) {
        first = tmp4[0];
        if (first != null) {
          const name = first.name;
        }
      }
      if (stateFromStoresObject[closure_0] != null) {
        let name2 = tmp8.name;
      }
      if (null != memo[arg0]) {
        if (null != tmp2) {
          if (null != name) {
            if (null != name2) {
              let tmp15 = stateFromStoresObject[tmp.caller];
              let tmp9 = name;
              if (tmp.caller === closure_0) {
                tmp9 = name2;
              }
              const obj = {
                caller: tmp9,
                target: null,
                targetLive: null,
                targetHasPreview: null,
                callerHasPreview: null,
                callerHostedExternally: false,
              };
              if (tmp.caller === closure_0) {
                name2 = name;
              }
              obj.target = name2;
              ({ live: obj.targetLive, hasPreview: obj.targetHasPreview } = tmp2);
              let usesPreviewAppResult = null == tmp15;
              if (!usesPreviewAppResult) {
                usesPreviewAppResult = ConjureProjectTypes.usesPreviewApp(tmp15);
              }
              obj.callerHasPreview = usesPreviewAppResult;
              const questions = closure_1.questions;
              const found = questions.find((id) => id.id === closure_0);
              const obj3 = { sides: obj, callerProject: null, targetProject: null, flow: null, purpose: null };
              if (tmp15 == null) {
                tmp15 = null;
              }
              obj3.callerProject = tmp15;
              let tmp16 = stateFromStoresObject[tmp.target];
              if (tmp16 == null) {
                tmp16 = null;
              }
              obj3.targetProject = tmp16;
              let link_flow;
              if (found != null) {
                link_flow = found.link_flow;
              }
              if (link_flow == null) {
                link_flow = tmp2.flow;
              }
              obj3.flow = link_flow;
              let link_purpose;
              if (found != null) {
                link_purpose = found.link_purpose;
              }
              if (link_purpose == null) {
                link_purpose = tmp2.purpose;
              }
              obj3.purpose = conjureLinkedAppData.linkedAppPurpose(link_purpose);
              return obj3;
            }
          }
        }
      }
      return null;
    }, items4),
  };
}
