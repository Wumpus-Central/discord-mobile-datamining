// discord_app/modules/conjure/settings/native/useConjureProjectSettingsForm.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import asyncRequireImpl from "../../../../../_runtime/02127_asyncRequireImpl.js";
import _modDef4434 from "../../intl/ConjureUntranslated.messages.js";
import ConjureProjectTypes from "../../projects/ConjureProjectTypes.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import ConjureSharingModeSheet from "../../share/native/ConjureSharingModeSheet.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import GuildRoleStore from "../../../../stores/GuildRoleStore.tsx";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const DEFAULT_ROLE_COLOR_HEX = fn(1071).DEFAULT_ROLE_COLOR_HEX;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5299);
let obj2 = { content: { gap: nativeDefault.space.PX_16 }, collaboratorRolesSubLabel: null };
let obj3 = { gap: nativeDefault.space.PX_16 };
obj2.collaboratorRolesSubLabel = { gap: nativeDefault.space.PX_8 };
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/settings/native/useConjureProjectSettingsForm.tsx");

export default function useConjureProjectSettingsForm(projectId, arg1) {
  _require = arg1;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.readOnly;
  if (flag === undefined) {
    flag = false;
  }
  sharingMode = undefined;
  let sharingOptions;
  selectedRoleIds = undefined;
  c5 = undefined;
  handleSharingModeChange = undefined;
  let stateFromStoresArray;
  const tmp = closure_10();
  const tmp4 = sharingMode(sharingOptions[8])(projectId, arg1);
  ({ liveReload, sharingMode } = tmp4);
  sharingOptions = tmp4.sharingOptions;
  ({ isGuildCollaboration, selectedRoleIds } = tmp4);
  const showsManageServerDefault = tmp4.showsManageServerDefault;
  ({ supportsVisibility, saving, saveError, experimentalError, handleFlagChange: c5, handleSharingModeChange } = tmp4);
  const handleRoleSelectionChange = tmp4.handleRoleSelectionChange;
  const ensureAppInGuild = tmp4.ensureAppInGuild;
  let tmp5 = saving;
  ({
    iconURL,
    coverURL,
    description,
    hostApproval,
    name,
    nameError,
    nameChanged,
    canChangeSharing,
    supportsCollaboration,
    supportsCollaboratorRoles,
    checkingAppInGuild,
    canSave,
    handleIconChange,
    handleIconRemove,
    handleCoverChange,
    handleCoverRemove,
    handleNameChange,
    handleDescriptionChange,
    handleLiveReloadChange,
    handleRequireHostApprovalChange,
    submit,
  } = tmp4);
  if (!saving) {
    tmp5 = flag;
  }
  const isConjureManagedCopy = require("useConjureManagedCopy").useIsConjureManagedCopy(projectId);
  let obj2 = require("useConjureManagedCopy");
  items = [handleSharingModeChange];
  const items1 = [arg1, selectedRoleIds];
  stateFromStoresArray = require("initialize").useStateFromStoresArray(
    items,
    () => {
      if (null == closure_0) {
        items = [];
      } else {
        items = GuildRoleStore.getManyRoles(tmp, selectedRoleIds);
      }
      return items;
    },
    items1,
  );
  const items2 = [stateFromStoresArray, showsManageServerDefault];
  const memo = showsManageServerDefault.useMemo(() => {
    if (showsManageServerDefault) {
      let obj = { id: "anyone_with_manage_server", label: null };
      const intl = util.intl;
      obj.label = intl.string(_modDef4434.Ukbq9W);
      items = [obj];
      let mapped = items;
    } else {
      mapped = stateFromStoresArray.map((id) => {
        const obj = { id: id.id, label: id.name, icon: null };
        const colorStrings = id.colorStrings;
        let primaryColor;
        if (colorStrings != null) {
          primaryColor = colorStrings.primaryColor;
        }
        if (primaryColor == null) {
          primaryColor = id.colorString;
        }
        if (primaryColor == null) {
          primaryColor = handleRoleSelectionChange;
        }
        obj.icon = { type: "role", color: primaryColor };
        return obj;
      });
    }
    return mapped;
  }, items2);
  const found = sharingOptions.find((value) => value.value === sharingMode);
  let tmp10 = tmp5;
  if (!tmp5) {
    tmp10 = !canChangeSharing;
  }
  const items3 = [handleSharingModeChange, sharingMode, sharingOptions];
  const callback = obj4.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.openLazy(
      asyncRequireImpl(11019, dependencyMap.paths),
      ConjureSharingModeSheet.CONJURE_SHARING_MODE_SHEET_KEY,
      {
        options: sharingOptions,
        value: sharingMode,
        onChange(arg0) {
          return handleSharingModeChange(arg0);
        },
      },
      "stack",
    );
  }, items3);
  const items4 = [ensureAppInGuild, arg1, handleRoleSelectionChange, selectedRoleIds];
  let obj5 = { style: tmp.content, children: null };
  let tmp15 = null;
  const callback1 = obj4.useCallback(
    selectedRoleIds(function* () {
      if (c3 === 2) {
        c3 = 3;
        throw new TypeError("Generator functions may not be called on executing generators");
      } else if (tmp6 === 3) {
        if (arg0 === 1) {
          throw value;
        } else if (arg0 === 2) {
          const obj2 = { value, done: true };
          return obj2;
        } else {
          return { value: "JSON", done: null };
        }
      } else {
        try {
          c3 = 2;
          if (0 === v2) {
            if (arg0 === 1) {
              c3 = 3;
              throw value;
            } else if (arg0 === 2) {
              c3 = 3;
              const obj3 = { value, done: true };
              return obj3;
            } else {
              closure_0 = tmp3;
              if (null != closure_0) {
                sharingOptions = 1;
                v2 = 2;
                c3 = 1;
                const obj4 = { value: ensureAppInGuild(), done: false };
                return obj4;
              } else {
                c3 = 3;
              }
            }
          } else if (1 === tmp7) {
            sharingOptions = 0;
            c3 = 3;
            return { value: "JSON", done: null };
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 !== 2) {
            sharingOptions = 0;
            if (value) {
              const obj = { guildId: closure_128_0, initialSelectedRoleIds: closure_128_3, onSave: closure_128_7 };
              v2(sharingOptions[17])(obj);
            } else {
              c3 = 3;
              return { value: "JSON", done: null };
            }
          }
          sharingOptions = 0;
          c3 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } catch (tmp17) {
          if (tmp4 === sharingOptions) {
            c3 = tmp2;
            throw tmp17;
          } else {
            v2 = tmp;
          }
        }
      }
    }),
    items4,
  );
  if (flag) {
    const obj6 = { variant: "body-sm/normal", color: "text-muted", children: null };
    let intl = tmp6(tmp3[11]).intl;
    obj6.children = intl.string(tmp2(tmp3[12]).s7VnVF);
    tmp15 = ensureAppInGuild(tmp6(tmp3[18]).Text, obj6);
  }
  const items5 = [tmp15, , , , , , , ,];
  let tmp17 = null;
  if (isConjureManagedCopy) {
    const obj7 = { projectId };
    tmp17 = ensureAppInGuild(tmp2(tmp3[19]), obj7);
  }
  items5[1] = tmp17;
  items5[2] = ensureAppInGuild(require("ConjureAppIdentity").ConjureAppIdentitySection, {
    iconURL,
    onIconChange: handleIconChange,
    onIconRemove: handleIconRemove,
    coverURL,
    onCoverChange: handleCoverChange,
    onCoverRemove: handleCoverRemove,
    name,
    nameError,
    onNameChange: handleNameChange,
    description,
    onDescriptionChange: handleDescriptionChange,
    disabled: tmp5,
  });
  let tmp19Result9 = null;
  if (supportsVisibility) {
    tmp19Result9 = null;
    if (!isConjureManagedCopy) {
      const obj8 = { label: null, subLabel: null, trailing: null, arrow: null, disabled: null, onPress: null };
      const intl2 = tmp6(tmp3[11]).intl;
      obj8.label = intl2.string(tmp2(tmp3[12]).SOmT0e);
      let description1;
      if (found != null) {
        description1 = found.description;
      }
      obj8.subLabel = description1;
      let tmp19Result;
      if (null != found) {
        const obj9 = { text: found.label };
        tmp19Result = tmp19(tmp6(tmp3[22]).TableRow.TrailingText, obj9);
      }
      const obj10 = { hasIcons: false, children: null };
      obj8.trailing = tmp19Result;
      obj8.arrow = !tmp10;
      obj8.disabled = tmp10;
      obj8.onPress = callback;
      obj10.children = tmp19(tmp6(tmp3[22]).TableRow, obj8);
      tmp19Result9 = tmp19(tmp6(tmp3[21]).TableRowGroup, obj10);
    }
  }
  items5[3] = tmp19Result9;
  let tmp19Result10 = null;
  if (!flag) {
    const obj11 = { projectId };
    tmp19Result10 = tmp19(tmp2(tmp3[23]), obj11);
  }
  items5[4] = tmp19Result10;
  let tmp13Result = null;
  if (supportsVisibility) {
    tmp13Result = null;
    if (supportsCollaboration) {
      const obj12 = { label: null, subLabel: null, checked: null, disabled: null, onPress: null };
      const intl3 = tmp6(tmp3[11]).intl;
      obj12.label = intl3.string(tmp2(tmp3[12]).lVvR4E);
      const intl4 = tmp6(tmp3[11]).intl;
      obj12.subLabel = intl4.string(tmp2(tmp3[12]).SQZGoV);
      obj12.checked = isGuildCollaboration;
      obj12.disabled = tmp5;
      obj12.onPress = function onPress(arg0) {
        return _undefined(ConjureProjectTypes.ConjureProjectFlags.GUILD_COLLABORATION, arg0);
      };
      const items6 = [tmp19(tmp6(tmp3[24]).TableCheckboxRow, obj12)];
      let tmp19Result12 = null;
      if (supportsCollaboratorRoles) {
        tmp19Result12 = null;
        if (isGuildCollaboration) {
          const obj13 = { label: null, subLabel: null, arrow: true, disabled: null, onPress: null };
          const intl5 = tmp6(tmp3[11]).intl;
          obj13.label = intl5.string(tmp2(tmp3[12])["pO3+p5"]);
          const obj14 = { style: tmp.collaboratorRolesSubLabel, children: null };
          const obj15 = { variant: "body-xs/medium", color: "text-subtle", children: null };
          const intl6 = tmp6(tmp3[11]).intl;
          obj15.children = intl6.string(tmp2(tmp3[12]).AXPSq7);
          const items7 = [tmp19(tmp6(tmp3[18]).Text, obj15)];
          let tmp19Result11 = null;
          if (memo.length > 0) {
            const obj16 = { label: null, items: null, size: "xs" };
            const intl7 = tmp6(tmp3[11]).intl;
            obj16.label = intl7.string(tmp2(tmp3[12])["pO3+p5"]);
            obj16.items = memo;
            tmp19Result11 = tmp19(tmp6(tmp3[26]).TagGroup, obj16);
          }
          items7[1] = tmp19Result11;
          obj14.children = items7;
          obj13.subLabel = tmp13(tmp14, obj14);
          let tmp27 = tmp5;
          if (!tmp5) {
            tmp27 = checkingAppInGuild;
          }
          obj13.disabled = tmp27;
          obj13.onPress = callback1;
          tmp19Result12 = tmp19(tmp6(tmp3[22]).TableRow, obj13);
        }
      }
      const obj17 = { hasIcons: false, children: null };
      items6[1] = tmp19Result12;
      obj17.children = items6;
      tmp13Result = tmp13(tmp6(tmp3[21]).TableRowGroup, obj17);
    }
  }
  items5[5] = tmp13Result;
  let tmp19Result13 = null;
  if (liveReload.available) {
    const obj18 = { hasIcons: false, children: null };
    const obj20 = { label: null, subLabel: null, checked: null, disabled: null, onPress: null };
    const intl8 = tmp6(tmp3[11]).intl;
    obj20.label = intl8.string(tmp2(tmp3[12]).eEo0ye);
    ({ description: obj19.subLabel, checked: obj19.checked } = liveReload);
    obj20.disabled = tmp5;
    obj20.onPress = handleLiveReloadChange;
    obj18.children = tmp19(tmp6(tmp3[24]).TableCheckboxRow, obj20);
    tmp19Result13 = tmp19(tmp6(tmp3[21]).TableRowGroup, obj18);
  }
  items5[6] = tmp19Result13;
  let tmp19Result14 = null;
  if (!flag) {
    const obj21 = { projectId };
    tmp19Result14 = tmp19(tmp2(tmp3[27]), obj21);
  }
  items5[7] = tmp19Result14;
  let tmp19Result15 = null;
  if (null != saveError) {
    const obj22 = { accessibilityRole: "alert", children: null };
    const obj23 = { variant: "body-xs/normal", color: "text-feedback-critical", children: saveError };
    obj22.children = tmp19(tmp6(tmp3[18]).Text, obj23);
    tmp19Result15 = tmp19(tmp14, obj22);
  }
  const obj24 = {
    fields: stateFromStoresArray(c5, obj5),
    experimentalFields: null,
    canSave: null,
    saving: null,
    nameChanged: null,
    submit: null,
  };
  items5[8] = tmp19Result15;
  obj5.children = items5;
  const obj25 = { style: tmp.content, children: null };
  const obj26 = { hasIcons: false, children: null };
  const obj27 = { label: null, subLabel: null, checked: null, disabled: null, onPress: null };
  const intl9 = tmp6(tmp3[11]).intl;
  obj27.label = intl9.string(sharingMode(sharingOptions[12]).mpjaVm);
  const intl10 = tmp6(tmp3[11]).intl;
  obj27.subLabel = intl10.string(sharingMode(sharingOptions[12])["2PxChh"]);
  obj27.checked = hostApproval.checked;
  obj27.disabled = saving;
  obj27.onPress = handleRequireHostApprovalChange;
  obj26.children = ensureAppInGuild(require("TableCheckboxRow").TableCheckboxRow, obj27);
  const items8 = [
    ensureAppInGuild(require("TableRowGroup").TableRowGroup, obj26),
    ensureAppInGuild(require("host_approval/ConjureHostApproval").ConjureAllowedHostsSetting, { projectId }),
  ];
  let tmp19Result16 = null;
  if (null != experimentalError) {
    const obj29 = { accessibilityRole: "alert", children: null };
    const obj54 = { variant: "body-xs/normal", color: "text-feedback-critical", children: experimentalError };
    obj29.children = tmp19(tmp6(tmp3[18]).Text, obj54);
    tmp19Result16 = tmp19(tmp14, obj29);
  }
  items8[2] = tmp19Result16;
  obj25.children = items8;
  obj24.experimentalFields = stateFromStoresArray(c5, obj25);
  obj24.canSave = canSave;
  obj24.saving = saving;
  obj24.nameChanged = nameChanged;
  obj24.submit = submit;
  return obj24;
}
