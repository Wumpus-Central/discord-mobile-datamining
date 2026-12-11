// discord_app/modules/user_settings/connections/native/ConnectedAccount.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import native2 from "../../../../design/void/native.tsx";
import AvatarUtils from "../../../../utils/AvatarUtils.tsx";
import _modDef3731 from "../../../application_account_linking/ApplicationAccountLinking.messages.js";
import shared from "../../../../design/shared.tsx";
import AlertActionCreatorsDefault from "../../../../actions/AlertActionCreators.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import common_AlertDefault from "../../../../components_native/common/Alert.tsx";
import GuildIconDefault from "../../../guild/native/GuildIcon.tsx";
import TableRowDivider from "../../../../design/components/TableRow/native/TableRowDivider.native.tsx";
import TableRow from "../../../../design/components/TableRow/native/TableRow.native.tsx";
import TableRowGroupContext from "../../../../design/components/TableRow/native/TableRowGroupContext.native.tsx";
import PlatformsDefault from "../../../../lib/Platforms.tsx";
import ConnectedAccountsActionCreatorsDefault from "../../../../actions/ConnectedAccountsActionCreators.tsx";
import TableSwitchRow from "../../../../design/components/TableRow/native/TableSwitchRow.native.tsx";
import authorizeConnectionDefault from "../../../connections/authorizeConnection.native.tsx";
import InlineNotice from "../../../../design/mana/components/InlineNotice/InlineNotice.native.tsx";
import IconButton from "../../../../design/components/Button/native/IconButton.native.tsx";
import XLargeBoldIcon from "../../../../design/components/Icon/native/redesign/generated/XLargeBoldIcon.tsx";
import InfoBoxDefault from "../../authorized_apps/native/InfoBox.tsx";
import shouldWarnConnectedAccountTwoWayDefault from "../../../connections/shouldWarnConnectedAccountTwoWay.tsx";
import XboxTwoWayLinkUpsell from "two_way_link/xbox/XboxTwoWayLinkUpsell.tsx";
import PlayStationTwoWayLinkUpsell from "two_way_link/playstation/PlayStationTwoWayLinkUpsell.tsx";
import asyncGeneratorStep from "../../../../../_runtime/00005_asyncGeneratorStep.js";
import _slicedToArray from "../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../_runtime/metro/00019__.js";
import ConnectedAccountsStore from "../../../../stores/ConnectedAccountsStore.tsx";
import GuildStore from "../../../../stores/GuildStore.tsx";
import TextStyles from "../../../rebrand/native/TextStyles.tsx";

require = fn;
function Integration(integration) {
  integration = integration.integration;
  importDefault = undefined;
  legacyClassComponentStyles = integration(5242).useLegacyClassComponentStyles(legacyClassComponentStyles);
  const obj = integration(5242);
  [tmp5, c1] = noop.useState();
  const tmp4 = _slicedToArray(noop.useState(), 2);
  items = [ConnectedAccountsStore];
  const items1 = [integration.id];
  const stateFromStores = integration(504).useStateFromStores(
    items,
    () => ConnectedAccountsStore.isJoining(integration.id),
    items1,
  );
  const obj2 = integration(504);
  const items2 = [GuildStore];
  const items3 = [integration.guild.id];
  const tmp7 =
    null == integration(504).useStateFromStores(items2, () => GuildStore.getGuild(integration.guild.id), items3);
  if (!tmp7) {
    let tmp12 = tmp5 === integration.id;
    if (tmp12) {
      const obj4 = {
        style: legacyClassComponentStyles.integrationErrorText,
        variant: "body-sm/medium",
        color: "text-feedback-critical",
        children: null,
      };
      const intl2 = tmp(1113).intl;
      obj4.children = intl2.string(tmp(1113).t.fEptJP);
      tmp12 = closure_15(tmp(5762).Text, obj4);
    }
    const obj5 = { style: legacyClassComponentStyles.integrationContainer, children: null };
    const obj6 = { style: legacyClassComponentStyles.integrationContainerInternal, children: null };
    const obj7 = {
      guild: integration.guild,
      size: tmp(6707).GuildIconSizes.SMALL,
      style: legacyClassComponentStyles.integrationGuildIcon,
    };
    const items4 = [closure_15(GuildIconDefault, obj7), ,];
    const obj8 = { style: legacyClassComponentStyles.integrationTextRowContainer, children: null };
    const obj9 = { lineClamp: 1, variant: "body-sm/medium", children: integration.guild.name };
    const items5 = [closure_15(tmp(5762).Text, obj9)];
    value = PlatformsDefault.get(integration.type);
    let platformUserUrl;
    if (value != null) {
      const getPlatformUserUrl = value.getPlatformUserUrl;
      if (getPlatformUserUrl != null) {
        platformUserUrl = getPlatformUserUrl(integration.account);
      }
    }
    const obj10 = { lineClamp: 1, variant: "body-xs/medium", color: "text-muted", children: platformUserUrl };
    items5[1] = closure_15(tmp(5762).Text, obj10);
    obj8.children = items5;
    items4[1] = closure_16(View, obj8);
    items4[2] = tmp7;
    obj6.children = items4;
    const items6 = [closure_16(View, obj6), tmp12];
    obj5.children = items6;
    return closure_16(View, obj5);
  } else {
    const obj11 = { style: legacyClassComponentStyles.integrationJoinButton, children: null };
    let obj13 = {
      size: "sm",
      variant: "secondary",
      onPress() {
        ConnectedAccountsActionCreatorsDefault.joinServer(integration.id, () => {
          closure_1_1(id.id);
        });
      },
      disabled: stateFromStores,
      text: null,
    };
    const intl = tmp(1113).intl;
    const string = intl.string;
    let RXvQQu = tmp(1113).t;
    if (stateFromStores) {
      RXvQQu = RXvQQu.RXvQQu;
      let stringResult = string(RXvQQu);
    } else {
      stringResult = string(RXvQQu.XpeFYr);
    }
    obj13.text = stringResult;
    obj13 = closure_15(tmp(5776).Button, obj13);
    obj11.children = obj13;
    closure_15(View, obj11);
  }
  const obj3 = integration(504);
}
function RowGroup(children) {
  c0 = false;
  const Children = noop.Children;
  return Children.map(children.children, (arg0) => {
    if (null == arg0) {
      return null;
    } else if (c0) {
      const obj = { children: null };
      items = [colors(TableRowDivider.TableRowDivider, {}), arg0];
      obj.children = items;
      const tmp2 = closure_2_16(closure_2_17, obj);
    } else {
      c0 = true;
    }
  });
}
const View = fn(17).View;
const Constants = fn(1071);
({
  AnalyticsLocations: closure_9,
  FRIEND_SYNC_PLATFORM_TYPES: closure_10,
  ACTIVITY_PLATFORM_TYPES: closure_11,
  PlatformTypes: closure_12,
  HelpdeskArticles: map1,
  Fonts,
} = Constants);
const MetadataFields = fn(7691).MetadataFields;
const jsxProd = fn(21);
({ jsx: closure_15, jsxs: closure_16, Fragment: closure_17 } = jsxProd);
const createStyles = fn(5242);
let obj2 = {
  platformIcon: { width: 36, height: 36 },
  connectedApplicationIdentityIcon: null,
  container: null,
  connectedAccountItem: null,
  connectedAccountHeader: null,
  connectedAccountSection: null,
  integrationsSection: null,
  integrationContainer: null,
  integrationContainerInternal: null,
  integrationTextRowContainer: null,
  integrationErrorText: null,
  integrationCategoryLabel: null,
  integrationGuildIcon: null,
  integrationJoinButton: null,
  alertInfoBox: null,
  alertBodyText: null,
  metadataContainer: null,
  metadataItemsContainer: null,
  refreshButtonContainer: null,
  metadataBannerContainer: null,
  newBadge: null,
  rowDivider: null,
  addDetailsButton: null,
  learnMoreButton: null,
  relinkButton: null,
  relinkText: null,
  revokedNoticeContainer: null,
};
let obj3 = { borderRadius: null };
const native = fn(1188);
obj3.borderRadius = native.getIconSize(fn(1188).Icon.Sizes.LARGE);
obj2.connectedApplicationIdentityIcon = obj3;
obj2.container = { marginHorizontal: 8, marginVertical: 4 };
obj2.connectedAccountItem = {
  borderRadius: nativeDefault.modules.mobile.TABLE_ROW_BORDER_RADIUS,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  overflow: "hidden",
};
let obj5 = {
  borderRadius: nativeDefault.modules.mobile.TABLE_ROW_BORDER_RADIUS,
  backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  overflow: "hidden",
};
obj2.connectedAccountHeader = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST };
let obj6 = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST };
obj2.connectedAccountSection = {
  backgroundColor: nativeDefault.colors.TABLEROW_BACKGROUND_DEFAULT,
  paddingTop: 8,
  gap: 8,
};
obj2.integrationsSection = { paddingHorizontal: 12, paddingBottom: 12, gap: 0 };
let obj7 = { backgroundColor: nativeDefault.colors.TABLEROW_BACKGROUND_DEFAULT, paddingTop: 8, gap: 8 };
obj2.integrationContainer = {
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL,
  marginTop: 12,
  paddingVertical: 4,
  borderRadius: nativeDefault.modules.mobile.TABLE_ROW_BORDER_RADIUS,
  flexDirection: "column",
  alignItems: "center",
};
obj2.integrationContainerInternal = { alignItems: "center", flexDirection: "row" };
obj2.integrationTextRowContainer = { alignItems: "flex-start", flexDirection: "column", flex: 1 };
obj2.integrationErrorText = { alignItems: "center", marginTop: 4, marginBottom: 8 };
obj2.integrationCategoryLabel = { marginVertical: 0 };
obj2.integrationGuildIcon = { margin: 8 };
obj2.integrationJoinButton = { alignSelf: "center", marginEnd: 8, marginStart: 8 };
obj2.alertInfoBox = { marginTop: 8 };
let merged = Object.assign(TextStyles(Fonts.PRIMARY_MEDIUM, nativeDefault.colors.TEXT_DEFAULT, 16));
obj2.alertBodyText = { marginTop: 16 };
let obj8 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_MOD_NORMAL,
  marginTop: 12,
  paddingVertical: 4,
  borderRadius: nativeDefault.modules.mobile.TABLE_ROW_BORDER_RADIUS,
  flexDirection: "column",
  alignItems: "center",
};
let obj9 = { marginTop: 16 };
obj2.metadataContainer = {
  display: "flex",
  flexDirection: "row",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  borderRadius: nativeDefault.radii.xs,
  marginHorizontal: 16,
  alignItems: "center",
  justifyContent: "space-between",
};
obj2.metadataItemsContainer = {
  display: "flex",
  flexDirection: "row",
  flexWrap: "wrap",
  alignItems: "center",
  alignContent: "flex-start",
  padding: 8,
  flexShrink: 1,
};
obj2.refreshButtonContainer = { marginRight: 4 };
obj2.metadataBannerContainer = {
  justifyContent: "center",
  flexWrap: "wrap",
  alignItems: "center",
  paddingHorizontal: 16,
  paddingVertical: 14,
};
obj2.newBadge = { marginRight: 4 };
obj2.rowDivider = { flexBasis: "100%", height: 12 };
obj2.addDetailsButton = { paddingHorizontal: 16, flexGrow: 0, marginRight: 12 };
obj2.learnMoreButton = { paddingHorizontal: 16, flexGrow: 0 };
let obj10 = {
  display: "flex",
  flexDirection: "row",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST,
  borderRadius: nativeDefault.radii.xs,
  marginHorizontal: 16,
  alignItems: "center",
  justifyContent: "space-between",
};
obj2.relinkButton = { paddingVertical: 8, paddingHorizontal: 12, borderRadius: nativeDefault.radii.round };
obj2.relinkText = { marginTop: 8 };
let obj11 = { paddingVertical: 8, paddingHorizontal: 12, borderRadius: nativeDefault.radii.round };
obj2.revokedNoticeContainer = { paddingHorizontal: nativeDefault.space.PX_16, paddingBottom: nativeDefault.space.PX_8 };
let legacyClassComponentStyles = createStyles.createLegacyClassComponentStyles(obj2);
const PureComponent = noop.PureComponent;
class ConnectedAccount extends PureComponent {
  constructor() {
    applyArgumentsResult = HermesBuiltin.applyArguments(new.target, new.target);
    closure_0 = applyArgumentsResult;
    obj = {
      isVisible: 1 === applyArgumentsResult.props.account.visibility,
      isMetadataVisible: 1 === applyArgumentsResult.props.account.metadataVisibility,
      inProgressVisibility: null,
      inProgressMetadataVisibility: null,
      showActivity: applyArgumentsResult.props.account.showActivity,
      friendSync: applyArgumentsResult.props.account.friendSync,
      metadataRefreshing: false,
      metadataAlreadyRefreshed: false,
    };
    applyArgumentsResult.state = obj;
    applyArgumentsResult.handleDisconnect = function handleDisconnect() {
      const tmp2 = legacyClassComponentStyles(applyArgumentsResult.context);
      const account = applyArgumentsResult.props.account;
      value = PlatformsDefault.get(account.type);
      const intl = util.intl;
      const formatResult = intl.format(util.t.VgqIPj, { provider: value.name });
      let tmp8;
      if (shouldWarnConnectedAccountTwoWayDefault(account)) {
        const obj3 = { children: null };
        const obj4 = { style: tmp2.alertBodyText, variant: "body-md/medium", children: formatResult };
        items = [colors(Text_Text.Text, obj4)];
        const obj5 = { style: tmp2.alertInfoBox, children: null };
        const intl2 = util.intl;
        const obj6 = { platformName: value.name };
        obj5.children = intl2.format(util.t.COW3Xn, obj6);
        items[1] = colors(InfoBoxDefault, obj5);
        obj3.children = items;
        tmp8 = closure_2_16(View, obj3);
        const tmp3Result = InfoBoxDefault;
      }
      const obj2 = { provider: value.name };
      const obj7 = {
        title: null,
        body: null,
        cancelText: null,
        children: null,
        confirmText: null,
        onConfirm: null,
        confirmColor: null,
      };
      const intl3 = util.intl;
      obj7.title = intl3.formatToPlainString(util.t.U5x12f, { name: value.name });
      obj7.body = formatResult;
      const intl4 = util.intl;
      obj7.cancelText = intl4.string(util.t["ETE/oC"]);
      obj7.children = tmp8;
      const intl5 = util.intl;
      obj7.confirmText = intl5.string(util.t.ppppRJ);
      obj7.onConfirm = applyArgumentsResult.handleConfirmDisconnectAccount;
      obj7.confirmColor = common_AlertDefault.Colors.RED;
      AlertActionCreatorsDefault.show(obj7);
      const obj8 = { name: value.name };
      const tmp3Result2 = AlertActionCreatorsDefault;
    };
    applyArgumentsResult.handleConfirmDisconnectAccount = function handleConfirmDisconnectAccount() {
      const account = applyArgumentsResult.props.account;
      ConnectedAccountsActionCreatorsDefault.disconnect(account.type, account.id);
    };
    closure_129_0 = undefined;
    closure_129_1 = applyArgumentsResult;
    closure_129_0 = closure_3(async (isVisible) => {
      c4 = 0;
      c5 = 0;
      c3 = 0;
      return (async (arg0) => {
        closure_129_0 = isVisible;
        const account = importDefault.props.account;
        let num5 = 0;
        if (isVisible) {
          num5 = 1;
        }
        if (isVisible) {
          if (!account.verified) {
            importDefault.setState({ inProgressVisibility: num5 });
            closure_1(tmp3[26])({ platformType: account.type });
            c5 = 3;
            return { value: undefined, done: true };
          }
        }
        importDefault.setState({ isVisible });
        await closure_1(tmp3[13]).setVisibility(account.type, account.id, num5);
        if (1 === tmp7) {
          c3 = 0;
          closure_130_1.setState({ isVisible: !closure_129_0 });
          c5 = 3;
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 !== 2) {
          c3 = 0;
        }
        return value;
      })();
    });
    applyArgumentsResult.handleVisibilityChange = function () {
      const self = this;
      const apply = applyArgumentsResult.apply;
      if (typeof apply === "unknown") {
        applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    closure_130_0 = undefined;
    closure_130_1 = applyArgumentsResult;
    closure_130_0 = closure_3(async (isMetadataVisible) => {
      c4 = 0;
      c5 = 0;
      c3 = 0;
      return (async (arg0) => {
        closure_129_0 = isMetadataVisible;
        const account = importDefault.props.account;
        let num5 = 0;
        if (isMetadataVisible) {
          num5 = 1;
        }
        if (isMetadataVisible) {
          if (!account.verified) {
            importDefault.setState({ inProgressMetadataVisibility: num5 });
            closure_1(tmp3[26])({ platformType: account.type });
            c5 = 3;
            return { value: undefined, done: true };
          }
        }
        importDefault.setState({ isMetadataVisible });
        await closure_1(tmp3[13]).setMetadataVisibility(account.type, account.id, num5);
        if (1 === tmp7) {
          c3 = 0;
          closure_130_1.setState({ isMetadataVisible: !closure_129_0 });
          c5 = 3;
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 !== 2) {
          c3 = 0;
        }
        return value;
      })();
    });
    applyArgumentsResult.handleMetadataVisibilityChange = function () {
      const self = this;
      const apply = applyArgumentsResult.apply;
      if (typeof apply === "unknown") {
        applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    closure_131_0 = undefined;
    closure_131_1 = applyArgumentsResult;
    closure_131_0 = closure_3(async (friendSync) => {
      c4 = 0;
      c5 = 0;
      c3 = 0;
      return (async (arg0) => {
        closure_129_0 = friendSync;
        const account = importDefault.props.account;
        importDefault.setState({ friendSync });
        await closure_1(tmp3[13]).setFriendSync(account.type, account.id, friendSync);
        if (1 === tmp7) {
          c3 = 0;
          closure_130_1.setState({ friendSync: !closure_129_0 });
          c5 = 3;
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 !== 2) {
          c3 = 0;
        }
        return value;
      })();
    });
    applyArgumentsResult.handleFriendSyncChange = function () {
      const self = this;
      const apply = applyArgumentsResult.apply;
      if (typeof apply === "unknown") {
        applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    closure_132_0 = undefined;
    closure_132_1 = applyArgumentsResult;
    closure_132_0 = closure_3(async (showActivity) => {
      c4 = 0;
      c5 = 0;
      c3 = 0;
      return (async (arg0) => {
        closure_129_0 = showActivity;
        const account = importDefault.props.account;
        importDefault.setState({ showActivity });
        await closure_1(tmp3[13]).setShowActivity(account.type, account.id, showActivity);
        if (1 === tmp7) {
          c3 = 0;
          closure_130_1.setState({ showActivity: !closure_129_0 });
          c5 = 3;
        } else if (arg0 === 1) {
          c5 = 3;
          throw value;
        } else if (arg0 !== 2) {
          c3 = 0;
        }
        return value;
      })();
    });
    applyArgumentsResult.handleShowActivityChange = function () {
      const self = this;
      const apply = applyArgumentsResult.apply;
      if (typeof apply === "unknown") {
        applyArgumentsResult = HermesBuiltin.applyArguments(self);
      } else {
        applyArgumentsResult = apply(self, arguments);
      }
      return applyArgumentsResult;
    };
    applyArgumentsResult.handleReconnect = function handleReconnect() {
      authorizeConnectionDefault({
        platformType: applyArgumentsResult.props.account.type,
        location: constants.REVOKED_CONNECTION_NOTICE,
      });
    };
    return applyArgumentsResult;
  }
}
const prototype = ConnectedAccount.prototype;
prototype["componentDidUpdate"] = function componentDidUpdate(account) {
  const self = this;
  account = this.props.account;
  if (account.account !== account) {
    const obj4 = {};
    const merged = Object.assign(self.state);
    obj4.isVisible = 1 === account.visibility;
    obj4.isMetadataVisible = 1 === account.metadataVisibility;
    ({ showActivity: obj3.showActivity, friendSync: obj3.friendSync } = account);
    if (account.verified) {
      ({ inProgressVisibility, inProgressMetadataVisibility } = self.state);
      if (null != inProgressVisibility) {
        obj4.isVisible = 1 === inProgressVisibility;
        obj4.inProgressVisibility = null;
        ConnectedAccountsActionCreatorsDefault.setVisibility(account.type, account.id, inProgressVisibility);
      }
      if (null != inProgressMetadataVisibility) {
        obj4.isMetadataVisible = 1 === inProgressMetadataVisibility;
        obj4.inProgressMetadataVisibility = null;
        const result = ConnectedAccountsActionCreatorsDefault.setMetadataVisibility(
          account.type,
          account.id,
          inProgressMetadataVisibility,
        );
      }
    }
    self.setState(obj4);
  }
};
prototype["renderRevokedNotice"] = function renderRevokedNotice() {
  let tmp2 = null;
  if (this.props.account.revoked) {
    const obj = { style: tmp.revokedNoticeContainer, children: null };
    const obj2 = { type: "info", message: null, role: "none" };
    const intl = util.intl;
    const obj3 = { onReconnect: this.handleReconnect };
    obj2.message = intl.format(util.t["6C4lgA"], obj3);
    obj.children = colors(InlineNotice.InlineNotice, obj2);
    tmp2 = colors(View, obj);
  }
  return tmp2;
};
prototype["renderUpsell"] = function renderUpsell() {
  const account = this.props.account;
  let tmp = null;
  if (!account.twoWayLink) {
    tmp = null;
    if (!account.revoked) {
      if (account.type === constants2.XBOX) {
        let tmp3 = colors(XboxTwoWayLinkUpsell.XboxTwoWayLinkUpsell, {});
      } else if (account.type === tmp2.PLAYSTATION) {
        tmp3 = colors(PlayStationTwoWayLinkUpsell.PlayStationTwoWayLinkUpsell, {});
      }
    }
  }
  return tmp;
};
prototype["renderVisibilityCheckRow"] = function renderVisibilityCheckRow() {
  const obj = { label: null, value: null, onValueChange: null };
  const intl = util.intl;
  obj.label = intl.string(util.t.f7yOAX);
  obj.value = this.state.isVisible;
  obj.onValueChange = this.handleVisibilityChange;
  return colors(TableSwitchRow.TableSwitchRow, obj);
};
prototype["renderMetadataVisibilityCheckRow"] = function renderMetadataVisibilityCheckRow() {
  const self = this;
  value = PlatformsDefault.get(this.props.account.type);
  let hasMetadata;
  if (value != null) {
    hasMetadata = value.hasMetadata;
  }
  if (true !== hasMetadata) {
    return null;
  } else {
    ({ isMetadataVisible, isVisible } = self.state);
    const obj2 = { label: null, value: null, disabled: null, onValueChange: null };
    const intl = util.intl;
    obj2.label = intl.string(util.t.FYKGsL);
    obj2.value = isMetadataVisible;
    obj2.disabled = !isVisible;
    obj2.onValueChange = self.handleMetadataVisibilityChange;
    return colors(TableSwitchRow.TableSwitchRow, obj2);
  }
};
prototype["renderMetadata"] = function renderMetadata() {
  const self = this;
  let tmp = legacyClassComponentStyles(this.context);
  const account = this.props.account;
  if (account.revoked) {
    return null;
  } else {
    let metadata = account.metadata;
    if (metadata == null) {
      metadata = {};
    }
    let stringResult = dependencyMap;
    const createdAtDate = account(7690).getCreatedAtDate(metadata[MetadataFields.CREATED_AT], tmp2);
    const type = account.type;
    if (constants2.REDDIT === type) {
      let redditMetadataItems = tmp3(11963).generateRedditMetadataItems(metadata);
      const tmp3Result = tmp3(11963);
    } else if (constants2.STEAM === type) {
      redditMetadataItems = tmp3(11963).generateSteamMetadataItems(metadata);
      const tmp3Result7 = tmp3(11963);
    } else if (constants2.LETTERBOXD === type) {
      redditMetadataItems = tmp3(11963).generateLetterboxdMetadataItems(metadata);
      const tmp3Result8 = tmp3(11963);
    } else {
      if (constants2.BLUESKY !== type) {
        if (constants2.TWITTER !== type) {
          if (constants2.MASTODON !== type) {
            if (constants2.EBAY === type) {
              redditMetadataItems = tmp3(11963).generateEbayMetadataItems(metadata);
              const tmp3Result9 = tmp3(11963);
            } else if (constants2.PAYPAL === type) {
              redditMetadataItems = tmp3(11963).generatePaypalMetadataItems(metadata);
              const tmp3Result10 = tmp3(11963);
            } else {
              redditMetadataItems = [];
              if (constants2.TIKTOK === type) {
                redditMetadataItems = tmp3(11963).generateTikTokMetadataItems(metadata);
                const tmp3Result11 = tmp3(11963);
              }
            }
          }
        }
      }
      redditMetadataItems = tmp3(11963).generateTwitterMetadataItems(metadata);
      const tmp3Result12 = tmp3(11963);
    }
    if (null !== createdAtDate) {
      let obj = { variant: "body-xs/normal", color: "interactive-text-default", children: null };
      const intl = tmp3(1113).intl;
      const obj3 = { date: createdAtDate };
      obj.children = intl.format(tmp3(1113).t["9rfonh"], obj3);
      redditMetadataItems.push(closure_15(tmp3(5762).Text, obj, MetadataFields.CREATED_AT));
    }
    let intl2 = self.state.metadataRefreshing || self.state.metadataAlreadyRefreshed;
    function handleRefresh() {
      self.setState({ metadataRefreshing: true });
      ConnectedAccountsActionCreatorsDefault.refresh(account.type, account.id).finally(() => {
        const timerId = setTimeout(() => {
          state.setState({ metadataRefreshing: false, metadataAlreadyRefreshed: true });
        }, 2000);
      });
    }
    if (0 === redditMetadataItems.length) {
      value = self(7477).get(account.type);
      let hasMetadata;
      if (value != null) {
        hasMetadata = value.hasMetadata;
      }
      if (true !== hasMetadata) {
        return null;
      } else {
        const obj4 = { style: null, children: null };
        items = [,];
        ({ metadataContainer: arr3[0], metadataBannerContainer: arr3[1] } = tmp);
        obj4.style = items;
        const obj5 = { text: null, style: null };
        const intl4 = tmp3(1113).intl;
        obj5.text = intl4.string(tmp3(1113).t.y2b7CA);
        obj5.style = tmp.newBadge;
        const items1 = [closure_15(tmp3(1188).TextBadge, obj5), , , ,];
        const obj6 = { variant: "body-xs/normal", children: null };
        const intl5 = tmp3(1113).intl;
        obj6.children = intl5.string(tmp3(1113).t.eH16Gn);
        items1[1] = closure_15(tmp3(5762).Text, obj6);
        const obj7 = { style: tmp.rowDivider };
        items1[2] = closure_15(View, obj7);
        let obj8 = { style: tmp.addDetailsButton, children: null };
        let string = tmp3(5776).Button;
        const intl6 = tmp3(1113).intl;
        const string2 = intl6.string;
        let Button = tmp3(1113).t;
        if (self.state.metadataAlreadyRefreshed) {
          let string2Result = string2(Button.i4jeWR);
        } else {
          string2Result = string2(Button["LVh3/5"]);
        }
        const obj9 = { text: string2Result, size: "sm", onPress: handleRefresh, disabled: intl2 };
        obj8.children = closure_15(string, obj9);
        items1[3] = closure_15(View, obj8);
        const obj10 = { style: tmp.learnMoreButton, children: null };
        Button = tmp3(5776).Button;
        const obj11 = { text: null, variant: "secondary", size: "sm", onPress: null };
        intl2 = tmp3(1113).intl;
        string = intl2.string;
        stringResult = string(tmp3(1113).t["8O0mlf"]);
        obj11.text = stringResult;
        obj11.onPress = function onPress() {
          const obj = self(5950);
          return obj.openURL(self(2195).getArticleURL(constants.CONNECTION_DETAILS));
        };
        tmp = closure_15(Button, obj11);
        obj10.children = tmp;
        obj8 = closure_15(View, obj10);
        items1[4] = obj8;
        obj4.children = items1;
        closure_16(View, obj4);
      }
      const obj15 = self(7477);
    } else {
      if (self.state.metadataAlreadyRefreshed) {
        let tmp20Result = closure_15(tmp3(8818).CheckmarkLargeBoldIcon, { size: "sm" });
      } else {
        tmp20Result = closure_15(tmp3(13910).RefreshIcon, { size: "sm" });
      }
      const obj12 = {
        size: "sm",
        variant: "icon-only",
        icon: tmp20Result,
        accessibilityLabel: null,
        onPress: null,
        disabled: null,
      };
      const intl3 = tmp3(1113).intl;
      obj12.accessibilityLabel = intl3.string(tmp3(1113).t.wzzjk9);
      obj12.onPress = handleRefresh;
      obj12.disabled = intl2;
      const obj13 = { style: tmp.metadataContainer, children: null };
      const obj14 = { style: tmp.metadataItemsContainer, children: redditMetadataItems };
      const items2 = [closure_15(View, obj14)];
      const obj16 = { style: tmp.refreshButtonContainer, children: closure_15(tmp3(8100).IconButton, obj12) };
      items2[1] = closure_15(View, obj16);
      obj13.children = items2;
      return closure_16(View, obj13);
    }
    const obj2 = account(7690);
  }
};
prototype["renderFriendSyncCheckRow"] = function renderFriendSyncCheckRow() {
  let tmp2 = null;
  if (set.has(obj.get(this.props.account.type).type)) {
    const obj2 = { label: null, value: null, onValueChange: null };
    const intl = util.intl;
    obj2.label = intl.string(util.t["+KCMSi"]);
    obj2.value = this.state.friendSync;
    obj2.onValueChange = this.handleFriendSyncChange;
    tmp2 = colors(TableSwitchRow.TableSwitchRow, obj2);
  }
  return tmp2;
};
prototype["renderActivityCheckRow"] = function renderActivityCheckRow() {
  value = PlatformsDefault.get(this.props.account.type);
  let tmp3 = null;
  if (set2.has(value.type)) {
    const obj2 = { label: null, value: null, onValueChange: null };
    const intl = util.intl;
    const obj3 = { platform: value.name };
    obj2.label = intl.formatToPlainString(util.t["6u6J0q"], obj3);
    obj2.value = this.state.showActivity;
    obj2.onValueChange = this.handleShowActivityChange;
    tmp3 = colors(TableSwitchRow.TableSwitchRow, obj2);
  }
  return tmp3;
};
prototype["renderIntegrationsRow"] = function renderIntegrationsRow() {
  const tmp = legacyClassComponentStyles(this.context);
  const account = this.props.account;
  let tmp2 = null;
  if (account.integrations.length > 0) {
    tmp2 = null;
    if (!account.revoked) {
      const obj = { style: null, children: null };
      items = [,];
      ({ connectedAccountSection: arr[0], integrationsSection: arr[1] } = tmp);
      obj.style = items;
      const obj2 = {
        style: tmp.integrationCategoryLabel,
        variant: "body-sm/medium",
        color: "mobile-text-heading-primary",
        children: null,
      };
      const intl = util.intl;
      obj2.children = intl.string(util.t.fOe3fZ);
      const items1 = [colors(Text_Text.Text, obj2)];
      const integrations = account.integrations;
      items1[1] = integrations.map((integration) => closure_1_15(Integration, { integration }, integration.id));
      obj.children = items1;
      tmp2 = closure_1_16(View, obj);
    }
  }
  return tmp2;
};
prototype["render"] = function render() {
  const self = this;
  const tmp = legacyClassComponentStyles(this.context);
  const props = this.props;
  const account = props.account;
  value = PlatformsDefault.get(account.type);
  if (null != value.migrationData) {
    const intl = util.intl;
    const obj2 = { platformName: value.name };
    let name = intl.format(_modDef3731.Glhokn, obj2);
  } else {
    name = value.name;
  }
  const obj3 = {
    accessible: true,
    accessibilityLabel: value.name,
    style: tmp.platformIcon,
    size: native2.Icon.Sizes.LARGE,
    source: null,
    disableColor: true,
  };
  const obj4 = AvatarUtils;
  const icon = value.icon;
  obj3.source = obj4.makeSource(shared.isThemeDark(props.theme) ? icon.darkPNG : icon.lightPNG);
  const obj6 = {
    size: "sm",
    variant: "icon-only",
    icon: colors(XLargeBoldIcon.XLargeBoldIcon, { size: "sm" }),
    accessibilityLabel: null,
    onPress: null,
  };
  const intl2 = util.intl;
  obj6.accessibilityLabel = intl2.string(util.t["DT39A+"]);
  obj6.onPress = self.handleDisconnect;
  const tmp6Result = colors(native2.Icon, obj3);
  const result = self.renderIntegrationsRow();
  const result1 = self.renderFriendSyncCheckRow();
  const result2 = self.renderActivityCheckRow();
  const result3 = self.renderMetadataVisibilityCheckRow();
  const result4 = self.renderVisibilityCheckRow();
  const renderRevokedNoticeResult = self.renderRevokedNotice();
  const renderUpsellResult = self.renderUpsell();
  const tmp6Result2 = colors(IconButton.IconButton, obj6);
  const obj7 = { style: tmp.container, children: null };
  const obj8 = { style: tmp.connectedAccountItem, children: null };
  const obj9 = { style: tmp.connectedAccountHeader, children: null };
  const obj10 = {
    label: colors(Text_Text.Heading, { variant: "heading-sm/semibold", color: "text-strong", children: name }),
    subLabel: colors(Text_Text.Text, { variant: "body-sm/normal", color: "text-subtle", children: account.name }),
    icon: tmp6Result,
    trailing: tmp6Result2,
  };
  obj9.children = colors(TableRow.TableRow, obj10);
  items = [colors(View, obj9), ,];
  if (null == renderRevokedNoticeResult) {
    if (null == renderUpsellResult) {
      let tmp19Result = null;
    }
    const obj12 = { value: true, children: null };
    items[1] = tmp19Result;
    const obj13 = { children: null };
    const items1 = [result4, result3, result2, result1, result];
    obj13.children = items1;
    items[2] = closure_1_16(RowGroup, obj13);
    obj12.children = items;
    obj8.children = closure_1_16(TableRowGroupContext.TableRowGroupContext, obj12);
    obj7.children = colors(View, obj8);
    return colors(View, obj7);
  }
  const obj14 = { style: tmp.connectedAccountSection, children: null };
  const items2 = [renderRevokedNoticeResult, renderUpsellResult, self.renderMetadata()];
  obj14.children = items2;
  tmp19Result = closure_1_16(View, obj14);
  const obj11 = { variant: "body-sm/normal", color: "text-subtle", children: account.name };
  const renderMetadataResult = self.renderMetadata();
};
ConnectedAccount.contextType = fn(5302).ThemeContext;
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_settings/connections/native/ConnectedAccount.tsx");

export default ConnectedAccount;
export const readStyles = legacyClassComponentStyles;
