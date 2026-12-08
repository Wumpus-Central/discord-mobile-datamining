// discord_app/modules/game_profile/native/components/GameProfileDetails.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import Server from "../../../../flow/Server.tsx";
import DateUtilsAll from "../../../../utils/DateUtils.tsx";
import Text_Text from "../../../../design/components/Text/native/Text.tsx";
import LinkingDefault from "../../../../lib/native/Linking.tsx";
import SKUUtils from "../../../../utils/SKUUtils.tsx";
import noop from "../../../../../_runtime/metro/00019__.js";

require = fn;
function GameProfileWebsiteLink(action) {
  action = action.action;
  const trackAction = action.trackAction;
  const url = action.url;
  items = [trackAction, action, url];
  ({ icon, title } = action);
  return closure_8(closure_6, {
    accessibilityRole: "link",
    accessibilityLabel: title,
    onPress: noop.useCallback(() => {
      LinkingDefault.openURL(url);
      trackAction(action);
    }, items),
    hitSlop: trackAction(575).space.PX_4,
    children: icon,
  });
}
get_ActivityIndicator = fn(17);
({ View: hasOwnProperty, Pressable: closure_6 } = get_ActivityIndicator);
const IGDB_ATTRIBUTION_LINK = fn(8926).IGDB_ATTRIBUTION_LINK;
const jsxProd = fn(21);
({ jsx: closure_8, jsxs: closure_9 } = jsxProd);
let obj = {};
obj[fn(8747).PlatformType.DESKTOP] = fn(9523).ScreenIcon;
obj.mobile = fn(7287).MobilePhoneIcon;
obj[fn(8747).PlatformType.XBOX] = fn(9367).XboxNeutralIcon;
obj[fn(8747).PlatformType.PLAYSTATION] = fn(9525).PlaystationNeutralIcon;
obj[fn(8747).PlatformType.NINTENDO] = fn(9527).NintendoSwitchNeutralIcon;
obj[fn(8747).PlatformType.ROBLOX] = fn(9357).RobloxNeutralIcon;
const createStyles = fn(5189);
let obj3 = {
  container: { gap: nativeDefault.space.PX_8 },
  headerText: null,
  detailsContainer: null,
  detailsRow: null,
  detailsRowValue: null,
  detailsRowBottomBorder: null,
  platformsContainer: null,
  linksContainer: null,
};
let obj4 = { gap: nativeDefault.space.PX_8 };
obj3.headerText = { paddingHorizontal: nativeDefault.space.PX_8 };
let obj5 = { paddingHorizontal: nativeDefault.space.PX_8 };
obj3.detailsContainer = {
  borderRadius: nativeDefault.radii.lg,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
};
let obj6 = {
  borderRadius: nativeDefault.radii.lg,
  borderWidth: 1,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  overflow: "hidden",
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
};
obj3.detailsRow = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  padding: nativeDefault.space.PX_12,
};
let obj7 = {
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  padding: nativeDefault.space.PX_12,
};
obj3.detailsRowValue = { flexDirection: "column", flexShrink: 1, paddingLeft: nativeDefault.space.PX_32 };
let obj8 = { flexDirection: "column", flexShrink: 1, paddingLeft: nativeDefault.space.PX_32 };
obj3.detailsRowBottomBorder = { borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
let obj9 = { borderBottomWidth: 1, borderBottomColor: nativeDefault.colors.BORDER_SUBTLE };
obj3.platformsContainer = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
let obj10 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
obj3.linksContainer = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_12 };
let closure_11 = createStyles.createStyles(obj3);
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_profile/native/components/GameProfileDetails.tsx");

export default function GameProfileDetails(game) {
  game = game.game;
  const trackAction = game.trackAction;
  const hideLinks = game.hideLinks;
  const tmp = closure_11();
  dependencyMap = tmp;
  const gameProfileLinks = game(9529).useGameProfileLinks(game);
  const tmp5 = trackAction(9530)(game);
  const length = tmp5;
  items = [, , , , , ,];
  ({ linksContainer: arr[0], platformsContainer: arr[1] } = tmp);
  items[2] = game;
  items[3] = gameProfileLinks;
  items[4] = tmp5;
  items[5] = trackAction;
  items[6] = hideLinks;
  const memo = gameProfileLinks.useMemo(() => {
    if (null == game) {
      return [];
    } else {
      let joined;
      if (game != null) {
        const genres = game.genres;
        const mapped = genres.map(SKUUtils.getGenreText);
        joined = mapped.join(", ");
      }
      let tmp4 = null != joined;
      if (tmp4) {
        tmp4 = "" !== joined;
      }
      items = [];
      if (!tmp4) {
        let companyByRole;
        if (game != null) {
          companyByRole = game.getCompanyByRole(Server.GameCompanyRole.PUBLISHER);
        }
        const mapped1 = companyByRole.map((name) => name.name);
        const joined1 = mapped1.join(", ");
        let tmp19 = null != joined1;
        if (tmp19) {
          tmp19 = "" !== joined1;
        }
        if (!tmp19) {
          let companyByRole1;
          if (game != null) {
            companyByRole1 = game.getCompanyByRole(Server.GameCompanyRole.DEVELOPER);
          }
          const mapped2 = companyByRole1.map((name) => name.name);
          const joined2 = mapped2.join(", ");
          let tmp34 = null != joined2;
          if (tmp34) {
            tmp34 = "" !== joined2;
          }
          if (!tmp34) {
            let firstReleaseDate;
            if (game != null) {
              firstReleaseDate = game.firstReleaseDate;
            }
            let tmp46 = null != firstReleaseDate;
            if (tmp46) {
              tmp46 = "" !== firstReleaseDate;
            }
            if (tmp46) {
              const obj2 = { label: null, value: null };
              const intl7 = util.intl;
              obj2.label = intl7.string(util.t.H3mPDT);
              const _Date = Date;
              const date = new Date(firstReleaseDate);
              obj2.value = DateUtilsAll.dateFormat(date, "LL");
              items.push(obj2);
            }
            if (length.length <= 0) {
              const mapped3 = gameProfileLinks.map((item) =>
                trackAction(9531)(item, trackAction(575).colors.ICON_SUBTLE),
              );
              const found = mapped3.filter((item) => null != item);
              let tmp75 = !hideLinks;
              if (!hideLinks) {
                tmp75 = found.length > 0;
              }
              if (tmp75) {
                const obj3 = { label: null, value: null };
                const intl10 = util.intl;
                obj3.label = intl10.string(util.t["Oj3o1/"]);
                const obj4 = {
                  style: dependencyMap.linksContainer,
                  children: found.map((icon) => {
                    const url = icon.url;
                    return closure_2_8(
                      GameProfileWebsiteLink,
                      { icon: icon.icon, action: icon.action, title: icon.title, url, trackAction },
                      url,
                    );
                  }),
                };
                obj3.value = React5(hasOwnProperty, obj4);
                items.push(obj3);
              }
              if (items.length > 0) {
                const obj5 = { label: null, value: null };
                const intl11 = util.intl;
                obj5.label = intl11.string(util.t["BwQ+9e"]);
                const intl12 = util.intl;
                const obj6 = { igdbLink: IGDB_ATTRIBUTION_LINK };
                obj5.value = intl12.format(util.t.XPFZVl, obj6);
                items.push(obj5);
              }
              return items;
            } else {
              if (1 !== length.length) {
                const intl9 = util.intl;
                let stringResult = intl9.string(util.t.PNqxNe);
              } else {
                const intl8 = util.intl;
                stringResult = intl8.string(util.t["UxAag+"]);
              }
              const obj7 = { label: stringResult, value: null };
              const obj8 = {
                style: dependencyMap.platformsContainer,
                children: length.map((item) => {
                  obj = {
                    size: "md",
                    color: trackAction(575).colors.ICON_SUBTLE,
                    accessibilityLabel: game(9530).getGameProfilePlatformText(item),
                  };
                  return closure_1_8(closure_1_10[item], obj, item);
                }),
              };
              obj7.value = React5(hasOwnProperty, obj8);
              items.push(obj7);
            }
          } else {
            if (1 !== companyByRole1.length) {
              const intl6 = util.intl;
              let stringResult1 = intl6.string(util.t.KATEJB);
            } else {
              const intl5 = util.intl;
              stringResult1 = intl5.string(util.t.na3PT0);
            }
            const obj10 = { label: stringResult1, value: joined2 };
            items.push(obj10);
          }
        } else {
          if (1 !== companyByRole.length) {
            const intl4 = util.intl;
            let stringResult2 = intl4.string(util.t.Hc7Enk);
          } else {
            const intl3 = util.intl;
            stringResult2 = intl3.string(util.t["4Byy/G"]);
          }
          const obj11 = { label: stringResult2, value: joined1 };
          items.push(obj11);
        }
      } else {
        if (1 !== game.genres.length) {
          const intl2 = util.intl;
          let stringResult3 = intl2.string(util.t.pDgwYB);
        } else {
          const intl = util.intl;
          stringResult3 = intl.string(util.t.mjFKqn);
        }
        const obj12 = { label: stringResult3, value: joined };
        items.push(obj12);
      }
    }
  }, items);
  let tmp6 = null;
  if (0 !== memo.length) {
    let obj2 = { style: tmp.container, children: null };
    let obj3 = {
      variant: "heading-xs/semibold",
      color: "mobile-text-heading-primary",
      style: tmp.headerText,
      children: null,
    };
    let intl = tmp2(1113).intl;
    obj3.children = intl.string(tmp2(1113).t["7OjmmH"]);
    let items1 = [closure_8(tmp2(5711).Heading, obj3)];
    let obj4 = {
      style: tmp.detailsContainer,
      children: memo.map((children, index) => {
        items = [closure_3.detailsRow];
        let prop = null;
        if (memo.length > 1) {
          prop = null;
          if (index < arr2.length - 1) {
            prop = closure_3.detailsRowBottomBorder;
          }
        }
        obj = { style: items, children: null };
        items[1] = prop;
        const items1 = [
          React5(Text_Text.Text, {
            variant: "body-sm/medium",
            color: "text-subtle",
            lineClamp: 1,
            children: children.label,
          }),
        ];
        if (typeof children.value === "string") {
          const obj3 = {
            variant: "body-sm/normal",
            color: "text-subtle",
            lineClamp: 1,
            style: closure_3.detailsRowValue,
            children: children.value,
          };
          value = React5(Text_Text.Text, obj3);
        } else {
          value = children.value;
        }
        items1[1] = value;
        obj.children = items1;
        return React6(hasOwnProperty, obj, children.label);
      }),
    };
    items1[1] = closure_8(length, obj4);
    obj2.children = items1;
    tmp6 = closure_9(length, obj2);
  }
  return tmp6;
}
