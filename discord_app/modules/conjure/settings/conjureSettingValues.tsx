// discord_app/modules/conjure/settings/conjureSettingValues.tsx
import _slicedToArray from "../../../../_runtime/metro/00032__.js";

function conjureSettingSubmitValue(found, num) {
  if ("number" === found.type) {
    if (typeof num === "number") {
      return num;
    } else {
      const _String2 = String;
      const str7 = String(num).trim();
      if ("" === str7) {
        return null;
      } else {
        const _Number = Number;
        const NumberResult = Number(str7.replace(",", "."));
        const _Number2 = Number;
        let tmp4;
        if (Number.isFinite(NumberResult)) {
          tmp4 = NumberResult;
        }
        return tmp4;
      }
      const str6 = String(num);
    }
  } else if (true === found.multiple) {
    const _Array = Array;
    found = num;
    if (!Array.isArray(num)) {
      const _String = String;
      const parts = String(num).split(/[\s,]+/);
      found = parts.filter((item) => "" !== item);
      const str = String(num);
    }
    if (0 === found.length) {
      items = null;
      if ("game" === found.type) {
        const _Array2 = Array;
        items = null;
        if (Array.isArray(num)) {
          items = [];
        }
      }
      found = items;
    }
    return found;
  } else {
    if (typeof num !== "string") {
      let tmp = num;
    } else {
      tmp = null;
    }
    return tmp;
  }
}
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/settings/conjureSettingValues.tsx");

export { conjureSettingSubmitValue };
export function conjureSettingValuesEqual(arg0, arg1) {
  const json = JSON.stringify(arg0);
  return json === JSON.stringify(arg1);
}
export function conjureSettingBaseline(type, arg1) {
  let tmp = arg1;
  if (arg1 == null) {
    tmp = "checkbox" !== type.type && null;
    const tmp3 = "checkbox" !== type.type && null;
  }
  return tmp;
}
export function conjureSettingFilledValue(schema, found) {
  let tmp2;
  if (null != schema.values[found.key]) {
    if ("" !== tmp) {
      tmp2 = tmp;
    }
  }
  return tmp2;
}
export function conjureSettingDraftMatchesStored(schema, arg1, str) {
  closure_0 = arg1;
  let found;
  if (schema != null) {
    schema = schema.schema;
    found = schema.find((key) => key.key === closure_0);
  }
  if (null == found) {
    return false;
  } else {
    let tmp2;
    if (schema != null) {
      tmp2 = schema.values[arg1];
    }
    if (tmp2 == null) {
      tmp2 = "checkbox" !== found.type && "";
      const tmp3 = "checkbox" !== found.type && "";
    }
    const _JSON = JSON;
    const _JSON2 = JSON;
    const json = JSON.stringify(str);
    let tmp7 = json === JSON.stringify(tmp2);
    if (!tmp7) {
      let tmp8 = typeof str === "string";
      if (typeof str === "string") {
        tmp8 = typeof tmp2 === "number";
      }
      if (tmp8) {
        const _String = String;
        tmp8 = str === String(tmp2);
      }
      tmp7 = tmp8;
    }
    return tmp7;
  }
}
export function conjureSettingDraftIsNoEdit(schema, arg1, arg2) {
  closure_0 = arg1;
  let found;
  if (schema != null) {
    schema = schema.schema;
    found = schema.find((key) => key.key === closure_0);
  }
  if (null == found) {
    return false;
  } else {
    const tmp4 = conjureSettingSubmitValue(found, arg2);
    let tmp5 = undefined !== tmp4;
    if (tmp5) {
      let tmp6;
      if (schema != null) {
        tmp6 = schema.values[arg1];
      }
      if (tmp6 == null) {
        tmp6 = "checkbox" !== found.type && null;
        const tmp7 = "checkbox" !== found.type && null;
      }
      const _JSON = JSON;
      const _JSON2 = JSON;
      const json = JSON.stringify(tmp4);
      tmp5 = json === JSON.stringify(tmp6);
    }
    return tmp5;
  }
}
export function conjureSettingValuesSubmission(stateFromStores, arg1) {
  _slicedToArray = stateFromStores;
  const values = {};
  function _loop(arg0) {
    closure_0 = arg0;
    let found;
    if (closure_0 != null) {
      const schema = tmp.schema;
      found = schema.find((key) => key.key === closure_0);
    }
    if (null == found) {
      return 0;
    } else {
      const tmp5 = conjureSettingSubmitValue(found, closure_2);
      if (undefined !== tmp5) {
        let tmp6;
        if (tmp != null) {
          tmp6 = tmp.values[arg0];
        }
        if (tmp6 == null) {
          tmp6 = "checkbox" !== found.type && null;
          const tmp7 = "checkbox" !== found.type && null;
        }
        const _JSON = JSON;
        const _JSON2 = JSON;
        const json = JSON.stringify(tmp5);
        if (json !== JSON.stringify(tmp6)) {
          obj[arg0] = tmp5;
        }
      }
      return 0;
    }
  }
  const entries = Object.entries(arg1);
  while (tmp2 !== undefined) {
    let tmp5 = _slicedToArray(tmp3, 2);
    closure_2 = tmp5[1];
    let _loopResult = _loop(tmp5[0]);
    continue;
  }
  if (Object.keys(values).length > 0) {
    const obj2 = { values };
    let obj3 = obj2;
  } else {
    obj3 = {};
  }
  return obj3;
}
export function conjureSecretsSubmission(memo, secrets) {
  if (0 === Object.keys(secrets).length) {
    return {};
  } else {
    const obj2 = {};
    const _Object2 = Object;
    function _loop2(arg0) {
      memo = arg0;
      if (null == closure_2) {
        return 1;
      } else {
        const found = memo.find((key) => key.key === closure_0);
        let hosts;
        if (found != null) {
          hosts = found.hosts;
        }
        let tmp4 = null != hosts;
        if (tmp4) {
          tmp4 = hosts.length > 0;
        }
        if (tmp4) {
          obj2[arg0] = hosts;
        }
      }
    }
    const entries = Object.entries(secrets);
    const tmp12 = entries[Symbol.iterator]();
    while (tmp12 !== undefined) {
      let tmp5 = _slicedToArray(tmp2, 2);
      closure_2 = tmp5[1];
      let _loop2Result = _loop2(tmp5[0]);
      continue;
    }
    const obj = { secrets };
    const _Object = Object;
    if (Object.keys(obj2).length > 0) {
      const obj3 = { hosts: obj2 };
      let obj4 = obj3;
    } else {
      obj4 = {};
    }
    const merged = Object.assign(obj4);
    return obj;
  }
}
export function mergeSubmittedSettingValues(values, values2) {
  let obj = values2;
  const obj2 = {};
  const merged = Object.assign(values);
  if (values2 == null) {
    obj = {};
  }
  const entries = Object.entries(obj);
  while (tmp5 !== undefined) {
    let tmp8 = _slicedToArray(tmp6, 2);
    [tmp9, tmp10] = tmp8;
    if (null == tmp10) {
      delete tmp[tmp2];
    } else {
      obj2[tmp9] = tmp11;
    }
    continue;
  }
  return obj2;
}
export function mergeSubmittedSecretStates(schema, secrets, secrets2) {
  if (null == secrets2) {
    items = [];
    HermesBuiltin.arraySpread(secrets, 0);
    return items;
  } else {
    const _Set = Set;
    const found = secrets.filter((set) => set.set);
    set = new Set(found.map((name) => name.name));
    const _Object = Object;
    const entries = Object.entries(secrets2);
    const tmp29 = entries[Symbol.iterator]();
    while (tmp29 !== undefined) {
      let tmp5 = _slicedToArray(tmp2, 2);
      let first = tmp5[0];
      if (null == tmp5[1]) {
        let deleteResult = set.delete(first);
      } else {
        let addResult = set.add(first);
      }
      continue;
    }
    const found1 = schema.filter((type) => "secret" === type.type);
    const mapped = found1.map((key) => key.key);
    const items1 = [];
    const arraySpreadResult4 = HermesBuiltin.arraySpread(
      mapped.map((name) => ({ name, set: set.has(name) })),
      0,
    );
    const items2 = [];
    HermesBuiltin.arraySpread(set, 0);
    const found2 = items2.filter((item) => !mapped.includes(item));
    HermesBuiltin.arraySpread(
      found2.map((name) => ({ name, set: true })),
      arraySpreadResult4,
    );
    return items1;
  }
}
export function mergeSubmittedConnections(connections, arr2) {
  if (null != connections) {
    const _Set = Set;
    const found = arr2.filter((set) => set.set);
    set = new Set(found.map((name) => name.name));
    return connections.map((type) => {
      const replaced = type.type.toUpperCase().replace(/-/g, "_");
      const obj = {};
      const merged = Object.assign(type);
      let hasItem = set.has("" + replaced + "_CLIENT_ID");
      if (hasItem) {
        const _HermesInternal = HermesInternal;
        hasItem = set.has("" + replaced + "_CLIENT_SECRET");
      }
      obj.configured = hasItem;
      return obj;
    });
  }
}
