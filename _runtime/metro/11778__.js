// === Module 11778: ? ===

// Module 11778
import includeCommonConfiguration from "includeCommonConfiguration" /* 11746 */;
import _mod11752 from "module_11752" /* 11752 */;
import JPStandardParser2 from "JPStandardParser" /* 11779 */;
import _mod11781 from "module_11781" /* 11781 */;
import _mod11782 from "module_11782" /* 11782 */;
import _mod11783 from "module_11783" /* 11783 */;
import _mod11784 from "module_11784" /* 11784 */;
import _mod11785 from "module_11785" /* 11785 */;
import _mod11786 from "module_11786" /* 11786 */;
import _mod11787 from "module_11787" /* 11787 */;
import _mod11788 from "module_11788" /* 11788 */;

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
  parsers.unshift(new module_11782.default());
  return tmp;
}
const JPStandardParser = fn(JPStandardParser2);
fn(_mod11781);
const module_11782 = fn(_mod11782);
fn(_mod11783);
fn(_mod11784);
fn(_mod11785);
fn(_mod11786);
fn(_mod11787);
const regExp = fn(_mod11788);
const _isNativeReflectConstruct = fn(_mod11752);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
parsers.unshift(new module_11782.default());
const chrono = new require("module_11706").Chrono(configuration);
const chrono1 = new require("module_11706").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11706").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;