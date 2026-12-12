// discord_app/modules/messages/native/renderer/transformContentInventoryEntryMessageComponent.tsx
import _mod17 from "../../../../../_runtime/metro/00017__.js";
import DurationsDefault from "../../../../utils/Durations.tsx";
import util from "../../../../intl/index.native.tsx";
import utils_AvatarUtils from "../../../../utils/native/AvatarUtils.tsx";
import Constants from "../../../activities/Constants.tsx";
import ColorUtils from "../../../../utils/ColorUtils.tsx";
import NicknameUtilsDefault from "../../../../utils/NicknameUtils.tsx";
import _modDef6760 from "../../../../../_runtime/metro/06760__.js";
import ApplicationAssetUtils from "../../../../utils/ApplicationAssetUtils.tsx";
import _modDef7925 from "../../../../../_runtime/metro/07925__.js";
import _modDef8223 from "../../../../../_runtime/metro/08223__.js";
import _modDef8661 from "../../../../../_runtime/metro/08661__.js";
import ContentInventoryEntryType from "../../../../../discord_common/js/shared/shared-constants/ContentInventoryEntryType.tsx";
import useAvatarColor from "../../../avatar/useAvatarColor.tsx";
import useHeroColors from "../../../content_inventory/memberlist/useHeroColors.tsx";
import utils from "../../../content_inventory/utils.tsx";
import ContentInventoryTraitType from "../../../../../discord_common/js/shared/shared-constants/ContentInventoryTraitType.tsx";
import _modDef8707 from "../../../../../_runtime/metro/08707__.js";
import ContentInventoryListenedMediaType from "../../../../../discord_common/js/shared/shared-constants/ContentInventoryListenedMediaType.tsx";
import _modDef8709 from "../../../../../_runtime/metro/08709__.js";
import ApplicationStore from "../../../applications/ApplicationStore.tsx";
import LocaleStore from "../../../user_settings/LocaleStore.tsx";
import UserStore from "../../../../stores/UserStore.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const Image = _mod17.Image;
const ImageSizes = Constants.ImageSizes;
let items = [
  { r: 0, g: 0, b: 0, a: 1 },
  { r: 0, g: 0, b: 0, a: 1 },
];
const result = size.fileFinishedImporting(
  "modules/messages/native/renderer/transformContentInventoryEntryMessageComponent.tsx",
);

export function transformToRowGeneratedContentInventoryEntryComponent(component) {
  const contentInventoryEntry = component.component.contentInventoryEntry;
  const message = component.message;
  const content_type = contentInventoryEntry.content_type;
  if (ContentInventoryEntryType.ContentInventoryEntryType.PLAYED_GAME !== content_type) {
    if (ContentInventoryEntryType.ContentInventoryEntryType.TOP_GAME !== content_type) {
      if (ContentInventoryEntryType.ContentInventoryEntryType.WATCHED_MEDIA === content_type) {
        items = [,];
        ({ LARGE: arr8[0], LARGE: arr8[1] } = ImageSizes);
        const assetImage = ApplicationAssetUtils.getAssetImage(
          contentInventoryEntry.extra.application_id,
          contentInventoryEntry.extra.media_assets_large_image,
          items,
        );
        const application = ApplicationStore.getApplication(contentInventoryEntry.extra.application_id);
        let iconURL;
        if (application != null) {
          iconURL = application.getIconURL(ImageSizes.LARGE);
        }
        if (iconURL == null) {
          iconURL = Image.resolveAssetSource(_modDef8223).uri;
        }
        let tmp47 = assetImage;
        if (assetImage == null) {
          tmp47 = iconURL;
        }
        if (tmp47 === Image.resolveAssetSource(_modDef8223).uri) {
          let tmp49 = items;
        } else {
          if (tmpResult29.hasFetchedColors(tmp47)) {
            const heroColors = useHeroColors.getHeroColors(tmp47);
            ({ primaryColor: primaryColor4, secondaryColor: secondaryColor4 } = heroColors);
            const tmpResult30 = useHeroColors;
            const items1 = [ColorUtils.hexToRgba(primaryColor4)];
            const tmpResult31 = ColorUtils;
            items1[1] = ColorUtils.hexToRgba(secondaryColor4);
            tmp49 = items1;
            const tmpResult32 = ColorUtils;
          }
          tmpResult29 = useAvatarColor;
        }
        let tmp51;
        if (null != tmp49) {
          let str2 = contentInventoryEntry.extra.media_assets_large_text;
          if (str2 == null) {
            str2 = "";
          }
          const items2 = [];
          const match = /\w+ (\d+), \w+ (\d+)/.exec(str2);
          if (null != match) {
            const intl4 = util.intl;
            const obj2 = { seasonNum: match[1], episodeNum: match[2] };
            const formatToPlainStringResult = intl4.formatToPlainString(util.t.ijVm6y, obj2);
            let sum = formatToPlainStringResult;
            if (null != contentInventoryEntry.extra.media_title) {
              const _HermesInternal = HermesInternal;
              sum = formatToPlainStringResult + " \u00B7 " + contentInventoryEntry.extra.media_subtitle;
            }
            const obj3 = { text: sum };
            items2.push(obj3);
          }
          const obj4 = {
            imageUrl: tmp47,
            title: contentInventoryEntry.extra.media_title,
            subtitles: items2,
            gradientColors: tmp49,
            platformIconUrl: Image.resolveAssetSource(_modDef8707).uri,
          };
          tmp51 = obj4;
          const obj34 = /\w+ (\d+), \w+ (\d+)/;
        }
        let tmp20 = tmp51;
        const tmpResult = ApplicationAssetUtils;
      } else if (ContentInventoryEntryType.ContentInventoryEntryType.TOP_ARTIST === content_type) {
        const image_url = contentInventoryEntry.extra.media.image_url;
        let tmp32;
        if (null != image_url) {
          if (tmpResult33.hasFetchedColors(image_url)) {
            const heroColors1 = useHeroColors.getHeroColors(image_url);
            ({ primaryColor: primaryColor3, secondaryColor: secondaryColor3 } = heroColors1);
            const tmpResult34 = useHeroColors;
            const items3 = [ColorUtils.hexToRgba(primaryColor3)];
            const tmpResult35 = ColorUtils;
            items3[1] = ColorUtils.hexToRgba(secondaryColor3);
            const tmpResult36 = ColorUtils;
            const trait = utils.getTrait(
              contentInventoryEntry,
              ContentInventoryTraitType.ContentInventoryTraitType.AGGREGATE_COUNT,
            );
            let count;
            if (trait != null) {
              count = trait.count;
            }
            if (null != count) {
              const items4 = [];
              const intl = util.intl;
              const obj5 = { count };
              const obj6 = {
                badgeUrl: Image.resolveAssetSource(_modDef8661).uri,
                text: intl.formatToPlainString(util.t.HtifnG, obj5),
              };
              items4.push(obj6);
              const obj7 = {
                imageUrl: image_url,
                title: contentInventoryEntry.extra.artist.name,
                subtitles: items4,
                gradientColors: items3,
                platformIconUrl: Image.resolveAssetSource(_modDef8709).uri,
              };
              tmp32 = obj7;
              const formatToPlainStringResult1 = intl.formatToPlainString(util.t.HtifnG, obj5);
            }
            const tmpResult37 = utils;
          }
          tmpResult33 = useAvatarColor;
        }
        tmp20 = tmp32;
      } else if (ContentInventoryEntryType.ContentInventoryEntryType.LISTENED_SESSION === content_type) {
        const first = contentInventoryEntry.extra.entries[0];
        let media;
        if (first != null) {
          media = first.media;
        }
        if (null != media) {
          if ("" !== media.image_url) {
            let uri2 = media.image_url;
          } else {
            uri2 = Image.resolveAssetSource(_modDef8223).uri;
          }
          ({ title, media_type } = media);
          if (media_type === ContentInventoryListenedMediaType.ContentInventoryListenedMediaType.PODCAST) {
            let parent_title = media.parent_title;
          } else {
            const artists = media.artists;
            parent_title = undefined;
            if (artists != null) {
              const first1 = artists[0];
              if (first1 != null) {
                parent_title = first1.name;
              }
            }
            if (parent_title == null) {
              parent_title = title;
            }
          }
          if (uri2 === Image.resolveAssetSource(_modDef8223).uri) {
            let uri3 = items;
          } else {
            if (tmpResult38.hasFetchedColors(uri2)) {
              const heroColors2 = useHeroColors.getHeroColors(uri2);
              ({ primaryColor: primaryColor2, secondaryColor: secondaryColor2 } = heroColors2);
              const tmpResult39 = useHeroColors;
              const items5 = [ColorUtils.hexToRgba(primaryColor2)];
              const tmpResult40 = ColorUtils;
              items5[1] = ColorUtils.hexToRgba(secondaryColor2);
              uri3 = items5;
              const tmpResult41 = ColorUtils;
            }
            tmpResult38 = useAvatarColor;
          }
          if (null != uri3) {
            const obj8 = { imageUrl: uri2, title, subtitles: null, gradientColors: null, platformIconUrl: null };
            if ("" !== parent_title) {
              const obj9 = { text: parent_title };
              parent_title = [obj9];
              let items6 = parent_title;
            } else {
              items6 = [];
            }
            obj8.subtitles = items6;
            obj8.gradientColors = uri3;
            uri3 = Image.resolveAssetSource(_modDef8709).uri;
            obj8.platformIconUrl = uri3;
          }
        }
        tmp20 = tmp24;
      } else if (ContentInventoryEntryType.ContentInventoryEntryType.LAUNCHED_ACTIVITY === content_type) {
        const application1 = ApplicationStore.getApplication(contentInventoryEntry.extra.application_id);
        let tmp9;
        if (null != application1) {
          let uri = application1.getIconURL(ImageSizes.LARGE);
          if (uri == null) {
            uri = Image.resolveAssetSource(_modDef8223).uri;
          }
          if (uri === Image.resolveAssetSource(_modDef8223).uri) {
            let tmp7 = items;
          } else {
            if (tmpResult42.hasFetchedColors(uri)) {
              const heroColors3 = useHeroColors.getHeroColors(uri);
              ({ primaryColor, secondaryColor } = heroColors3);
              const tmpResult43 = useHeroColors;
              const items7 = [ColorUtils.hexToRgba(primaryColor)];
              const tmpResult44 = ColorUtils;
              items7[1] = ColorUtils.hexToRgba(secondaryColor);
              tmp7 = items7;
              const tmpResult45 = ColorUtils;
            }
            tmpResult42 = useAvatarColor;
          }
          if (null != tmp7) {
            const items8 = [];
            const obj10 = { badgeUrl: Image.resolveAssetSource(_modDef6760).uri };
            const timestamp = message.timestamp;
            const time = timestamp.getTime();
            const obj11 = {};
            const merged = Object.assign(obj10);
            obj11.text = utils.formatEntryTimestamp(contentInventoryEntry, LocaleStore.locale, time);
            const tmpResult47 = utils;
            const obj13 = { formatSet: utils.A11Y_FORMAT_SET };
            obj11.ariaDescription = tmpResult47.formatEntryTimestamp(
              contentInventoryEntry,
              LocaleStore.locale,
              time,
              obj13,
            );
            items8.push(obj11);
            const obj14 = {
              imageUrl: uri,
              title: contentInventoryEntry.extra.activity_name,
              subtitles: items8,
              gradientColors: tmp7,
            };
            tmp9 = obj14;
            const tmpResult46 = utils;
          }
        }
        tmp20 = tmp9;
      }
    }
    const user = UserStore.getUser(contentInventoryEntry.author_id);
    if (null != user) {
      const name = NicknameUtilsDefault.getName(undefined, undefined, user);
      const obj15 = {
        authorId: contentInventoryEntry.author_id,
        avatarUrl: null,
        userActionDescription: null,
        userClickable: null,
      };
      const ensureAvatarSourceResult = utils_AvatarUtils.ensureAvatarSource(user.getAvatarSource(null, undefined, 80));
      let uri1;
      if (ensureAvatarSourceResult != null) {
        uri1 = ensureAvatarSourceResult.uri;
      }
      obj15.avatarUrl = uri1;
      obj15.userActionDescription = name;
      const obj16 = { ariaDescription: name };
      obj15.userClickable = obj16;
      const tmpResult48 = utils_AvatarUtils;
    }
    if (null != tmp20) {
      if (null != tmp83) {
        const obj17 = { contentId: contentInventoryEntry.id };
        const merged1 = Object.assign(tmp20);
        const merged2 = Object.assign(tmp83);
        return obj17;
      }
    }
  }
  const application2 = ApplicationStore.getApplication(contentInventoryEntry.extra.application_id);
  let tmp56 = null;
  if (null != application2) {
    let game_name = application2.getIconURL(ImageSizes.LARGE);
    if (game_name == tmp56) {
      game_name = Image.resolveAssetSource(_modDef8223).uri;
    }
    if (game_name === Image.resolveAssetSource(_modDef8223).uri) {
      let tmp62 = items;
    } else {
      if (tmpResult49.hasFetchedColors(game_name)) {
        const heroColors4 = useHeroColors.getHeroColors(game_name);
        ({ primaryColor: primaryColor5, secondaryColor: secondaryColor5 } = heroColors4);
        const tmpResult50 = useHeroColors;
        const items9 = [ColorUtils.hexToRgba(primaryColor5)];
        const tmpResult51 = ColorUtils;
        items9[1] = ColorUtils.hexToRgba(secondaryColor5);
        tmp62 = items9;
        const tmpResult52 = ColorUtils;
      }
      tmpResult49 = useAvatarColor;
    }
    if (tmp56 != tmp62) {
      const items10 = [];
      if (tmpResult53.isEntryTopGame(contentInventoryEntry)) {
        const entryDuration = utils.getEntryDuration(contentInventoryEntry);
        tmp56 = tmp56 == entryDuration;
        if (!tmp56) {
          const _Math = Math;
          const rounded = Math.round(entryDuration / DurationsDefault.Seconds.HOUR);
          const intl2 = util.intl;
          const intl3 = util.intl;
          const obj18 = { hours: rounded };
          const _HermesInternal2 = HermesInternal;
          const obj19 = { badgeUrl: null, text: null };
          const combined =
            "" + intl2.string(util.t["/50eHi"]) + " - " + intl3.formatToPlainString(util.t.C0AxoR, obj18);
          obj19.badgeUrl = Image.resolveAssetSource(_modDef8661).uri;
          obj19.text = combined;
          items10.push(obj19);
          const stringResult = intl2.string(util.t["/50eHi"]);
        }
        const tmpResult54 = utils;
      } else {
        const obj20 = { badgeUrl: Image.resolveAssetSource(_modDef7925).uri };
        const timestamp2 = message.timestamp;
        const time1 = timestamp2.getTime();
        const obj21 = {};
        const merged3 = Object.assign(obj20);
        obj21.text = utils.formatEntryTimestamp(contentInventoryEntry, LocaleStore.locale, time1);
        const tmpResult56 = utils;
        const obj22 = { formatSet: utils.A11Y_FORMAT_SET };
        obj21.ariaDescription = tmpResult56.formatEntryTimestamp(
          contentInventoryEntry,
          LocaleStore.locale,
          time1,
          obj22,
        );
        items10.push(obj21);
        const tmpResult55 = utils;
      }
      const obj23 = { imageUrl: game_name, title: null, subtitles: null, gradientColors: null };
      game_name = contentInventoryEntry.extra.game_name;
      obj23.title = game_name;
      obj23.subtitles = items10;
      obj23.gradientColors = tmp62;
      tmpResult53 = utils;
    }
  }
  tmp20 = tmp57;
}
