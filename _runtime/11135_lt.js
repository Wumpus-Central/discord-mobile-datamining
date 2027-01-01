// === Module 11135: lt ===

// Module 11135 (lt)
const require = globalThis.__r;

const require = arg1;
const exports = arg5;
const dependencyMap = arg6;
(() => {
  let tmp = exports;
  const ownPropertyNames = Object.getOwnPropertyNames(exports);
  let num = 0;
  if (0 < ownPropertyNames.length) {
    const _Object = Object;
    const ownPropertyDescriptor = Object.getOwnPropertyDescriptor(exports, ownPropertyNames[num]);
    if (ownPropertyDescriptor) {
      if (ownPropertyDescriptor.get) {
        if (ownPropertyDescriptor.configurable) {
          try {
            value = ownPropertyDescriptor.get();
            if (undefined !== value) {
              const _Object2 = Object;
              const obj = { value, writable: false, enumerable: ownPropertyDescriptor.enumerable, configurable: false };
              Object.defineProperty(exports, ownPropertyNames[num], obj);
            }
          } catch (err) {
          }
        }
      }
    }
    num = num + 1;
    tmp = exports;
  }
  const frozen = Object.freeze(tmp);
})();

export const lt = require("module_11115")._lt;
export const lte = require("module_11115")._lte;
export const gt = require("module_11115")._gt;
export const gte = require("module_11115")._gte;
export const positive = require("module_11115")._positive;
export const negative = require("module_11115")._negative;
export const nonpositive = require("module_11115")._nonpositive;
export const nonnegative = require("module_11115")._nonnegative;
export const multipleOf = require("module_11115")._multipleOf;
export const maxSize = require("module_11115")._maxSize;
export const minSize = require("module_11115")._minSize;
export const size = require("module_11115")._size;
export const maxLength = require("module_11115")._maxLength;
export const minLength = require("module_11115")._minLength;
export const length = require("module_11115")._length;
export const regex = require("module_11115")._regex;
export const lowercase = require("module_11115")._lowercase;
export const uppercase = require("module_11115")._uppercase;
export const includes = require("module_11115")._includes;
export const startsWith = require("module_11115")._startsWith;
export const endsWith = require("module_11115")._endsWith;
export const property = require("module_11115")._property;
export const properties = require("module_11115")._properties;
export const mime = require("module_11115")._mime;
export const overwrite = require("module_11115")._overwrite;
export const normalize = require("module_11115")._normalize;
export const trim = require("module_11115")._trim;
export const toLowerCase = require("module_11115")._toLowerCase;
export const toUpperCase = require("module_11115")._toUpperCase;
export const slugify = require("module_11115")._slugify;