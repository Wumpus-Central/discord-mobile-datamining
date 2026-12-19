// === Module 11927: ChannelFollowSuccessAlert ===

// Module 11927 (ChannelFollowSuccessAlert)
import applyDefault from "apply" /* 12 */;
import util from "util" /* 1114 */;
import common_AlertDefault from "common/Alert" /* 5859 */;
import FastImageDefault from "FastImage" /* 6023 */;
import useThemeDefault from "useTheme" /* 6116 */;
import _modDef11929 from "module_11929" /* 11929 */;
import _modDef11931 from "module_11931" /* 11931 */;
import _modDef11933 from "module_11933" /* 11933 */;
import _modDef11935 from "module_11935" /* 11935 */;
import _modDef11937 from "module_11937" /* 11937 */;
import _modDef11939 from "module_11939" /* 11939 */;
import noop from "module_19" /* 19 */;
import metadata_mod from "module_11928" /* 11928 */;
import metadata_mod from "module_11930" /* 11930 */;
import metadata_mod from "module_11932" /* 11932 */;
import metadata_mod from "module_11934" /* 11934 */;
import metadata_mod from "module_11936" /* 11936 */;
import metadata_mod from "module_11938" /* 11938 */;

const require = globalThis.__r;

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
let metadata = metadata_mod;
let obj = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
obj[3] = { uri: _modDef11929 };
let items = [obj, , ];
let metadata = metadata_mod;
let obj3 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
let obj2 = { uri: _modDef11929 };
obj3[3] = { uri: _modDef11931 };
items[1] = obj3;
let metadata = metadata_mod;
let obj5 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
const obj4 = { uri: _modDef11931 };
obj5[3] = { uri: _modDef11933 };
items[2] = obj5;
let metadata = metadata_mod;
const obj7 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
const obj6 = { uri: _modDef11933 };
obj7[3] = { uri: _modDef11935 };
let items1 = [obj7, , ];
let metadata = metadata_mod;
const obj9 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
const obj8 = { uri: _modDef11935 };
obj9[3] = { uri: _modDef11937 };
items1[1] = obj9;
let metadata = metadata_mod;
const obj11 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
const obj10 = { uri: _modDef11937 };
obj11[3] = { uri: _modDef11939 };
items1[2] = obj11;
const items2 = [
  () => {
    const intl = util.intl;
    return intl.string(util.t["w2o/60"]);
  },
  () => {
    const intl = util.intl;
    return intl.string(util.t.FiAvKg);
  },
  () => {
    const intl = util.intl;
    return intl.string(util.t.vKUFek);
  },
  () => {
    const intl = util.intl;
    return intl.string(util.t.veQl5T);
  },
  () => {
    const intl = util.intl;
    return intl.string(util.t.Pxb7BR);
  },
  () => {
    const intl = util.intl;
    return intl.string(util.t["W03w++"]);
  },
  () => {
    const intl = util.intl;
    return intl.string(util.t["95HTb5"]);
  },
  () => {
    const intl = util.intl;
    return intl.string(util.t["+XFelz"]);
  },
  () => {
    const intl = util.intl;
    return intl.string(util.t.hedHel);
  },
  () => {
    const intl = util.intl;
    return intl.string(util.t.jgC65t);
  }
];
const createStyles = fn(5299);
let closure_8 = createStyles.createStyles({ text: { marginTop: 16, lineHeight: 20, textAlign: "center" }, header: { textAlign: "center" }, image: { alignSelf: "center", marginTop: -72, marginBottom: 16, width: "100%", height: 120, resizeMode: "contain" } });
const size = fn(2);
const result = size.fileFinishedImporting("modules/channel_following/native/components/ChannelFollowSuccessAlert.tsx");

export default function ChannelFollowSuccessAlert(arg0) {
  const tmp = closure_8();
  const tmp4 = useThemeDefault();
  const tmp6 = require("shared").isThemeDark(tmp4) ? items1 : items;
  _require = tmp6;
  const obj = require("shared");
  items = [tmp6];
  const stableMemo = require("areHookInputsEqual").useStableMemo(() => applyDefault.sample(closure_0), items);
  const tmp5Result = require("areHookInputsEqual");
  const stableMemo1 = require("areHookInputsEqual").useStableMemo(() => applyDefault.sample(items2), []);
  const obj2 = {};
  const tmp5Result3 = require("areHookInputsEqual");
  const merged = Object.assign(arg0);
  const intl = tmp5(1114).intl;
  obj2.confirmText = intl.string(require("util").t["+IrDzN"]);
  const obj3 = { source: null, style: null };
  const tmp2Result = common_AlertDefault;
  const tmp2Result2 = FastImageDefault;
  obj3.source = require("assetHelpers").getAssetSource(stableMemo);
  obj3.style = tmp.image;
  items1 = [closure_3(tmp2Result2, obj3), , ];
  const tmp5Result4 = require("assetHelpers");
  items1[1] = closure_3(require("Text/Text").Text, { style: tmp.header, variant: "heading-xl/semibold", color: "mobile-text-heading-primary", children: stableMemo1() });
  const obj5 = { style: tmp.text, variant: "body-md/medium", color: "text-muted", children: null };
  const intl2 = tmp5(1114).intl;
  obj5.children = intl2.string(require("util").t["2QbSea"]);
  items1[2] = closure_3(require("Text/Text").Text, obj5);
  obj2.children = items1;
  return closure_4(tmp2Result, obj2);
};