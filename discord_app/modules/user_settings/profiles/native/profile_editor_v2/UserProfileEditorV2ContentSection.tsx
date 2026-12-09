// discord_app/modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2ContentSection.tsx
import nativeDefault from "../../../../../../discord_common/js/packages/tokens/native.tsx";
import UserProfileEditorV2ContentTabPages from "UserProfileEditorV2ContentTabPages.tsx";
import _slicedToArray from "../../../../../../_runtime/metro/00032__.js";
import noop from "../../../../../../_runtime/metro/00019__.js";

require = fn;
function ContentTabPage(arg0) {
  ({ tab, scrollViewRef, editingDisabled } = arg0);
  const tmp = closure_7();
  return (
    <View style={closure_7().page}>
      {jsx(UserProfileEditorV2ContentTabPages.CONTENT_TAB_PAGES[tab].Page, { scrollViewRef, editingDisabled })}
    </View>
  );
}
const View = fn(17).View;
const jsx = fn(21).jsx;
const createStyles = fn(5204);
let obj2 = { tabsAnchor: { marginTop: nativeDefault.space.PX_12 }, page: null };
let obj3 = { marginTop: nativeDefault.space.PX_12 };
obj2.page = {
  paddingHorizontal: fn(7679).PROFILE_SIDE_PADDING,
  paddingTop: nativeDefault.space.PX_24,
  gap: nativeDefault.space.PX_16,
};
let closure_7 = createStyles.createStyles(obj2);
const size = fn(2);
const result = size.fileFinishedImporting(
  "modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2ContentSection.tsx",
);

export default function UserProfileEditorV2ContentSection(tab) {
  tab = tab.tab;
  const editingDisabled = tab.editingDisabled;
  const scrollViewRef = tab.scrollViewRef;
  ({ scrollPosition, tabsAnchorRef, measureTabsY, tabsTranslateY, handleTabsBarLayout } = tab);
  const tmp = closure_7();
  let tmp2 = scrollViewRef;
  const userProfileEditorV2Route = tab(scrollViewRef[8]).useUserProfileEditorV2Route();
  const availableTabs = userProfileEditorV2Route.availableTabs;
  const navigate = userProfileEditorV2Route.navigate;
  let obj = tab(scrollViewRef[8]);
  items = [availableTabs, navigate, tab];
  const items1 = [availableTabs, scrollViewRef, editingDisabled];
  const callback = navigate.useCallback((arg0) => {
    let tmp2 = null != tmp;
    if (tmp2) {
      tmp2 = tmp !== tab;
    }
    if (tmp2) {
      const obj = { section: "content", tab: tmp };
      navigate(obj);
    }
  }, items);
  const memo = navigate.useMemo(
    () =>
      availableTabs.map((id) => {
        const obj = {
          id,
          label: tab(scrollViewRef[7]).CONTENT_TAB_PAGES[id].renderLabel(),
          page: <ContentTabPage tab={id} scrollViewRef={scrollViewRef} editingDisabled={editingDisabled} />,
        };
        return obj;
      }),
    items1,
  );
  const first = availableTabs(availableTabs, 1)[0];
  if (1 === availableTabs.length) {
    if (null != first) {
      const obj3 = { tab: first, scrollViewRef, editingDisabled };
      let tmp9 = <ContentTabPage tab={first} scrollViewRef={scrollViewRef} editingDisabled={editingDisabled} />;
    }
    return tmp9;
  }
  const obj4 = { ref: tabsAnchorRef, style: tmp.tabsAnchor, onLayout: measureTabsY, children: null };
  const obj5 = {
    items: memo,
    initialIndex: null,
    onPageChange: null,
    hasCustomProfileTheme: null,
    scrollPosition: null,
    scrollViewRef: null,
    stickyTranslateY: null,
    onStickyTabsLayout: null,
  };
  const obj2 = tab(scrollViewRef[9]);
  obj5.initialIndex = Math.max(availableTabs.indexOf(tab), 0);
  obj5.onPageChange = callback;
  obj5.hasCustomProfileTheme = null != obj2.useThemeContext().primaryColor;
  obj5.scrollPosition = scrollPosition;
  obj5.scrollViewRef = scrollViewRef;
  obj5.stickyTranslateY = tabsTranslateY;
  obj5.onStickyTabsLayout = handleTabsBarLayout;
  obj4.children = jsx(
    editingDisabled(tmp2[10]),
    {
      items: memo,
      initialIndex: null,
      onPageChange: null,
      hasCustomProfileTheme: null,
      scrollPosition: null,
      scrollViewRef: null,
      stickyTranslateY: null,
      onStickyTabsLayout: null,
    },
    availableTabs.join(","),
  );
  tmp9 = (
    <View ref={tabsAnchorRef} style={tmp.tabsAnchor} onLayout={measureTabsY}>
      {null}
    </View>
  );
  const tmp8 = editingDisabled(tmp2[10]);
}
