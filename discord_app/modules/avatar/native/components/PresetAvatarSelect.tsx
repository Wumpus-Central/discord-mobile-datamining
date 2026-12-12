// discord_app/modules/avatar/native/components/PresetAvatarSelect.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import NativeFileModuleDefault from "../../../../../discord_common/js/packages/rtn-codegen/js/NativeFileModule.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import FastImageDefault from "../../../../components_native/common/FastImage.tsx";
import Pressables from "../../../../design/void/Pressables/native/Pressables.tsx";
import _modDef20455 from "../../../../../_runtime/metro/20455__.js";
import _modDef20456 from "../../../../../_runtime/metro/20456__.js";
import _modDef20457 from "../../../../../_runtime/metro/20457__.js";
import _modDef20458 from "../../../../../_runtime/metro/20458__.js";
import _modDef20459 from "../../../../../_runtime/metro/20459__.js";
import _modDef20460 from "../../../../../_runtime/metro/20460__.js";
import _modDef20461 from "../../../../../_runtime/metro/20461__.js";
import _modDef20462 from "../../../../../_runtime/metro/20462__.js";
import noop from "../../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

require = fn;
function DefaultAvatarButton(selected) {
  selected = selected.selected;
  ({ source, onSelect, accessibilityLabel } = selected);
  const tmp = closure_10();
  items = [tmp.defaultAvatarContainer];
  let prop;
  if (selected) {
    prop = tmp.defaultAvatarSelected;
  }
  const obj = {
    style: items,
    accessibilityRole: "button",
    accessibilityLabel,
    accessibilityState: { selected },
    accessibilityHint: null,
    onPress: null,
    children: null,
  };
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
let items = [
  _modDef20455,
  _modDef20456,
  _modDef20457,
  _modDef20458,
  _modDef20459,
  _modDef20460,
  _modDef20461,
  _modDef20462,
];
const dependencyMap = {};
let items1 = [
  {
    avatar: _modDef20455,
    label() {
      const intl = util.intl;
      return intl.string(util.t["u/VENK"]);
    },
  },
  ,
  ,
  ,
  ,
  ,
  ,
];
let obj = {
  avatar: _modDef20455,
  label() {
    const intl = util.intl;
    return intl.string(util.t["u/VENK"]);
  },
};
items1[1] = {
  avatar: _modDef20456,
  label() {
    const intl = util.intl;
    return intl.string(util.t["pBx+d8"]);
  },
};
let obj2 = {
  avatar: _modDef20456,
  label() {
    const intl = util.intl;
    return intl.string(util.t["pBx+d8"]);
  },
};
items1[2] = {
  avatar: _modDef20457,
  label() {
    const intl = util.intl;
    return intl.string(util.t.vbERmz);
  },
};
let obj3 = {
  avatar: _modDef20457,
  label() {
    const intl = util.intl;
    return intl.string(util.t.vbERmz);
  },
};
items1[3] = {
  avatar: _modDef20458,
  label() {
    const intl = util.intl;
    return intl.string(util.t.Ecxz3Z);
  },
};
let obj4 = {
  avatar: _modDef20458,
  label() {
    const intl = util.intl;
    return intl.string(util.t.Ecxz3Z);
  },
};
items1[4] = {
  avatar: _modDef20459,
  label() {
    const intl = util.intl;
    return intl.string(util.t.Jb8PYM);
  },
};
const obj5 = {
  avatar: _modDef20459,
  label() {
    const intl = util.intl;
    return intl.string(util.t.Jb8PYM);
  },
};
items1[5] = {
  avatar: _modDef20460,
  label() {
    const intl = util.intl;
    return intl.string(util.t["3h0yoI"]);
  },
};
const obj6 = {
  avatar: _modDef20460,
  label() {
    const intl = util.intl;
    return intl.string(util.t["3h0yoI"]);
  },
};
items1[6] = {
  avatar: _modDef20461,
  label() {
    const intl = util.intl;
    return intl.string(util.t.frIpZ5);
  },
};
const obj7 = {
  avatar: _modDef20461,
  label() {
    const intl = util.intl;
    return intl.string(util.t.frIpZ5);
  },
};
items1[7] = {
  avatar: _modDef20462,
  label() {
    const intl = util.intl;
    return intl.string(util.t.zpfUeg);
  },
};
const createStyles = fn(5244);
const obj10 = {
  container: { display: "flex", alignItems: "center", flex: 1 },
  buttonsContainer: { display: "flex", flexDirection: "row", marginTop: 20, justifyContent: "space-between" },
  defaultAvatarButton: null,
  defaultAvatarContainer: null,
  defaultAvatarSelected: null,
};
let size = { height: 48, width: 48, borderRadius: nativeDefault.radii.xl };
obj10.defaultAvatarButton = size;
obj10.defaultAvatarContainer = {
  marginHorizontal: 8,
  width: 56,
  height: 56,
  padding: 2,
  borderWidth: 2,
  borderRadius: 28,
  borderColor: "transparent",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};
const obj8 = {
  avatar: _modDef20462,
  label() {
    const intl = util.intl;
    return intl.string(util.t.zpfUeg);
  },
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
  items = [closure_5(Text_Text.Text, obj2), ,];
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
      accessibilityLabel: null,
    };
    const intl = util.intl;
    obj2.accessibilityLabel = intl.formatToPlainString(util.t["1K8jaQ"], {
      index: item + 1,
      description: dependencyMap2[item].label(),
    });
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
      accessibilityLabel: null,
    };
    const intl = util.intl;
    obj2.accessibilityLabel = intl.formatToPlainString(util.t["1K8jaQ"], {
      index: item + 1,
      description: dependencyMap2[item].label(),
    });
    return closure_1_5(DefaultAvatarButton, obj2, item);
  });
  items[2] = closure_5(closure_4, obj4);
  obj.children = items;
  return closure_6(closure_4, obj);
}
export const DEFAULT_AVATARS = items;
export function getDefaultAvatar(selectedAvatar) {
  if (null != selectedAvatar) {
    if (null == dependencyMap[selectedAvatar]) {
      const assetSync = NativeFileModuleDefault.readAssetSync(
        React3.resolveAssetSource(items[selectedAvatar]).uri,
        "base64",
      );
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
