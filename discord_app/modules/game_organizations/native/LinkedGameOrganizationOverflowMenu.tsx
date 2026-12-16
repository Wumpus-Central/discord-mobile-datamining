// === Module 20962: LinkedGameOrganizationOverflowMenu ===

// Module 20962 (LinkedGameOrganizationOverflowMenu)
import util from "util" /* 1114 */;
import _modDef2695 from "module_2695" /* 2695 */;
import _modDef7986 from "module_7986" /* 7986 */;
import IconButton from "IconButton" /* 8178 */;
import ContextMenu from "ContextMenu" /* 10129 */;
import useLinkedGameOrganizationDisplayNounDefault from "useLinkedGameOrganizationDisplayNoun" /* 15536 */;
import noop from "module_19" /* 19 */;

require = fn;
const NOOP = fn(1071).NOOP;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkedGameOrganizationOverflowMenu.tsx");

export default function LinkedGameOrganizationOverflowMenu(guildId) {
  let obj = { triggerOnTap: true, items: null, children: null };
  const obj2 = { label: null, variant: "destructive", action: null };
  let intl = util.intl;
  obj2.label = intl.formatToPlainString(_modDef2695["2PrGj3"], { displayNoun: useLinkedGameOrganizationDisplayNounDefault(guildId.guildId) });
  obj2.action = NOOP;
  items = [obj2];
  obj.items = items;
  obj.children = function children(arg0) {
    const obj = {};
    const merged = Object.assign(arg0);
    obj.icon = _modDef7986;
    obj.variant = "tertiary";
    obj.size = "sm";
    const intl = util.intl;
    obj.accessibilityLabel = intl.string(util.t["UKOtz+"]);
    const intl2 = util.intl;
    obj.accessibilityHint = intl2.string(util.t.hd0b7t);
    return jsx(IconButton.IconButton, {});
  };
  return jsx(ContextMenu.ContextMenu, { triggerOnTap: true, items: null, children: null });
};