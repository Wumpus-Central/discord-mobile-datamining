// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2MainPage.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import useSafeAreaInsetsKeyboardAwareDefault from "../../../../safe_area/useSafeAreaInsetsKeyboardAware.native.tsx";
import UserProfileSettingsActionCreators from "../../../../user_profile/UserProfileSettingsActionCreators.tsx";
import useSafeAreaAvoidingInputsDefault from "../../../../safe_area/useSafeAreaAvoidingInputs.native.tsx";
import useProfileEditorBadgesDefault from "../../../../badges/useProfileEditorBadges.tsx";
import useScrollToUserProfileEditFormSectionDefault from "../../../../user_profile/hooks/native/useScrollToUserProfileEditFormSection.tsx";
import UserProfileEditFormTextFieldDefault from "../../../../user_profile/native/UserProfileEditFormTextField.tsx";
import UserProfilePrimaryGuildEditButtonDefault from "../../../../user_profile/native/UserProfilePrimaryGuildEditButton.tsx";
import UserProfileBadgesEditButtonDefault from "../../../../user_profile/native/UserProfileBadgesEditButton.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import ProfileCustomizationNavigationStore from "../../../../profile_customization/ProfileCustomizationNavigationStore.tsx";
import UserProfileSettingsStore from "../../../../user_profile/UserProfileSettingsStore.tsx";
import UserProfileStore from "../../../../user_profile/UserProfileStore.tsx";
import GuildMemberStore from "../../../../../stores/GuildMemberStore.tsx";
import GuildStore from "../../../../../stores/GuildStore.tsx";
import UserStore from "../../../../../stores/UserStore.tsx";

const require = globalThis.__r;

require = fn;
function useKeyboardAvoidingTextFields(scrollViewRef) {
  const ref = noop.useRef(null);
  const ref1 = noop.useRef(null);
  const ref2 = noop.useRef(null);
  const PX_16 = nativeDefault.space.PX_16;
  const obj = { nameRef: ref, pronounsRef: ref1, bioRef: ref2, onFocus: null };
  const obj2 = {
    insets: useSafeAreaInsetsKeyboardAwareDefault({ includeKeyboardHeight: true }).insets,
    inputs: null,
    scrollViewRef: null,
  };
  items = [
    { ref, offset: { type: "toRef", ref: ref1, extraOffset: PX_16 } },
    { ref: ref1, offset: { type: "toRef", ref: ref2, extraOffset: PX_16 } },
  ];
  const obj5 = { ref: ref2, offset: null };
  const obj6 = { type: "toValue", value: nativeDefault.space.PX_64 };
  obj5.offset = obj6;
  items[2] = obj5;
  obj2.inputs = items;
  obj2.scrollViewRef = scrollViewRef;
  obj.onFocus = useSafeAreaAvoidingInputsDefault(obj2).onFocus;
  return obj;
}
function MainProfileFields(arg0) {
  ({ user, displayProfile, pendingChanges, errors, scrollViewRef, disabled } = arg0);
  _require = undefined;
  const tmp = closure_17();
  const bioMaxLength = require("BioMaxLengthExperiment").useBioMaxLength({ location: "profile_editor_text_fields" });
  const tmp5 = useKeyboardAvoidingTextFields(scrollViewRef);
  const onFocus = tmp5.onFocus;
  ({ nameRef, pronounsRef, bioRef } = tmp5);
  const field = ProfileCustomizationNavigationStore.useField("scrollPosition");
  _require = useScrollToUserProfileEditFormSectionDefault(scrollViewRef, field);
  const obj = require("BioMaxLengthExperiment");
  const obj2 = { style: tmp.fields, children: null };
  ({ pendingBadges, pendingCatalogBadges, ownsAnyBadge } = useProfileEditorBadgesDefault(user.id, displayProfile));
  const obj3 = {
    inputRef: nameRef,
    label: null,
    errorMessage: null,
    value: null,
    onFocus: null,
    onChange: null,
    placeholder: null,
    maxLength: null,
    disabled: null,
  };
  const tmp8 = useProfileEditorBadgesDefault(user.id, displayProfile);
  const intl = require("util").intl;
  obj3.label = intl.string(require("util").t["9AjdkD"]);
  const username = errors.username;
  let first;
  if (username != null) {
    first = username[0];
  }
  if (first == null) {
    const global_name = errors.global_name;
    let first1;
    if (global_name != null) {
      first1 = global_name[0];
    }
    first = first1;
  }
  if (first == null) {
    const nick = errors.nick;
    let first2;
    if (nick != null) {
      first2 = nick[0];
    }
    first = first2;
  }
  obj3.errorMessage = first;
  let str = pendingChanges.pendingGlobalName;
  if (str == null) {
    str = user.globalName;
  }
  if (str == null) {
    str = "";
  }
  obj3.value = str;
  obj3.onFocus = onFocus;
  obj3.onChange = function onChange(globalName) {
    return closure_0(8793).setPendingChanges({ globalName });
  };
  obj3.placeholder = user.toString();
  obj3.maxLength = maxLength;
  obj3.disabled = disabled;
  items = [closure_15(UserProfileEditFormTextFieldDefault, obj3), , , ,];
  const obj4 = {
    inputRef: pronounsRef,
    label: null,
    errorMessage: null,
    value: null,
    onFocus: null,
    onChange: null,
    placeholder: null,
    maxLength: null,
    spellCheck: false,
    autoCorrect: false,
    disabled: null,
  };
  const intl2 = tmp2(1114).intl;
  obj4.label = intl2.string(require("util").t["+T3RI/"]);
  const pronouns = errors.pronouns;
  let first3;
  if (pronouns != null) {
    first3 = pronouns[0];
  }
  obj4.errorMessage = first3;
  let str2 = pendingChanges.pendingPronouns;
  if (str2 == null) {
    let pronouns1;
    if (displayProfile != null) {
      pronouns1 = displayProfile.pronouns;
    }
    str2 = pronouns1;
  }
  if (str2 == null) {
    str2 = "";
  }
  obj4.value = str2;
  obj4.onFocus = onFocus;
  obj4.onChange = function onChange(pronouns) {
    return closure_0(8793).setPendingChanges({ pronouns });
  };
  const intl3 = tmp2(1114).intl;
  obj4.placeholder = intl3.string(require("util").t["76Aqhl"]);
  obj4.maxLength = maxLength2;
  obj4.disabled = disabled;
  items[1] = closure_15(UserProfileEditFormTextFieldDefault, obj4);
  items[2] = closure_15(UserProfilePrimaryGuildEditButtonDefault, {
    user,
    pendingPrimaryGuildId: pendingChanges.pendingPrimaryGuildId,
    disabled,
    isUserProfileEditingRefresh: true,
    containerRef(bounties) {
      return closure_0(constants.GUILD_TAG, bounties);
    },
  });
  items[3] = closure_15(UserProfileBadgesEditButtonDefault, {
    badges: pendingBadges,
    catalogBadges: pendingCatalogBadges,
    ownsAnyBadge,
    disabled,
    isUserProfileEditingRefresh: true,
  });
  const obj6 = {
    inputRef: bioRef,
    label: null,
    errorMessage: null,
    value: null,
    onFocus: null,
    onChange: null,
    maxLength: null,
    numberOfLines: 5,
    disabled: null,
  };
  const obj5 = {
    user,
    pendingPrimaryGuildId: pendingChanges.pendingPrimaryGuildId,
    disabled,
    isUserProfileEditingRefresh: true,
    containerRef(bounties) {
      return closure_0(constants.GUILD_TAG, bounties);
    },
  };
  const tmp7Result = UserProfileEditFormTextFieldDefault;
  const intl4 = tmp2(1114).intl;
  obj6.label = intl4.string(require("util").t.ZzAR2Y);
  const bio = errors.bio;
  let first4;
  if (bio != null) {
    first4 = bio[0];
  }
  obj6.errorMessage = first4;
  let str3 = pendingChanges.pendingBio;
  if (str3 == null) {
    let bio1;
    if (displayProfile != null) {
      bio1 = displayProfile.bio;
    }
    str3 = bio1;
  }
  if (str3 == null) {
    str3 = "";
  }
  obj6.value = str3;
  obj6.onFocus = onFocus;
  obj6.onChange = function onChange(bio) {
    return closure_0(8793).setPendingChanges({ bio });
  };
  obj6.maxLength = bioMaxLength;
  obj6.disabled = disabled;
  items[4] = closure_15(UserProfileEditFormTextFieldDefault, obj6);
  obj2.children = items;
  return closure_16(View, obj2);
}
function GuildProfileFields(user) {
  user = user.user;
  ({ guild, displayProfile, pendingChanges, errors, disabled } = user);
  const id = guild.id;
  const tmp = closure_17();
  const bioMaxLength = user(8791).useBioMaxLength({ location: "profile_editor_text_fields" });
  const obj = user(8791);
  ({ onFocus, nameRef, pronounsRef, bioRef } = useKeyboardAvoidingTextFields(user.scrollViewRef));
  const tmp5 = useKeyboardAvoidingTextFields(user.scrollViewRef);
  items = [GuildMemberStore];
  const stateFromStores = user(504).useStateFromStores(items, () => {
    const member = GuildMemberStore.getMember(id, user.id);
    let str;
    if (member != null) {
      str = member.nick;
    }
    if (str == null) {
      str = "";
    }
    return str;
  });
  const obj2 = user(504);
  const items1 = [UserProfileStore];
  const stateFromStores1 = user(504).useStateFromStores(items1, () =>
    UserProfileStore.getGuildMemberProfile(user.id, id),
  );
  const obj3 = user(504);
  const canEditNickname = user(15752).useGuildActionSheetPermissions(guild).canEditNickname;
  const obj4 = user(15752);
  const obj6 = { style: tmp.fields, children: null };
  const result = id(2182).canUsePremiumGuildMemberProfile(user);
  const obj7 = {
    inputRef: nameRef,
    label: null,
    errorMessage: null,
    value: null,
    onFocus: null,
    onChange: null,
    placeholder: null,
    maxLength: null,
    disabled: null,
  };
  const obj5 = id(2182);
  const intl = user(1114).intl;
  obj7.label = intl.string(user(1114).t.me1lRk);
  const nick = errors.nick;
  let first;
  if (nick != null) {
    first = nick[0];
  }
  obj7.errorMessage = first;
  let pendingNickname = pendingChanges.pendingNickname;
  if (pendingNickname == null) {
    pendingNickname = stateFromStores;
  }
  obj7.value = pendingNickname;
  obj7.onFocus = onFocus;
  obj7.onChange = function onChange(nickname) {
    return UserProfileSettingsActionCreators.setPendingChanges({ guildId: id, nickname });
  };
  const tmp13 = id(16944);
  obj7.placeholder = id(5499).getName(user);
  obj7.maxLength = maxLength;
  let tmp15 = !canEditNickname;
  if (canEditNickname) {
    tmp15 = disabled;
  }
  obj7.disabled = tmp15;
  const items2 = [closure_15(tmp13, obj7), ,];
  const obj8 = {
    inputRef: pronounsRef,
    label: null,
    errorMessage: null,
    description: null,
    value: null,
    onFocus: null,
    onChange: null,
    placeholder: null,
    maxLength: null,
    spellCheck: false,
    autoCorrect: false,
    disabled: null,
  };
  const tmp8Result = id(5499);
  const intl2 = tmp2(1114).intl;
  obj8.label = intl2.string(user(1114).t["+T3RI/"]);
  const pronouns = errors.pronouns;
  let first1;
  if (pronouns != null) {
    first1 = pronouns[0];
  }
  obj8.errorMessage = first1;
  const intl3 = tmp2(1114).intl;
  obj8.description = intl3.string(user(1114).t.NZqtIp);
  let str = pendingChanges.pendingPronouns;
  if (str == null) {
    let pronouns1;
    if (stateFromStores1 != null) {
      pronouns1 = stateFromStores1.pronouns;
    }
    str = pronouns1;
  }
  if (str == null) {
    str = "";
  }
  obj8.value = str;
  obj8.onFocus = onFocus;
  obj8.onChange = function onChange(pronouns) {
    return UserProfileSettingsActionCreators.setPendingChanges({ guildId: id, pronouns });
  };
  let str2;
  if (displayProfile != null) {
    str2 = displayProfile._userProfile.pronouns;
  }
  if (str2 == null) {
    str2 = "";
  }
  obj8.placeholder = str2;
  obj8.maxLength = maxLength2;
  obj8.disabled = disabled;
  items2[1] = closure_15(id(16944), obj8);
  let tmp12Result = null;
  if (result) {
    const obj9 = {
      inputRef: bioRef,
      label: null,
      errorMessage: null,
      description: null,
      value: null,
      onFocus: null,
      onChange: null,
      placeholder: null,
      maxLength: null,
      numberOfLines: 5,
      disabled: null,
    };
    const intl4 = tmp2(1114).intl;
    obj9.label = intl4.string(tmp2(1114).t.ZzAR2Y);
    const bio = errors.bio;
    let first2;
    if (bio != null) {
      first2 = bio[0];
    }
    obj9.errorMessage = first2;
    const intl5 = tmp2(1114).intl;
    obj9.description = intl5.string(tmp2(1114).t.S5O8U2);
    let str3 = pendingChanges.pendingBio;
    if (str3 == null) {
      let bio1;
      if (stateFromStores1 != null) {
        bio1 = stateFromStores1.bio;
      }
      str3 = bio1;
    }
    if (str3 == null) {
      str3 = "";
    }
    obj9.value = str3;
    obj9.onFocus = onFocus;
    obj9.onChange = function onChange(bio) {
      return UserProfileSettingsActionCreators.setPendingChanges({ guildId: id, bio });
    };
    let str4;
    if (displayProfile != null) {
      str4 = displayProfile._userProfile.bio;
    }
    if (str4 == null) {
      str4 = "";
    }
    obj9.placeholder = str4;
    obj9.maxLength = bioMaxLength;
    obj9.disabled = disabled;
    tmp12Result = closure_15(tmp8(16944), obj9);
    const tmp8Result4 = tmp8(16944);
  }
  items2[2] = tmp12Result;
  obj6.children = items2;
  return closure_16(View, obj6);
}
const View = fn(17).View;
const UserSettingsConstants = fn(1081);
({ ProfileCustomizationScrollPositions: closure_11, ProfileCustomizationSubsection: closure_12 } =
  UserSettingsConstants);
const Constants = fn(1071);
({ DISPLAY_NAME_MAX_LENGTH: map1, PRONOUNS_MAX_LENGTH: closure_14 } = Constants);
const jsxProd = fn(21);
({ jsx: closure_15, jsxs: closure_16 } = jsxProd);
const createStyles = fn(5299);
let obj2 = { fields: { rowGap: nativeDefault.space.PX_24 } };
let closure_17 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2MainPage.tsx",
);

export default function UserProfileEditorV2MainPage(arg0) {
  _require = undefined;
  ({ scrollViewRef, editingDisabled } = arg0);
  items = [UserStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => currentUser.getCurrentUser());
  const tmp2 = ProfileCustomizationNavigationStore.useField("subsection") === constants2.GUILD;
  _require = tmp2;
  const obj = require("initialize");
  const items1 = [UserProfileSettingsStore];
  const items2 = [tmp2];
  const stateFromStores1 = require("initialize").useStateFromStores(
    items1,
    () => {
      let selectedGuildId;
      if (closure_0) {
        selectedGuildId = UserProfileSettingsStore.selectedGuildId;
      }
      return selectedGuildId;
    },
    items2,
  );
  const obj2 = require("initialize");
  const items3 = [GuildStore];
  const items4 = [stateFromStores1];
  const stateFromStores2 = require("initialize").useStateFromStores(
    items3,
    () => {
      let guild = null;
      if (null != stateFromStores1) {
        guild = GuildStore.getGuild(tmp);
      }
      return guild;
    },
    items4,
  );
  const obj3 = require("initialize");
  const items5 = [UserProfileSettingsStore];
  const items6 = [stateFromStores1];
  const stateFromStores3 = require("initialize").useStateFromStores(
    items5,
    () => UserProfileSettingsStore.getPendingChanges(stateFromStores1),
    items6,
  );
  const obj4 = require("initialize");
  stateFromStores1(8882);
  if (stateFromStores != null) {
    const id = stateFromStores.id;
  }
  if (null == stateFromStores) {
    return null;
  } else {
    if (tmp2) {
      if (null == stateFromStores2) {
        return null;
      }
    }
    const obj5 = {
      user: stateFromStores,
      displayProfile: tmp8,
      pendingChanges: stateFromStores3,
      errors: tmp6,
      scrollViewRef,
      disabled: editingDisabled,
    };
    if (null != stateFromStores2) {
      const obj6 = { guild: stateFromStores2 };
      const merged = Object.assign(obj5);
      let tmp14 = closure_15(GuildProfileFields, obj6, stateFromStores2.id);
    } else {
      const obj7 = {};
      const merged1 = Object.assign(obj5);
      tmp14 = closure_15(MainProfileFields, obj7);
    }
    return tmp14;
  }
  tmp6 = stateFromStores1(16956)(stateFromStores1);
}
