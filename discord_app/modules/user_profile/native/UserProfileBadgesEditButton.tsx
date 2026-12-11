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
const ContentDismissActionType = fn(5084).ContentDismissActionType;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5238);
let obj2 = {
  content: { flexGrow: 1, flexShrink: 1, flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_4 },
  badge: { width: 32, height: 32 },
  overflowCount: { marginLeft: 2 },
};
let closure_10 = createStyles.createStyles(obj2);
const size = fn(2);
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileBadgesEditButton.tsx");

export default function UserProfileBadgesEditButton(disabled) {
  ({ badges, catalogBadges, ownsAnyBadge, autoOpen } = disabled);
  if (autoOpen === undefined) {
    autoOpen = false;
  }
  let flag = disabled.disabled;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = disabled.isUserProfileEditingRefresh;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let analyticsLocations;
  _slicedToArray = undefined;
  noop = undefined;
  let onPress;
  let field;
  closure_7 = undefined;
  let ref;
  let legacyIconUrlByBadgeId;
  let tmp = closure_10();
  importDefault = tmp;
  analyticsLocations = require("useAnalyticsLocations")().analyticsLocations;
  let length;
  if (catalogBadges != null) {
    length = catalogBadges.length;
  }
  if (length == null) {
    length = badges.length;
  }
  if (flag2) {
    items = [];
  } else {
    items = [tmp5(tmp3[10]).DismissibleContent.BADGES_USER_PROFILE_NEW_BADGE];
  }
  let tmp6 = _slicedToArray(
    autoOpen(analyticsLocations[9]).useSelectedDismissibleContent(items, { bypassAutoDismiss: true }),
    2,
  );
  _slicedToArray = tmp7;
  const tmp8 = tmp6[0] === autoOpen(analyticsLocations[10]).DismissibleContent.BADGES_USER_PROFILE_NEW_BADGE;
  noop = tmp8;
  const items1 = [analyticsLocations, tmp8, tmp6[1]];
  onPress = noop.useCallback(() => {
    const result = openCustomizeBadgesSheet.openCustomizeBadgesSheet({ analyticsLocations });
    if (closure_4) {
      closure_3(ContentDismissActionType.TAKE_ACTION);
    }
    const obj2 = { analyticsLocations };
  }, items1);
  const callback1 = noop.useCallback(() => {
    const result = autoOpen(analyticsLocations[12]).trackOwnBadgeDirectoryOpened("profile_settings");
    const obj = autoOpen(analyticsLocations[12]);
    const result1 = autoOpen(analyticsLocations[13]).openBadgeDirectoryScreen();
  }, []);
  field = field.useField("pendingCustomizeBadgesSheet");
  const tmp12 = require("useHasFinishedPresenting")();
  closure_7 = tmp12;
  const items2 = [field, tmp12, onPress];
  const effect = noop.useEffect(() => {
    if (field) {
      if (closure_7) {
        const _setTimeout = setTimeout;
        const timeout = setTimeout(() => {
          field.setState({ pendingCustomizeBadgesSheet: false });
          onPress();
        }, 300);
        return () => clearTimeout(closure_0);
      }
    }
  }, items2);
  ref = noop.useRef(false);
  const items3 = [autoOpen, onPress];
  const effect1 = noop.useEffect(() => {
    let tmp = autoOpen;
    if (autoOpen) {
      tmp = !ref.current;
    }
    if (tmp) {
      ref.current = true;
      callback();
    }
  }, items3);
  if (0 === length) {
    if (flag2) {
      const intl7 = tmp5(tmp3[15]).intl;
      const stringResult = intl7.string(tmp5(tmp3[15]).t.xfuQvv);
      let obj2 = { label: null, onPress: null, accessibilityValueText: null, disabled: null, children: null };
      const intl8 = tmp5(tmp3[15]).intl;
      obj2.label = intl8.string(tmp5(tmp3[15]).t.l6w3Vj);
      if (!ownsAnyBadge) {
        onPress = callback1;
      }
      obj2.onPress = onPress;
      obj2.accessibilityValueText = stringResult;
      obj2.disabled = flag;
      let obj3 = {
        variant: "body-md/medium",
        color: "input-placeholder-text-default",
        lineClamp: 1,
        children: stringResult,
      };
      obj2.children = ref(tmp5(tmp3[17]).Text, obj3);
      return ref(tmp2(tmp3[16]), obj2);
    } else {
      const obj4 = {
        label: null,
        labelTrailing: null,
        content: null,
        accessibilityValue: null,
        disabled: null,
        onPress: null,
      };
      const intl4 = tmp5(tmp3[15]).intl;
      obj4.label = intl4.string(tmp5(tmp3[15]).t.l6w3Vj);
      const obj5 = { showNewBadge: tmp8 };
      obj4.labelTrailing = ref(tmp5(tmp3[18]).UserProfileEditFormLabelBadges, obj5);
      const obj6 = { style: tmp.content, "aria-hidden": true, children: null };
      const obj7 = { variant: "body-sm/medium", color: "text-muted", children: null };
      const intl5 = tmp5(tmp3[15]).intl;
      obj7.children = intl5.string(tmp5(tmp3[15]).t.xfuQvv);
      obj6.children = ref(tmp5(tmp3[17]).Text, obj7);
      obj4.content = ref(onPress, obj6);
      const obj8 = { text: null };
      const intl6 = tmp5(tmp3[15]).intl;
      obj8.text = intl6.string(tmp5(tmp3[15]).t.xfuQvv);
      obj4.accessibilityValue = obj8;
      let tmp36 = !ownsAnyBadge;
      if (!ownsAnyBadge) {
        tmp36 = !tmp33;
      }
      obj4.disabled = tmp36;
      let tmp37 = onPress;
      if (!ownsAnyBadge) {
        tmp37 = callback1;
      }
      obj4.onPress = tmp37;
      return ref(tmp5(tmp3[18]).UserProfileEditFormButton, obj4);
    }
  } else {
    legacyIconUrlByBadgeId = tmp5(tmp3[19]).getLegacyIconUrlByBadgeId(badges);
    const substr = badges.slice(0, tmp5(tmp3[19]).MAX_DISPLAYED_PROFILE_BADGES);
    let substr1;
    if (catalogBadges != null) {
      substr1 = catalogBadges.slice(0, tmp5(tmp3[19]).MAX_DISPLAYED_PROFILE_BADGES);
    }
    if (substr1 == null) {
      substr1 = null;
    }
    const _Math = Math;
    const diff = length - Math.min(length, tmp5(tmp3[19]).MAX_DISPLAYED_PROFILE_BADGES);
    let mapped;
    if (substr1 != null) {
      mapped = substr1.map((name) => name.name);
    }
    if (mapped == null) {
      mapped = substr.map((description) => description.description);
    }
    const intl = tmp5(tmp3[15]).intl;
    const obj9 = { badge_names: mapped.join(", "), overflow_count: diff };
    const formatToPlainStringResult = intl.formatToPlainString(tmp5(tmp3[15]).t.AdyOTw, obj9);
    if (null != substr1) {
      let mapped1 = substr1.map((badge_id) => {
        value = closure_9.get(badge_id.badge_id);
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
    if (flag2) {
      const obj10 = { label: null, onPress: null, accessibilityValueText: null, disabled: null, children: null };
      const intl3 = tmp5(tmp3[15]).intl;
      obj10.label = intl3.string(tmp5(tmp3[15]).t.l6w3Vj);
      obj10.onPress = onPress;
      let tmp30;
      if (mapped.length > 0) {
        tmp30 = formatToPlainStringResult;
      }
      obj10.accessibilityValueText = tmp30;
      obj10.disabled = flag;
      const items4 = [mapped1];
      let tmp31 = diff > 0;
      if (tmp31) {
        const obj11 = { variant: "body-md/medium", children: null };
        const _HermesInternal2 = HermesInternal;
        obj11.children = "+" + diff;
        tmp31 = ref(tmp5(tmp3[17]).Text, obj11);
      }
      items4[1] = tmp31;
      obj10.children = items4;
      let tmp22Result1 = legacyIconUrlByBadgeId(tmp2(tmp3[16]), obj10);
      const tmp2Result2 = tmp2(tmp3[16]);
    } else {
      const obj12 = { label: null, labelTrailing: null, content: null, accessibilityValue: null, onPress: null };
      const intl2 = tmp5(tmp3[15]).intl;
      obj12.label = intl2.string(tmp5(tmp3[15]).t.l6w3Vj);
      const obj13 = { showNewBadge: tmp8 };
      obj12.labelTrailing = ref(tmp5(tmp3[18]).UserProfileEditFormLabelBadges, obj13);
      const obj14 = { style: tmp.content, "aria-hidden": true, children: null };
      const items5 = [mapped1];
      let tmp22Result = diff > 0;
      if (tmp22Result) {
        const obj15 = {
          variant: "body-md/normal",
          color: "mobile-text-heading-primary",
          style: tmp.overflowCount,
          children: null,
        };
        const _HermesInternal = HermesInternal;
        obj15.children = "+" + diff;
        tmp22Result = tmp22(tmp5(tmp3[17]).Text, obj15);
      }
      items5[1] = tmp22Result;
      obj14.children = items5;
      obj12.content = legacyIconUrlByBadgeId(onPress, obj14);
      let tmp26;
      if (mapped.length > 0) {
        const obj16 = { text: formatToPlainStringResult };
        tmp26 = obj16;
      }
      obj12.accessibilityValue = tmp26;
      obj12.onPress = onPress;
      tmp22Result1 = tmp22(tmp5(tmp3[18]).UserProfileEditFormButton, obj12);
    }
    return tmp22Result1;
  }
  let obj = autoOpen(analyticsLocations[9]);
}
