// discord_app/modules/devtools/native/components/screens/DevToolsAccountLinkingScreen.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import useSafeAreaInsetsDefault from "../../../../safe_area/useSafeAreaInsets.native.tsx";
import useStartAuthorizeDefault from "../../../../application_account_linking/native/useStartAuthorize.tsx";
import useGetOrFetchApplicationsDefault from "../../../../applications/useGetOrFetchApplications.tsx";
import AuthorizedAppsActionCreatorsDefault from "../../../../oauth2/AuthorizedAppsActionCreators.tsx";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";
import ApplicationStore from "../../../../applications/ApplicationStore.tsx";
import AuthorizedAppsStore from "../../../../oauth2/AuthorizedAppsStore.tsx";
import GuildStore from "../../../../../stores/GuildStore.tsx";
import SelectedGuildStore from "../../../../../stores/SelectedGuildStore.tsx";

const require = fn;
get_ActivityIndicator = fn(17);
({ ScrollView: hasOwnProperty, View: closure_6 } = get_ActivityIndicator);
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12 } = jsxProd);
const createStyles = fn(5043);
let obj2 = {
  container: { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, flex: 1 },
  scrollContainer: null,
  buttonRow: null,
  rewardImage: null,
};
let obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW, flex: 1 };
obj2.scrollContainer = { padding: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_16 };
let obj4 = { padding: nativeDefault.space.PX_16, gap: nativeDefault.space.PX_16 };
obj2.buttonRow = { gap: nativeDefault.space.PX_8 };
let size = { width: 64, height: 64, borderRadius: nativeDefault.radii.sm };
obj2.rewardImage = size;
let closure_13 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting(
  "modules/devtools/native/components/screens/DevToolsAccountLinkingScreen.tsx",
);

export default function DevToolsAccountLinkingScreen() {
  const tmp = closure_13();
  const tmp5 = getOrFetchApplication(noop.useState(""), 2);
  value = tmp5[0];
  importDefault = tmp7;
  const tmp4 = useSafeAreaInsetsDefault();
  items = [SelectedGuildStore];
  dependencyMap = value(504).useStateFromStores(items, () => guildId.getGuildId());
  const obj2 = value(504);
  const items1 = [GuildStore];
  const stateFromStores = value(504).useStateFromStores(items1, () => GuildStore.getGuild(closure_2));
  let gameApplicationIds;
  if (stateFromStores != null) {
    gameApplicationIds = stateFromStores.gameApplicationIds;
  }
  if (gameApplicationIds == null) {
    gameApplicationIds = [];
  }
  const obj3 = value(504);
  let found = useGetOrFetchApplicationsDefault(gameApplicationIds).filter((item) => null != item);
  const arr4 = useGetOrFetchApplicationsDefault(gameApplicationIds);
  getOrFetchApplication = value(7515).useGetOrFetchApplication(value);
  const tmp8Result = value(7515);
  const items2 = [ApplicationStore];
  const stateFromStoresArray = value(504).useStateFromStoresArray(items2, () => {
    let found;
    if (getOrFetchApplication != null) {
      const linkedGames = getOrFetchApplication.linkedGames;
      if (linkedGames != null) {
        const mapped = linkedGames.map((id) => application.getApplication(id.id));
        found = mapped.filter((item) => null != item);
      }
    }
    if (found == null) {
      found = [];
    }
    return found;
  });
  const tmp11 = useStartAuthorizeDefault(getOrFetchApplication, { debug: true });
  ({ startAuthorization: noop, hasAlreadyLinked, debug, connectionApp } = tmp11);
  let id;
  if (connectionApp != null) {
    id = connectionApp.id;
  }
  closure_129_0 = id;
  const tmp8Result3 = value(504);
  const items3 = [AuthorizedAppsStore];
  const stateFromStores1 = value(504).useStateFromStores(items3, () =>
    AuthorizedAppsStore.getNewestTokenForApplication(first),
  );
  closure_129_1 = stateFromStores1;
  const items4 = [stateFromStores1];
  let str = "N/A";
  let str2 = "N/A";
  const callback = noop.useCallback(() => {
    if (null != closure_1) {
      AuthorizedAppsActionCreatorsDefault.delete(tmp.id);
    }
  }, items4);
  if (stateFromStoresArray.length > 0) {
    let mapped = stateFromStoresArray.map((id) => {
      id = undefined;
      if (connectionApp != null) {
        id = connectionApp.id;
      }
      if (id === id.id) {
        const _HermesInternal = HermesInternal;
        let name = "" + id.name + "*";
      } else {
        name = id.name;
      }
      return name;
    });
    str2 = mapped.join(", ");
  }
  const obj4 = { style: tmp.container, contentContainerStyle: null, children: null };
  const items5 = [tmp.scrollContainer];
  const tmp15 = null != stateFromStores1;
  const tmp8Result4 = value(504);
  items5[1] = { paddingBottom: tmp4.bottom + nativeDefault.space.PX_16 };
  obj4.contentContainerStyle = items5;
  let name;
  if (stateFromStores != null) {
    name = stateFromStores.name;
  }
  if (name == null) {
    name = str;
  }
  const obj6 = { title: "Guild Official Games - " + name, hasIcons: false, children: null };
  if (null != stateFromStores) {
    if (found.length > 0) {
      let mapped1 = found.map((name) => {
        const obj = {
          label: "" + name.name + " (" + name.id + ")",
          onPress() {
            return closure_1(name.id);
          },
          trailing: null,
        };
        let tmpResult;
        if (name === name.id) {
          tmpResult = closure_1_11(first(dependencyMap[17]).Text, {
            variant: "body-sm/semibold",
            children: "Selected",
          });
        }
        obj.trailing = tmpResult;
        return closure_1_11(first(dependencyMap[16]).TableRow, obj, name.id);
      });
    } else {
      mapped1 = closure_11(tmp8(6144).TableRow, { label: "No official games" });
    }
  } else {
    obj6.children = closure_11(tmp8(6144).TableRow, { label: "No guild selected" });
    const items6 = [closure_11(tmp8(6140).TableRowGroup, obj6), , , ,];
    const obj7 = { label: null };
    const obj8 = { label: "Application ID", value, onChange: tmp7 };
    obj7.label = closure_11(tmp8(7274).TextInput, obj8);
    const items7 = [closure_11(tmp8(6144).TableRow, obj7), ,];
    if (null != getOrFetchApplication) {
      str = getOrFetchApplication.name;
    }
    const obj9 = { title: "Application", hasIcons: false, children: null };
    const obj10 = { label: null };
    let _HermesInternal = HermesInternal;
    obj10.label = "Name: " + str;
    items7[1] = closure_11(tmp8(6144).TableRow, obj10);
    const obj11 = { label: null };
    const _HermesInternal2 = HermesInternal;
    obj11.label = "Linked Games: " + str2;
    items7[2] = closure_11(tmp8(6144).TableRow, obj11);
    obj9.children = items7;
    items6[1] = closure_12(tmp8(6140).TableRowGroup, obj9);
    let str6 = "text-feedback-critical";
    if (debug.hasConnectionEntrypointUrl) {
      str6 = "text-feedback-positive";
    }
    const obj12 = { variant: "body-sm/semibold", color: str6, children: null };
    let str7 = "Not set";
    if (debug.hasConnectionEntrypointUrl) {
      str7 = "Set";
    }
    const obj13 = { label: "Connection Entrypoint URL", trailing: null };
    obj12.children = str7;
    obj13.trailing = closure_11(tmp8(5634).Text, obj12);
    const items8 = [closure_11(tmp8(6144).TableRow, obj13)];
    let str8 = "text-muted";
    if (hasAlreadyLinked) {
      str8 = "text-feedback-positive";
    }
    const obj14 = { variant: "body-sm/semibold", color: str8, children: null };
    let str9 = "No";
    if (hasAlreadyLinked) {
      str9 = "Yes";
    }
    const obj15 = { title: "Authorization", hasIcons: false, children: null };
    const obj16 = { label: "Already Linked", trailing: null };
    obj14.children = str9;
    obj16.trailing = closure_11(tmp8(5634).Text, obj14);
    items8[1] = closure_11(tmp8(6144).TableRow, obj16);
    obj15.children = items8;
    items6[2] = closure_12(tmp8(6140).TableRowGroup, obj15);
    const obj17 = { style: tmp.buttonRow, children: null };
    const obj18 = {
      disabled: !tmp11.canStartAuthorization,
      onPress() {
        return noop({});
      },
      variant: "primary",
      text: "Start Authorization",
    };
    const items9 = [closure_11(tmp8(5641).Button, obj18)];
    const obj19 = { disabled: !tmp15, onPress: callback, variant: "critical-primary", text: "Deauthorize" };
    items9[1] = closure_11(tmp8(5641).Button, obj19);
    obj17.children = items9;
    items6[3] = closure_12(closure_6, obj17);
    let prop;
    if (connectionApp != null) {
      prop = connectionApp.applicationAccountLinkBenefitConfig;
    }
    let tmp16Result = null != prop;
    if (tmp16Result) {
      let tmp18Result = null != connectionApp.applicationAccountLinkBenefitConfig.reward_image;
      if (tmp18Result) {
        const obj20 = { style: null, children: null };
        const obj21 = { padding: tmp2(575).space.PX_12 };
        obj20.style = obj21;
        const obj22 = { source: null, style: null };
        const obj23 = { uri: connectionApp.applicationAccountLinkBenefitConfig.reward_image };
        obj22.source = obj23;
        obj22.style = tmp.rewardImage;
        obj20.children = closure_11(tmp2(5730), obj22);
        tmp18Result = closure_11(closure_6, obj20);
      }
      const items10 = [tmp18Result];
      let str10 = connectionApp.applicationAccountLinkBenefitConfig.reward_name;
      if (str10 == null) {
        str10 = "Unnamed Reward";
      }
      const obj24 = { title: "Reward Configuration", hasIcons: false, children: null };
      const obj25 = { label: null };
      const _HermesInternal3 = HermesInternal;
      obj25.label = "Reward: " + str10;
      items10[1] = closure_11(tmp8(6144).TableRow, obj25);
      obj24.children = items10;
      tmp16Result = closure_12(tmp8(6140).TableRowGroup, obj24);
    }
    items6[4] = tmp16Result;
    obj4.children = items6;
    return closure_12(connectionApp, obj4);
  }
  const obj5 = { paddingBottom: tmp4.bottom + nativeDefault.space.PX_16 };
}
