// discord_app/modules/conjure/share/native/createConjureProjectLinkEmbed.tsx
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4499 from "../../intl/ConjureUntranslated.messages.js";
import ConjureGuildExperiment from "../../experiments/ConjureGuildExperiment.tsx";
import conjureDefaultAppIcon2 from "../../projects/conjureDefaultAppIcon.tsx";
import conjureProjectLinkCard2 from "conjureProjectLinkCard.tsx";
import conjureSharedProjectSurfaces from "../conjureSharedProjectSurfaces.tsx";
import conjureProjectLinkExpansion from "conjureProjectLinkExpansion.tsx";
import CodedLinksTypes from "../../../messages/native/renderer/row_data/embeds/coded_links/CodedLinksTypes.tsx";
import _objectWithoutProperties from "../../../../../_runtime/metro/00109__objectWithoutProperties.js";

require = fn;
let closure_3 = ["creatorColor"];
const processColor = fn(17).processColor;
const ThemeTypes = fn(1071).ThemeTypes;
const CodedLinkExtendedType = fn(13524).CodedLinkExtendedType;
let createStyles = fn(5398);
let closure_8 = createStyles.createNativeStyleProperties({
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  titleColor: nativeDefault.colors.TEXT_STRONG,
  creatorColor: nativeDefault.colors.TEXT_DEFAULT,
  bodyTextColor: nativeDefault.colors.TEXT_SUBTLE,
  headerColor: nativeDefault.colors.TEXT_MUTED,
  coverBackgroundColor: nativeDefault.colors.MOBILE_FLOATINGBAR_BACKGROUND_HIGHER,
  tagBackgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  tagCoverBackgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  tagTextColor: nativeDefault.colors.TEXT_DEFAULT,
});
createStyles = fn(5398);
let obj2 = {
  backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOW,
  borderColor: nativeDefault.colors.BORDER_SUBTLE,
  titleColor: nativeDefault.colors.TEXT_STRONG,
  creatorColor: nativeDefault.colors.TEXT_DEFAULT,
  bodyTextColor: nativeDefault.colors.TEXT_SUBTLE,
  headerColor: nativeDefault.colors.TEXT_MUTED,
  coverBackgroundColor: nativeDefault.colors.MOBILE_FLOATINGBAR_BACKGROUND_HIGHER,
  tagBackgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  tagCoverBackgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  tagTextColor: nativeDefault.colors.TEXT_DEFAULT,
};
let closure_9 = createStyles.createNativeStyleProperties({
  overlayTagBackgroundColor: nativeDefault.colors.BACKGROUND_SCRIM_LIGHTBOX,
  overlayTagTextColor: nativeDefault.colors.TEXT_SUBTLE,
});
const size = fn(2);
const result = size.fileFinishedImporting("modules/conjure/share/native/createConjureProjectLinkEmbed.tsx");

export default function createConjureProjectLinkEmbed(applicationId, ticket, theme, memo2, id) {
  if (obj.hasConjureGuildWithoutExposure("createConjureProjectLinkEmbed")) {
    const conjureProjectLinkCard = conjureProjectLinkCard2.readConjureProjectLinkCard(applicationId, ticket, memo2);
    if (null == conjureProjectLinkCard) {
      return null;
    } else {
      let tmp9 = "no_access" === conjureProjectLinkCard.type;
      if (!tmp9) {
        tmp9 = "expired" === conjureProjectLinkCard.type;
      }
      const tmp12 = closure_8(theme);
      const creatorColor = tmp12.creatorColor;
      const tmp15 = _objectWithoutProperties(tmp12, closure_3);
      const obj2 = {};
      const merged = Object.assign(closure_9(ThemeTypes.DARK));
      const merged1 = Object.assign(tmp15);
      obj2.extendedType = CodedLinkExtendedType.CONJURE_PROJECT_EMBED;
      obj2.type = null;
      obj2.headerText = null;
      obj2.applicationId = applicationId;
      obj2.embedCanBeTapped = false;
      obj2.remixLabel = null;
      if (tmp9) {
        const intl7 = util.intl;
        if ("expired" === conjureProjectLinkCard.type) {
          let mQma36 = _modDef4499.wahvH2;
        } else {
          mQma36 = _modDef4499.mQma36;
        }
        const stringResult = intl7.string(mQma36);
        const obj3 = {};
        const merged2 = Object.assign(obj2);
        obj3.displayType = CodedLinksTypes.ConjureProjectEmbedDisplayType.NO_ACCESS;
        obj3.title = null;
        obj3.description = null;
        obj3.descriptionExpanded = false;
        obj3.creatorLabel = null;
        obj3.creatorContent = null;
        obj3.creatorNameContent = null;
        obj3.originalCreatorContent = null;
        obj3.originalCreatorAvatarUrl = null;
        obj3.creatorAvatarUrl = null;
        obj3.projectTypes = [];
        obj3.noticeText = stringResult;
        obj3.iconUrl = null;
        obj3.iconFallback = null;
        obj3.coverUrl = null;
        obj3.installLabel = null;
        obj3.accessibilityLabel = stringResult;
        return obj3;
      } else {
        const application = conjureProjectLinkCard.application;
        let iconURL = application.getIconURL(96);
        if (iconURL == null) {
          iconURL = null;
        }
        let str3;
        if (application.description != null) {
          str3 = str2.trim();
        }
        if (str3 == null) {
          str3 = "";
        }
        let tmp25 = null;
        if ("ready" === conjureProjectLinkCard.type) {
          tmp25 = conjureProjectLinkCard;
        }
        let primaryType;
        if (tmp25 != null) {
          primaryType = tmp25.primaryType;
        }
        items = [];
        if (null != primaryType) {
          const obj4 = {
            type: tmp25.primaryType,
            label: conjureSharedProjectSurfaces.conjureSharedProjectTypeLabel(tmp25.primaryType),
          };
          items.push(obj4);
          const tmpResult4 = conjureSharedProjectSurfaces;
        }
        let isPersonal;
        if (tmp25 != null) {
          isPersonal = tmp25.isPersonal;
        }
        if (true === isPersonal) {
          const obj5 = { type: "personal", label: null };
          const intl = util.intl;
          obj5.label = intl.string(_modDef4499.KxFFKT);
          items.push(obj5);
        }
        let creator;
        if (tmp25 != null) {
          creator = tmp25.creator;
        }
        const obj6 = {};
        const merged3 = Object.assign(obj2);
        if (null != tmp25) {
          let INFO_ONLY = CodedLinksTypes.ConjureProjectEmbedDisplayType.READY;
        } else {
          INFO_ONLY = CodedLinksTypes.ConjureProjectEmbedDisplayType.INFO_ONLY;
        }
        obj6.displayType = INFO_ONLY;
        obj6.title = application.name;
        let tmp36 = null;
        if ("" !== str3) {
          tmp36 = str3;
        }
        obj6.description = tmp36;
        obj6.descriptionExpanded = conjureProjectLinkExpansion.isConjureProjectLinkDescriptionExpanded(
          id,
          applicationId,
        );
        let creator1;
        if (tmp25 != null) {
          creator1 = tmp25.creator;
        }
        if (null == creator1) {
          obj6.creatorLabel = null;
          let creator2;
          if (tmp25 != null) {
            creator2 = tmp25.creator;
          }
          let formatToPartsResult = null;
          if (null != creator2) {
            const intl3 = util.intl;
            const tmp46 = _modDef4499;
            const obj7 = { name: tmp25.creator.name, nameOnClick: null };
            const obj8 = {};
            const merged4 = Object.assign(tmp25.creator.onClick);
            let titleColor = tmp25.creator.onClick.linkColor;
            if (titleColor == null) {
              titleColor = tmp15.titleColor;
            }
            obj8.linkColor = titleColor;
            obj7.nameOnClick = obj8;
            formatToPartsResult = intl3.formatToParts(tmp32 ? tmp46.MSfQaw : tmp46.dMdop9, obj7);
            const tmp47 = tmp32 ? tmp46.MSfQaw : tmp46.dMdop9;
          }
          obj6.creatorContent = formatToPartsResult;
          let creator3;
          if (tmp25 != null) {
            creator3 = tmp25.creator;
          }
          let tmp51 = null;
          if (null != creator3) {
            const obj9 = { type: "link", content: null, target: null };
            const obj10 = { type: "text", content: tmp25.creator.name };
            const items1 = [obj10];
            obj9.content = items1;
            const obj11 = {};
            const merged5 = Object.assign(tmp25.creator.onClick);
            let linkColor = tmp25.creator.onClick.linkColor;
            if (linkColor == null) {
              linkColor = creatorColor;
            }
            obj11.linkColor = linkColor;
            obj11.medium = null == tmp25.creator.onClick.fontId;
            obj9.target = obj11;
            const items2 = [obj9];
            tmp51 = items2;
          }
          obj6.creatorNameContent = tmp51;
          let creator4;
          if (tmp25 != null) {
            creator4 = tmp25.creator;
          }
          let formatToPartsResult1 = null;
          if (null != creator4) {
            formatToPartsResult1 = null;
            if (null != tmp25.originalCreator) {
              const intl4 = util.intl;
              const obj12 = { name: tmp25.originalCreator.name, nameOnClick: null };
              const obj13 = {};
              const merged6 = Object.assign(tmp25.originalCreator.onClick);
              let linkColor2 = tmp25.originalCreator.onClick.linkColor;
              if (linkColor2 == null) {
                linkColor2 = creatorColor;
              }
              obj13.linkColor = linkColor2;
              obj13.medium = null == tmp25.originalCreator.onClick.fontId;
              obj12.nameOnClick = obj13;
              formatToPartsResult1 = intl4.formatToParts(_modDef4499.UxtZ8A, obj12);
            }
          }
          obj6.originalCreatorContent = formatToPartsResult1;
          let tmp59 = null;
          if (tmp32) {
            let prop;
            if (tmp25 != null) {
              prop = tmp25.originalCreatorAvatarUrl;
            }
            if (prop == null) {
              prop = null;
            }
            tmp59 = prop;
          }
          obj6.originalCreatorAvatarUrl = tmp59;
          let creatorAvatarUrl;
          if (tmp25 != null) {
            creatorAvatarUrl = tmp25.creatorAvatarUrl;
          }
          if (creatorAvatarUrl == null) {
            creatorAvatarUrl = null;
          }
          obj6.creatorAvatarUrl = creatorAvatarUrl;
          obj6.projectTypes = items;
          let stringResult1 = null;
          if (null == tmp25) {
            const intl5 = util.intl;
            stringResult1 = intl5.string(_modDef4499["2DSRxV"]);
          }
          obj6.noticeText = stringResult1;
          obj6.iconUrl = iconURL;
          let tmp64 = null;
          if (null == iconURL) {
            ({ id, name } = application);
            const tmpResult6 = conjureDefaultAppIcon2;
            const conjureDefaultAppIcon = tmpResult6.getConjureDefaultAppIcon(id, name);
            ({ color, character } = conjureDefaultAppIcon);
            const internal = nativeDefault.internal;
            const conjureDefaultAppIconColors = tmpResult6.getConjureDefaultAppIconColors(
              color,
              internal.resolveSemanticColor(theme, nativeDefault.colors.BACKGROUND_BASE_LOWER),
            );
            const obj14 = { character, backgroundColor: null, foregroundColor: null };
            let tmp69 = processColor(conjureDefaultAppIconColors.backgroundColor);
            if (tmp69 == null) {
              tmp69 = null;
            }
            obj14.backgroundColor = tmp69;
            let tmp68Result = processColor(conjureDefaultAppIconColors.foregroundColor);
            if (tmp68Result == null) {
              tmp68Result = null;
            }
            obj14.foregroundColor = tmp68Result;
            tmp64 = obj14;
          }
          obj6.iconFallback = tmp64;
          let coverImageURL = application.getCoverImageURL(1024);
          if (coverImageURL == null) {
            coverImageURL = null;
          }
          obj6.coverUrl = coverImageURL;
          let canRemix;
          if (tmp25 != null) {
            canRemix = tmp25.canRemix;
          }
          let stringResult2 = null;
          if (true === canRemix) {
            const intl6 = util.intl;
            stringResult2 = intl6.string(_modDef4499.XWgAfc);
          }
          obj6.installLabel = stringResult2;
          obj6.accessibilityLabel = application.name;
          return obj6;
        } else {
          const intl2 = util.intl;
          const tmp41 = _modDef4499;
          intl2.string(tmp32 ? tmp41.ex1Y03 : tmp41.RfW4Z7);
        }
        const tmpResult5 = conjureProjectLinkExpansion;
      }
    }
    const tmpResult = conjureProjectLinkCard2;
  } else {
    return null;
  }
  obj = ConjureGuildExperiment;
}
