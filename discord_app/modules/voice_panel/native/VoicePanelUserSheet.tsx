// discord_app/modules/voice_panel/native/VoicePanelUserSheet.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import showUserProfileActionSheetDefault from "../../user_profile/native/showUserProfileActionSheet.tsx";
import UserProfileActivity from "../../user_profile/native/UserProfileActivity.tsx";
import VoicePanelUserActionCreators from "VoicePanelUserActionCreators.tsx";
import asyncGeneratorStep from "../../../../_runtime/00005_asyncGeneratorStep.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ChannelStore from "../../../stores/ChannelStore.tsx";
import RelationshipStore from "../../../stores/RelationshipStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
function OverflowMenu(userId) {
  userId = userId.userId;
  const channelId = userId.channelId;
  const guildId = userId.guildId;
  let analyticsLocations;
  let trackUserProfileAction;
  closure_7 = undefined;
  const tmp3Result = channelId(analyticsLocations[10])(
    channelId(analyticsLocations[11]).VOICE_PANEL_USER_SHEET_OVERFLOW_MENU,
  );
  analyticsLocations = tmp3Result.analyticsLocations;
  const tmp = channelId;
  const tmp3 = channelId(analyticsLocations[10]);
  const ref = trackUserProfileAction.useRef(null);
  const tmp6 = channelId(analyticsLocations[12])();
  const userProfileAnalyticsContext = userId(analyticsLocations[13]).useUserProfileAnalyticsContext();
  const context = userProfileAnalyticsContext.context;
  trackUserProfileAction = userProfileAnalyticsContext.trackUserProfileAction;
  let obj = userId(analyticsLocations[13]);
  items = [RelationshipStore];
  const stateFromStoresObject = userId(analyticsLocations[14]).useStateFromStoresObject(items, () => ({
    relationshipType: RelationshipStore.getRelationshipType(userId),
    isIgnored: RelationshipStore.isIgnored(userId),
  }));
  ({ relationshipType, isIgnored } = stateFromStoresObject);
  const obj2 = userId(analyticsLocations[14]);
  const items1 = [UserStore];
  const stateFromStores = userId(analyticsLocations[14]).useStateFromStores(items1, () => UserStore.getUser(userId));
  const obj3 = userId(analyticsLocations[14]);
  const DeveloperMode = userId(analyticsLocations[16]).DeveloperMode;
  const setting = DeveloperMode.useSetting();
  const tmp11 = channelId(analyticsLocations[15])(userId, guildId);
  const items2 = [userId, channelId, context, analyticsLocations];
  let result = userId(analyticsLocations[17]).isIarUserReportingEnabled("VoicePanelUserSheet - Mobile");
  const showUserProfile = trackUserProfileAction.useCallback((showGuildProfile) => {
    const obj = {};
    const merged = Object.assign(context);
    obj.showGuildProfile = showGuildProfile;
    obj.userId = userId;
    obj.channelId = channelId;
    obj.sourceAnalyticsLocations = analyticsLocations;
    obj.ignoreBlockedSpeedBump = true;
    showUserProfileActionSheetDefault(obj);
  }, items2);
  if (null == stateFromStores) {
    return null;
  } else {
    const obj5 = {
      user: stateFromStores,
      channelId,
      location: tmp3Result.newestAnalyticsLocation,
      analyticsLocations,
      trackUserProfileAction,
      showUserProfile,
    };
    const items3 = [];
    const items4 = [];
    const obj6 = { label: null, action: null };
    const intl2 = tmp7(tmp2[19]).intl;
    obj6.label = intl2.string(tmp7(tmp2[19]).t.GISTta);
    obj6.action = function action() {
      trackUserProfileAction({ action: "PRESS_VIEW_MAIN_PROFILE", analyticsLocations });
      callback(false);
    };
    items3.push(obj6);
    if (userId.currentUserId !== userId) {
      const obj7 = { isIgnored, isBlocked: relationshipType === RelationshipTypes.BLOCKED };
      const ignoreMenuItem = tmp7(tmp2[20]).getIgnoreMenuItem(obj5, obj7);
      if (null != ignoreMenuItem) {
        items4.push(ignoreMenuItem);
      }
      const tmp7Result = tmp7(tmp2[20]);
      const obj8 = { isBlocked: relationshipType === RelationshipTypes.BLOCKED };
      items4.push(tmp7(tmp2[20]).getBlockMenuItem(obj5, obj8));
      if (relationshipType !== RelationshipTypes.BLOCKED) {
        const obj9 = { isInIarUserReportingExperiment: result, guildId, reportEntrypoint: "VoicePanelUserSheet" };
        const reportMenuItem = tmp7(tmp2[20]).getReportMenuItem(obj5, obj9);
        if (null != reportMenuItem) {
          items4.push(reportMenuItem);
        }
        const tmp7Result5 = tmp7(tmp2[20]);
      }
      const tmp7Result4 = tmp7(tmp2[20]);
    }
    if (setting) {
      const obj10 = { avatarGuildId: guildId };
      items3.push(tmp7(tmp2[20]).getDeveloperCopyMenuItem(obj5, obj10));
      const tmp7Result6 = tmp7(tmp2[20]);
    }
    const obj11 = { label: null, action: null };
    let intl = tmp7(tmp2[19]).intl;
    obj11.label = intl.string(tmp7(tmp2[19]).t.oeb1vg);
    closure_7 = context(function* () {
      trackUserProfileAction({ action: "SEND_MESSAGE", analyticsLocations });
      yield tmp3(tmp22[21]).openPrivateChannel({ recipientIds: stateFromStores.id });
      if (1 === tmp7) {
        c3 = 0;
        closure_128_0 = tmp22;
        const result = userId(tmp22[22]).presentPrivateChannelOpenFailed(closure_128_0);
        c5 = 3;
        userId(tmp22[22]);
      } else if (arg0 === 1) {
        c5 = 3;
        throw value;
      } else if (arg0 !== 2) {
        c3 = 0;
      }
      return value;
    });
    obj11.action = function action() {
      const self = this;
      const apply = closure_7.apply;
      if (typeof apply === "unknown") {
        let applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    const items5 = [obj11];
    const obj12 = { value: analyticsLocations, children: null };
    const obj13 = { ref, children: null };
    const obj14 = { style: tmp6, children: null };
    if (tmp11) {
      const items6 = [items5, items3, items4];
      let items7 = items6;
    } else {
      items7 = [items3, items4];
    }
    const obj15 = {
      items: items7,
      children(ref) {
        const obj = { ref: ref.ref };
        const merged = Object.assign(Object.assign(ref, Object.assign({ ref: 0 })));
        const intl = userId(analyticsLocations[19]).intl;
        obj.accessibilityLabel = intl.string(userId(analyticsLocations[19]).t["+zofAD"]);
        obj.children = closure_1_11(userId(analyticsLocations[25]).MoreHorizontalIcon, {
          size: "sm",
          color: channelId(analyticsLocations[9]).colors.WHITE,
        });
        return closure_1_11(callback, obj);
      },
    };
    obj14.children = closure_11(tmp7(tmp2[24]).ContextMenu, obj15);
    obj13.children = closure_11(tmp(tmp2[23]).View, obj14);
    obj12.children = closure_11(stateFromStores, obj13);
    return closure_11(tmp7(tmp2[10]).AnalyticsLocationProvider, obj12);
  }
  const obj4 = userId(analyticsLocations[17]);
}
get_ActivityIndicator = fn(17);
({ View: hasOwnProperty, Pressable: closure_6 } = get_ActivityIndicator);
const RelationshipTypes = fn(1071).RelationshipTypes;
const jsxProd = fn(21);
({ jsx: closure_11, jsxs: closure_12 } = jsxProd);
const createStyles = fn(5244);
let obj2 = {
  wrapper: { gap: 12, padding: 16 },
  card: {
    backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
    padding: 16,
    borderRadius: nativeDefault.radii.lg,
  },
  header: { display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center", gap: 16 },
  user: { display: "flex", gap: 8, flexDirection: "row", alignItems: "center", flex: 1, minWidth: 0 },
  avatar: null,
  username: null,
};
let obj3 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  padding: 16,
  borderRadius: nativeDefault.radii.lg,
};
obj2.avatar = { maxWidth: 48, maxHeight: 48, borderRadius: nativeDefault.radii.round };
obj2.username = { flexShrink: 1 };
let closure_13 = createStyles.createStyles(obj2);
let size = fn(2);
let result = size.fileFinishedImporting("modules/voice_panel/native/VoicePanelUserSheet.tsx");

export default function VoicePanelUserSheet(userId) {
  ({ guildId, channelId } = userId);
  userId = userId.userId;
  const tmp = closure_13();
  dependencyMap = tmp;
  items = [UserStore];
  const stateFromStores = channelId(504).useStateFromStores(items, () => UserStore.getUser(userId));
  let obj = channelId(504);
  const items1 = [ChannelStore];
  const stateFromStores1 = channelId(504).useStateFromStores(items1, () => ChannelStore.getChannel(channelId));
  const obj3 = channelId(504);
  const items2 = [UserStore];
  const stateFromStores2 = channelId(504).useStateFromStores(items2, () => currentUser.getCurrentUser());
  const obj4 = channelId(504);
  const name = channelId(5857).useName(guildId, channelId, stateFromStores);
  const live = userId(15847)(userId).live;
  closure_5 = tmp8;
  const items3 = [null == stateFromStores || null == stateFromStores1 || null == stateFromStores2];
  const effect = stateFromStores2.useEffect(() => {
    if (closure_5) {
      const result = VoicePanelUserActionCreators.closeVoicePanelUserActionSheet();
    }
  }, items3);
  if (null != stateFromStores) {
    if (null != stateFromStores1) {
      if (null != stateFromStores2) {
        const avatarURL = stateFromStores.getAvatarURL(guildId, 48, false);
        if (null != avatarURL) {
          const cachedSourceFromURI = channelId(8869).getCachedSourceFromURI(avatarURL);
          const tmp2Result = channelId(8869);
        }
        const avatarDecoration = stateFromStores.avatarDecoration;
        const obj2 = { style: tmp.wrapper, children: null };
        const obj6 = { style: tmp.header, children: null };
        const obj7 = { style: tmp.user, children: null };
        if (null != avatarDecoration) {
          const obj8 = { source: cachedSourceFromURI, size: channelId(1188).AvatarSizes.LARGE_48, avatarDecoration };
          let tmp11Result = closure_11(channelId(1188).Avatar, obj8);
        } else {
          const size = { source: cachedSourceFromURI, resizeMode: "stretch", width: 48, height: 48, style: tmp.avatar };
          tmp11Result = closure_11(tmp7(5958), size);
          const tmp7Result = tmp7(5958);
        }
        const obj9 = { children: null };
        const items4 = [tmp11Result];
        const obj10 = { variant: "body-md/semibold", style: tmp.username, lineClamp: 1, children: name };
        items4[1] = closure_11(channelId(5762).Text, obj10);
        obj7.children = items4;
        const items5 = [closure_12(closure_5, obj7)];
        const obj11 = { userId: stateFromStores.id, currentUserId: stateFromStores2.id, channelId, guildId };
        items5[1] = closure_11(OverflowMenu, obj11);
        obj6.children = items5;
        const items6 = [
          closure_12(closure_5, obj6),
          live.map((activity, index) => {
            application_id = activity.application_id;
            if (application_id == null) {
              application_id = index;
            }
            return closure_2_11(
              UserProfileActivity.ActivityCard,
              { user: stateFromStores, currentUser: stateFromStores2, activity, style: card.card },
              application_id,
            );
          }),
        ];
        const obj12 = {
          user: stateFromStores,
          channel: stateFromStores1,
          currentUser: stateFromStores2,
          style: tmp.card,
        };
        items6[2] = closure_11(tmp7(15850), obj12);
        obj2.children = items6;
        obj9.children = closure_12(closure_5, obj2);
        return closure_11(channelId(7653).BottomSheet, obj9);
      }
    }
  }
  return null;
}
