// === Module 11796: ? ===

// Module 11796
import includeCommonConfiguration from "includeCommonConfiguration" /* 11764 */;
import _mod11770 from "module_11770" /* 11770 */;
import JPStandardParser2 from "JPStandardParser" /* 11797 */;
import _mod11799 from "module_11799" /* 11799 */;
import _mod11800 from "module_11800" /* 11800 */;
import _mod11801 from "module_11801" /* 11801 */;
import _mod11802 from "module_11802" /* 11802 */;
import _mod11803 from "module_11803" /* 11803 */;
import _mod11804 from "module_11804" /* 11804 */;
import _mod11805 from "module_11805" /* 11805 */;
import _mod11806 from "module_11806" /* 11806 */;

const require = globalThis.__r;

function createConfiguration() {
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: null, refiners: null };
  items = [new JPStandardParser.default(), , , , ];
  const _default = new JPStandardParser.default();
  items[1] = new regExp.default();
  const _default1 = new regExp.default();
  items[2] = new regExp.default();
  const _default2 = new regExp.default();
  items[3] = new regExp.default();
  const _default3 = new regExp.default();
  items[4] = new _isNativeReflectConstruct.default();
  obj.parsers = items;
  const _default4 = new _isNativeReflectConstruct.default();
  const items1 = [new _isNativeReflectConstruct.default(), , ];
  const _default5 = new _isNativeReflectConstruct.default();
  items1[1] = new _isNativeReflectConstruct.default();
  const _default6 = new _isNativeReflectConstruct.default();
  items1[2] = new _isNativeReflectConstruct.default();
  obj.refiners = items1;
  const result = includeCommonConfiguration.includeCommonConfiguration(obj, flag);
  const refiners = result.refiners;
  result.refiners = refiners.filter((item) => !(item instanceof _isNativeReflectConstruct.default));
  return result;
}
let fn = this;
if (this) {
  fn = this.__importDefault;
}
if (!fn) {
  fn = (__esModule) => {
    if (!__esModule) {
      const obj = { default: __esModule };
      let tmp = obj;
    } else {
      tmp = __esModule;
    }
    return tmp;
  };
}
function createCasualConfiguration() {
  const tmp = createConfiguration(false);
  const parsers = tmp.parsers;
  parsers.unshift(new module_11800.default());
  return tmp;
}
const JPStandardParser = fn(JPStandardParser2);
fn(_mod11799);
const module_11800 = fn(_mod11800);
fn(_mod11801);
fn(_mod11802);
fn(_mod11803);
fn(_mod11804);
fn(_mod11805);
const regExp = fn(_mod11806);
const _isNativeReflectConstruct = fn(_mod11770);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
parsers.unshift(new module_11800.default());
const chrono = new require("module_11724").Chrono(configuration);
const chrono1 = new require("module_11724").Chrono(createConfiguration(true));

export function parse(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parse(arg0, arg1, arg2);
}
export function parseDate(arg0, arg1, arg2) {
  const casual = exports.casual;
  return casual.parseDate(arg0, arg1, arg2);
}
export { createCasualConfiguration };
export { createConfiguration };
export const Chrono = require("module_11724").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;