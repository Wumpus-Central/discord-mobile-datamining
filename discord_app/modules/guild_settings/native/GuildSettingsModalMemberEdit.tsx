// discord_app/modules/guild_settings/native/GuildSettingsModalMemberEdit.tsx
import _modDef38 from "../../../../_runtime/metro/00038__.js";
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import native from "../../../design/void/native.tsx";
import CommunicationDisabledUtils from "../../guild_communication_disabled/CommunicationDisabledUtils.tsx";
import PermissionUtilsAll from "../../../utils/PermissionUtils.tsx";
import UserUtilsDefault from "../../../utils/UserUtils.tsx";
import Stack_Stack from "../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import ToastUtils from "../../toast/native/ToastUtils.tsx";
import TableRow2 from "../../../design/components/TableRow/native/TableRow.native.tsx";
import NavigatorHeader from "../../../design/components/Navigator/native/NavigatorHeader.native.tsx";
import TableRowGroup2 from "../../../design/components/TableRow/native/TableRowGroup.native.tsx";
import TextInput from "../../../design/components/TextInput/native/TextInput.native.tsx";
import HeaderActionButton from "../../../design/components/Navigator/native/HeaderActionButton.native.tsx";
import Form from "../../../design/void/Form/native/index.tsx";
import BotTagDefault from "../../applications/native/BotTag.tsx";
import useCanToggleCommunicationDisableOnUser from "../../guild_communication_disabled/useCanToggleCommunicationDisableOnUser.tsx";
import GuildSettingsModalMembersActionCreatorsDefault from "../GuildSettingsModalMembersActionCreators.tsx";
import GuildDisableCommunicationActionCreators from "../../guild_communication_disabled/GuildDisableCommunicationActionCreators.native.tsx";
import TransferOwnershipModalActionCreatorsDefault from "../safety/native/TransferOwnershipModalActionCreators.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import GuildMemberStore from "../../../stores/GuildMemberStore.tsx";
import GuildRoleStore from "../../../stores/GuildRoleStore.tsx";
import GuildStore from "../../../stores/GuildStore.tsx";
import PermissionStore from "../../../stores/PermissionStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";
import GuildSettingsModalMembersStore from "../GuildSettingsModalMembersStore.tsx";

require = fn;
class GuildSettingsModalMemberEditScene {
  constructor(arg0) {
    guildId = global.guildId;
    userId = global.userId;
    closure_2 = undefined;
    closure_3 = undefined;
    user = undefined;
    ({ onClose, contentContainerStyle } = global);
    tmp = guildId;
    tmp2 = closure_3;
    obj = guildId(closure_3[36]);
    navigation = obj.useNavigation();
    closure_2 = navigation;
    obj2 = guildId(closure_3[37]);
    items = [];
    items[0] = closure_11;
    stateFromStores = obj2.useStateFromStores(items, () => GuildStore.getGuild(guildId));
    closure_3 = stateFromStores;
    obj3 = guildId(closure_3[37]);
    items1 = [];
    items1[0] = closure_10;
    stateFromStores1 = obj3.useStateFromStores(items1, () => GuildRoleStore.getSortedRoles(guildId));
    obj4 = guildId(closure_3[37]);
    items2 = [];
    items2[0] = closure_13;
    stateFromStoresObject = obj4.useStateFromStoresObject(items2, () => {
      const currentUser = UserStore.getCurrentUser();
      _modDef38(null != currentUser, "GuildSettingsModalMemberEditScene: current user cannot be undefined");
      return { user: UserStore.getUser(userId), currentUser };
    });
    user = stateFromStoresObject.user;
    currentUser = stateFromStoresObject.currentUser;
    effect = user.useEffect(() => {
      userId(stateFromStores[32]).startEditingNickname();
      return () => {
        userId(stateFromStores[32]).stopEditingRoles();
      };
    }, []);
    obj5 = guildId(closure_3[37]);
    items3 = [, , , ,];
    items3[0] = closure_14;
    items3[1] = closure_9;
    items3[2] = closure_12;
    items3[3] = closure_13;
    items3[4] = closure_11;
    stateFromStoresObject1 = obj5.useStateFromStoresObject(items3, () => {
      const obj = {
        member: GuildMemberStore.getMember(guildId, userId),
        nicknameError: GuildSettingsModalMembersStore.nicknameError,
        editRoles: GuildSettingsModalMembersStore.roles,
        isEditing: GuildSettingsModalMembersStore.isEditing,
        submitting: GuildSettingsModalMembersStore.isSubmitting,
        canChangeNick: null,
        canManageRoles: null,
        canKick: null,
        canBan: null,
        canDisableCommunication: null,
      };
      let canManageUserResult = null != stateFromStores;
      if (canManageUserResult) {
        canManageUserResult = null != user;
      }
      if (canManageUserResult) {
        canManageUserResult = PermissionStore.canManageUser(constants.MANAGE_NICKNAMES, user, stateFromStores);
      }
      obj.canChangeNick = canManageUserResult;
      obj.canManageRoles = PermissionStore.can(constants.MANAGE_ROLES, stateFromStores);
      let canManageUserResult1 = null != stateFromStores;
      if (canManageUserResult1) {
        canManageUserResult1 = null != user;
      }
      if (canManageUserResult1) {
        canManageUserResult1 = PermissionStore.canManageUser(constants.KICK_MEMBERS, user, stateFromStores);
      }
      obj.canKick = canManageUserResult1;
      let canManageUserResult2 = null != stateFromStores;
      if (canManageUserResult2) {
        canManageUserResult2 = null != user;
      }
      if (canManageUserResult2) {
        canManageUserResult2 = PermissionStore.canManageUser(constants.BAN_MEMBERS, user, stateFromStores);
      }
      obj.canBan = canManageUserResult2;
      let id;
      if (stateFromStores != null) {
        id = stateFromStores.id;
      }
      let id1;
      if (user != null) {
        id1 = user.id;
      }
      items = [UserStore, GuildStore, PermissionStore];
      obj.canDisableCommunication = useCanToggleCommunicationDisableOnUser.canToggleCommunicationDisableOnUser(
        id,
        id1,
        items,
      );
      return obj;
    });
    obj6 = guildId(closure_3[40]);
    items4 = [];
    items4[0] = userId;
    subscribeGuildMembers = obj6.useSubscribeGuildMembers({ [guildId]: items4 }, "GuildSettingsModalMemberEdit");
    [][0] = navigation;
    tmp11 = null;
    if (null != currentUser) {
      tmp11 = null;
      if (null != stateFromStores) {
        tmp11 = null;
        if (null != user) {
          tmp12 = jsxs;
          tmp13 = Fragment;
          obj1 = { children: null };
          tmp14 = jsx;
          tmp15 = GuildSettingsModalMemberEdit;
          obj9 = {};
          tmp16 = obj9;
          tmp17 = stateFromStoresObject1;
          merged = Object.assign(stateFromStoresObject1);
          obj9.onClose = onClose;
          obj9.handleSuccessfulRemoval = tmp10;
          obj9.guild = stateFromStores;
          obj9.sortedGuildRoles = stateFromStores1;
          obj9.currentUser = currentUser;
          obj9.user = user;
          obj9.navigation = navigation;
          obj9.contentContainerStyle = contentContainerStyle;
          items5 = [,];
          items5[0] = jsx(GuildSettingsModalMemberEdit, obj9);
          items5[1] = jsx(tmp(tmp2[41]).NavScrim, {});
          obj1.children = items5;
          tmp11 = jsxs(Fragment, obj1);
        }
      }
    }
    return tmp11;
  }
}
const View = fn(17).View;
const GuildRecord = fn(5071);
({ isGuildOwner: closure_6, isGuildOwnerWithRequiredMfaLevel: metroImportDefault } = GuildRecord);
const isEveryoneRole = fn(5111).isEveryoneRole;
const Constants = fn(1071);
({ Permissions: closure_15, GuildFeatures: closure_16, GuildSettingsSections: closure_17 } = Constants);
const jsxProd = fn(21);
({ jsx: closure_18, jsxs: closure_19, Fragment: closure_20 } = jsxProd);
const createStyles = fn(5204);
let obj2 = {
  form: { flex: 1 },
  notMember: { padding: nativeDefault.modules.mobile.TABLE_ROW_PADDING },
  formContent: { paddingTop: 16 },
  stackPadding: null,
  userInfo: null,
  avatar: null,
  rowLabel: null,
  ctaButton: null,
  actionButtonLeft: null,
  actionButtonRight: null,
  actionButtonContainer: null,
};
let obj3 = { padding: nativeDefault.modules.mobile.TABLE_ROW_PADDING };
obj2.stackPadding = { paddingHorizontal: nativeDefault.modules.mobile.TABLE_ROW_PADDING };
obj2.userInfo = { height: 63 };
obj2.avatar = { width: 40, height: 40 };
obj2.rowLabel = { flexDirection: "row" };
obj2.ctaButton = { marginTop: 8, marginBottom: 8 };
obj2.actionButtonLeft = { marginRight: 0, marginLeft: 0, paddingRight: 0, paddingLeft: 16 };
obj2.actionButtonRight = { marginRight: 0, marginLeft: 0, paddingRight: 16, paddingLeft: 0 };
obj2.actionButtonContainer = { flexBasis: "auto" };
let closure_21 = createStyles.createLegacyClassComponentStyles(obj2);
const PureComponent = noop.PureComponent;
class RolesList extends PureComponent {
  constructor(arg0) {
    tmp = new RolesList(global, new.target);
    tmp.state = { isEditingProp: global.isEditing };
    return tmp;
  }
}
RolesList["getDerivedStateFromProps"] = function getDerivedStateFromProps(isEditing, isEditingProp) {
  isEditing = isEditing.isEditing;
  let tmp = null;
  if (isEditingProp.isEditingProp !== isEditing) {
    const obj = { isEditingProp: isEditing };
    tmp = obj;
  }
  return tmp;
};
RolesList.prototype["render"] = function render() {
  const props = this.props;
  const guild = props.guild;
  ({ sortedGuildRoles, roles: importDefault, currentUserId } = props);
  const onToggleRole = props.onToggleRole;
  if (props.isEditing) {
    const highestRole = currentUserId(onToggleRole[14]).getHighestRole(guild, currentUserId);
    const obj2 = currentUserId(onToggleRole[14]);
    const found = require("apply")(sortedGuildRoles).filter((item) => !isEveryoneRole(item));
    const found1 = found.filter((managed) => !managed.managed);
    const found2 = found1.filter((item) => PermissionUtilsAll.isRoleHigher(guild, currentUserId, closure_4, item));
    const arr4 = require("apply")(sortedGuildRoles);
    let valueResult = found2
      .map((id) => {
        const tmp = -1 !== closure_1.indexOf(id.id);
        closure_1 = tmp;
        const obj = {
          checked: tmp,
          label: closure_1_18(require("RoleName"), {
            role: id,
            textVariant: "body-md/semibold",
            dotBackground: true,
            children: id.name,
          }),
          onPress() {
            return onToggleRole(id.id, !closure_1);
          },
        };
        return closure_1_18(guild(onToggleRole[16]).TableCheckboxRow, obj, id.id);
      })
      .value();
    let tmp3 = onToggleRole;
    const iter2 = found2.map((id) => {
      const tmp = -1 !== closure_1.indexOf(id.id);
      closure_1 = tmp;
      const obj = {
        checked: tmp,
        label: closure_1_18(require("RoleName"), {
          role: id,
          textVariant: "body-md/semibold",
          dotBackground: true,
          children: id.name,
        }),
        onPress() {
          return onToggleRole(id.id, !closure_1);
        },
      };
      return closure_1_18(guild(onToggleRole[16]).TableCheckboxRow, obj, id.id);
    });
  } else {
    tmp3 = onToggleRole;
    const found3 = require("apply")(sortedGuildRoles).filter((id) => importDefault.includes(id.id));
    const arr = require("apply")(sortedGuildRoles);
    const valueResult2 = found3
      .map((role) => {
        const obj = {
          label: closure_1_18(require("RoleName"), {
            role,
            textVariant: "body-md/semibold",
            dotBackground: true,
            children: role.name,
          }),
        };
        return closure_1_18(guild(onToggleRole[18]).TableRow, obj, role.id);
      })
      .value();
    let obj = { label: null, onPress: null };
    const intl = guild(onToggleRole[19]).intl;
    obj.label = intl.string(guild(onToggleRole[19]).t["+riKdA"]);
    obj.onPress = tmp;
    valueResult2.push(closure_18(guild(onToggleRole[18]).TableRow, obj, "addition"));
    valueResult = valueResult2;
    const iter = found3.map((role) => {
      const obj = {
        label: closure_1_18(require("RoleName"), {
          role,
          textVariant: "body-md/semibold",
          dotBackground: true,
          children: role.name,
        }),
      };
      return closure_1_18(guild(onToggleRole[18]).TableRow, obj, role.id);
    });
  }
  const obj3 = { title: null, hasIcons: false, children: null };
  const intl2 = guild(tmp3[19]).intl;
  obj3.title = intl2.string(guild(tmp3[19]).t["LPJmL/"]);
  obj3.children = valueResult;
  return closure_18(guild(tmp3[20]).TableRowGroup, obj3);
};
RolesList.defaultProps = { roles: [] };
const PureComponent2 = noop.PureComponent;
class GuildSettingsModalMemberEdit extends PureComponent2 {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    member = applyArgumentsResult.props.member;
    nick = undefined;
    if (member != null) {
      nick = member.nick;
    }
    applyArgumentsResult.state = { nick };
    applyArgumentsResult.handleChangeNickname = function handleChangeNickname(nick) {
      applyArgumentsResult.setState({ nick });
    };
    applyArgumentsResult.handleSaveNickname = function handleSaveNickname() {
      if (null != applyArgumentsResult.state.nick) {
        let id = null;
        if (applyArgumentsResult.props.currentUser.id !== applyArgumentsResult.props.user.id) {
          id = applyArgumentsResult.props.user.id;
        }
        GuildSettingsModalMembersActionCreatorsDefault.changeNickname(
          applyArgumentsResult.props.guild.id,
          id,
          applyArgumentsResult.state.nick,
        );
      }
    };
    applyArgumentsResult.handleStartEditingRoles = function handleStartEditingRoles() {
      GuildSettingsModalMembersActionCreatorsDefault.startEditingRoles(
        applyArgumentsResult.props.guild.id,
        applyArgumentsResult.props.user.id,
      );
    };
    applyArgumentsResult.handleToggleRole = function handleToggleRole(roleId, state) {
      GuildSettingsModalMembersActionCreatorsDefault.toggleRole(roleId, state);
    };
    applyArgumentsResult.handleSetCommunicationDisabled = function handleSetCommunicationDisabled() {
      ({ guild, user } = applyArgumentsResult.props);
      const result = GuildDisableCommunicationActionCreators.openDisableCommunication({
        guildId: guild.id,
        userId: user.id,
      });
    };
    applyArgumentsResult.handleClearCommunicationDisabled = function handleClearCommunicationDisabled() {
      ({ guild, user } = applyArgumentsResult.props);
      const result = GuildDisableCommunicationActionCreators.openEnableCommunication({
        guildId: guild.id,
        userId: user.id,
      });
    };
    applyArgumentsResult.handleKick = function handleKick() {
      const props = applyArgumentsResult.props;
      const navigation = props.navigation;
      navigation.push(constants3.MEMBER_KICK, { userId: props.user.id, onKick: props.handleSuccessfulRemoval });
    };
    applyArgumentsResult.handleBan = function handleBan() {
      const props = applyArgumentsResult.props;
      const navigation = props.navigation;
      navigation.push(constants3.MEMBER_BAN, { userId: props.user.id, onBan: props.handleSuccessfulRemoval });
    };
    applyArgumentsResult.handleTransferOwnership = function handleTransferOwnership() {
      const props = applyArgumentsResult.props;
      const guild = props.guild;
      const features = guild.features;
      if (!features.has(constants2.VERIFIED)) {
        const features2 = guild.features;
        if (!features2.has(constants2.PARTNERED)) {
          TransferOwnershipModalActionCreatorsDefault.open(guild, props.user);
        }
      }
      const result = ToastUtils.transferOwnershipProtected();
    };
    applyArgumentsResult.handleSaveMemberRoles = function handleSaveMemberRoles() {
      if (null != applyArgumentsResult.props.editRoles) {
        GuildSettingsModalMembersActionCreatorsDefault.updateMemberRoles(
          applyArgumentsResult.props.guild.id,
          applyArgumentsResult.props.user.id,
          applyArgumentsResult.props.editRoles,
        );
      }
    };
    applyArgumentsResult.handleCancelEditMemberRoles = function handleCancelEditMemberRoles() {
      GuildSettingsModalMembersActionCreatorsDefault.stopEditingRoles();
    };
    return applyArgumentsResult;
  }
}
const prototype = GuildSettingsModalMemberEdit.prototype;
prototype["componentDidMount"] = function componentDidMount() {
  this.updateNavigator();
};
prototype["componentDidUpdate"] = function componentDidUpdate(arg0) {
  this.updateNavigator(arg0);
};
prototype["updateNavigator"] = function updateNavigator(submitting) {
  const self = this;
  ({ submitting, isEditing, navigation, onClose } = this.props);
  if (!tmp) {
    if (submitting) {
      let fn = () => null;
    } else if (isEditing) {
      fn = () => {
        const obj = { text: null, onPress: null };
        const intl = util.intl;
        obj.text = intl.string(util.t["ETE/oC"]);
        obj.onPress = self.handleCancelEditMemberRoles;
        return collapsedCategories(HeaderActionButton.HeaderActionButton, obj);
      };
    } else if (null != onClose) {
      fn = self(6845).getHeaderCloseButton(onClose);
      let obj = self(6845);
    }
    let obj2 = { headerLeft: fn, headerRight: null, headerTitle: null };
    if (submitting) {
      let fn2 = () => closure_1_18(self(dependencyMap[23]).HeaderSubmittingIndicator, {});
    } else if (isEditing) {
      fn2 = () => {
        const obj = { text: null, onPress: null };
        const intl = util.intl;
        obj.text = intl.string(util.t["R3BPH+"]);
        obj.onPress = self.handleSaveMemberRoles;
        return collapsedCategories(HeaderActionButton.HeaderActionButton, obj);
      };
    }
    obj2.headerRight = fn2;
    obj2.headerTitle = function headerTitle() {
      const obj = { title: null };
      const intl = util.intl;
      const obj2 = { user: UserUtilsDefault.getName(self.props.user) };
      obj.title = intl.formatToPlainString(util.t.v7odxj, obj2);
      return collapsedCategories(NavigatorHeader.NavigatorHeader, obj);
    };
    obj2 = navigation.setOptions(obj2);
  }
  tmp =
    null != submitting &&
    submitting === submitting.submitting &&
    isEditing === submitting.isEditing &&
    onClose === submitting.onClose;
};
prototype["render"] = function render() {
  const self = this;
  const tmp = closure_21(this.context);
  let str = this.state.nick;
  ({
    user,
    guild,
    member,
    editRoles,
    currentUser,
    isEditing,
    canChangeNick,
    canManageRoles,
    canKick,
    canBan,
    canDisableCommunication,
  } = this.props);
  if (null == member) {
    const obj2 = { style: tmp.notMember, children: null };
    const obj3 = { variant: "body-md/normal", color: "text-muted", children: null };
    const intl7 = util.intl;
    obj3.children = intl7.string(util.t.UsD2YP);
    obj2.children = collapsedCategories(Text_Text.Text, obj3);
    return collapsedCategories(View, obj2);
  } else {
    const obj4 = { style: tmp.rowLabel, children: null };
    const obj5 = { variant: "body-sm/medium", children: UserUtilsDefault.getUserTag(user) };
    items = [collapsedCategories(Text_Text.Text, obj5)];
    let tmp21Result = null;
    if (user.bot) {
      const obj = { verified: user.isVerifiedBot() };
      tmp21Result = collapsedCategories(BotTagDefault, obj);
      const tmp24Result = BotTagDefault;
    }
    items[1] = tmp21Result;
    obj4.children = items;
    if (null == member) {
      let bot = timestampProducer(guild, user);
      if (!bot) {
        bot = !metroImportDefault(guild, currentUser);
      }
      if (!bot) {
        bot = user.bot;
      }
      let tmp21Result3;
      if (!bot) {
        const obj6 = { hasIcons: false, children: null };
        const obj7 = { variant: "danger", label: null, onPress: null };
        const intl2 = util.intl;
        obj7.label = intl2.string(util.t.Z5s7PM);
        obj7.onPress = self.handleTransferOwnership;
        obj6.children = collapsedCategories(TableRow2.TableRow, obj7);
        tmp21Result3 = collapsedCategories(TableRowGroup2.TableRowGroup, obj6);
      }
      const obj8 = { style: tmp.form, contentContainerStyle: null, children: null };
      const items1 = [tmp.formContent, self.props.contentContainerStyle];
      obj8.contentContainerStyle = items1;
      const obj9 = { style: tmp.stackPadding, spacing: nativeDefault.space.PX_24, children: null };
      const obj10 = { hasIcons: true, children: null };
      const obj11 = { icon: null, label: null };
      const obj12 = { style: tmp.avatar, user, guildId: guild.id };
      obj11.icon = collapsedCategories(native.Avatar, obj12);
      obj11.label = tmp6;
      obj10.children = collapsedCategories(TableRow2.TableRow, obj11);
      const items2 = [collapsedCategories(TableRowGroup2.TableRowGroup, obj10), , , , , ,];
      if (!canChangeNick) {
        canChangeNick = currentUser.id === user.id;
      }
      if (canChangeNick) {
        const obj13 = {
          label: null,
          value: null,
          placeholder: null,
          onChange: null,
          onBlur: null,
          maxLength: 32,
          errorMessage: null,
        };
        const intl3 = util.intl;
        obj13.label = intl3.string(util.t["621LJD"]);
        if (str == null) {
          str = "";
        }
        obj13.value = str;
        const intl4 = util.intl;
        obj13.placeholder = intl4.string(util.t.h7UKXj);
        ({ handleChangeNickname: obj16.onChange, handleSaveNickname: obj16.onBlur } = self);
        obj13.errorMessage = tmp3;
        canChangeNick = collapsedCategories(TextInput.TextInput, obj13);
      }
      items2[1] = canChangeNick;
      if (canManageRoles) {
        const obj14 = {
          guild,
          sortedGuildRoles: tmp2,
          roles: null,
          currentUserId: null,
          isEditing: null,
          onToggleRole: null,
          onStartEditing: null,
        };
        if (!isEditing) {
          editRoles = member.roles;
        }
        if (editRoles == null) {
          editRoles = [];
        }
        obj14.roles = editRoles;
        obj14.currentUserId = currentUser.id;
        obj14.isEditing = isEditing;
        ({ handleToggleRole: obj17.onToggleRole, handleStartEditingRoles: obj17.onStartEditing } = self);
        canManageRoles = collapsedCategories(RolesList, obj14);
      }
      items2[2] = canManageRoles;
      if (canDisableCommunication) {
        canDisableCommunication = null;
      }
      items2[3] = canDisableCommunication;
      if (canKick) {
        const obj15 = { hasIcons: false, children: null };
        const obj18 = { variant: "danger", label: null, onPress: null };
        const intl5 = util.intl;
        const obj19 = { user: UserUtilsDefault.getName(user) };
        obj18.label = intl5.formatToPlainString(util.t.yOiJHB, obj19);
        obj18.onPress = self.handleKick;
        obj15.children = collapsedCategories(TableRow2.TableRow, obj18);
        canKick = collapsedCategories(TableRowGroup2.TableRowGroup, obj15);
        const tmp24Result5 = UserUtilsDefault;
      }
      items2[4] = canKick;
      if (canBan) {
        const obj20 = { hasIcons: false, children: null };
        const obj21 = { variant: "danger", label: null, onPress: null };
        const intl6 = util.intl;
        const obj22 = { user: UserUtilsDefault.getName(user) };
        obj21.label = intl6.formatToPlainString(util.t.TuAZuW, obj22);
        obj21.onPress = self.handleBan;
        obj20.children = collapsedCategories(TableRow2.TableRow, obj21);
        canBan = collapsedCategories(TableRowGroup2.TableRowGroup, obj20);
        const tmp24Result6 = UserUtilsDefault;
      }
      items2[5] = canBan;
      items2[6] = tmp21Result3;
      obj9.children = items2;
      obj8.children = closure_1_19(Stack_Stack.Stack, obj9);
      return collapsedCategories(Form.Form, obj8);
    } else {
      const result = CommunicationDisabledUtils.isMemberCommunicationDisabled(member);
      const TableRowGroup = TableRowGroup2.TableRowGroup;
      const obj23 = { hasIcons: false, children: null };
      const TableRow = TableRow2.TableRow;
      let obj24 = { variant: "danger", label: null, onPress: null };
      const intl = util.intl;
      const formatToPlainString = intl.formatToPlainString;
      let handleClearCommunicationDisabled = util.t;
      if (result) {
        const obj25 = { user: UserUtilsDefault.getName(user) };
        obj24.label = formatToPlainString(handleClearCommunicationDisabled.RuL6o7, obj25);
        handleClearCommunicationDisabled = self.handleClearCommunicationDisabled;
        obj24.onPress = handleClearCommunicationDisabled;
        obj24 = collapsedCategories(TableRow, obj24);
        obj23.children = obj24;
        let tmp21Result4 = collapsedCategories(TableRowGroup, obj23);
        const tmp24Result7 = UserUtilsDefault;
      } else {
        const obj26 = { user: UserUtilsDefault.getName(user) };
        obj24[1] = formatToPlainString(handleClearCommunicationDisabled.FN7NIS, obj26);
        obj24[2] = self.handleSetCommunicationDisabled;
        obj23.children = collapsedCategories(TableRow, obj24);
        tmp21Result4 = collapsedCategories(TableRowGroup, obj23);
        const tmp24Result8 = UserUtilsDefault;
      }
      const tmp22Result = CommunicationDisabledUtils;
    }
  }
};
GuildSettingsModalMemberEdit.contextType = fn(5264).ThemeContext;
const size = fn(2);
let result = size.fileFinishedImporting("modules/guild_settings/native/GuildSettingsModalMemberEdit.tsx");

export default function MemberModalEdit(onClose) {
  onClose = onClose.onClose;
  const onRemove = onClose.onRemove;
  ({ guildId, userId } = onClose);
  const tmp = onRemove(6679)(guildId);
  closure_2 = tmp;
  items = [onClose, onRemove, tmp];
  const memo = noop.useMemo(() => {
    const guildId = closure_2;
    closure_2 = onRemove;
    return {
      [closure_2_17.MEMBER_EDIT]: {
        render(arg0) {
          const obj = {};
          const merged = Object.assign(arg0);
          obj.onClose = onClose;
          obj.guildId = guildId;
          return closure_2_18(GuildSettingsModalMemberEditScene, obj);
        },
      },
      [closure_2_17.MEMBER_KICK]: {
        headerTitle() {
          return null;
        },
        render(arg0) {
          const obj = {};
          const merged = Object.assign(arg0);
          obj.guildId = guildId;
          obj.onKick = onKick;
          return closure_2_18(onRemove(12461), obj);
        },
      },
      [closure_2_17.MEMBER_BAN]: {
        headerTitle() {
          return null;
        },
        render(arg0) {
          const obj = {};
          const merged = Object.assign(arg0);
          obj.guildId = guildId;
          obj.onBan = onBan;
          return closure_2_18(onRemove(12468), obj);
        },
      },
    };
  }, items);
  let obj = { screens: memo, initialRouteName: constants3.MEMBER_EDIT, initialRouteStack: null };
  const items1 = [{ name: constants3.MEMBER_EDIT, params: { userId } }];
  obj.initialRouteStack = items1;
  return closure_18(onClose(7329).Navigator, obj);
}
export { GuildSettingsModalMemberEditScene };
