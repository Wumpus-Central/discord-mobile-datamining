// discord_app/modules/conjure/publish/native/useConjureMobilePublishReview.tsx
import useConjurePublishReviewDefault from "../useConjurePublishReview.tsx";
import requestConjureAppIconDefault from "../../identity/requestConjureAppIcon.tsx";
import requestConjureAppCoverDefault from "../../identity/requestConjureAppCover.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/publish/native/useConjureMobilePublishReview.tsx");

export default function useConjureMobilePublishReview(arg0, guildId, arg2, placesViewsAsFirstPublish) {
  closure_0 = arg0;
  importDefault = guildId;
  dependencyMap = arg2;
  const open = placesViewsAsFirstPublish.open;
  const close = placesViewsAsFirstPublish.close;
  closure_7 = undefined;
  closure_8 = undefined;
  function saveEdits(arg0) {
    const self = this;
    const apply = closure_10.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }
  closure_10 = async function _saveEdits(arg0) {
    if (c6 === 2) {
      c6 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp7 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      try {
        c6 = 2;
        if (0 === c5) {
          if (arg0 === 1) {
            c6 = 3;
            throw value;
          } else if (arg0 === 2) {
            c6 = 3;
            const obj5 = { value, done: true };
            return obj5;
          } else {
            guildId = tmp8;
            closure_129_0 = undefined;
            if (ref.current) {
              c6 = 3;
              return { value: false, done: true };
            } else {
              timestampProducer(null);
              ref.current = true;
              c4 = 2;
              const obj6 = { publishing: tmp48 };
              c5 = 3;
              c6 = 1;
              const obj7 = { value: noop.save(obj6), done: false };
              return obj7;
            }
          }
        } else if (1 === tmp8) {
          c4 = 0;
          closure_130_7.current = false;
          throw closure_3;
        } else if (2 === tmp8) {
          c4 = 1;
          closure_129_1 = closure_3;
          closure_129_0 = closure_0(tmp4[4]).conjurePublishSaveErrorMessage(closure_129_1);
          if (closure_130_8.current) {
            closure_130_6(closure_129_0);
          } else {
            const obj8 = { text: closure_129_0, variant: "critical" };
            guildId(tmp4[5]).open("CONJURE_PUBLISH_SHEET_ERROR", obj8);
            const obj4 = guildId(tmp4[5]);
          }
          c4 = 0;
          closure_130_7.current = false;
          c6 = 3;
          const obj3 = closure_0(tmp4[4]);
        } else if (arg0 === 1) {
          c6 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 0;
          closure_130_7.current = false;
          c6 = 3;
          const obj9 = { value, done: true };
          return obj9;
        } else {
          c4 = 0;
          closure_130_7.current = false;
          c6 = 3;
          const obj = { value, done: true };
          return obj;
        }
      } catch (tmp40) {
        closure_3 = tmp40;
        if (tmp5 === c4) {
          c6 = tmp3;
          throw tmp40;
        } else if (tmp2 === tmp42) {
          c5 = tmp2;
        } else {
          c5 = tmp;
        }
      }
    }
  };
  function handleConjureImage(arg0) {
    const self = this;
    const apply = closure_12.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }
  closure_12 = async function _handleConjureImage(arg0) {
    if (c4 === 2) {
      c4 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      try {
        c4 = 2;
        if (0 === c3) {
          if (arg0 === 1) {
            c4 = 3;
            throw value;
          } else if (arg0 === 2) {
            c4 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_2 = tmp5;
            closure_1 = tmp2;
            closure_129_0 = closure_0;
            c3 = 1;
            c4 = 1;
            const obj4 = { value: saveEdits(false), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          c4 = 3;
          throw value;
        } else if (arg0 === 2) {
          c4 = 3;
          const obj = { value, done: true };
          return obj;
        } else {
          let current = value;
          if (value) {
            current = closure_130_8.current;
          }
          if (current) {
            closure_130_4();
            closure_129_0(closure_130_0.id);
          }
          c4 = 3;
          return { value: "JSON", done: "+95" };
        }
      } catch (tmp17) {
        c4 = tmp;
        throw tmp17;
      }
    }
  };
  closure_13 = async function _handlePublish() {
    if (dependencyMap === 2) {
      dependencyMap = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp3 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "JSON", done: "+95" };
      }
    } else {
      try {
        dependencyMap = 2;
        if (0 === c1) {
          if (arg0 === 1) {
            dependencyMap = 3;
            throw value;
          } else if (arg0 === 2) {
            dependencyMap = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            c1 = 1;
            dependencyMap = 1;
            const obj4 = { value: saveEdits(true), done: false };
            return obj4;
          }
        } else if (arg0 === 1) {
          dependencyMap = 3;
          throw value;
        } else if (arg0 === 2) {
          dependencyMap = 3;
          const obj5 = { value, done: true };
          return obj5;
        } else {
          let current = value;
          if (value) {
            current = closure_128_8.current;
          }
          if (current) {
            closure_128_4();
            closure_128_1.run(closure_128_2, tmp4(dependencyMap[3]).conjurePublishReviewRequest(closure_128_5));
            const obj = tmp4(dependencyMap[3]);
          }
          dependencyMap = 3;
          return { value: "JSON", done: "+95" };
        }
      } catch (tmp17) {
        dependencyMap = tmp;
        throw tmp17;
      }
    }
  };
  const tmp = useConjurePublishReviewDefault(arg0, guildId.guildId, {
    placesViewsAsFirstPublish: placesViewsAsFirstPublish.placesViewsAsFirstPublish,
  });
  noop = tmp;
  const tmp2 = close(noop.useState(null), 2);
  closure_6 = tmp2[1];
  items = [, , , ,];
  ({ name: arr[0], identity } = tmp);
  let iconURL;
  if (identity != null) {
    iconURL = identity.iconURL;
  }
  items[1] = iconURL;
  const identity2 = tmp.identity;
  let description;
  if (identity2 != null) {
    description = identity2.description;
  }
  items[2] = description;
  const identity3 = tmp.identity;
  let coverURL;
  if (identity3 != null) {
    coverURL = identity3.coverURL;
  }
  items[3] = coverURL;
  value = undefined;
  if (tmp.remix != null) {
    value = iter.value;
  }
  items[4] = value;
  const effect = noop.useEffect(() => {
    closure_6(null);
  }, items);
  closure_7 = obj.useRef(false);
  closure_8 = obj.useRef(open);
  const items1 = [open];
  const layoutEffect = obj.useLayoutEffect(() => {
    closure_8.current = open;
    return () => {
      closure_1_8.current = false;
    };
  }, items1);
  let obj2 = {
    review: tmp,
    saveError: tmp2[0],
    disabled: null,
    handlePublish: null,
    onConjureIcon: null,
    onConjureCover: null,
  };
  let tmp9 = guildId.disabled || null != tmp.nameError;
  if (!tmp9) {
    const placement = tmp.placement;
    let blocked;
    if (placement != null) {
      blocked = placement.blocked;
    }
    tmp9 = true === blocked;
  }
  obj2.disabled = tmp9;
  obj2.handlePublish = function handlePublish() {
    const self = this;
    const apply = closure_13.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  };
  obj2.onConjureIcon = function onConjureIcon() {
    return handleConjureImage(requestConjureAppIconDefault);
  };
  obj2.onConjureCover = function onConjureCover() {
    return handleConjureImage(requestConjureAppCoverDefault);
  };
  return obj2;
}
