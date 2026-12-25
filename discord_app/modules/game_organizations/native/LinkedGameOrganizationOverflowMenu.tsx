// discord_app/modules/game_organizations/native/LinkedGameOrganizationOverflowMenu.tsx
import _modDef2771 from "../GameOrganizations.messages.js";
import useLinkedGameOrganizationDisplayNounDefault from "../useLinkedGameOrganizationDisplayNoun.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";

const require = globalThis.__r;

const require = fn;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/native/LinkedGameOrganizationOverflowMenu.tsx");

export default function LinkedGameOrganizationOverflowMenu(guildId) {
  importDefault = undefined;
  dependencyMap = undefined;
  const tmp = useLinkedGameOrganizationDisplayNounDefault(guildId.guildId);
  _require = tmp;
  ({ id: c1, applicationId: c2 } = guildId.gameOrganization);
  let obj = { triggerOnTap: true, items: null, children: null };
  const obj2 = { label: null, variant: "destructive", action: null };
  let intl = require("util").intl;
  obj2.label = intl.formatToPlainString(_modDef2771["2PrGj3"], { displayNoun: tmp });
  obj2.action = function handleUnlink() {
    const intl = displayNoun(_undefined2[5]).intl;
    const formatToPlainStringResult = intl.formatToPlainString(_undefined(_undefined2[6])["4VXCFe"], { displayNoun });
    const obj3 = {
      key: "unlink-game-organization",
      title: formatToPlainStringResult,
      content: null,
      confirmText: null,
      onConfirm: null,
    };
    const intl2 = displayNoun(_undefined2[5]).intl;
    obj3.content = intl2.formatToPlainString(_undefined(_undefined2[6])["V6/xW+"], { displayNoun });
    obj3.confirmText = formatToPlainStringResult;
    displayNoun = asyncGeneratorStep(async () => {
      const gameOrganizationId = tmp3;
      await closure_0(15894).unlinkGameOrganization({ gameOrganizationId, applicationId });
      if (1 === tmp7) {
        c3 = 0;
        closure_128_0 = applicationId;
        _undefined(21154)({ error: closure_128_0 });
        c5 = 3;
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 !== 2) {
        c3 = 0;
      }
      return value;
    });
    obj3.onConfirm = function onConfirm() {
      const self = this;
      const apply = closure_0.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    displayNoun(_undefined2[7]).showConfirmModal(obj3);
  };
  items = [obj2];
  obj.items = items;
  obj.children = function children(arg0) {
    const obj = {};
    const merged = Object.assign(arg0);
    obj.icon = _undefined(_undefined2[11]);
    obj.variant = "tertiary";
    obj.size = "sm";
    const intl = displayNoun(_undefined2[5]).intl;
    obj.accessibilityLabel = intl.string(displayNoun(_undefined2[5]).t["UKOtz+"]);
    const intl2 = displayNoun(_undefined2[5]).intl;
    obj.accessibilityHint = intl2.string(displayNoun(_undefined2[5]).t.hd0b7t);
    return jsx(displayNoun(_undefined2[10]).IconButton, {});
  };
  return jsx(require("ContextMenu").ContextMenu, { triggerOnTap: true, items: null, children: null });
}
