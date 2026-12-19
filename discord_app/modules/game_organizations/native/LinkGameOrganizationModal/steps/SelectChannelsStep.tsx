// discord_app/modules/game_organizations/native/LinkGameOrganizationModal/steps/SelectChannelsStep.tsx
import Text_Text from "../../../../../design/components/Text/native/Text.tsx";
import TextIcon from "../../../../../design/components/Icon/native/redesign/generated/TextIcon.tsx";
import openLinkGameOrganizationChannelActionSheetDefault from "../openLinkGameOrganizationChannelActionSheet.tsx";
import channelLinkChoiceOptions from "../../../channelLinkChoiceOptions.tsx";
import getSelectableChannelsForLobbyDefault from "../../../getSelectableChannelsForLobby.tsx";
import canCreateNewChannelForLobbyDefault from "../../../canCreateNewChannelForLobby.tsx";
import noop from "../../../../../../_runtime/metro/00019__.js";
import GuildChannelStore from "../../../../../stores/GuildChannelStore.tsx";

const require = globalThis.__r;

require = fn;
function SelectedChannelName(children) {
  const obj = { children: null };
  items = [
    React5(TextIcon.TextIcon, { size: "sm" }),
    React5(Text_Text.Text, { variant: "body-md/medium", color: "text-strong", lineClamp: 1, children: children.name }),
  ];
  obj.children = items;
  return refs(React6, obj);
}
function ChannelLinkChoiceField(linkableChannels) {
  ({ lobby, choice } = linkableChannels);
  linkableChannels = linkableChannels.linkableChannels;
  ({
    channelLinkChoices: dependencyMap,
    canCreateNewChannel: GuildChannelStore,
    onChange: closure_4,
  } = linkableChannels);
  c5 = undefined;
  name = undefined;
  ({ lobbyId: c5, name } = lobby);
  let type;
  if (choice != null) {
    type = choice.type;
  }
  let found;
  if (type === constants.EXISTING) {
    found = linkableChannels.find((id) => id.id === choice.existing_channel_id);
  }
  let str = linkableChannels(5924)(found);
  let type1;
  if (choice != null) {
    type1 = choice.type;
  }
  let new_channel_name = null;
  if (type1 === constants.NEW) {
    new_channel_name = choice.new_channel_name;
  }
  if (null != found) {
    if (str == null) {
      str = "";
    }
    const obj2 = { name: str };
    let tmp9Result = closure_8(SelectedChannelName, obj2);
    let tmp11 = str;
    let tmp12 = closure_8;
  } else {
    const intl3 = choice(1114).intl;
    if (null != new_channel_name) {
      let QhvmZM = tmp4(2708)["1GilEt"];
    } else {
      QhvmZM = tmp4(2708).QhvmZM;
    }
    const stringResult = intl3.string(QhvmZM);
    let str2 = "text-muted";
    if (null != new_channel_name) {
      str2 = "text-strong";
    }
    let obj = { variant: "body-md/medium", color: str2, lineClamp: 1, children: stringResult };
    tmp9Result = closure_8(choice(5827).Text, obj);
    tmp11 = stringResult;
    tmp12 = closure_8;
  }
  const obj3 = { spacing: linkableChannels(575).space.PX_8, children: null };
  items = [
    tmp12(linkableChannels(16948), {
      label: name,
      onPress: function handlePress() {
        const obj = {
          lobbyName: name,
          channels: getSelectableChannelsForLobbyDefault(c5, linkableChannels, dependencyMap),
          selectedValue: null,
          canCreateNewChannel: null,
          onSelect: null,
        };
        const tmp = openLinkGameOrganizationChannelActionSheetDefault;
        obj.selectedValue = channelLinkChoiceOptions.getChannelLinkOptionValue(choice);
        obj.canCreateNewChannel = canCreateNewChannel;
        obj.onSelect = function onSelect(existing_channel_id) {
          return closure_1_4(
            closure_1_5,
            choice(dependencyMap[16]).getChannelLinkChoiceForOption(existing_channel_id, name),
          );
        };
        tmp(obj);
      },
      accessibilityValueText: tmp11,
      children: tmp9Result,
    }),
  ];
  let tmp12Result = null;
  if (null != new_channel_name) {
    const obj5 = {
      accessibilityLabel: null,
      placeholder: null,
      leadingIcon: null,
      value: null,
      onChange: null,
      maxLength: null,
      autoFocus: true,
    };
    const intl = choice(1114).intl;
    const obj6 = { chatName: name };
    obj5.accessibilityLabel = intl.formatToPlainString(tmp4(2708).phi7L5, obj6);
    const intl2 = choice(1114).intl;
    obj5.placeholder = intl2.string(tmp4(2708).mWRWZh);
    obj5.leadingIcon = choice(6872).TextIcon;
    obj5.value = new_channel_name;
    obj5.onChange = function onChange(arg0) {
      return constants(c5, channelLinkChoiceOptions.getNewChannelLinkChoice(arg0));
    };
    obj5.maxLength = MAX_CHANNEL_NAME_LENGTH;
    tmp12Result = tmp12(choice(7037).TextInput, obj5);
  }
  items[1] = tmp12Result;
  obj3.children = items;
  return closure_10(choice(5826).Stack, obj3);
}
const GameOrganizationsConstants = fn(20983);
({ GameOrganizationChannelLinkType: closure_4, LinkGameOrganizationStep: hasOwnProperty } = GameOrganizationsConstants);
const onPress = fn(20986).closeLinkGameOrganizationModal;
const MAX_CHANNEL_NAME_LENGTH = fn(1071).MAX_CHANNEL_NAME_LENGTH;
const jsxProd = fn(21);
({ jsx: closure_8, Fragment: closure_9, jsxs: closure_10 } = jsxProd);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organizations/native/LinkGameOrganizationModal/steps/SelectChannelsStep.tsx",
);

export function SelectChannelsStep(onChannelLinkChoiceChange) {
  ({ game, guildId: require, linkableChannels: importDefault, channelLinkChoices } = onChannelLinkChoiceChange);
  onChannelLinkChoiceChange = onChannelLinkChoiceChange.onChannelLinkChoiceChange;
  const navigation = require("useNavigation").useNavigation();
  const obj = require("useNavigation");
  const tmp = require("useGameOrganizationApplicationConfig");
  items = [onChannelLinkChoiceChange];
  closure_5 = require("initialize").useStateFromStores(items, () => GuildChannelStore.getChannels(require).count);
  const channels = onChannelLinkChoiceChange.gameOrganization.channels;
  const obj3 = { children: null };
  const obj4 = { children: null };
  const obj5 = { spacing: require("native").space.PX_32, children: null };
  const obj6 = { title: null, subtitle: null };
  const obj2 = require("initialize");
  const intl = require("util").intl;
  obj6.title = intl.formatToPlainString(require("../../../GameOrganizations.messages.js")["z/blIz"], {
    displayNoun: tmp(game.getOfficialApplicationId()).displayNoun,
  });
  const intl2 = require("util").intl;
  obj6.subtitle = intl2.string(require("../../../GameOrganizations.messages.js").KHLp70);
  const items1 = [closure_8(require("LinkGameOrganizationStepHeader"), obj6)];
  const tmp2 = require("LinkGameOrganizationStepHeader");
  items1[1] = closure_8(require("Stack/Stack").Stack, {
    spacing: require("native").space.PX_24,
    children: channels.map((lobby) =>
      React5(
        ChannelLinkChoiceField,
        {
          lobby,
          choice: channelLinkChoices[lobby.lobbyId],
          linkableChannels,
          channelLinkChoices,
          canCreateNewChannel: canCreateNewChannelForLobbyDefault(lobby.lobbyId, channelLinkChoices, closure_5),
          onChange: onChannelLinkChoiceChange,
        },
        lobby.lobbyId,
      ),
    ),
  });
  obj5.children = items1;
  obj4.children = closure_10(require("Stack/Stack").Stack, obj5);
  const items2 = [closure_8(require("ModalContent").ModalContent, obj4)];
  const obj8 = { children: null };
  const obj9 = { children: null };
  const obj10 = { text: null, size: "lg", disabled: null, onPress: null };
  const intl3 = require("util").intl;
  obj10.text = intl3.string(require("util").t["3PatSz"]);
  obj10.disabled = !require("hasChannelLinkChoiceForEveryLobby")(channels, channelLinkChoices);
  obj10.onPress = function onPress() {
    return navigation.navigate(constants2.REVIEW);
  };
  const items3 = [closure_8(require("components/Button/Button").Button, obj10)];
  const obj11 = { text: null, size: "lg", variant: "secondary", onPress: null };
  const intl4 = require("util").intl;
  obj11.text = intl4.string(require("util").t["ETE/oC"]);
  obj11.onPress = onPress;
  items3[1] = closure_8(require("components/Button/Button").Button, obj11);
  obj9.children = items3;
  obj8.children = closure_10(require("ButtonGroup").ButtonGroup, obj9);
  items2[1] = closure_8(require("ModalFooter").ModalFooter, obj8);
  obj3.children = items2;
  return closure_10(require("ModalScreen").ModalScreen, obj3);
}
