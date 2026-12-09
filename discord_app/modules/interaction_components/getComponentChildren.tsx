// discord_app/modules/interaction_components/getComponentChildren.tsx
import GlobalUtils from "../../utils/GlobalUtils.tsx";
import Server from "../../flow/Server.tsx";
import _slicedToArray from "../../../_runtime/metro/00032__.js";

require = fn;
const size = fn(2);
const result = size.fileFinishedImporting("modules/interaction_components/getComponentChildren.tsx");

export function getComponentChildren(nextResult) {
  const type = nextResult.type;
  if (Server.ComponentType.ACTION_ROW === type) {
    return nextResult.components;
  } else if (Server.ComponentType.SECTION === type) {
    if (null != nextResult.accessory) {
      const items1 = [];
      items1[HermesBuiltin.arraySpread(nextResult.components, 0)] = nextResult.accessory;
      let components = items1;
    } else {
      components = nextResult.components;
    }
    return components;
  } else if (Server.ComponentType.CONTAINER === type) {
    return nextResult.components;
  } else if (Server.ComponentType.LABEL === type) {
    const items2 = [nextResult.component];
    return items2;
  } else if (Server.ComponentType.COLLAPSIBLE === type) {
    items = nextResult.items;
    return items.flatMap((components) => components.components);
  } else if (Server.ComponentType.OVERFLOW_MENU === type) {
    const groups = nextResult.groups;
    return groups.flatMap((components) => components.components);
  } else if (Server.ComponentType.SECTION_V2 === type) {
    if ("leadingAccessory" in nextResult) {
      const items3 = [,];
      ({ leadingAccessory: arr2[0], trailingAccessory: arr2[1] } = nextResult);
      let items4 = items3;
    } else {
      items4 = [,];
      ({ leading_accessory: arr[0], trailing_accessory: arr[1] } = nextResult);
    }
    const tmp4 = _slicedToArray(items4, 2);
    const items5 = [tmp4[0]];
    items5[HermesBuiltin.arraySpread(nextResult.components, 1)] = tmp4[1];
    return items5.filter(GlobalUtils.isNotNullish);
  } else {
    const type2 = nextResult.type;
    return [];
  }
}
