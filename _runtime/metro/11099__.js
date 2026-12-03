// _runtime/metro/11099__.js
import includeCommonConfiguration from "../11067_includeCommonConfiguration.js";
import _mod11073 from "11073__.js";
import JPStandardParser2 from "../11100_JPStandardParser.js";
import _mod11102 from "11102__.js";
import _mod11103 from "11103__.js";
import _mod11104 from "11104__.js";
import _mod11105 from "11105__.js";
import _mod11106 from "11106__.js";
import _mod11107 from "11107__.js";
import _mod11108 from "11108__.js";
import _mod11109 from "11109__.js";

const require = globalThis.__r;

function createConfiguration() {
  if (flag === undefined) {
    flag = true;
  }
  const obj = { parsers: null, refiners: null };
  items = [new JPStandardParser.default(), , , ,];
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
  const items1 = [new _isNativeReflectConstruct.default(), ,];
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
  parsers.unshift(new module_11103.default());
  return tmp;
}
const JPStandardParser = fn(JPStandardParser2);
fn(_mod11102);
const module_11103 = fn(_mod11103);
fn(_mod11104);
fn(_mod11105);
fn(_mod11106);
fn(_mod11107);
fn(_mod11108);
const regExp = fn(_mod11109);
const _isNativeReflectConstruct = fn(_mod11073);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
parsers.unshift(new module_11103.default());
const chrono = new require("11027__.js").Chrono(configuration);
const chrono1 = new require("11027__.js").Chrono(createConfiguration(true));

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
export const Chrono = require("11027__.js").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
