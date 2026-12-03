// _runtime/metro/18485__.js
import _mod18481 from "18481__.js";
import module_18407_mod from "18407__.js";
import startOfUTCWeek_mod from "../18405_startOfUTCWeek.js";

let _createSuperInternal = require;
function _typeof(arg0) {
  if (typeof Symbol === "function") {
    let _Symbol = Symbol;
    if (typeof Symbol.iterator === "symbol") {
      _typeof = function _typeof(arg0) {
        return typeof arg0;
      };
    }
    return _typeof(arg0);
  }
  _typeof = function _typeof(arg0) {
    if (arg0) {
      const _Symbol = Symbol;
      if (typeof Symbol === "function") {
        const _Symbol3 = Symbol;
        if (arg0.constructor === Symbol) {
          const _Symbol2 = Symbol;
          let str = "symbol";
        }
        return str;
      }
    }
    str = typeof arg0;
  };
}
function _setPrototypeOf(LocalWeekYearParser, Parser) {
  _setPrototypeOf = Object.setPrototypeOf;
  if (!_setPrototypeOf) {
    _setPrototypeOf = function _setPrototypeOf(LocalWeekYearParser, Parser) {
      LocalWeekYearParser.__proto__ = Parser;
      return LocalWeekYearParser;
    };
  }
  return _setPrototypeOf(LocalWeekYearParser, Parser);
}
function _getPrototypeOf(arg0) {
  if (Object.setPrototypeOf) {
    let _Object = Object;
    _getPrototypeOf = Object.getPrototypeOf;
  } else {
    _getPrototypeOf = function _getPrototypeOf(arg0) {
      let __proto__ = arg0.__proto__;
      if (!__proto__) {
        const _Object = Object;
        __proto__ = Object.getPrototypeOf(arg0);
      }
      return __proto__;
    };
  }
  return _getPrototypeOf(arg0);
}
let module_18407 = module_18407_mod;
if (!module_18407) {
  let obj = { default: module_18407 };
  let tmp3 = obj;
} else {
  tmp3 = module_18407;
}
module_18407 = tmp3;
let startOfUTCWeek = startOfUTCWeek_mod;
if (!startOfUTCWeek) {
  const obj2 = { default: startOfUTCWeek };
  let tmp5 = obj2;
} else {
  tmp5 = startOfUTCWeek;
}
startOfUTCWeek = tmp5;
const Parser = _mod18481.Parser;
_createSuperInternal = undefined;
class LocalWeekYearParser {
  constructor() {
    if (this instanceof closure_1) {
      length = arguments.length;
      _Array = Array;
      tmp6 = new.target;
      tmp7 = new.target;
      tmp8 = length;
      array = new Array(length);
      tmp10 = array;
      num = 0;
      num2 = 1;
      if (0 < length) {
        do {
          array[num] = arguments[num];
          num = num + 1;
        } while (num < length);
      }
      tmp11 = _createSuperInternal;
      call = _createSuperInternal.call;
      items = [];
      items[0] = tmp;
      applyResult = call.apply(_createSuperInternal, items.concat(array));
      tmp13 = undefined === applyResult;
      if (tmp13) {
        _ReferenceError2 = ReferenceError;
        tmp20 = new.target;
        str5 = "this hasn't been initialised - super() hasn't been called";
        tmp21 = new.target;
        referenceError = new ReferenceError("this hasn't been initialised - super() hasn't been called");
        tmp23 = referenceError;
        throw referenceError;
      } else {
        str2 = "priority";
        if ("priority" in applyResult) {
          _Object = Object;
          definePropertyResult = Object.defineProperty(applyResult, "priority", {
            value: 130,
            enumerable: true,
            configurable: true,
            writable: true,
          });
        } else {
          num3 = 130;
          applyResult.priority = 130;
        }
        if (tmp13) {
          _ReferenceError = ReferenceError;
          tmp16 = new.target;
          str4 = "this hasn't been initialised - super() hasn't been called";
          tmp17 = new.target;
          referenceError1 = new ReferenceError("this hasn't been initialised - super() hasn't been called");
          tmp19 = referenceError1;
          throw referenceError1;
        } else {
          items1 = ["y", "R", "u", "Q", "q", "M", "L", "I", "d", "D", "i", "t", "T"];
          str3 = "incompatibleTokens";
          if ("incompatibleTokens" in applyResult) {
            _Object2 = Object;
            obj = { value: null, enumerable: true, configurable: true, writable: true };
            obj.value = items1;
            definePropertyResult1 = Object.defineProperty(applyResult, "incompatibleTokens", obj);
          } else {
            applyResult.incompatibleTokens = items1;
          }
          return applyResult;
        }
      }
    } else {
      _TypeError = TypeError;
      tmp2 = new.target;
      str = "Cannot call a class as a function";
      tmp3 = new.target;
      typeError = new TypeError("Cannot call a class as a function");
      tmp5 = typeError;
      throw typeError;
    }
  }
}
let dependencyMap = LocalWeekYearParser;
if (typeof Parser !== "function") {
  if (null !== Parser) {
    let _TypeError = TypeError;
    let typeError = new TypeError("Super expression must either be null or a function");
    throw typeError;
  }
}
let prototype = Parser;
if (Parser) {
  prototype = Parser.prototype;
}
LocalWeekYearParser.prototype = Object.create(prototype, {
  constructor: { value: LocalWeekYearParser, writable: true, configurable: true },
});
if (Parser) {
  _setPrototypeOf(LocalWeekYearParser, Parser);
}
let num = 0;
dependencyMap = (function _isNativeReflectConstruct() {
  if (typeof Reflect !== "undefined") {
    const _Reflect3 = Reflect;
    if (Reflect.construct) {
      const _Reflect = Reflect;
      if (Reflect.construct.sham) {
        return false;
      } else {
        const _Proxy = Proxy;
        if (typeof Proxy === "function") {
          return true;
        } else {
          try {
            const _Boolean = Boolean;
            const call = valueOf.call;
            const _Reflect2 = Reflect;
            const _Boolean2 = Boolean;
            if (typeof call === "unknown") {
              valueOf();
            } else {
              call(constructResult);
            }
            return true;
          } catch (err) {
            return false;
          }
        }
      }
    }
  }
  return false;
})();
_createSuperInternal = function _createSuperInternal() {
  const self = this;
  const obj = _getPrototypeOf(_createSuperInternal);
  if (closure_1) {
    const _Reflect = Reflect;
    let constructResult = Reflect.construct(obj, arguments, _getPrototypeOf(self).constructor);
  } else {
    constructResult = obj(...arguments);
  }
  if (!constructResult) {
    let tmp8 = self;
    if (undefined === self) {
      const _ReferenceError = ReferenceError;
      const referenceError = new ReferenceError("this hasn't been initialised - super() hasn't been called");
      throw referenceError;
    }
  } else {
    tmp8 = constructResult;
    if ("object" !== _typeof(constructResult)) {
      tmp8 = constructResult;
    }
  }
  return tmp8;
};
const entry = {
  key: "parse",
  value: function parse(defaultResult, arg1, ordinalNumber) {
    closure_0 = arg1;
    function valueCallback(year) {
      return { year, isTwoDigitYear: "YY" === closure_0 };
    }
    if ("Y" === arg1) {
      return _createSuperInternal(18483).mapValue(
        _createSuperInternal(18483).parseNDigits(4, defaultResult),
        valueCallback,
      );
    } else if ("Yo" === arg1) {
      return _createSuperInternal(18483).mapValue(
        ordinalNumber.ordinalNumber(defaultResult, { unit: "year" }),
        valueCallback,
      );
    } else {
      return _createSuperInternal(18483).mapValue(
        _createSuperInternal(18483).parseNDigits(arg1.length, defaultResult),
        valueCallback,
      );
    }
  },
};
let items = [
  entry,
  {
    key: "validate",
    value: function validate(arg0, isTwoDigitYear) {
      isTwoDigitYear = isTwoDigitYear.isTwoDigitYear;
      if (!isTwoDigitYear) {
        isTwoDigitYear = isTwoDigitYear.year > 0;
      }
      return isTwoDigitYear;
    },
  },
  {
    key: "set",
    value: function set(setUTCFullYear, era, isTwoDigitYear, firstWeekContainsDate) {
      if (isTwoDigitYear.isTwoDigitYear) {
        setUTCFullYear.setUTCFullYear(
          _createSuperInternal(18483).normalizeTwoDigitYear(isTwoDigitYear.year, tmp),
          0,
          firstWeekContainsDate.firstWeekContainsDate,
        );
        setUTCFullYear.setUTCHours(0, 0, 0, 0);
        return startOfUTCWeek.default(setUTCFullYear, firstWeekContainsDate);
      } else {
        if ("era" in era) {
          if (1 !== era.era) {
            let year = 1 - isTwoDigitYear.year;
          }
          setUTCFullYear.setUTCFullYear(year, 0, firstWeekContainsDate.firstWeekContainsDate);
          setUTCFullYear.setUTCHours(0, 0, 0, 0);
          return startOfUTCWeek.default(setUTCFullYear, firstWeekContainsDate);
        }
        year = isTwoDigitYear.year;
      }
    },
  },
];
if (0 < items.length) {
  do {
    let tmp9 = items[num];
    let flag = tmp9.enumerable;
    if (!flag) {
      flag = false;
    }
    tmp9.enumerable = flag;
    tmp9.configurable = true;
    if ("value" in tmp9) {
      tmp9.writable = true;
    }
    let _Object = Object;
    let definePropertyResult1 = Object.defineProperty(tmp8, tmp9.key, tmp9);
    num = num + 1;
  } while (num < items.length);
}

export { LocalWeekYearParser };
