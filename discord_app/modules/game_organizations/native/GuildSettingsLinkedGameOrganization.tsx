// discord_app/modules/game_organizations/native/GuildSettingsLinkedGameOrganization.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../intl/index.native.tsx";
import _modDef2698 from "../GameOrganizations.messages.js";
import Stack_Stack from "../../../design/components/Stack/native/Stack.native.tsx";
import Text_Text from "../../../design/components/Text/native/Text.tsx";
import useGameOrganizationApplicationConfigDefault from "../useGameOrganizationApplicationConfig.tsx";
import GameOrganizationBenefitsCarouselDefault from "GameOrganizationBenefitsCarousel.tsx";
import openGameOrganizationLinkAccountActionSheetDefault from "openGameOrganizationLinkAccountActionSheet.tsx";
import openGameOrganizationLinkUnavailableActionSheetDefault from "openGameOrganizationLinkUnavailableActionSheet.tsx";
import LinkedGameOrganizationManagementDefault from "LinkedGameOrganizationManagement.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import GameStore from "../../games/GameStore.tsx";
import GuildSettingsStore from "../../guild_settings/GuildSettingsStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";

const require = globalThis.__r;

require = fn;
function LinkableGameCard(guildId) {
  guildId = guildId.guildId;
  let officialApplicationId;
  let getOrFetchApplication;
  let startAuthorization;
  let displayNoun;
  c6 = undefined;
  let str;
  function fetchAndOpenLinkModal() {
    const self = this;
    const apply = closure_9.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }
  closure_9 = async function _fetchAndOpenLinkModal() {
    if (c5 === 2) {
      c5 = 3;
      throw new TypeError("Generator functions may not be called on executing generators");
    } else if (tmp7 === 3) {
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
        c5 = 2;
        if (0 === c4) {
          if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c5 = 3;
            const obj4 = { value, done: true };
            return obj4;
          } else {
            guildId = tmp8;
            closure_128_0 = undefined;
            closure_128_1 = undefined;
            if (null != data) {
              if (null != officialApplicationId) {
                timestampProducer(true);
                closure_128_0 = [];
                closure_128_1 = null;
                c3 = 2;
                c4 = 3;
                c5 = 1;
                const obj5 = { value: guildId(tmp38[16]).fetchLinkableGameOrganizations(tmp33), done: false };
                return obj5;
              }
            }
            c5 = 3;
          }
        } else if (1 !== tmp8) {
          if (2 === tmp8) {
            c3 = 1;
            closure_128_1 = tmp38;
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_6(false);
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_128_0 = value;
            c3 = 1;
          }
          c3 = 0;
          closure_129_6(false);
          const obj6 = {
            game: closure_129_1,
            guildId: closure_129_0,
            gameOrganizations: closure_128_0,
            error: closure_128_1,
          };
          tmp4(tmp38[17])(obj6);
        }
        c3 = 0;
        closure_129_6(false);
        throw tmp38;
      } catch (tmp38) {
        if (tmp5 === c3) {
          c5 = tmp3;
          throw tmp38;
        } else if (tmp2 === tmp40) {
          c4 = tmp2;
        } else {
          c4 = tmp;
        }
      }
    }
  };
  const tmp = closure_17();
  const data = guildId(officialApplicationId[11]).useGame(guildId.gameId).data;
  officialApplicationId = undefined;
  if (data != null) {
    officialApplicationId = data.getOfficialApplicationId();
  }
  let obj = guildId(officialApplicationId[11]);
  getOrFetchApplication = guildId(officialApplicationId[12]).useGetOrFetchApplication(officialApplicationId);
  startAuthorization = data(tmp3[13])(getOrFetchApplication).startAuthorization;
  const tmp2Result = guildId(officialApplicationId[12]);
  const gameOrganizationAccountLinkStatus = guildId(officialApplicationId[14]).useGameOrganizationAccountLinkStatus(
    officialApplicationId,
  );
  displayNoun = data(tmp3[15])(officialApplicationId).displayNoun;
  const tmp2Result2 = guildId(officialApplicationId[14]);
  [tmp9, c6] = startAuthorization(displayNoun.useState(false), 2);
  if (null == data) {
    return null;
  } else {
    str = "link_unavailable";
    if (null != officialApplicationId) {
      str = gameOrganizationAccountLinkStatus;
    }
    let obj2 = { direction: "horizontal", align: "center", spacing: tmp6(tmp3[10]).space.PX_16, children: null };
    let obj3 = { game: data, size: tmp2(tmp3[20]).GameIconSizes.NORMAL };
    items = [closure_14(tmp6(tmp3[20]), obj3), ,];
    let obj4 = { variant: "body-md/semibold", color: "text-strong", style: tmp.gameName, children: data.name };
    items[1] = closure_14(tmp2(tmp3[21]).Text, obj4);
    let obj5 = { size: "sm", text: null, accessibilityLabel: null, loading: null, disabled: null, onPress: null };
    const intl = tmp2(tmp3[23]).intl;
    let obj6 = { displayNoun };
    obj5.text = intl.formatToPlainString(tmp6(tmp3[24]).PzMRNg, obj6);
    const intl2 = tmp2(tmp3[23]).intl;
    const obj7 = { displayNoun, gameName: data.name };
    obj5.accessibilityLabel = intl2.formatToPlainString(tmp6(tmp3[24])["75QWkQ"], obj7);
    let tmp13 = "loading" === str;
    let tmp14 = tmp13;
    if (!tmp13) {
      tmp14 = tmp9;
    }
    obj5.loading = tmp14;
    if (!tmp13) {
      tmp13 = tmp9;
    }
    const obj8 = { children: null };
    obj5.disabled = tmp13;
    obj5.onPress = function handleLinkPress() {
      if (null != data) {
        if ("linked" === str) {
          fetchAndOpenLinkModal();
        } else if ("needs_link" === tmp14) {
          const obj = {
            application: getOrFetchApplication,
            game: null,
            gameName: null,
            displayNoun: null,
            onLinkAccount: null,
          };
          const obj3 = { id: null, name: null, icon: null };
          ({ id: obj2.id, name: obj2.name, media } = data);
          let icon;
          if (media != null) {
            icon = media.icon;
          }
          if (icon == null) {
            icon = null;
          }
          obj3.icon = icon;
          obj.game = obj3;
          obj.gameName = data.name;
          obj.displayNoun = displayNoun;
          obj.onLinkAccount = function onLinkAccount() {
            data(officialApplicationId[26]).hideActionSheet(closure_2_12);
            const obj2 = { analyticsLocations: null, onSuccess: null };
            items = [data(officialApplicationId[27]).GUILD_SETTINGS];
            obj2.analyticsLocations = items;
            obj2.onSuccess = onSuccess;
            startAuthorization(obj2);
          };
          openGameOrganizationLinkAccountActionSheetDefault(obj);
        } else if ("error" === tmp14) {
          openGameOrganizationLinkUnavailableActionSheetDefault(data.name, tmp14);
        }
      }
    };
    items[2] = closure_14(tmp2(tmp3[22]).Button, obj5);
    obj2.children = items;
    obj8.children = closure_15(tmp2(tmp3[19]).Stack, obj2);
    return closure_14(tmp2(tmp3[18]).Card, obj8);
  }
  const tmp8 = startAuthorization(displayNoun.useState(false), 2);
}
function LinkGameOrganizationOptions(displayNoun) {
  ({ guildId: require, gameIdsToSelect } = displayNoun);
  const obj = { children: null };
  const obj2 = { spacing: nativeDefault.space.PX_12, children: null };
  const obj3 = { variant: "heading-md/semibold", color: "text-strong", children: null };
  const intl = util.intl;
  obj3.children = intl.string(_modDef2698.FzPkj2);
  items = [
    closure_14(Text_Text.Heading, obj3),
    gameIdsToSelect.map((gameId) => gesture(LinkableGameCard, { gameId, guildId }, gameId)),
  ];
  obj2.children = items;
  const items1 = [closure_15(Stack_Stack.Stack, obj2), ,];
  const tmp = closure_17();
  items1[1] = closure_14(closure_7, { style: closure_17().divider });
  const obj5 = { children: null };
  const obj6 = { spacing: nativeDefault.space.PX_24, children: null };
  const obj7 = { variant: "heading-md/semibold", color: "text-strong", children: null };
  const intl2 = util.intl;
  obj7.children = intl2.string(_modDef2698.Tt5YbA);
  const items2 = [closure_14(Text_Text.Heading, obj7)];
  const obj8 = { displayNoun: displayNoun.displayNoun, backgroundColor: null };
  const obj4 = { style: closure_17().divider };
  obj8.backgroundColor = nativeDefault.colors.BACKGROUND_BASE_LOW;
  items2[1] = closure_14(GameOrganizationBenefitsCarouselDefault, obj8);
  obj6.children = items2;
  const items3 = [closure_15(Stack_Stack.Stack, obj6)];
  const obj9 = { variant: "body-sm/normal", color: "text-muted", children: null };
  const intl3 = util.intl;
  obj9.children = intl3.string(_modDef2698["xUI+dP"]);
  items3[1] = closure_14(Text_Text.Text, obj9);
  obj5.children = items3;
  items1[2] = closure_15(closure_7, obj5);
  obj.children = items1;
  return closure_15(closure_16, obj);
}
get_ActivityIndicator = fn(17);
({ ScrollView: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const GameOrganizationsConstants = fn(20978);
({
  GAME_IDS_FOR_SETTINGS_PAGE: closure_11,
  GAME_ORGANIZATION_LINK_ACCOUNT_ACTION_SHEET_KEY: closure_12,
  STAFF_GAME_IDS_FOR_SETTINGS_PAGE: map1,
} = GameOrganizationsConstants);
const jsxProd = fn(21);
({ jsx: closure_14, jsxs: closure_15, Fragment: closure_16 } = jsxProd);
const createStyles = fn(5315);
let obj2 = {
  content: { padding: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_24 },
  gameName: { flex: 1 },
  divider: null,
};
let obj3 = { padding: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_24 };
obj2.divider = { height: 1, backgroundColor: nativeDefault.colors.BORDER_SUBTLE };
let closure_17 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/native/GuildSettingsLinkedGameOrganization.tsx");

export default function GuildSettingsLinkedGameOrganization(contentContainerStyle) {
  _require = undefined;
  const tmp = closure_17();
  items = [GuildSettingsStore];
  const stateFromStores = require("initialize").useStateFromStores(items, () => guild.getGuild());
  const obj = require("initialize");
  const items1 = [UserStore];
  if (
    obj2.useStateFromStores(items1, () => {
      currentUser = currentUser.getCurrentUser();
      let flag;
      if (currentUser != null) {
        flag = currentUser.isStaff();
      }
      if (flag == null) {
        flag = false;
      }
      return flag;
    })
  ) {
    const items2 = [];
    HermesBuiltin.arraySpread(closure_13, HermesBuiltin.arraySpread(closure_11, 0));
    let tmp6 = items2;
  } else {
    tmp6 = closure_11;
  }
  _require = tmp6;
  obj2 = require("initialize");
  const items3 = [GameStore];
  const stateFromStores1 = require("initialize").useStateFromStores(items3, () =>
    closure_0.some((item) => fetching.isFetching(item)),
  );
  const tmp2Result = require("initialize");
  let id;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  const linkedGameOrganization1 = require("useLinkedGameOrganization").useLinkedGameOrganization(id);
  const data = linkedGameOrganization1.data;
  let applicationId;
  if (data != null) {
    applicationId = data.applicationId;
  }
  if (applicationId == null) {
    let applicationId1;
    if (stateFromStores != null) {
      const linkedGameOrganization = stateFromStores.linkedGameOrganization;
      if (linkedGameOrganization != null) {
        applicationId1 = linkedGameOrganization.applicationId;
      }
    }
    applicationId = applicationId1;
  }
  const displayNoun = useGameOrganizationApplicationConfigDefault(applicationId).displayNoun;
  const obj3 = { contentContainerStyle: null, children: null };
  const items4 = [tmp.content, contentContainerStyle.contentContainerStyle];
  obj3.contentContainerStyle = items4;
  const obj4 = { spacing: nativeDefault.space.PX_24, children: null };
  const obj5 = { variant: "body-md/normal", color: "text-subtle", children: null };
  const intl = tmp2(1114).intl;
  obj5.children = intl.formatToPlainString(_modDef2698.gR14cL, { displayNoun });
  const items5 = [closure_14(require("Text/Text").Text, obj5)];
  if (!stateFromStores1) {
    if (!linkedGameOrganization1.isLoading) {
      if (null != data) {
        if (null != stateFromStores) {
          const obj6 = { guild: stateFromStores, gameOrganization: data };
          let tmp18Result = closure_14(LinkedGameOrganizationManagementDefault, obj6);
        }
      }
      tmp18Result = null;
      if (null != stateFromStores) {
        const obj7 = { guildId: stateFromStores.id, gameIdsToSelect: tmp6, displayNoun };
        tmp18Result = closure_14(LinkGameOrganizationOptions, obj7);
      }
    }
    items5[1] = tmp18Result;
    obj4.children = items5;
    obj3.children = closure_15(tmp2(5845).Stack, obj4);
    return closure_14(closure_6, obj3);
  }
  const obj8 = { accessibilityLabel: null };
  const intl2 = tmp2(1114).intl;
  obj8.accessibilityLabel = intl2.string(require("util").t.ZTNur7);
  tmp18Result = closure_14(tmp2(6787).ActivityIndicator, obj8);
  const tmp2Result2 = require("useLinkedGameOrganization");
}
