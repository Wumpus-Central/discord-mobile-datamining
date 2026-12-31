// discord_app/modules/conjure/settings/native/useConjureProjectSettingsForm.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import asyncRequireImpl from "../../../../../_runtime/02128_asyncRequireImpl.js";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import ConjureProjectTypes from "../../projects/ConjureProjectTypes.tsx";
import ActionSheetActionCreatorsDefault from "../../../action_sheet/native/ActionSheetActionCreators.tsx";
import captureConjureAppCoverDefault from "../../identity/captureConjureAppCover.tsx";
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
const createStyles = fn(5398);
let obj2 = { content: { gap: nativeDefault.space.PX_16 }, collaboratorRolesSubLabel: null };
let obj3 = { gap: nativeDefault.space.PX_16 };
obj2.collaboratorRolesSubLabel = { gap: nativeDefault.space.PX_8 };
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/settings/native/useConjureProjectSettingsForm.tsx");

export default function useConjureProjectSettingsForm(projectId, arg1) {
  _require = projectId;
  importDefault = arg1;
  let obj = arg2;
  if (arg2 === undefined) {
    obj = {};
  }
  let flag = obj.readOnly;
  if (flag === undefined) {
    flag = false;
  }
  sharingMode = undefined;
  selectedRoleIds = undefined;
  c6 = undefined;
  handleSharingModeChange = undefined;
  let submit;
  let stateFromStoresArray;
  let submit2;
  const tmp = submit();
  const tmp3 = sharingMode;
  const tmp4 = require("useConjureProjectSettingsDraft")(projectId, arg1);
  ({ liveReload, sharingMode } = tmp4);
  const sharingOptions = tmp4.sharingOptions;
  ({ isGuildCollaboration, selectedRoleIds } = tmp4);
  const showsManageServerDefault = tmp4.showsManageServerDefault;
  ({
    supportsVisibility,
    saving,
    saveError,
    experimentalError,
    canSave,
    handleFlagChange: c6,
    handleSharingModeChange,
  } = tmp4);
  const handleRoleSelectionChange = tmp4.handleRoleSelectionChange;
  const ensureAppInGuild = tmp4.ensureAppInGuild;
  submit = tmp4.submit;
  let tmp5 = saving;
  ({
    iconURL,
    coverURL,
    coverFromScreenshot,
    description,
    hostApproval,
    name,
    nameError,
    nameChanged,
    canChangeSharing,
    supportsCollaboration,
    supportsCollaboratorRoles,
    checkingAppInGuild,
    handleIconChange,
    handleIconRemove,
    handleCoverChange,
    handleScreenshotCoverChange,
    handleCoverRemove,
    handleNameChange,
    handleDescriptionChange,
    handleLiveReloadChange,
    handleRequireHostApprovalChange,
  } = tmp4);
  if (!saving) {
    tmp5 = flag;
  }
  const isConjureManagedCopy = require("useConjureManagedCopy").useIsConjureManagedCopy(projectId);
  items = [projectId];
  const callback = selectedRoleIds.useCallback(
    () => captureConjureAppCoverDefault(closure_0, { refresh: true, skipClientCapture: true }),
    items,
  );
  const tmp9 = require("useConjureAppLauncherSetting")(projectId);
  let obj2 = require("useConjureManagedCopy");
  const items1 = [c6];
  const items2 = [arg1, selectedRoleIds];
  stateFromStoresArray = require("initialize").useStateFromStoresArray(
    items1,
    () => {
      if (null == closure_1) {
        items = [];
      } else {
        items = GuildRoleStore.getManyRoles(tmp, selectedRoleIds);
      }
      return items;
    },
    items2,
  );
  const items3 = [stateFromStoresArray, showsManageServerDefault];
  const memo = selectedRoleIds.useMemo(() => {
    if (showsManageServerDefault) {
      let obj = { id: "anyone_with_manage_server", label: null };
      const intl = util.intl;
      obj.label = intl.string(_modDef4499.Ukbq9W);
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
          primaryColor = handleSharingModeChange;
        }
        obj.icon = { type: "role", color: primaryColor };
        return obj;
      });
    }
    return mapped;
  }, items3);
  const found = sharingOptions.find((value) => value.value === sharingMode);
  let tmp12 = tmp5;
  if (!tmp5) {
    tmp12 = !canChangeSharing;
  }
  const items4 = [handleSharingModeChange, sharingMode, sharingOptions];
  const callback1 = obj3.useCallback(() => {
    const obj = ActionSheetActionCreatorsDefault;
    obj.openLazy(
      asyncRequireImpl(11162, dependencyMap.paths),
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
  }, items4);
  const items5 = [ensureAppInGuild, arg1, handleRoleSelectionChange, selectedRoleIds];
  let obj5 = { style: tmp.content, children: null };
  let tmp17 = null;
  const callback2 = obj3.useCallback(
    sharingOptions(function* () {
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
              if (null != closure_1) {
                sharingMode = 1;
                v2 = 2;
                c3 = 1;
                const obj4 = { value: ensureAppInGuild(), done: false };
                return obj4;
              } else {
                c3 = 3;
              }
            }
          } else if (1 === tmp7) {
            sharingMode = 0;
            c3 = 3;
            return { value: "JSON", done: null };
          } else if (arg0 === 1) {
            c3 = 3;
            throw value;
          } else if (arg0 !== 2) {
            sharingMode = 0;
            if (value) {
              const obj = { guildId: closure_128_1, initialSelectedRoleIds: closure_128_4, onSave: closure_128_8 };
              v2(sharingMode[19])(obj);
            } else {
              c3 = 3;
              return { value: "JSON", done: null };
            }
          }
          sharingMode = 0;
          c3 = 3;
          const obj5 = { value, done: true };
          return obj5;
        } catch (tmp17) {
          if (tmp4 === sharingMode) {
            c3 = tmp2;
            throw tmp17;
          } else {
            v2 = tmp;
          }
        }
      }
    }),
    items5,
  );
  if (flag) {
    const obj6 = { variant: "body-sm/normal", color: "text-muted", children: null };
    let intl = tmp6(tmp3[13]).intl;
    obj6.children = intl.string(tmp2(tmp3[14]).s7VnVF);
    tmp17 = handleRoleSelectionChange(tmp6(tmp3[20]).Text, obj6);
  }
  const items6 = [tmp17, , , , , , , , ,];
  let tmp19 = null;
  if (isConjureManagedCopy) {
    const obj7 = { projectId };
    tmp19 = handleRoleSelectionChange(tmp2(tmp3[21]), obj7);
  }
  items6[1] = tmp19;
  items6[2] = handleRoleSelectionChange(require("ConjureAppIdentity").ConjureAppIdentitySection, {
    iconURL,
    onIconChange: handleIconChange,
    onIconRemove: handleIconRemove,
    coverURL,
    coverFromScreenshot,
    onCoverChange: handleCoverChange,
    onScreenshotCover: handleScreenshotCoverChange,
    onCaptureCover: callback,
    onCoverRemove: handleCoverRemove,
    name,
    nameError,
    onNameChange: handleNameChange,
    description,
    onDescriptionChange: handleDescriptionChange,
    disabled: tmp5,
  });
  let tmp21Result = null;
  if (tmp9.available) {
    const obj8 = { hasIcons: false, children: null };
    const obj9 = { label: null, subLabel: null, value: null, disabled: null, onValueChange: null };
    const intl2 = tmp6(tmp3[13]).intl;
    obj9.label = intl2.string(tmp2(tmp3[14]).g3wbSF);
    const intl3 = tmp6(tmp3[13]).intl;
    obj9.subLabel = intl3.string(tmp2(tmp3[14]).Ptow8q);
    obj9.value = tmp9.checked;
    obj9.disabled = tmp5;
    obj9.onValueChange = tmp9.onChange;
    obj8.children = tmp21(tmp6(tmp3[24]).TableSwitchRow, obj9);
    tmp21Result = tmp21(tmp6(tmp3[23]).TableRowGroup, obj8);
  }
  items6[3] = tmp21Result;
  let tmp21Result11 = null;
  if (supportsVisibility) {
    tmp21Result11 = null;
    if (!isConjureManagedCopy) {
      const obj10 = { label: null, subLabel: null, trailing: null, arrow: null, disabled: null, onPress: null };
      const intl4 = tmp6(tmp3[13]).intl;
      obj10.label = intl4.string(tmp2(tmp3[14]).SOmT0e);
      let description1;
      if (found != null) {
        description1 = found.description;
      }
      obj10.subLabel = description1;
      let tmp21Result10;
      if (null != found) {
        const obj11 = { text: found.label };
        tmp21Result10 = tmp21(tmp6(tmp3[25]).TableRow.TrailingText, obj11);
      }
      const obj12 = { hasIcons: false, children: null };
      obj10.trailing = tmp21Result10;
      obj10.arrow = !tmp12;
      obj10.disabled = tmp12;
      obj10.onPress = callback1;
      obj12.children = tmp21(tmp6(tmp3[25]).TableRow, obj10);
      tmp21Result11 = tmp21(tmp6(tmp3[23]).TableRowGroup, obj12);
    }
  }
  items6[4] = tmp21Result11;
  let tmp21Result12 = null;
  if (!flag) {
    const obj13 = { projectId };
    tmp21Result12 = tmp21(tmp2(tmp3[26]), obj13);
  }
  items6[5] = tmp21Result12;
  let tmp15Result = null;
  if (supportsVisibility) {
    tmp15Result = null;
    if (supportsCollaboration) {
      const obj14 = { label: null, subLabel: null, checked: null, disabled: null, onPress: null };
      const intl5 = tmp6(tmp3[13]).intl;
      obj14.label = intl5.string(tmp2(tmp3[14]).lVvR4E);
      const intl6 = tmp6(tmp3[13]).intl;
      obj14.subLabel = intl6.string(tmp2(tmp3[14]).SQZGoV);
      obj14.checked = isGuildCollaboration;
      obj14.disabled = tmp5;
      obj14.onPress = function onPress(arg0) {
        return _undefined(ConjureProjectTypes.ConjureProjectFlags.GUILD_COLLABORATION, arg0);
      };
      const items7 = [tmp21(tmp6(tmp3[27]).TableCheckboxRow, obj14)];
      let tmp21Result14 = null;
      if (supportsCollaboratorRoles) {
        tmp21Result14 = null;
        if (isGuildCollaboration) {
          const obj15 = { label: null, subLabel: null, arrow: true, disabled: null, onPress: null };
          const intl7 = tmp6(tmp3[13]).intl;
          obj15.label = intl7.string(tmp2(tmp3[14])["pO3+p5"]);
          const obj16 = { style: tmp.collaboratorRolesSubLabel, children: null };
          const obj17 = { variant: "body-xs/medium", color: "text-subtle", children: null };
          const intl8 = tmp6(tmp3[13]).intl;
          obj17.children = intl8.string(tmp2(tmp3[14]).AXPSq7);
          const items8 = [tmp21(tmp6(tmp3[20]).Text, obj17)];
          let tmp21Result13 = null;
          if (memo.length > 0) {
            const obj18 = { label: null, items: null, size: "xs" };
            const intl9 = tmp6(tmp3[13]).intl;
            obj18.label = intl9.string(tmp2(tmp3[14])["pO3+p5"]);
            obj18.items = memo;
            tmp21Result13 = tmp21(tmp6(tmp3[29]).TagGroup, obj18);
          }
          items8[1] = tmp21Result13;
          obj16.children = items8;
          obj15.subLabel = tmp15(tmp16, obj16);
          let tmp30 = tmp5;
          if (!tmp5) {
            tmp30 = checkingAppInGuild;
          }
          obj15.disabled = tmp30;
          obj15.onPress = callback2;
          tmp21Result14 = tmp21(tmp6(tmp3[25]).TableRow, obj15);
        }
      }
      const obj19 = { hasIcons: false, children: null };
      items7[1] = tmp21Result14;
      obj19.children = items7;
      tmp15Result = tmp15(tmp6(tmp3[23]).TableRowGroup, obj19);
    }
  }
  items6[6] = tmp15Result;
  let tmp21Result15 = null;
  if (liveReload.available) {
    const obj20 = { hasIcons: false, children: null };
    const obj22 = { label: null, subLabel: null, checked: null, disabled: null, onPress: null };
    const intl10 = tmp6(tmp3[13]).intl;
    obj22.label = intl10.string(tmp2(tmp3[14]).eEo0ye);
    ({ description: obj21.subLabel, checked: obj21.checked } = liveReload);
    obj22.disabled = tmp5;
    obj22.onPress = handleLiveReloadChange;
    obj20.children = tmp21(tmp6(tmp3[27]).TableCheckboxRow, obj22);
    tmp21Result15 = tmp21(tmp6(tmp3[23]).TableRowGroup, obj20);
  }
  items6[7] = tmp21Result15;
  let tmp21Result16 = null;
  if (!flag) {
    const obj23 = { projectId };
    tmp21Result16 = tmp21(tmp2(tmp3[30]), obj23);
  }
  items6[8] = tmp21Result16;
  let tmp21Result17 = null;
  if (null != saveError) {
    const obj24 = { accessibilityRole: "alert", children: null };
    const obj25 = { variant: "body-xs/normal", color: "text-feedback-critical", children: saveError };
    obj24.children = tmp21(tmp6(tmp3[20]).Text, obj25);
    tmp21Result17 = tmp21(tmp16, obj24);
  }
  items6[9] = tmp21Result17;
  obj5.children = items6;
  const obj26 = { style: tmp.content, children: null };
  let obj4 = require("initialize");
  const obj27 = { hasIcons: false, children: null };
  const obj28 = { label: null, subLabel: null, checked: null, disabled: null, onPress: null };
  const intl11 = tmp6(tmp3[13]).intl;
  obj28.label = intl11.string(require("../../intl/ConjureUntranslated.messages.js").mpjaVm);
  const intl12 = tmp6(tmp3[13]).intl;
  obj28.subLabel = intl12.string(require("../../intl/ConjureUntranslated.messages.js")["2PxChh"]);
  obj28.checked = hostApproval.checked;
  obj28.disabled = saving;
  obj28.onPress = handleRequireHostApprovalChange;
  obj27.children = handleRoleSelectionChange(require("TableCheckboxRow").TableCheckboxRow, obj28);
  const items9 = [
    handleRoleSelectionChange(require("TableRowGroup").TableRowGroup, obj27),
    handleRoleSelectionChange(require("host_approval/ConjureHostApproval").ConjureAllowedHostsSetting, { projectId }),
  ];
  let tmp21Result18 = null;
  if (null != experimentalError) {
    const obj30 = { accessibilityRole: "alert", children: null };
    const obj31 = { variant: "body-xs/normal", color: "text-feedback-critical", children: experimentalError };
    obj30.children = tmp21(tmp6(tmp3[20]).Text, obj31);
    tmp21Result18 = tmp21(tmp16, obj30);
  }
  items9[2] = tmp21Result18;
  obj26.children = items9;
  submit2 = tmp9.submit;
  const items10 = [submit, submit2];
  const obj29 = { projectId };
  const tmp15Result3 = ensureAppInGuild(showsManageServerDefault, obj5);
  const obj58 = {
    fields: tmp15Result3,
    experimentalFields: ensureAppInGuild(showsManageServerDefault, obj26),
    canSave: null,
    saving: null,
    nameChanged: null,
    submit: null,
  };
  const callback3 = obj3.useCallback(() => {
    submit2();
    return submit();
  }, items10);
  if (!canSave) {
    let hasEdit = !flag;
    if (!flag) {
      hasEdit = tmp9.hasEdit;
    }
    canSave = hasEdit;
  }
  obj58.canSave = canSave;
  obj58.saving = saving;
  obj58.nameChanged = nameChanged;
  obj58.submit = callback3;
  return obj58;
}
