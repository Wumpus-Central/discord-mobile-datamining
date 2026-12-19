// === Module 11616: ? ===

// Module 11616
import includeCommonConfiguration from "includeCommonConfiguration" /* 11584 */;
import _mod11590 from "module_11590" /* 11590 */;
import JPStandardParser2 from "JPStandardParser" /* 11617 */;
import _mod11619 from "module_11619" /* 11619 */;
import _mod11620 from "module_11620" /* 11620 */;
import _mod11621 from "module_11621" /* 11621 */;
import _mod11622 from "module_11622" /* 11622 */;
import _mod11623 from "module_11623" /* 11623 */;
import _mod11624 from "module_11624" /* 11624 */;
import _mod11625 from "module_11625" /* 11625 */;
import _mod11626 from "module_11626" /* 11626 */;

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
  parsers.unshift(new module_11620.default());
  return tmp;
}
const JPStandardParser = fn(JPStandardParser2);
fn(_mod11619);
const module_11620 = fn(_mod11620);
fn(_mod11621);
fn(_mod11622);
fn(_mod11623);
fn(_mod11624);
fn(_mod11625);
const regExp = fn(_mod11626);
const _isNativeReflectConstruct = fn(_mod11590);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
parsers.unshift(new module_11620.default());
const chrono = new require("module_11544").Chrono(configuration);
const chrono1 = new require("module_11544").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11544").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;