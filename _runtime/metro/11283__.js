// === Module 11283: ? ===

// Module 11283
import includeCommonConfiguration from "includeCommonConfiguration" /* 11251 */;
import _mod11257 from "module_11257" /* 11257 */;
import JPStandardParser2 from "JPStandardParser" /* 11284 */;
import _mod11286 from "module_11286" /* 11286 */;
import _mod11287 from "module_11287" /* 11287 */;
import _mod11288 from "module_11288" /* 11288 */;
import _mod11289 from "module_11289" /* 11289 */;
import _mod11290 from "module_11290" /* 11290 */;
import _mod11291 from "module_11291" /* 11291 */;
import _mod11292 from "module_11292" /* 11292 */;
import _mod11293 from "module_11293" /* 11293 */;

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
  parsers.unshift(new module_11287.default());
  return tmp;
}
const JPStandardParser = fn(JPStandardParser2);
fn(_mod11286);
const module_11287 = fn(_mod11287);
fn(_mod11288);
fn(_mod11289);
fn(_mod11290);
fn(_mod11291);
fn(_mod11292);
const regExp = fn(_mod11293);
const _isNativeReflectConstruct = fn(_mod11257);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
parsers.unshift(new module_11287.default());
const chrono = new require("module_11211").Chrono(configuration);
const chrono1 = new require("module_11211").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11211").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;