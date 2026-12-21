// === Module 11659: ? ===

// Module 11659
import includeCommonConfiguration from "includeCommonConfiguration" /* 11627 */;
import _mod11633 from "module_11633" /* 11633 */;
import JPStandardParser2 from "JPStandardParser" /* 11660 */;
import _mod11662 from "module_11662" /* 11662 */;
import _mod11663 from "module_11663" /* 11663 */;
import _mod11664 from "module_11664" /* 11664 */;
import _mod11665 from "module_11665" /* 11665 */;
import _mod11666 from "module_11666" /* 11666 */;
import _mod11667 from "module_11667" /* 11667 */;
import _mod11668 from "module_11668" /* 11668 */;
import _mod11669 from "module_11669" /* 11669 */;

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
  parsers.unshift(new module_11663.default());
  return tmp;
}
const JPStandardParser = fn(JPStandardParser2);
fn(_mod11662);
const module_11663 = fn(_mod11663);
fn(_mod11664);
fn(_mod11665);
fn(_mod11666);
fn(_mod11667);
fn(_mod11668);
const regExp = fn(_mod11669);
const _isNativeReflectConstruct = fn(_mod11633);
const configuration = createConfiguration(false);
let parsers = configuration.parsers;
parsers.unshift(new module_11663.default());
const chrono = new require("module_11587").Chrono(configuration);
const chrono1 = new require("module_11587").Chrono(createConfiguration(true));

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
export const Chrono = require("module_11587").Chrono;
export const ParsingResult = require("ReferenceWithTimezone").ParsingResult;
export const ParsingComponents = require("ReferenceWithTimezone").ParsingComponents;
export const ReferenceWithTimezone = require("ReferenceWithTimezone").ReferenceWithTimezone;
export const Meridiem = require("Meridiem").Meridiem;
export const Weekday = require("Meridiem").Weekday;
export const casual = chrono;
export const strict = chrono1;