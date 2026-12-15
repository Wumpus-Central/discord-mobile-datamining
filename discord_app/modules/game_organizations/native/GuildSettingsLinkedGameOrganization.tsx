// discord_app/modules/game_organizations/native/GuildSettingsLinkedGameOrganization.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import _modDef2687 from "../GameOrganizations.messages.js";
import useGameOrganizationApplicationConfigDefault from "../useGameOrganizationApplicationConfig.tsx";
import GameOrganizationBenefitsCarouselDefault from "GameOrganizationBenefitsCarousel.tsx";
import openGameOrganizationLinkAccountActionSheetDefault from "openGameOrganizationLinkAccountActionSheet.tsx";
import openGameOrganizationLinkUnavailableActionSheetDefault from "openGameOrganizationLinkUnavailableActionSheet.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import GameStore from "../../games/GameStore.tsx";
import GuildSettingsStore from "../../guild_settings/GuildSettingsStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";

const require = fn;
function LinkableGameCard(gameId) {
  let data;
  let getOrFetchApplication;
  let startAuthorization;
  let displayNoun;
  noop = undefined;
  let str;
  function fetchAndOpenLinkModal() {
    const self = this;
    const apply = closure_8.apply;
    if (typeof apply === "unknown") {
      let applyArgumentsResult = HermesBuiltin.applyArguments(self);
    } else {
      applyArgumentsResult = apply(self, arguments);
    }
    return applyArgumentsResult;
  }
  closure_8 = async function _fetchAndOpenLinkModal() {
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
        return { value: "JSON", done: "JSON" };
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
            data = tmp8;
            closure_128_0 = undefined;
            closure_128_1 = undefined;
            if (null != data) {
              if (null != officialApplicationId) {
                noop(true);
                closure_128_0 = [];
                closure_128_1 = null;
                c3 = 2;
                c4 = 3;
                c5 = 1;
                const obj5 = { value: data(tmp37[16]).fetchLinkableGameOrganizations(tmp32), done: false };
                return obj5;
              }
            }
            c5 = 3;
          }
        } else if (1 !== tmp8) {
          if (2 === tmp8) {
            c3 = 1;
            closure_128_1 = tmp37;
          } else if (arg0 === 1) {
            c5 = 3;
            throw value;
          } else if (arg0 === 2) {
            c3 = 0;
            closure_129_5(false);
            c5 = 3;
            const obj = { value, done: true };
            return obj;
          } else {
            closure_128_0 = value;
            c3 = 1;
          }
          c3 = 0;
          closure_129_5(false);
          const obj6 = { game: closure_129_0, gameOrganizations: closure_128_0, error: closure_128_1 };
          tmp4(tmp37[17])(obj6);
        }
        c3 = 0;
        closure_129_5(false);
        throw tmp37;
      } catch (tmp37) {
        if (tmp5 === c3) {
          c5 = tmp3;
          throw tmp37;
        } else if (tmp2 === tmp39) {
          c4 = tmp2;
        } else {
          c4 = tmp;
        }
      }
    }
  };
  const tmp = closure_17();
  data = data(getOrFetchApplication[11]).useGame(gameId.gameId).data;
  let officialApplicationId;
  if (data != null) {
    officialApplicationId = data.getOfficialApplicationId();
  }
  let obj = data(getOrFetchApplication[11]);
  getOrFetchApplication = data(getOrFetchApplication[12]).useGetOrFetchApplication(officialApplicationId);
  startAuthorization = officialApplicationId(tmp3[13])(getOrFetchApplication).startAuthorization;
  const tmp2Result = data(getOrFetchApplication[12]);
  const gameOrganizationAccountLinkStatus = data(getOrFetchApplication[14]).useGameOrganizationAccountLinkStatus(
    officialApplicationId,
  );
  displayNoun = officialApplicationId(tmp3[15])(officialApplicationId).displayNoun;
  const tmp2Result2 = data(getOrFetchApplication[14]);
  [tmp9, c5] = displayNoun(noop.useState(false), 2);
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
            officialApplicationId(getOrFetchApplication[26]).hideActionSheet(closure_2_12);
            const obj2 = { analyticsLocations: null, onSuccess: null };
            items = [officialApplicationId(getOrFetchApplication[27]).GUILD_SETTINGS];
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
  const tmp8 = displayNoun(noop.useState(false), 2);
}
get_ActivityIndicator = fn(17);
({ ScrollView: closure_6, View: metroImportDefault } = get_ActivityIndicator);
const GameOrganizationsConstants = fn(20924);
({
  GAME_IDS_FOR_SETTINGS_PAGE: closure_11,
  GAME_ORGANIZATION_LINK_ACCOUNT_ACTION_SHEET_KEY: closure_12,
  STAFF_GAME_IDS_FOR_SETTINGS_PAGE: map1,
} = GameOrganizationsConstants);
const jsxProd = fn(21);
({ jsx: closure_14, jsxs: closure_15, Fragment: closure_16 } = jsxProd);
const createStyles = fn(5307);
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
  let arr3;
  const tmp = closure_17();
  items = [GuildSettingsStore];
  const stateFromStores = arr3(504).useStateFromStores(items, () => guild.getGuild());
  const obj = arr3(504);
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
    arr3 = items2;
  } else {
    arr3 = closure_11;
  }
  obj2 = arr3(504);
  const items3 = [GameStore];
  const stateFromStores1 = arr3(504).useStateFromStores(items3, () => arr3.some((item) => fetching.isFetching(item)));
  const tmp2Result = arr3(504);
  let id;
  if (stateFromStores != null) {
    id = stateFromStores.id;
  }
  const linkedGameOrganization1 = arr3(15520).useLinkedGameOrganization(id);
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
  const intl = tmp2(1113).intl;
  obj5.children = intl.formatToPlainString(_modDef2687.gR14cL, { displayNoun });
  const items5 = [closure_14(arr3(5826).Text, obj5)];
  if (!stateFromStores1) {
    if (!linkedGameOrganization1.isLoading) {
      const obj6 = { children: null };
      const obj7 = { spacing: nativeDefault.space.PX_12, children: null };
      const obj8 = { variant: "heading-md/semibold", color: "text-strong", children: null };
      const intl2 = tmp2(1113).intl;
      obj8.children = intl2.string(_modDef2687.FzPkj2);
      const items6 = [
        closure_14(tmp2(5826).Heading, obj8),
        arr3.map((gameId) => closure_1_14(LinkableGameCard, { gameId }, gameId)),
      ];
      obj7.children = items6;
      const items7 = [closure_15(tmp2(5825).Stack, obj7), ,];
      const obj9 = { style: tmp.divider };
      items7[1] = closure_14(closure_7, obj9);
      const obj10 = { children: null };
      const obj11 = { spacing: nativeDefault.space.PX_24, children: null };
      const obj12 = { variant: "heading-md/semibold", color: "text-strong", children: null };
      const intl3 = tmp2(1113).intl;
      obj12.children = intl3.string(_modDef2687.Tt5YbA);
      const items8 = [closure_14(tmp2(5826).Heading, obj12)];
      const obj13 = { displayNoun, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW };
      items8[1] = closure_14(GameOrganizationBenefitsCarouselDefault, obj13);
      obj11.children = items8;
      const items9 = [closure_15(tmp2(5825).Stack, obj11)];
      const obj14 = { variant: "body-sm/normal", color: "text-muted", children: null };
      const intl4 = tmp2(1113).intl;
      obj14.children = intl4.string(_modDef2687["xUI+dP"]);
      items9[1] = closure_14(tmp2(5826).Text, obj14);
      obj10.children = items9;
      items7[2] = closure_15(closure_7, obj10);
      obj6.children = items7;
      let tmp17Result = closure_15(closure_16, obj6);
      const tmp16Result = GameOrganizationBenefitsCarouselDefault;
    }
    items5[1] = tmp17Result;
    obj4.children = items5;
    obj3.children = closure_15(tmp2(5825).Stack, obj4);
    return closure_14(closure_6, obj3);
  }
  const obj15 = { accessibilityLabel: null };
  const intl5 = tmp2(1113).intl;
  obj15.accessibilityLabel = intl5.string(arr3(1113).t.ZTNur7);
  tmp17Result = closure_14(tmp2(6766).ActivityIndicator, obj15);
  const tmp2Result2 = arr3(15520);
}
