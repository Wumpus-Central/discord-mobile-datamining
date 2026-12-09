// === Module 12079: ? ===

// Module 12079
import _slicedToArray_mod from "module_32" /* 32 */;
import _classCallCheck from "_classCallCheck" /* 41 */;
import _createClass from "_createClass" /* 42 */;
import c2 from "_possibleConstructorReturn" /* 93 */;
import _getPrototypeOf from "_getPrototypeOf" /* 95 */;
import _inherits from "_inherits" /* 98 */;
import noop from "module_19" /* 19 */;

function _isNativeReflectConstruct() {
  try {
    const _Boolean = Boolean;
    const call = valueOf.call;
    const _Reflect = Reflect;
    const _Boolean2 = Boolean;
    if (typeof call === "unknown") {
      let callResult = valueOf();
    } else {
      callResult = call(constructResult);
    }
    closure_0 = !callResult;
    _isNativeReflectConstruct = function _isNativeReflectConstruct() {
      return closure_0;
    };
    return _isNativeReflectConstruct();
  } catch (err) {
  }
}
let _slicedToArray = _slicedToArray_mod;
let context = noop.createContext(null);
let closure_7 = { didCatch: false, error: null };
class ErrorBoundary {
  constructor(arg0) {
    self = this;
    tmp = closure_1(this, ErrorBoundary);
    items = [];
    items[0] = global;
    tmp2 = closure_3;
    obj = closure_3(ErrorBoundary);
    tmp3 = c2;
    if (closure_4()) {
      tmp5 = globalThis;
      _Reflect = Reflect;
      constructResult = Reflect.construct(obj, items, tmp2(self).constructor);
    } else {
      constructResult = obj.apply(self, items);
    }
    tmp3Result = tmp3(self, constructResult);
    resetErrorBoundary = tmp3Result.resetErrorBoundary;
    tmp3Result.resetErrorBoundary = resetErrorBoundary.bind(tmp3Result);
    tmp3Result.state = metroImportDefault;
    return tmp3Result;
  }
}
_slicedToArray = ErrorBoundary;
_inherits(ErrorBoundary, noop.Component);
const entry = {
  key: "resetErrorBoundary",
  value: function resetErrorBoundary() {
    const self = this;
    if (null !== this.state.error) {
      const length = arguments.length;
      const _Array = Array;
      const array = new Array(length);
      for (let num = 0; num < length; num = num + 1) {
        array[num] = arguments[num];
      }
      const props = self.props;
      const onReset = props.onReset;
      if (tmp) {
        let setStateResult = self.setState(closure_7);
      } else {
        const call = onReset.call;
        setStateResult = { args: array, reason: "imperative-api" };
        if (typeof call !== "unknown") {
          call(props, setStateResult);
        }
      }
      onReset(setStateResult);
      tmp = null === onReset || undefined === onReset;
    }
  }
};
let items = [
  entry,
  {
    key: "componentDidCatch",
    value: function componentDidCatch(arg0, arg1) {
      const props = this.props;
      const onError = props.onError;
      let tmp = null === onError;
      if (!tmp) {
        tmp = undefined === onError;
      }
      if (!tmp) {
        const call = onError.call;
        if (typeof call === "unknown") {
          onError(arg0, arg1);
        } else {
          call(props, arg0, arg1);
        }
      }
    }
  },
  {
    key: "componentDidUpdate",
    value: function componentDidUpdate(resetKeys, error) {
      const self = this;
      let didCatch = this.state.didCatch;
      resetKeys = this.props.resetKeys;
      if (didCatch) {
        didCatch = null !== error.error;
      }
      if (didCatch) {
        didCatch = (function hasArrayChanged() {
          if (arguments.length > 0) {
            if (undefined !== arguments[0]) {
              let first = arguments[0];
            }
            if (arguments.length > 1) {
              if (undefined !== arguments[1]) {
                items = arguments[1];
              }
              return first.length !== items.length || first.some((item, index) => !Object.is(item, items[index]));
            }
            items = [];
          }
          first = [];
        })(resetKeys.resetKeys, resetKeys);
      }
      if (didCatch) {
        const props = self.props;
        const onReset = props.onReset;
        let tmp4 = null === onReset;
        if (!tmp4) {
          tmp4 = undefined === onReset;
        }
        if (tmp4) {
          let setStateResult = self.setState(closure_7);
        } else {
          const call = onReset.call;
          setStateResult = { next: resetKeys, prev: resetKeys.resetKeys, reason: "keys" };
          if (typeof call !== "unknown") {
            call(props, setStateResult);
          }
        }
        onReset(setStateResult);
      }
    }
  },
  {
    key: "render",
    value: function render() {
      const self = this;
      ({ children, fallbackRender, FallbackComponent, fallback } = this.props);
      ({ didCatch, error } = this.state);
      if (didCatch) {
        const obj = { error, resetErrorBoundary: self.resetErrorBoundary };
        if (typeof fallbackRender === "function") {
          children = fallbackRender(obj);
        } else if (FallbackComponent) {
          children = <FallbackComponent {......obj} />;
        } else {
          children = fallback;
          if (undefined === fallback) {
            throw error;
          }
        }
      }
      return <context.Provider value={{ didCatch, error, resetErrorBoundary: self.resetErrorBoundary }}>{children}</context.Provider>;
    }
  }
];
const entry1 = {
  key: "getDerivedStateFromError",
  value: function getDerivedStateFromError(error) {
    return { didCatch: true, error };
  }
};
const items1 = [entry1];
const _moduleResult = _createClass(ErrorBoundary, items, items1);

export const ErrorBoundary = _moduleResult;
export const ErrorBoundaryContext = context;
export function useErrorBoundary() {
  context = noop.useContext(context);
  if (null != context) {
    if (typeof context.didCatch === "boolean") {
      if (typeof context.resetErrorBoundary === "function") {
        [tmp5, _classCallCheck] = noop.useState({ error: null, hasError: false });
        items = [context.resetErrorBoundary];
        if (tmp5.hasError) {
          throw tmp5.error;
        } else {
          return tmp6;
        }
        const tmp4 = _slicedToArray(noop.useState({ error: null, hasError: false }), 2);
      }
    }
  }
  const error = new Error("ErrorBoundaryContext not found");
  throw error;
}
export function withErrorBoundary(displayName, arg1) {
  closure_0 = displayName;
  closure_1 = arg1;
  const forwardRefResult = noop.forwardRef((arg0, ref) => {
    const obj = {};
    ({ createElement, createElement: createElement2 } = noop);
    const merged = Object.assign(arg0);
    obj.ref = ref;
    return <_moduleResult {......closure_1}>{createElement2(closure_0, obj)}</_moduleResult>;
  });
  forwardRefResult.displayName = "withErrorBoundary(".concat(displayName.displayName || displayName.name || "Unknown", ")");
  return forwardRefResult;
}