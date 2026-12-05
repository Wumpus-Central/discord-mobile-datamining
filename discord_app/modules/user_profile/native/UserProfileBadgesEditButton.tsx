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
const ContentDismissActionType = fn(5032).ContentDismissActionType;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const createStyles = fn(5186);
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
  length = undefined;
  if (catalogBadges != null) {
    length = catalogBadges.length;
  }
  if (length == null) {
    length = badges.length;
  }
  autoOpen(analyticsLocations[9]);
  if (length <= 0) {
    if (!ownsAnyBadge) {
      items = [];
    }
    const tmp9 = _slicedToArray(tmp7(items, { bypassAutoDismiss: true }), 2);
    _slicedToArray = tmp10;
    const tmp11 = tmp9[0] === tmp5(tmp3[10]).DismissibleContent.BADGES_USER_PROFILE_NEW_BADGE;
    noop = tmp11;
    const items1 = [analyticsLocations, tmp11, tmp9[1]];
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
    const tmp17 = require("useHasFinishedPresenting")();
    closure_7 = tmp17;
    const items2 = [field, tmp17, onPress];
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
      let obj2 = {
        label: null,
        labelTrailing: null,
        content: null,
        accessibilityValue: null,
        disabled: null,
        onPress: null,
      };
      const intl3 = tmp5(tmp3[16]).intl;
      obj2.label = intl3.string(tmp5(tmp3[16]).t.l6w3Vj);
      let obj3 = { showNewBadge: tmp11 };
      obj2.labelTrailing = ref(tmp5(tmp3[15]).UserProfileEditFormLabelBadges, obj3);
      const obj4 = { style: tmp.content, "aria-hidden": true, children: null };
      const obj5 = { variant: "body-sm/medium", color: "text-muted", children: null };
      const intl4 = tmp5(tmp3[16]).intl;
      obj5.children = intl4.string(tmp5(tmp3[16]).t.xfuQvv);
      obj4.children = ref(tmp5(tmp3[17]).Text, obj5);
      obj2.content = ref(onPress, obj4);
      const obj6 = { text: null };
      const intl5 = tmp5(tmp3[16]).intl;
      obj6.text = intl5.string(tmp5(tmp3[16]).t.xfuQvv);
      obj2.accessibilityValue = obj6;
      let tmp34 = !ownsAnyBadge;
      if (!ownsAnyBadge) {
        tmp34 = !tmp31;
      }
      obj2.disabled = tmp34;
      if (!ownsAnyBadge) {
        onPress = callback1;
      }
      obj2.onPress = onPress;
      return ref(tmp5(tmp3[15]).UserProfileEditFormButton, obj2);
    } else {
      legacyIconUrlByBadgeId = tmp5(tmp3[18]).getLegacyIconUrlByBadgeId(badges);
      const substr = badges.slice(0, tmp5(tmp3[18]).MAX_DISPLAYED_PROFILE_BADGES);
      let substr1;
      if (catalogBadges != null) {
        substr1 = catalogBadges.slice(0, tmp5(tmp3[18]).MAX_DISPLAYED_PROFILE_BADGES);
      }
      if (substr1 == null) {
        substr1 = null;
      }
      const _Math = Math;
      const diff = length - Math.min(length, tmp5(tmp3[18]).MAX_DISPLAYED_PROFILE_BADGES);
      let mapped;
      if (substr1 != null) {
        mapped = substr1.map((name) => name.name);
      }
      if (mapped == null) {
        mapped = substr.map((description) => description.description);
      }
      const intl = tmp5(tmp3[16]).intl;
      let obj = { badge_names: mapped.join(", "), overflow_count: diff };
      const tmp5Result = tmp5(tmp3[18]);
      const obj7 = { label: null, labelTrailing: null, content: null, accessibilityValue: null, onPress: null };
      const intl2 = tmp5(tmp3[16]).intl;
      obj7.label = intl2.string(tmp5(tmp3[16]).t.l6w3Vj);
      const obj8 = { showNewBadge: tmp11 };
      obj7.labelTrailing = ref(tmp5(tmp3[15]).UserProfileEditFormLabelBadges, obj8);
      const obj9 = { style: tmp.content, "aria-hidden": true, children: null };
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
      const items4 = [mapped1];
      let tmp25Result = diff > 0;
      if (tmp25Result) {
        const obj10 = {
          variant: "body-md/normal",
          color: "mobile-text-heading-primary",
          style: tmp.overflowCount,
          children: null,
        };
        const _HermesInternal = HermesInternal;
        obj10.children = "+" + diff;
        tmp25Result = tmp25(tmp5(tmp3[17]).Text, obj10);
      }
      items4[1] = tmp25Result;
      obj9.children = items4;
      obj7.content = legacyIconUrlByBadgeId(onPress, obj9);
      let tmp30;
      if (mapped.length > 0) {
        const obj11 = { text: formatToPlainStringResult };
        tmp30 = obj11;
      }
      obj7.accessibilityValue = tmp30;
      obj7.onPress = onPress;
      return ref(tmp5(tmp3[15]).UserProfileEditFormButton, obj7);
    }
  }
  const items5 = [autoOpen(analyticsLocations[10]).DismissibleContent.BADGES_USER_PROFILE_NEW_BADGE];
  items = items5;
}
