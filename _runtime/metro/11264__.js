// === Module 11264: ? ===

// Module 11264
import includeCommonConfiguration from "includeCommonConfiguration" /* 11232 */;
import _mod11238 from "module_11238" /* 11238 */;
import JPStandardParser2 from "JPStandardParser" /* 11265 */;
import _mod11267 from "module_11267" /* 11267 */;
import _mod11268 from "module_11268" /* 11268 */;
import _mod11269 from "module_11269" /* 11269 */;
import _mod11270 from "module_11270" /* 11270 */;
import _mod11271 from "module_11271" /* 11271 */;
import _mod11272 from "module_11272" /* 11272 */;
import _mod11273 from "module_11273" /* 11273 */;
import _mod11274 from "module_11274" /* 11274 */;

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
  parsers.unshift(new module_11268.default());
  return tmp;
}
const JPStandardParser = fn(JPStandardParser2);
fn(_mod11267);
const module_11268 = fn(_mod11268);
fn(_mod11269);
fn(_mod11270);
fn(_mod11271);
fn(_mod11272);
fn(_mod11273);
const regExp = fn(_mod11274);
const _isNativeReflectConstruct = fn(_mod11238);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
parsers.unshift(new module_11268.default());
const chrono = new require("module_11192").Chrono(configuration);
const chrono1 = new require("module_11192").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11192").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;