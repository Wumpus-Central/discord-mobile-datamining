// _runtime/metro/11264__.js
import includeCommonConfiguration from "../11232_includeCommonConfiguration.js";
import _mod11238 from "11238__.js";
import JPStandardParser2 from "../11265_JPStandardParser.js";
import _mod11267 from "11267__.js";
import _mod11268 from "11268__.js";
import _mod11269 from "11269__.js";
import _mod11270 from "11270__.js";
import _mod11271 from "11271__.js";
import _mod11272 from "11272__.js";
import _mod11273 from "11273__.js";
import _mod11274 from "11274__.js";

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
const chrono = new require("11192__.js").Chrono(configuration);
const chrono1 = new require("11192__.js").Chrono(createConfiguration(true));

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
export const Chrono = require("11192__.js").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;
