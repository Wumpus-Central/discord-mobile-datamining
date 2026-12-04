// discord_app/modules/game_organization_invites/native/GameOrganizationJoinActionSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import ActionSheetActionCreatorsDefault from "../../action_sheet/native/ActionSheetActionCreators.tsx";
import openGameOrganizationJoinModalDefault from "openGameOrganizationJoinModal.tsx";
import prefetchGameOrganizationAccountLinkStateDefault from "../prefetchGameOrganizationAccountLinkState.tsx";
import noop from "../../../../_runtime/metro/00019__.js";
import ApplicationStore from "../../applications/ApplicationStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";

const require = fn;
const ActivityIndicator = fn(17).ActivityIndicator;
const GameOrganizationInviteConstants = fn(11401);
({ GameOrganizationInviteJoinImpressionSteps: metroImportDefault, GAME_ORGANIZATION_JOIN_ACTION_SHEET_KEY: closure_8 } =
  GameOrganizationInviteConstants);
const jsxProd = fn(21);
({ jsx: closure_9, jsxs: closure_10 } = jsxProd);
const createStyles = fn(5218);
let obj2 = { loading: { paddingVertical: nativeDefault.space.PX_32 } };
let closure_11 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/game_organization_invites/native/GameOrganizationJoinActionSheet.tsx",
);

export default function GameOrganizationJoinActionSheet(code) {
  code = code.code;
  const analyticsLocations = code.analyticsLocations;
  let id;
  let gameOrganizationAccountLinkStatus;
  let startAuthorization;
  const tmp4 = analyticsLocations(id[8])(code);
  id = undefined;
  if (tmp4 != null) {
    id = tmp4.application.id;
  }
  const tmp = closure_11();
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
      ActionSheetActionCreatorsDefault.hideActionSheet(React5);
      openGameOrganizationJoinModalDefault(code);
    }
  }, items3);
  const items4 = [analyticsLocations, startAuthorization, code];
  const callback = gameOrganizationAccountLinkStatus.useCallback(() => {
    ActionSheetActionCreatorsDefault.hideActionSheet(React5);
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
                header: closure_9(tmp6(tmp3[18]).BottomSheetTitleHeader, { title: null }),
                illustration: null,
                title: null,
                description: null,
                actions: null,
              };
              const obj6 = {
                direction: "horizontal",
                justify: "center",
                align: "center",
                spacing: tmp2(tmp3[7]).space.PX_16,
                children: null,
              };
              const obj7 = { game: stateFromStores, size: tmp6(tmp3[23]).GameIconSizes.LARGE };
              const items5 = [closure_9(tmp2(tmp3[23]), obj7), ,];
              const obj8 = { size: "md", color: tmp2(tmp3[7]).colors.INTERACTIVE_TEXT_DEFAULT };
              items5[1] = closure_9(tmp6(tmp3[24]).MoreHorizontalIcon, obj8);
              let avatarSource;
              if (stateFromStores1 != null) {
                avatarSource = stateFromStores1.getAvatarSource(undefined);
              }
              if (avatarSource == null) {
                avatarSource = null;
              }
              const obj9 = { source: avatarSource, size: tmp6(tmp3[25]).AvatarSizes.XXLARGE };
              items5[2] = closure_9(tmp6(tmp3[25]).Avatar, obj9);
              obj6.children = items5;
              obj5.illustration = closure_10(tmp6(tmp3[22]).Stack, obj6);
              const intl = tmp6(tmp3[20]).intl;
              const obj10 = { gameName: tmp4.application.name, displayNoun: str3 };
              obj5.title = intl.formatToPlainString(tmp2(tmp3[21]).a1DdcF, obj10);
              const intl2 = tmp6(tmp3[20]).intl;
              const obj11 = { displayNoun: str3 };
              obj5.description = intl2.formatToPlainString(tmp2(tmp3[21])["xd+PSv"], obj11);
              const obj12 = { text: null, icon: null, iconPosition: "start", size: "lg", onPress: null };
              const intl3 = tmp6(tmp3[20]).intl;
              obj12.text = intl3.string(tmp2(tmp3[21]).qD9GKX);
              const obj13 = { size: "sm", color: tmp2(tmp3[7]).colors.WHITE };
              obj12.icon = closure_9(tmp6(tmp3[27]).ExperimentalGameControllerLinkIcon, obj13);
              obj12.onPress = callback;
              obj5.actions = closure_9(tmp6(tmp3[26]).Button, obj12);
              return closure_9(tmp6(tmp3[19]).PromoSheet, obj5);
            }
          }
        }
        const obj14 = {
          header: closure_9(tmp6(tmp3[18]).BottomSheetTitleHeader, { title: null }),
          title: null,
          description: null,
        };
        const intl4 = tmp6(tmp3[20]).intl;
        obj14.title = intl4.string(tmp6(tmp3[20]).t.R0RpRX);
        let formatToPlainStringResult;
        if ("link_unavailable" === gameOrganizationAccountLinkStatus) {
          const intl5 = tmp6(tmp3[20]).intl;
          const obj15 = { gameName: tmp4.application.name };
          formatToPlainStringResult = intl5.formatToPlainString(tmp2(tmp3[21]).yoPvEj, obj15);
        }
        obj14.description = formatToPlainStringResult;
        return closure_9(tmp6(tmp3[19]).PromoSheet, obj14);
      }
    }
    const obj16 = {
      startExpanded: true,
      header: closure_9(tmp6(tmp3[18]).BottomSheetTitleHeader, { title: null }),
      children: null,
    };
    const obj17 = { style: tmp.loading };
    obj16.children = closure_9(startAuthorization, obj17);
    return closure_9(tmp6(tmp3[17]).BottomSheet, obj16);
  }
  const tmp2Result = analyticsLocations(id[15]);
}
