// === Module 14020: ForumDisplaySettingsActionSheet ===

// Module 14020 (ForumDisplaySettingsActionSheet)
import Tracking from "Tracking" /* 8376 */;
import _slicedToArray from "module_32" /* 32 */;
import noop from "module_19" /* 19 */;
import ChannelStore from "ChannelStore" /* 5179 */;

require = fn;
const ForumChannelStore = fn(12694);
({ useForumChannelStoreApi: closure_6, useForumChannelStore: metroImportDefault } = ForumChannelStore);
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
const size = fn(2);
let result = size.fileFinishedImporting("modules/forums/native/ForumDisplaySettingsActionSheet.tsx");

export default function ForumDisplaySettingsActionSheet(channelId) {
  channelId = channelId.channelId;
  let sortOrder;
  closure_5 = undefined;
  c6 = undefined;
  c7 = undefined;
  c8 = undefined;
  c9 = undefined;
  c10 = undefined;
  c11 = undefined;
  let ref;
  let ref1;
  let ref2;
  items = [closure_5];
  const stateFromStores = channelId(sortOrder[9]).useStateFromStores(items, () => ChannelStore.getChannel(channelId));
  const tmp3 = c7(channelId);
  sortOrder = tmp3.sortOrder;
  const layoutType = tmp3.layoutType;
  const tagSetting = tmp3.tagSetting;
  noop = c6();
  let isGameInvitesChannelResult;
  if (stateFromStores != null) {
    isGameInvitesChannelResult = stateFromStores.isGameInvitesChannel();
  }
  closure_5 = !isGameInvitesChannelResult;
  let obj = channelId(sortOrder[9]);
  [c6, c7] = layoutType(noop.useState(sortOrder), 2);
  const tmp5 = layoutType(noop.useState(sortOrder), 2);
  [c8, c9] = layoutType(noop.useState(layoutType), 2);
  const tmp6 = layoutType(noop.useState(layoutType), 2);
  [c10, c11] = layoutType(noop.useState(tagSetting), 2);
  ref = noop.useRef(null);
  ref1 = noop.useRef(null);
  ref2 = noop.useRef(null);
  const tmp7 = layoutType(noop.useState(tagSetting), 2);
  const unmountEffect = channelId(sortOrder[10]).useUnmountEffect(() => {
    if (null != stateFromStores) {
      if (sortOrder !== sortOrder) {
        const obj5 = { guildId: null, channelId: null, sortOrder: null };
        ({ guild_id: obj2.guildId, id: obj2.channelId } = stateFromStores);
        obj5.sortOrder = sortOrder;
        const result = Tracking.trackForumSortOrderUpdated(obj5);
      }
      if (closure_5) {
        if (layoutType !== forumLayout) {
          const obj6 = { guildId: null, channelId: null, forumLayout: null };
          ({ guild_id: obj4.guildId, id: obj4.channelId } = stateFromStores);
          obj6.forumLayout = forumLayout;
          const result1 = Tracking.trackForumLayoutUpdated(obj6);
        }
        state = closure_4.getState();
        state.setLayoutType(channelId, forumLayout);
      }
      const state1 = closure_4.getState();
      state1.setSortOrder(channelId, sortOrder);
      state2 = closure_4.getState();
      state2.setTagSetting(channelId, c10);
    }
  });
  [][0] = stateFromStores;
  if (null == stateFromStores) {
    return null;
  } else {
    let tmp13 = null != stateFromStores.availableTags;
    if (tmp13) {
      tmp13 = stateFromStores.availableTags.length > 0;
    }
    const obj2 = { scrollable: true, header: null, children: null };
    let obj3 = { title: null, leading: null };
    const intl = tmp(tmp2[5]).intl;
    obj3.title = intl.string(tmp(tmp2[5]).t.xyYt8A);
    const obj4 = { onPress: tmp12, label: null };
    const intl2 = tmp(tmp2[5]).intl;
    obj4.label = intl2.string(tmp(tmp2[5]).t.yBZMsQ);
    obj3.leading = c8(tmp(tmp2[14]).ActionSheetHeaderPressableText, obj4);
    obj2.header = c8(tmp(tmp2[13]).BottomSheetTitleHeader, obj3);
    let obj5 = { direction: "vertical", spacing: stateFromStores(tmp2[17]).space.PX_16, children: null };
    let obj6 = {
      groupRef: ref,
      hasIcons: false,
      defaultValue: sortOrder,
      onChange: function handleSortOrderChange(arg0) {
          _undefined(arg0);
        },
      title: null,
      accessibilityLabel: null,
      children: null
    };
    const intl3 = tmp(tmp2[5]).intl;
    obj6.title = intl3.string(tmp(tmp2[5]).t.f8wNDl);
    const intl4 = tmp(tmp2[5]).intl;
    obj6.accessibilityLabel = intl4.string(tmp(tmp2[5]).t.f8wNDl);
    const obj7 = { label: null, value: null };
    const intl5 = tmp(tmp2[5]).intl;
    obj7.label = intl5.string(tmp(tmp2[5]).t.jOPmcI);
    obj7.value = tmp(tmp2[6]).ThreadSortOrder.LATEST_ACTIVITY;
    const items1 = [obj7, ];
    const obj8 = { label: null, value: null };
    const intl6 = tmp(tmp2[5]).intl;
    obj8.label = intl6.string(tmp(tmp2[5]).t.UIltXd);
    obj8.value = tmp(tmp2[6]).ThreadSortOrder.CREATION_DATE;
    items1[1] = obj8;
    obj6.children = items1.map((label) => {
      value = label.value;
      return _undefined2(channelId(sortOrder[19]).TableRadioRow, { label: label.label, value }, value);
    });
    const items2 = [c8(tmp(tmp2[18]).TableRadioGroup, obj6), , ];
    let tmp14Result = null;
    if (stateFromStores.isForumChannel()) {
      tmp14Result = null;
      if (!isGameInvitesChannelResult) {
        const obj9 = {
          groupRef: ref1,
          hasIcons: false,
          defaultValue: layoutType,
          onChange: function handleLayoutTypeChange(arg0) {
                  _undefined3(arg0);
                },
          title: null,
          accessibilityLabel: null,
          children: null
        };
        const intl7 = tmp(tmp2[5]).intl;
        obj9.title = intl7.string(tmp(tmp2[5]).t.mFMDSq);
        const intl8 = tmp(tmp2[5]).intl;
        obj9.accessibilityLabel = intl8.string(tmp(tmp2[5]).t.mFMDSq);
        const obj10 = { label: null, value: null };
        const intl9 = tmp(tmp2[5]).intl;
        obj10.label = intl9.string(tmp(tmp2[5]).t["NJFr+g"]);
        obj10.value = tmp(tmp2[7]).ForumLayout.LIST;
        const items3 = [obj10, ];
        const obj11 = { label: null, value: null };
        const intl10 = tmp(tmp2[5]).intl;
        obj11.label = intl10.string(tmp(tmp2[5]).t.wKeggb);
        obj11.value = tmp(tmp2[7]).ForumLayout.GRID;
        items3[1] = obj11;
        obj9.children = items3.map((label) => {
          value = label.value;
          return _undefined2(channelId(sortOrder[19]).TableRadioRow, { label: label.label, value }, value);
        });
        tmp14Result = tmp14(tmp(tmp2[18]).TableRadioGroup, obj9);
      }
    }
    items2[1] = tmp14Result;
    let tmp14Result2 = null;
    if (tmp13) {
      const obj12 = {
        groupRef: ref2,
        hasIcons: false,
        defaultValue: tagSetting,
        onChange: function handleTagSettingChange(arg0) {
              _undefined4(arg0);
            },
        title: null,
        accessibilityLabel: null,
        children: null
      };
      const intl11 = tmp(tmp2[5]).intl;
      obj12.title = intl11.string(tmp(tmp2[5]).t.Paxaug);
      const intl12 = tmp(tmp2[5]).intl;
      obj12.accessibilityLabel = intl12.string(tmp(tmp2[5]).t.f8wNDl);
      const obj13 = { label: null, value: null };
      const intl13 = tmp(tmp2[5]).intl;
      obj13.label = intl13.string(tmp(tmp2[5]).t.rQ0ctQ);
      obj13.value = tmp(tmp2[8]).ThreadSearchTagSetting.MATCH_SOME;
      const items4 = [obj13, ];
      const obj14 = { label: null, value: null };
      const intl14 = tmp(tmp2[5]).intl;
      obj14.label = intl14.string(tmp(tmp2[5]).t.FCXUu0);
      obj14.value = tmp(tmp2[8]).ThreadSearchTagSetting.MATCH_ALL;
      items4[1] = obj14;
      obj12.children = items4.map((label) => {
        value = label.value;
        return _undefined2(channelId(sortOrder[19]).TableRadioRow, { label: label.label, value }, value);
      });
      tmp14Result2 = tmp14(tmp(tmp2[18]).TableRadioGroup, obj12);
    }
    const obj15 = { children: null };
    items2[2] = tmp14Result2;
    obj5.children = items2;
    obj15.children = c9(tmp(tmp2[16]).Stack, obj5);
    obj2.children = c8(tmp(tmp2[15]).BottomSheetScrollView, obj15);
    return c8(tmp(tmp2[12]).ActionSheet, obj2);
  }
  const tmpResult = channelId(sortOrder[10]);
};