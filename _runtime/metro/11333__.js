// _runtime/metro/11333__.js
import includeCommonConfiguration from "../11301_includeCommonConfiguration.js";
import _mod11307 from "11307__.js";
import JPStandardParser2 from "../11334_JPStandardParser.js";
import _mod11336 from "11336__.js";
import _mod11337 from "11337__.js";
import _mod11338 from "11338__.js";
import _mod11339 from "11339__.js";
import _mod11340 from "11340__.js";
import _mod11341 from "11341__.js";
import _mod11342 from "11342__.js";
import _mod11343 from "11343__.js";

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
  parsers.unshift(new module_11337.default());
  return tmp;
}
const JPStandardParser = fn(JPStandardParser2);
fn(_mod11336);
const module_11337 = fn(_mod11337);
fn(_mod11338);
fn(_mod11339);
fn(_mod11340);
fn(_mod11341);
fn(_mod11342);
const regExp = fn(_mod11343);
const _isNativeReflectConstruct = fn(_mod11307);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
parsers.unshift(new module_11337.default());
const chrono = new require("11261__.js").Chrono(configuration);
const chrono1 = new require("11261__.js").Chrono(createConfiguration(true));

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
export const Chrono = require("11261__.js").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
