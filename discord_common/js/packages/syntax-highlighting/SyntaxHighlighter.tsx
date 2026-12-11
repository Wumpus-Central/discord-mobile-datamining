// discord_common/js/packages/syntax-highlighting/SyntaxHighlighter.tsx
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";

function encode(arg0) {
  if (textEncoder == null) {
    const _TextEncoder = TextEncoder;
    textEncoder = new TextEncoder();
  }
  return textEncoder.encode(arg0);
}
let items = [
  "comment",
  "string",
  "string.escape",
  "number",
  "keyword",
  "operator",
  "punctuation",
  "function",
  "function.call",
  "type",
  "constant",
  "parameter",
  "property",
  "tag",
  "attribute",
  "macro",
  "meta",
  "namespace",
  "builtin",
  "error",
];
let closure_4 = ["unknown-language", "too-large", "invalid-utf8"];
let SyntaxHighlighter;
class SyntaxHighlighter {
  constructor(arg0) {
    obj = Object.create(new.target.prototype);
    obj.exports = global;
    return obj;
  }
}
const prototype = SyntaxHighlighter.prototype;
SyntaxHighlighter["load"] = function load(arg0) {
  closure_0 = arg0;
  return (async () => {
    if (c3 === 2) {
      c3 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp4 === 3) {
      if (arg0 === 1) {
        throw value;
      } else if (arg0 === 2) {
        const obj2 = { value, done: true };
        return obj2;
      } else {
        return { value: "IconComponent", done: "IconComponent" };
      }
    } else {
      try {
        c3 = 2;
        if (0 === c2) {
          if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 3;
            const obj3 = { value, done: true };
            return obj3;
          } else {
            closure_1 = tmp5;
            closure_0 = tmp2;
            closure_128_0 = undefined;
            const instantiateResult = globalThis.WebAssembly.instantiate(closure_0);
            if (tmp18) {
              c2 = 2;
              c3 = 1;
              const obj4 = { value: instantiateResult, done: false };
              return obj4;
            } else {
              c2 = 1;
              c3 = 1;
              const obj5 = { value: instantiateResult, done: false };
              return obj5;
            }
            tmp18 = closure_0 instanceof globalThis.WebAssembly.Module;
          }
        } else {
          if (1 === tmp5) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj6 = { value, done: true };
              return obj6;
            } else {
              let instance = value.instance;
            }
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else {
            instance = value;
            if (arg0 === 2) {
              c3 = 3;
              const obj = { value, done: true };
              return obj;
            }
          }
          closure_128_0 = instance;
          c3 = 3;
          const obj7 = { value: new SyntaxHighlighter(closure_128_0.exports), done: true };
          return obj7;
        }
      } catch (tmp11) {
        c3 = tmp;
        throw tmp11;
      }
    }
  })();
};
prototype["loadGrammar"] = function loadGrammar(arg0) {
  const self = this;
  let uint8Array = arg0;
  if (!(arg0 instanceof Uint8Array)) {
    const _Uint8Array = Uint8Array;
    uint8Array = new Uint8Array(arg0);
  }
  const call = self.call;
  const fn = (arg0, arg1) => {
    const _exports = self.exports;
    return _exports.hl_load_grammar(arg0, arg1);
  };
  const tmp5 = typeof call === "unknown" ? self(fn) : call(uint8Array, fn);
  if (4 === tmp5) {
    const _Error4 = Error;
    const error = new Error("syntax-highlighting: invalid grammar");
    throw error;
  } else if (3 === tmp5) {
    const _Error3 = Error;
    const error1 = new Error("syntax-highlighting: invalid UTF-8");
    throw error1;
  } else if (5 === tmp5) {
    const _Error2 = Error;
    const error2 = new Error("syntax-highlighting: too many grammars");
    throw error2;
  } else if (0 !== tmp5) {
    const _Error = Error;
    const _HermesInternal = HermesInternal;
    const error3 = new Error("syntax-highlighting: unknown status " + tmp5);
    throw error3;
  }
};
prototype["setLoadable"] = function setLoadable(arg0) {
  const self = this;
  items = [...arg0];
  const joined = items.join("\n");
  if (textEncoder == null) {
    const _TextEncoder = TextEncoder;
    textEncoder = new TextEncoder();
  }
  const call = self.call;
  const fn = (arg0, arg1) => {
    const _exports = self.exports;
    return _exports.hl_set_loadable(arg0, arg1);
  };
  const tmp8 = typeof call === "unknown" ? self(fn) : call(textEncoder.encode(joined), fn);
  if (4 === tmp8) {
    const _Error4 = Error;
    const error = new Error("syntax-highlighting: invalid grammar");
    throw error;
  } else if (3 === tmp8) {
    const _Error3 = Error;
    const error1 = new Error("syntax-highlighting: invalid UTF-8");
    throw error1;
  } else if (5 === tmp8) {
    const _Error2 = Error;
    const error2 = new Error("syntax-highlighting: too many grammars");
    throw error2;
  } else if (0 !== tmp8) {
    const _Error = Error;
    const _HermesInternal = HermesInternal;
    const error3 = new Error("syntax-highlighting: unknown status " + tmp8);
    throw error3;
  }
  const encodeResult = textEncoder.encode(joined);
};
prototype["call"] = function call(arg0, fn) {
  const _exports = this.exports;
  const hl_allocResult = _exports.hl_alloc(arg0.length);
  try {
    const _Uint8Array = Uint8Array;
    const uint8Array = new Uint8Array(_exports.memory.buffer, hl_allocResult, arg0.length);
    const result = uint8Array.set(arg0);
    _exports.hl_free(hl_allocResult, arg0.length);
    return fn(hl_allocResult, arg0.length);
  } catch (tmp12) {
    obj.hl_free(tmp, arr.length);
    throw tmp12;
  }
};
prototype["highlight"] = function highlight(arg0, arg1) {
  const _exports = this.exports;
  const arr3 = encode(arg0);
  const arr4 = encode(arg1);
  const hl_allocResult = _exports.hl_alloc(arr3.length);
  try {
    const hl_allocResult1 = _exports.hl_alloc(arr4.length);
    let _Uint8Array = Uint8Array;
    let uint8Array = new Uint8Array(_exports.memory.buffer, hl_allocResult, arr3.length);
    let result = uint8Array.set(arr3);
    const _Uint8Array2 = Uint8Array;
    const uint8Array1 = new Uint8Array(_exports.memory.buffer, hl_allocResult1, arr4.length);
    const result1 = uint8Array1.set(arr4);
    _exports.hl_free(hl_allocResult, arr3.length);
    if (null != hl_allocResult1) {
      _exports.hl_free(tmp5, arr4.length);
    }
    const _DataView = DataView;
    const dataView = new DataView(_exports.memory.buffer);
    return (function decodeResult(dataView, hl_highlightResult) {
      const uint32 = dataView.getUint32(hl_highlightResult, true);
      if (0 !== uint32) {
        if (null == closure_1_4[uint32 - 1]) {
          const _Error2 = Error;
          const _HermesInternal2 = HermesInternal;
          const error = new Error("syntax-highlighting: unknown status " + uint32);
          throw error;
        } else {
          const obj2 = { status: tmp34 };
          return obj2;
        }
      } else {
        const uint321 = dataView.getUint32(hl_highlightResult + 4, true);
        const _Array2 = Array;
        const array = new Array(uint321);
        let num13 = 0;
        if (0 < uint321) {
          const sum = 6 + 3 * num13;
          const result = 4 * (sum + 2);
          const tmp5 = items[dataView.getUint32(dataView, hl_highlightResult + result, true)];
          while (null != tmp5) {
            let obj3 = {
              start: dataView.getUint32(hl_highlightResult + 4 * sum, true),
              end: dataView.getUint32(hl_highlightResult + 4 * (sum + 1), true),
              className: tmp5,
            };
            array[num13] = obj3;
            num13 = num13 + 1;
          }
          const _Error = Error;
          const _HermesInternal = HermesInternal;
          const error1 = new Error(
            "syntax-highlighting: unknown class " + dataView.getUint32(hl_highlightResult + result, true),
          );
          throw error1;
        }
        const uint322 = dataView.getUint32(hl_highlightResult + 20, true);
        const _Array = Array;
        const array2 = new Array(uint322);
        let sum1 = 6 + 3 * uint321;
        for (let num2 = 0; num2 < uint322; num2 = num2 + 1) {
          let uint323 = dataView.getUint32(hl_highlightResult + 4 * sum1, true);
          let _Uint8Array = Uint8Array;
          let tmp15 = new.target;
          let tmp16 = new.target;
          let uint8Array = new Uint8Array(dataView.buffer, hl_highlightResult + 4 * (sum1 + 1), uint323);
          if (textDecoder == null) {
            let _TextDecoder = TextDecoder;
            let tmp22 = new.target;
            let tmp23 = new.target;
            textDecoder = new TextDecoder();
          }
          array2[num2] = textDecoder.decode(uint8Array);
          let _Math = Math;
          sum1 = sum1 + (1 + Math.ceil(uint323 / 4));
        }
        const obj = { status: "ok", spans: array, stats: null, missing: null };
        const obj4 = { bytes: dataView.getUint32(hl_highlightResult + 8, true), ops: null };
        const uint324 = dataView.getUint32(hl_highlightResult + 12, true);
        obj4.ops = uint324 + 4294967296 * dataView.getUint32(hl_highlightResult + 16, true);
        obj.stats = obj4;
        obj.missing = array2;
        return obj;
      }
    })(dataView, _exports.hl_highlight(hl_allocResult, arr3.length, hl_allocResult1, arr4.length));
  } catch (tmp30) {
    obj.hl_free(tmp2, arr2.length);
    if (null != tmp) {
      obj.hl_free(tmp, arr.length);
    }
    throw tmp30;
  }
};
const size = fn(2);
let result = size.fileFinishedImporting("../discord_common/js/packages/syntax-highlighting/SyntaxHighlighter.tsx");

export const CLASS_NAMES = items;
export const CLASS_COLORS = {
  comment: "comment",
  string: "string",
  "string.escape": "escape",
  number: "number",
  keyword: "keyword",
  operator: "operator",
  punctuation: null,
  function: "title",
  "function.call": "title",
  type: "title",
  constant: null,
  parameter: null,
  property: "title",
  tag: "title",
  attribute: "decorator",
  macro: "namespace",
  meta: "decorator",
  namespace: "namespace",
  builtin: "builtin",
  error: "error",
};
export { SyntaxHighlighter };
export function segment(text, toHighlightRunsResult) {
  items = [];
  let num = 0;
  const iter = toHighlightRunsResult[Symbol.iterator]();
  const nextResult = iter.next();
  while (iter !== undefined) {
    let tmp2 = nextResult;
    if (nextResult.start >= num) {
      if (tmp2.start > num) {
        let obj = { text: null, className: null };
        obj.text = text.slice(num, tmp2.start);
        let arr = items.push(obj);
      }
      let obj2 = { text: null, className: null };
      obj2.text = text.slice(tmp2.start, tmp2.end);
      obj2.className = tmp2.className;
      let arr4 = items.push(obj2);
      num = tmp2.end;
    }
    continue;
  }
  if (num < text.length) {
    const obj3 = { text: text.slice(num), className: null };
    items.push(obj3);
  }
  return items;
}
