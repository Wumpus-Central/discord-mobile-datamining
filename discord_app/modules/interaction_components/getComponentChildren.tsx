// === Module 6124: getComponentChildren ===

// Module 6124 (getComponentChildren)
import Server from "Server" /* 2122 */;
import size from "module_2" /* 2 */;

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
  } else {
    const type2 = nextResult.type;
    return [];
  }
}