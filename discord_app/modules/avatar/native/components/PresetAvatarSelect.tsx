// === Module 20328: PresetAvatarSelect ===

// Module 20328 (PresetAvatarSelect)
import nativeDefault from "native" /* 575 */;
import util from "util" /* 1113 */;
import NativeFileModuleDefault from "NativeFileModule" /* 1149 */;
import Text_Text from "Text/Text" /* 5725 */;
import FastImageDefault from "FastImage" /* 5921 */;
import Pressables from "Pressables" /* 6826 */;
import _modDef20329 from "module_20329" /* 20329 */;
import _modDef20330 from "module_20330" /* 20330 */;
import _modDef20331 from "module_20331" /* 20331 */;
import _modDef20332 from "module_20332" /* 20332 */;
import _modDef20333 from "module_20333" /* 20333 */;
import _modDef20334 from "module_20334" /* 20334 */;
import _modDef20335 from "module_20335" /* 20335 */;
import _modDef20336 from "module_20336" /* 20336 */;
import noop from "module_19" /* 19 */;

const require = globalThis.__r;

require = fn;
function DefaultAvatarButton(selected) {
  selected = selected.selected;
  ({ source, onSelect, accessibilityLabel } = selected);
  const tmp = closure_10();
  items = [tmp.defaultAvatarContainer, ];
  let prop;
  if (selected) {
    prop = tmp.defaultAvatarSelected;
  }
  const obj = { style: items, accessibilityRole: "button", accessibilityLabel, accessibilityState: { selected }, accessibilityHint: null, onPress: null, children: null };
  items[1] = prop;
  const intl = util.intl;
  obj.accessibilityHint = intl.string(util.t.vw2RsD);
  obj.onPress = onSelect;
  obj.children = hasOwnProperty(FastImageDefault, { style: tmp.defaultAvatarButton, source });
  return hasOwnProperty(Pressables.PressableOpacity, obj);
}
get_ActivityIndicator = fn(17);
({ Image: c3, View: closure_4 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: hasOwnProperty, jsxs: closure_6 } = jsxProd);
let items = [_modDef20329, _modDef20330, _modDef20331, _modDef20332, _modDef20333, _modDef20334, _modDef20335, _modDef20336];
const dependencyMap = {};
let items1 = [
  {
    avatar: _modDef20329,
    label() {
      const intl = util.intl;
      return intl.string(util.t["u/VENK"]);
    }
  },
,
,
,
,
,
,

];
let obj = {
  avatar: _modDef20329,
  label() {
    const intl = util.intl;
    return intl.string(util.t["u/VENK"]);
  }
};
items1[1] = {
  avatar: _modDef20330,
  label() {
    const intl = util.intl;
    return intl.string(util.t["pBx+d8"]);
  }
};
let obj2 = {
  avatar: _modDef20330,
  label() {
    const intl = util.intl;
    return intl.string(util.t["pBx+d8"]);
  }
};
items1[2] = {
  avatar: _modDef20331,
  label() {
    const intl = util.intl;
    return intl.string(util.t.vbERmz);
  }
};
let obj3 = {
  avatar: _modDef20331,
  label() {
    const intl = util.intl;
    return intl.string(util.t.vbERmz);
  }
};
items1[3] = {
  avatar: _modDef20332,
  label() {
    const intl = util.intl;
    return intl.string(util.t.Ecxz3Z);
  }
};
let obj4 = {
  avatar: _modDef20332,
  label() {
    const intl = util.intl;
    return intl.string(util.t.Ecxz3Z);
  }
};
items1[4] = {
  avatar: _modDef20333,
  label() {
    const intl = util.intl;
    return intl.string(util.t.Jb8PYM);
  }
};
const obj5 = {
  avatar: _modDef20333,
  label() {
    const intl = util.intl;
    return intl.string(util.t.Jb8PYM);
  }
};
items1[5] = {
  avatar: _modDef20334,
  label() {
    const intl = util.intl;
    return intl.string(util.t["3h0yoI"]);
  }
};
const obj6 = {
  avatar: _modDef20334,
  label() {
    const intl = util.intl;
    return intl.string(util.t["3h0yoI"]);
  }
};
items1[6] = {
  avatar: _modDef20335,
  label() {
    const intl = util.intl;
    return intl.string(util.t.frIpZ5);
  }
};
const obj7 = {
  avatar: _modDef20335,
  label() {
    const intl = util.intl;
    return intl.string(util.t.frIpZ5);
  }
};
items1[7] = {
  avatar: _modDef20336,
  label() {
    const intl = util.intl;
    return intl.string(util.t.zpfUeg);
  }
};
const createStyles = fn(5204);
const obj10 = { container: { display: "flex", alignItems: "center", flex: 1 }, buttonsContainer: { display: "flex", flexDirection: "row", marginTop: 20, justifyContent: "space-between" }, defaultAvatarButton: null, defaultAvatarContainer: null, defaultAvatarSelected: null };
let size = { height: 48, width: 48, borderRadius: nativeDefault.radii.xl };
obj10.defaultAvatarButton = size;
obj10.defaultAvatarContainer = { marginHorizontal: 8, width: 56, height: 56, padding: 2, borderWidth: 2, borderRadius: 28, borderColor: "transparent", display: "flex", alignItems: "center", justifyContent: "center" };
const obj8 = {
  avatar: _modDef20336,
  label() {
    const intl = util.intl;
    return intl.string(util.t.zpfUeg);
  }
};
obj10.defaultAvatarSelected = { borderColor: nativeDefault.colors.INTERACTIVE_TEXT_ACTIVE };
let closure_10 = createStyles.createStyles(obj10);
size = fn(2);
const result = size.fileFinishedImporting("modules/avatar/native/components/PresetAvatarSelect.tsx");

export default function PresetAvatarSelect(arg0) {
  ({ onAvatarSelect: require, selectedAvatar: importDefault } = arg0);
  const tmp = closure_10();
  const obj = { style: tmp.container, accessibilityRole: "list", children: null };
  let obj2 = { variant: "body-sm/medium", color: "text-default", children: null };
  let intl = util.intl;
  obj2.children = intl.string(util.t.yP28YL);
  items = [closure_5(Text_Text.Text, obj2), , ];
  const obj3 = { style: tmp.buttonsContainer, children: null };
  items1 = [0, 1, 2, 3];
  obj3.children = items1.map((item) => {
    closure_0 = item;
    const obj2 = {
      source: dependencyMap2[item].avatar,
      onSelect() {
        return require(closure_0);
      },
      selected: closure_1 === item,
      accessibilityLabel: null
    };
    const intl = util.intl;
    obj2.accessibilityLabel = intl.formatToPlainString(util.t["1K8jaQ"], { index: item + 1, description: dependencyMap2[item].label() });
    return closure_1_5(DefaultAvatarButton, obj2, item);
  });
  items[1] = closure_5(closure_4, obj3);
  const obj4 = { style: tmp.buttonsContainer, children: null };
  const items2 = [4, 5, 6, 7];
  obj4.children = items2.map((item) => {
    closure_0 = item;
    const obj2 = {
      source: dependencyMap2[item].avatar,
      onSelect() {
        return require(closure_0);
      },
      selected: closure_1 === item,
      accessibilityLabel: null
    };
    const intl = util.intl;
    obj2.accessibilityLabel = intl.formatToPlainString(util.t["1K8jaQ"], { index: item + 1, description: dependencyMap2[item].label() });
    return closure_1_5(DefaultAvatarButton, obj2, item);
  });
  items[2] = closure_5(closure_4, obj4);
  obj.children = items;
  return closure_6(closure_4, obj);
};
export const DEFAULT_AVATARS = items;
export function getDefaultAvatar(selectedAvatar) {
  if (null != selectedAvatar) {
    if (null == dependencyMap[selectedAvatar]) {
      const assetSync = NativeFileModuleDefault.readAssetSync(React3.resolveAssetSource(items[selectedAvatar]).uri, "base64");
      if (null != assetSync) {
        const _HermesInternal = HermesInternal;
        dependencyMap[selectedAvatar] = "data:image/png;base64," + assetSync;
      }
    }
    const obj2 = { source: items[selectedAvatar], dataUri: dependencyMap[selectedAvatar] };
    return obj2;
  }
}
export const DEFAULT_AVATARS_WITH_LABELS = items1;