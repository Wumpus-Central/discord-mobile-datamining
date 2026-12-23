// _runtime/metro/11775__.js
import includeCommonConfiguration from "../11743_includeCommonConfiguration.js";
import _mod11749 from "11749__.js";
import JPStandardParser2 from "../11776_JPStandardParser.js";
import _mod11778 from "11778__.js";
import _mod11779 from "11779__.js";
import _mod11780 from "11780__.js";
import _mod11781 from "11781__.js";
import _mod11782 from "11782__.js";
import _mod11783 from "11783__.js";
import _mod11784 from "11784__.js";
import _mod11785 from "11785__.js";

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
  parsers.unshift(new module_11779.default());
  return tmp;
}
const JPStandardParser = fn(JPStandardParser2);
fn(_mod11778);
const module_11779 = fn(_mod11779);
fn(_mod11780);
fn(_mod11781);
fn(_mod11782);
fn(_mod11783);
fn(_mod11784);
const regExp = fn(_mod11785);
const _isNativeReflectConstruct = fn(_mod11749);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
parsers.unshift(new module_11779.default());
const chrono = new require("11703__.js").Chrono(configuration);
const chrono1 = new require("11703__.js").Chrono(createConfiguration(true));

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
export const Chrono = require("11703__.js").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
