// discord_app/modules/user_profile/native/UserProfileBadgesEditButton.tsx
import nativeDefault from "../../../../discord_common/js/packages/tokens/native.tsx";
import FastImageDefault from "../../../components_native/common/FastImage.tsx";
import BadgeUtils from "../../badges/BadgeUtils.tsx";
import BadgeCatalogIconDefault from "../../badges/native/BadgeCatalogIcon.tsx";
import openCustomizeBadgesSheet from "../../badges/native/openCustomizeBadgesSheet.tsx";
import _slicedToArray from "../../../../_runtime/metro/00032__.js";
import noop from "../../../../_runtime/metro/00019__.js";
import ProfileCustomizationNavigationStore from "../../profile_customization/ProfileCustomizationNavigationStore.tsx";

const require = globalThis.__r;

require = fn;
const View = fn(17).View;
const ContentDismissActionType = fn(5000).ContentDismissActionType;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5154);
let obj2 = {
  content: { flexGrow: 1, flexShrink: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 },
  badge: { width: 32, height: 32 },
  overflowCount: { marginLeft: 2 },
};
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileBadgesEditButton.tsx");

export default function UserProfileBadgesEditButton(arg0) {
  ({ badges, catalogBadges, ownsAnyBadge, autoOpen } = arg0);
  if (autoOpen === undefined) {
    autoOpen = false;
  }
  let isBadgeManagementEnabled;
  noop = undefined;
  closure_5 = undefined;
  let onPress;
  let field;
  closure_8 = undefined;
  let ref;
  let legacyIconUrlByBadgeId;
  let tmp = legacyIconUrlByBadgeId();
  importDefault = tmp;
  isBadgeManagementEnabled = autoOpen(isBadgeManagementEnabled[8]).useIsBadgeManagementEnabled({
    location: "UserProfileBadgesEditButton",
  });
  const analyticsLocations = require("useAnalyticsLocations")().analyticsLocations;
  length = undefined;
  if (catalogBadges != null) {
    length = catalogBadges.length;
  }
  if (length == null) {
    length = badges.length;
  }
  let obj = autoOpen(isBadgeManagementEnabled[8]);
  const tmp5 = importDefault;
  if (!isBadgeManagementEnabled) {
    items = [];
  } else {
    const items1 = [tmp2(tmp3[11]).DismissibleContent.BADGES_USER_PROFILE_NEW_BADGE];
    items = items1;
  }
  const tmp7 = analyticsLocations(
    autoOpen(isBadgeManagementEnabled[10]).useSelectedDismissibleContent(items, { bypassAutoDismiss: true }),
    2,
  );
  noop = tmp8;
  const tmp9 = tmp7[0] === autoOpen(isBadgeManagementEnabled[11]).DismissibleContent.BADGES_USER_PROFILE_NEW_BADGE;
  closure_5 = tmp9;
  const items2 = [analyticsLocations, tmp9, tmp7[1]];
  onPress = noop.useCallback(() => {
    const result = openCustomizeBadgesSheet.openCustomizeBadgesSheet({ analyticsLocations });
    if (closure_5) {
      closure_4(ContentDismissActionType.TAKE_ACTION);
    }
    const obj2 = { analyticsLocations };
  }, items2);
  const callback1 = noop.useCallback(() => {
    const result = autoOpen(isBadgeManagementEnabled[13]).trackOwnBadgeDirectoryOpened("profile_settings");
    const obj = autoOpen(isBadgeManagementEnabled[13]);
    const result1 = autoOpen(isBadgeManagementEnabled[14]).openBadgeDirectoryScreen();
  }, []);
  field = onPress.useField("pendingCustomizeBadgesSheet");
  const tmp13 = tmp5(isBadgeManagementEnabled[15])();
  closure_8 = tmp13;
  const items3 = [field, tmp13, isBadgeManagementEnabled, onPress];
  const effect = noop.useEffect(() => {
    if (field) {
      if (closure_8) {
        const _setTimeout = setTimeout;
        const timeout = setTimeout(() => {
          callback.setState({ pendingCustomizeBadgesSheet: false });
          if (isBadgeManagementEnabled) {
            onPress();
          }
        }, 300);
        return () => clearTimeout(closure_0);
      }
    }
  }, items3);
  ref = noop.useRef(false);
  const items4 = [autoOpen, isBadgeManagementEnabled, onPress];
  const effect1 = noop.useEffect(() => {
    let tmp = autoOpen;
    if (autoOpen) {
      tmp = isBadgeManagementEnabled;
    }
    if (tmp) {
      tmp = !ref.current;
    }
    if (tmp) {
      ref.current = true;
      callback();
    }
  }, items4);
  if (isBadgeManagementEnabled) {
    if (0 === length) {
      let obj2 = {
        label: null,
        labelTrailing: null,
        content: null,
        accessibilityValue: null,
        disabled: null,
        onPress: null,
      };
      const intl3 = tmp2(tmp3[17]).intl;
      obj2.label = intl3.string(tmp2(tmp3[17]).t.l6w3Vj);
      let obj3 = { showNewBadge: tmp9 };
      obj2.labelTrailing = closure_8(tmp2(tmp3[16]).UserProfileEditFormLabelBadges, obj3);
      const obj4 = { style: tmp.content, "aria-hidden": true, children: null };
      const obj5 = { variant: "body-sm/medium", color: "text-muted", children: null };
      const intl4 = tmp2(tmp3[17]).intl;
      obj5.children = intl4.string(tmp2(tmp3[17]).t.xfuQvv);
      obj4.children = closure_8(tmp2(tmp3[18]).Text, obj5);
      obj2.content = closure_8(closure_5, obj4);
      const obj6 = { text: null };
      const intl5 = tmp2(tmp3[17]).intl;
      obj6.text = intl5.string(tmp2(tmp3[17]).t.xfuQvv);
      obj2.accessibilityValue = obj6;
      let tmp30 = !ownsAnyBadge;
      if (!ownsAnyBadge) {
        tmp30 = !tmp27;
      }
      obj2.disabled = tmp30;
      if (!ownsAnyBadge) {
        onPress = callback1;
      }
      obj2.onPress = onPress;
      return closure_8(tmp2(tmp3[16]).UserProfileEditFormButton, obj2);
    } else {
      legacyIconUrlByBadgeId = tmp2(tmp3[19]).getLegacyIconUrlByBadgeId(badges);
      const substr = badges.slice(0, tmp2(tmp3[19]).MAX_DISPLAYED_PROFILE_BADGES);
      let substr1;
      if (catalogBadges != null) {
        substr1 = catalogBadges.slice(0, tmp2(tmp3[19]).MAX_DISPLAYED_PROFILE_BADGES);
      }
      if (substr1 == null) {
        substr1 = null;
      }
      const _Math = Math;
      const diff = length - Math.min(length, tmp2(tmp3[19]).MAX_DISPLAYED_PROFILE_BADGES);
      let mapped;
      if (substr1 != null) {
        mapped = substr1.map((name) => name.name);
      }
      if (mapped == null) {
        mapped = substr.map((description) => description.description);
      }
      const intl = tmp2(tmp3[17]).intl;
      const obj7 = { badge_names: mapped.join(", "), overflow_count: diff };
      const tmp2Result2 = tmp2(tmp3[19]);
      const obj8 = { label: null, labelTrailing: null, content: null, accessibilityValue: null, onPress: null };
      const intl2 = tmp2(tmp3[17]).intl;
      obj8.label = intl2.string(tmp2(tmp3[17]).t.l6w3Vj);
      const obj9 = { showNewBadge: tmp9 };
      obj8.labelTrailing = closure_8(tmp2(tmp3[16]).UserProfileEditFormLabelBadges, obj9);
      const obj10 = { style: tmp.content, "aria-hidden": true, children: null };
      if (null != substr1) {
        let mapped1 = substr1.map((badge_id) => {
          value = closure_10.get(badge_id.badge_id);
          if (null != value) {
            const obj2 = { style: closure_1.badge, source: null };
            const obj3 = { uri: value };
            obj2.source = obj3;
            let tmp6 = React5(FastImageDefault, obj2, badge_id.badge_id);
          } else {
            const obj = { badge: badge_id, size: 32, style: closure_1.badge };
            tmp6 = React5(BadgeCatalogIconDefault, obj, badge_id.badge_id);
          }
          return tmp6;
        });
      } else {
        mapped1 = substr.map((id) => {
          const obj = { style: closure_1.badge, source: null };
          const obj2 = { uri: null };
          const tmp = FastImageDefault;
          obj2.uri = BadgeUtils.getProfileBadgeIconUrl(id);
          obj.source = obj2;
          return React5(tmp, obj, id.id);
        });
      }
      const items5 = [mapped1];
      let tmp21Result = diff > 0;
      if (tmp21Result) {
        const obj11 = {
          variant: "body-md/normal",
          color: "mobile-text-heading-primary",
          style: tmp.overflowCount,
          children: null,
        };
        const _HermesInternal = HermesInternal;
        obj11.children = "+" + diff;
        tmp21Result = tmp21(tmp2(tmp3[18]).Text, obj11);
      }
      items5[1] = tmp21Result;
      obj10.children = items5;
      obj8.content = ref(closure_5, obj10);
      let tmp26;
      if (mapped.length > 0) {
        const obj12 = { text: formatToPlainStringResult };
        tmp26 = obj12;
      }
      obj8.accessibilityValue = tmp26;
      obj8.onPress = onPress;
      return closure_8(tmp2(tmp3[16]).UserProfileEditFormButton, obj8);
    }
  } else {
    return null;
  }
  const tmp2Result = autoOpen(isBadgeManagementEnabled[10]);
}
