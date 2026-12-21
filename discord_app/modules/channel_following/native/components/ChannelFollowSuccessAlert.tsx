// === Module 11970: ChannelFollowSuccessAlert ===

// Module 11970 (ChannelFollowSuccessAlert)
import applyDefault from "apply" /* 12 */;
import util from "util" /* 1114 */;
import common_AlertDefault from "common/Alert" /* 5859 */;
import FastImageDefault from "FastImage" /* 6023 */;
import useThemeDefault from "useTheme" /* 6116 */;
import _modDef11972 from "module_11972" /* 11972 */;
import _modDef11974 from "module_11974" /* 11974 */;
import _modDef11976 from "module_11976" /* 11976 */;
import _modDef11978 from "module_11978" /* 11978 */;
import _modDef11980 from "module_11980" /* 11980 */;
import _modDef11982 from "module_11982" /* 11982 */;
import noop from "module_19" /* 19 */;
import metadata_mod from "module_11971" /* 11971 */;
import metadata_mod from "module_11973" /* 11973 */;
import metadata_mod from "module_11975" /* 11975 */;
import metadata_mod from "module_11977" /* 11977 */;
import metadata_mod from "module_11979" /* 11979 */;
import metadata_mod from "module_11981" /* 11981 */;

const require = globalThis.__r;

require = fn;
const jsxProd = fn(21);
({ jsx: c3, jsxs: closure_4 } = jsxProd);
let metadata = metadata_mod;
let obj = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
obj[3] = { uri: _modDef11972 };
let items = [obj, , ];
let metadata = metadata_mod;
let obj3 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
let obj2 = { uri: _modDef11972 };
obj3[3] = { uri: _modDef11974 };
items[1] = obj3;
let metadata = metadata_mod;
let obj5 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
const obj4 = { uri: _modDef11974 };
obj5[3] = { uri: _modDef11976 };
items[2] = obj5;
let metadata = metadata_mod;
const obj7 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
const obj6 = { uri: _modDef11976 };
obj7[3] = { uri: _modDef11978 };
let items1 = [obj7, , ];
let metadata = metadata_mod;
const obj9 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
const obj8 = { uri: _modDef11978 };
obj9[3] = { uri: _modDef11980 };
items1[1] = obj9;
let metadata = metadata_mod;
const obj11 = { 1: null, 2: { uri: metadata }, 3: { uri: metadata } };
const obj10 = { uri: _modDef11980 };
obj11[3] = { uri: _modDef11982 };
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