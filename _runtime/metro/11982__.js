// _runtime/metro/11982__.js
import includeCommonConfiguration from "../11950_includeCommonConfiguration.js";
import _mod11956 from "11956__.js";
import JPStandardParser2 from "../11983_JPStandardParser.js";
import _mod11985 from "11985__.js";
import _mod11986 from "11986__.js";
import _mod11987 from "11987__.js";
import _mod11988 from "11988__.js";
import _mod11989 from "11989__.js";
import _mod11990 from "11990__.js";
import _mod11991 from "11991__.js";
import _mod11992 from "11992__.js";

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
  parsers.unshift(new module_11986.default());
  return tmp;
}
const JPStandardParser = fn(JPStandardParser2);
fn(_mod11985);
const module_11986 = fn(_mod11986);
fn(_mod11987);
fn(_mod11988);
fn(_mod11989);
fn(_mod11990);
fn(_mod11991);
const regExp = fn(_mod11992);
const _isNativeReflectConstruct = fn(_mod11956);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
parsers.unshift(new module_11986.default());
const chrono = new require("11910__.js").Chrono(configuration);
const chrono1 = new require("11910__.js").Chrono(createConfiguration(true));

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
export const Chrono = require("11910__.js").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
