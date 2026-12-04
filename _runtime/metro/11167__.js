// === Module 11167: ? ===

// Module 11167
import includeCommonConfiguration from "includeCommonConfiguration" /* 11135 */;
import _mod11141 from "module_11141" /* 11141 */;
import JPStandardParser2 from "JPStandardParser" /* 11168 */;
import _mod11170 from "module_11170" /* 11170 */;
import _mod11171 from "module_11171" /* 11171 */;
import _mod11172 from "module_11172" /* 11172 */;
import _mod11173 from "module_11173" /* 11173 */;
import _mod11174 from "module_11174" /* 11174 */;
import _mod11175 from "module_11175" /* 11175 */;
import _mod11176 from "module_11176" /* 11176 */;
import _mod11177 from "module_11177" /* 11177 */;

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
  parsers.unshift(new module_11171.default());
  return tmp;
}
const JPStandardParser = fn(JPStandardParser2);
fn(_mod11170);
const module_11171 = fn(_mod11171);
fn(_mod11172);
fn(_mod11173);
fn(_mod11174);
fn(_mod11175);
fn(_mod11176);
const regExp = fn(_mod11177);
const _isNativeReflectConstruct = fn(_mod11141);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
parsers.unshift(new module_11171.default());
const chrono = new require("module_11095").Chrono(configuration);
const chrono1 = new require("module_11095").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11095").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;