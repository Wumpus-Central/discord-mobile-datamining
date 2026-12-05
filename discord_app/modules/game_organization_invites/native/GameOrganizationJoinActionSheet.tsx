// discord_app/modules/game_organization_invites/native/GameOrganizationJoinActionSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import openGameOrganizationJoinModalDefault from "openGameOrganizationJoinModal.tsx";
import prefetchGameOrganizationAccountLinkStateDefault from "../prefetchGameOrganizationAccountLinkState.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";

const require = fn;
get_ActivityIndicator = fn(17);
({ ActivityIndicator: closure_4, View: hasOwnProperty } = get_ActivityIndicator);
const GameOrganizationInviteConstants = fn(11451);
({ GameOrganizationInviteJoinImpressionSteps: closure_8, GAME_ORGANIZATION_JOIN_ACTION_SHEET_KEY: closure_9 } =
  GameOrganizationInviteConstants);
const jsxProd = fn(21);
({ jsx: closure_10, jsxs: closure_11 } = jsxProd);
const createStyles = fn(5186);
let obj2 = { loading: { paddingVertical: nativeDefault.space.PX_32 }, linkDots: null, linkDot: null };
let obj3 = { paddingVertical: nativeDefault.space.PX_32 };
obj2.linkDots = { flexDirection: "row", gap: nativeDefault.space.PX_8 };
let size = {
  width: 7,
  height: 7,
  borderRadius: nativeDefault.radii.round,
  backgroundColor: nativeDefault.colors.ICON_MUTED,
};
obj2.linkDot = size;
let closure_12 = createStyles.createStyles(obj2);
size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/native/GameOrganizationJoinActionSheet.tsx",
);

export default function GameOrganizationJoinActionSheet(code) {
  code = code.code;
  const analyticsLocations = code.analyticsLocations;
  let id;
  let gameOrganizationAccountLinkStatus;
  let startAuthorization;
  const tmp = closure_12();
  const tmp4 = analyticsLocations(id[8])(code);
  id = undefined;
  if (tmp4 != null) {
    id = tmp4.application.id;
  }
  items = [ApplicationStore];
  const stateFromStores = code(id[9]).useStateFromStores(items, () => ApplicationStore.getApplication(id));
  let obj = code(id[9]);
  const items1 = [UserStore];
  const stateFromStores1 = code(id[9]).useStateFromStores(items1, () => currentUser.getCurrentUser());
  const obj2 = code(id[9]);
  gameOrganizationAccountLinkStatus = code(id[10]).useGameOrganizationAccountLinkStatus(id);
  startAuthorization = tmp2(tmp3[11])(stateFromStores).startAuthorization;
  const items2 = [code];
  const effect = gameOrganizationAccountLinkStatus.useEffect(() => {
    prefetchGameOrganizationAccountLinkStateDefault(code);
  }, items2);
  const items3 = [gameOrganizationAccountLinkStatus, code];
  const effect1 = gameOrganizationAccountLinkStatus.useEffect(() => {
    if ("linked" === gameOrganizationAccountLinkStatus) {
      ActionSheetActionCreatorsDefault.hideActionSheet(React6);
      openGameOrganizationJoinModalDefault(code);
    }
  }, items3);
  const items4 = [analyticsLocations, startAuthorization, code];
  const callback = gameOrganizationAccountLinkStatus.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet(React6);
    startAuthorization({
      analyticsLocations,
      onSuccess() {
        return analyticsLocations(id[14])(code);
      },
    });
  }, items4);
  if ("needs_link" === gameOrganizationAccountLinkStatus) {
    let LINK_ACCOUNT = constants.LINK_ACCOUNT;
  } else {
    let tmp12 = "error" !== gameOrganizationAccountLinkStatus;
    if (tmp12) {
      tmp12 = "link_unavailable" !== gameOrganizationAccountLinkStatus;
    }
    LINK_ACCOUNT = null;
    if (!tmp12) {
      LINK_ACCOUNT = constants.LINK_UNAVAILABLE;
    }
  }
  const obj3 = { invite: tmp4, step: LINK_ACCOUNT, type: null, accountLinkRequired: true };
  const obj4 = code(id[10]);
  obj3.type = code(id[16]).ImpressionTypes.HALFSHEET;
  analyticsLocations(id[15])(obj3);
  if (null == tmp4) {
    return null;
  } else {
    if ("loading" !== gameOrganizationAccountLinkStatus) {
      if ("linked" !== gameOrganizationAccountLinkStatus) {
        if ("error" !== gameOrganizationAccountLinkStatus) {
          if ("link_unavailable" !== gameOrganizationAccountLinkStatus) {
            if ("needs_link" === gameOrganizationAccountLinkStatus) {
              let str3 = tmp4.displayNoun;
              if (str3 == null) {
                str3 = "other";
              }
              const obj5 = {
                header: closure_10(tmp6(tmp3[18]).BottomSheetTitleHeader, { title: null }),
                illustration: null,
                title: null,
                description: null,
                actions: null,
              };
              const obj6 = {
                direction: "horizontal",
                justify: "center",
                align: "center",
                spacing: tmp2(tmp3[7]).space.PX_10,
                children: null,
              };
              const obj7 = { game: stateFromStores, size: tmp6(tmp3[23]).GameIconSizes.LARGE };
              const items5 = [closure_10(tmp2(tmp3[23]), obj7), ,];
              const obj8 = { style: tmp.linkDots, children: null };
              const obj9 = { style: tmp.linkDot };
              const items6 = [closure_10(closure_5, obj9), ,];
              const obj10 = { style: tmp.linkDot };
              items6[1] = closure_10(closure_5, obj10);
              const obj11 = { style: tmp.linkDot };
              items6[2] = closure_10(closure_5, obj11);
              obj8.children = items6;
              items5[1] = closure_11(closure_5, obj8);
              let avatarSource;
              if (stateFromStores1 != null) {
                avatarSource = stateFromStores1.getAvatarSource(undefined);
              }
              if (avatarSource == null) {
                avatarSource = null;
              }
              const obj12 = { source: avatarSource, size: tmp6(tmp3[24]).AvatarSizes.XXLARGE };
              items5[2] = closure_10(tmp6(tmp3[24]).Avatar, obj12);
              obj6.children = items5;
              obj5.illustration = closure_11(tmp6(tmp3[22]).Stack, obj6);
              const intl = tmp6(tmp3[20]).intl;
              const obj13 = { gameName: tmp4.application.name, displayNoun: str3 };
              obj5.title = intl.formatToPlainString(tmp2(tmp3[21]).a1DdcF, obj13);
              const intl2 = tmp6(tmp3[20]).intl;
              const obj14 = { displayNoun: str3 };
              obj5.description = intl2.formatToPlainString(tmp2(tmp3[21])["xd+PSv"], obj14);
              const obj15 = { text: null, icon: null, iconPosition: "start", size: "lg", onPress: null };
              const intl3 = tmp6(tmp3[20]).intl;
              obj15.text = intl3.string(tmp2(tmp3[21]).qD9GKX);
              const obj16 = { size: "sm", color: tmp2(tmp3[7]).colors.WHITE };
              obj15.icon = closure_10(tmp6(tmp3[26]).ExperimentalGameControllerLinkIcon, obj16);
              obj15.onPress = callback;
              obj5.actions = closure_10(tmp6(tmp3[25]).Button, obj15);
              return closure_10(tmp6(tmp3[19]).PromoSheet, obj5);
            }
          }
        }
        const obj17 = {
          header: closure_10(tmp6(tmp3[18]).BottomSheetTitleHeader, { title: null }),
          title: null,
          description: null,
        };
        const intl4 = tmp6(tmp3[20]).intl;
        obj17.title = intl4.string(tmp6(tmp3[20]).t.R0RpRX);
        let formatToPlainStringResult;
        if ("link_unavailable" === gameOrganizationAccountLinkStatus) {
          const intl5 = tmp6(tmp3[20]).intl;
          const obj18 = { gameName: tmp4.application.name };
          formatToPlainStringResult = intl5.formatToPlainString(tmp2(tmp3[21]).yoPvEj, obj18);
        }
        obj17.description = formatToPlainStringResult;
        return closure_10(tmp6(tmp3[19]).PromoSheet, obj17);
      }
    }
    const obj19 = {
      startExpanded: true,
      header: closure_10(tmp6(tmp3[18]).BottomSheetTitleHeader, { title: null }),
      children: null,
    };
    const obj20 = { style: tmp.loading };
    obj19.children = closure_10(startAuthorization, obj20);
    return closure_10(tmp6(tmp3[17]).BottomSheet, obj19);
  }
  const tmp2Result = analyticsLocations(id[15]);
}
