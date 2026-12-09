// discord_app/modules/user_profile/native/UserProfilePrimaryGuildEditButton.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import asyncRequireImpl from "../../../../_runtime/02125_asyncRequireImpl.js";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildStore from "../../../stores/GuildStore.tsx";

require = fn;
const View = fn(17).View;
const GuildTagBadgeSize = fn(8397).GuildTagBadgeSize;
const jsxProd = fn(21);
({ jsx: closure_6, jsxs: metroImportDefault } = jsxProd);
const createStyles = fn(5204);
let obj2 = {
  tag: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    columnGap: 4,
    borderRadius: nativeDefault.radii.sm,
    borderWidth: 1,
    borderColor: nativeDefault.colors.BORDER_MUTED,
  },
  refreshTag: null,
  refreshName: null,
};
let obj3 = {
  paddingHorizontal: 6,
  paddingVertical: 2,
  columnGap: 4,
  borderRadius: nativeDefault.radii.sm,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_MUTED,
};
obj2.refreshTag = {
  paddingHorizontal: nativeDefault.space.PX_8,
  paddingVertical: nativeDefault.space.PX_4,
  columnGap: nativeDefault.space.PX_4,
  borderWidth: 1,
  borderRadius: nativeDefault.radii.sm,
  borderColor: nativeDefault.colors.BORDER_MUTED,
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
};
obj2.refreshName = { flexShrink: 1 };
let closure_8 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfilePrimaryGuildEditButton.tsx");

export default function UserProfilePrimaryGuildEditButton(containerRef) {
  ({ user, disabled, pendingPrimaryGuildId, isUserProfileEditingRefresh } = containerRef);
  if (isUserProfileEditingRefresh === undefined) {
    isUserProfileEditingRefresh = false;
  }
  pendingPrimaryGuildId = undefined;
  let userAvailableGuildsWithTags;
  function handleSelectPrimaryGuild(primaryGuildId) {
    isUserProfileEditingRefresh(userAvailableGuildsWithTags[11]).setPendingChanges({ primaryGuildId });
  }
  const tmp = closure_8();
  if (undefined === pendingPrimaryGuildId) {
    const primaryGuild = user.primaryGuild;
    let identityEnabled;
    if (primaryGuild != null) {
      identityEnabled = primaryGuild.identityEnabled;
    }
    let tmp4 = null;
    if (identityEnabled) {
      const primaryGuild2 = user.primaryGuild;
      let identityGuildId;
      if (primaryGuild2 != null) {
        identityGuildId = primaryGuild2.identityGuildId;
      }
      tmp4 = identityGuildId;
    }
    pendingPrimaryGuildId = tmp4;
  }
  items = [GuildStore];
  const items1 = [pendingPrimaryGuildId];
  const stateFromStores = isUserProfileEditingRefresh(userAvailableGuildsWithTags[7]).useStateFromStores(
    items,
    () => GuildStore.getGuild(pendingPrimaryGuildId),
    items1,
  );
  const obj = isUserProfileEditingRefresh(userAvailableGuildsWithTags[7]);
  userAvailableGuildsWithTags = isUserProfileEditingRefresh(
    userAvailableGuildsWithTags[8],
  ).useUserAvailableGuildsWithTags();
  const obj2 = isUserProfileEditingRefresh(userAvailableGuildsWithTags[8]);
  userAvailableGuildsWithTags.length > 0 ||
    isUserProfileEditingRefresh(userAvailableGuildsWithTags[9]).useGuildTagCreationUpsell(
      "UserProfilePrimaryGuildEditButton",
    ).isUpsellVisible;
  const obj3 = isUserProfileEditingRefresh(userAvailableGuildsWithTags[9]);
  const userPrimaryGuild = isUserProfileEditingRefresh(userAvailableGuildsWithTags[10]).getUserPrimaryGuild(
    user.primaryGuild,
  );
  if (null != user) {
    let profile;
    if (stateFromStores != null) {
      profile = stateFromStores.profile;
    }
    let tag;
    if (profile != null) {
      tag = profile.tag;
    }
    if (tag == null) {
      let tag1;
      if (tmp12) {
        tag1 = userPrimaryGuild.tag;
      }
      tag = tag1;
    }
    let badge;
    if (profile != null) {
      badge = profile.badge;
    }
    if (badge == null) {
      let badge1;
      if (tmp12) {
        badge1 = userPrimaryGuild.badge;
      }
      badge = badge1;
    }
    let guildTagBadgeUrl = null != pendingPrimaryGuildId;
    if (guildTagBadgeUrl) {
      guildTagBadgeUrl = tmp6(tmp7[10]).getGuildTagBadgeUrl(pendingPrimaryGuildId, badge, GuildTagBadgeSize.SIZE_24);
      const tmp6Result3 = tmp6(tmp7[10]);
    }
    if (null != stateFromStores) {
      let name = stateFromStores.name;
    } else {
      const intl = tmp6(tmp7[15]).intl;
      const string = intl.string;
      const t = tmp6(tmp7[15]).t;
      if (tmp12) {
        name = string(t.dtwqPR);
      } else {
        name = string(t.ECv270);
      }
    }
    let combined = name;
    if (null != tag) {
      const _HermesInternal = HermesInternal;
      combined = "" + name + ", " + tag;
    }
    function handleOpenSelectPrimaryGuild() {
      ActionSheetActionCreatorsDefault.openLazy(
        asyncRequireImpl(16538, dependencyMap.paths),
        "UserPrimaryGuildListBottomSheet",
        {
          availableGuilds: userAvailableGuildsWithTags,
          selectedGuildId: pendingPrimaryGuildId,
          onSelectGuild: handleSelectPrimaryGuild,
          isUserProfileEditingRefresh,
        },
      );
    }
    if (isUserProfileEditingRefresh) {
      const obj4 = { ref: containerRef.containerRef, children: null };
      const obj5 = { label: null, onPress: null, accessibilityValueText: null, disabled: null, children: null };
      const intl3 = tmp6(tmp7[15]).intl;
      obj5.label = intl3.string(tmp6(tmp7[15]).t["DUD+5n"]);
      obj5.onPress = handleOpenSelectPrimaryGuild;
      obj5.accessibilityValueText = combined;
      obj5.disabled = disabled;
      let tmp29Result = null;
      if (null != tag) {
        const obj6 = {
          containerStyles: tmp.refreshTag,
          guildTag: tag,
          guildBadge: guildTagBadgeUrl,
          badgeSize: GuildTagBadgeSize.SIZE_14,
          textVariant: "body-xs/medium",
          textColor: "text-default",
        };
        tmp29Result = closure_6(tmp6(tmp7[17]).BaseGuildTagChiplet, obj6);
      }
      const items2 = [tmp29Result];
      if (tmp19) {
        let str3 = "text-default";
      } else {
        str3 = "input-placeholder-text-default";
      }
      const obj7 = { variant: "body-md/medium", color: str3, lineClamp: 1, style: tmp.refreshName, children: name };
      items2[1] = closure_6(tmp6(tmp7[18]).Text, obj7);
      obj5.children = items2;
      obj4.children = closure_7(pendingPrimaryGuildId(tmp7[16]), obj5);
      return closure_6(handleSelectPrimaryGuild, obj4);
    } else {
      let num = 4;
      if (tmp6Result4.isAndroid()) {
        num = 1;
      }
      const sum = tmp6(tmp7[18]).TextStyleSheet["body-md/semibold"].fontSize + num;
      const obj8 = {
        label: null,
        buttonText: null,
        accessibilityValue: null,
        onPress: null,
        leading: null,
        trailing: null,
        disabled: null,
      };
      const intl2 = tmp6(tmp7[15]).intl;
      obj8.label = intl2.string(tmp6(tmp7[15]).t["DUD+5n"]);
      obj8.buttonText = name;
      const obj9 = { text: combined };
      obj8.accessibilityValue = obj9;
      obj8.onPress = handleOpenSelectPrimaryGuild;
      let tmp23Result = null;
      if (tmp19) {
        const obj10 = { guild: stateFromStores, size: tmp6(tmp7[21]).GuildIconSizes.LARGE };
        tmp23Result = closure_6(pendingPrimaryGuildId(tmp7[21]), obj10);
        const tmp26 = pendingPrimaryGuildId(tmp7[21]);
      }
      obj8.leading = tmp23Result;
      let tmp23Result2 = null;
      if (null != tag) {
        const obj11 = {
          containerStyles: null,
          textStyle: null,
          guildTag: null,
          guildBadge: null,
          badgeSize: null,
          textVariant: "body-md/semibold",
          textColor: "text-default",
        };
        const items3 = [tmp.tag, containerRef.tagStyle];
        obj11.containerStyles = items3;
        const obj12 = { lineHeight: sum };
        obj11.textStyle = obj12;
        obj11.guildTag = tag;
        obj11.guildBadge = guildTagBadgeUrl;
        obj11.badgeSize = GuildTagBadgeSize.SIZE_16;
        tmp23Result2 = closure_6(tmp6(tmp7[17]).BaseGuildTagChiplet, obj11);
      }
      obj8.trailing = tmp23Result2;
      obj8.disabled = disabled;
      return closure_6(tmp6(tmp7[20]).UserProfileEditFormButton, obj8);
    }
  }
  return null;
}
