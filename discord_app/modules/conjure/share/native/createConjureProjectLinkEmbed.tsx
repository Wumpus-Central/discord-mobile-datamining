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
const CodedLinkExtendedType = fn(13434).CodedLinkExtendedType;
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
        const intl6 = util.intl;
        if ("expired" === conjureProjectLinkCard.type) {
          let mQma36 = _modDef4499.wahvH2;
        } else {
          mQma36 = _modDef4499.mQma36;
        }
        const stringResult = intl6.string(mQma36);
        const obj3 = {};
        const merged2 = Object.assign(obj2);
        obj3.displayType = CodedLinksTypes.ConjureProjectEmbedDisplayType.NO_ACCESS;
        obj3.title = null;
        obj3.description = null;
        obj3.descriptionExpanded = false;
        obj3.creatorLabel = null;
        obj3.creatorContent = null;
        obj3.creatorNameContent = null;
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
        const obj6 = {};
        const merged3 = Object.assign(obj2);
        if (null != tmp25) {
          let INFO_ONLY = CodedLinksTypes.ConjureProjectEmbedDisplayType.READY;
        } else {
          INFO_ONLY = CodedLinksTypes.ConjureProjectEmbedDisplayType.INFO_ONLY;
        }
        obj6.displayType = INFO_ONLY;
        obj6.title = application.name;
        let tmp34 = null;
        if ("" !== str3) {
          tmp34 = str3;
        }
        obj6.description = tmp34;
        obj6.descriptionExpanded = conjureProjectLinkExpansion.isConjureProjectLinkDescriptionExpanded(
          id,
          applicationId,
        );
        let creator;
        if (tmp25 != null) {
          creator = tmp25.creator;
        }
        let stringResult1 = null;
        if (null != creator) {
          const intl2 = util.intl;
          stringResult1 = intl2.string(_modDef4499.RfW4Z7);
        }
        obj6.creatorLabel = stringResult1;
        let creator1;
        if (tmp25 != null) {
          creator1 = tmp25.creator;
        }
        let formatToPartsResult = null;
        if (null != creator1) {
          const intl3 = util.intl;
          const obj7 = { name: tmp25.creator.name, nameOnClick: null };
          const obj8 = {};
          const merged4 = Object.assign(tmp25.creator.onClick);
          let titleColor = tmp25.creator.onClick.linkColor;
          if (titleColor == null) {
            titleColor = tmp15.titleColor;
          }
          obj8.linkColor = titleColor;
          obj7.nameOnClick = obj8;
          formatToPartsResult = intl3.formatToParts(_modDef4499.dMdop9, obj7);
        }
        obj6.creatorContent = formatToPartsResult;
        let creator2;
        if (tmp25 != null) {
          creator2 = tmp25.creator;
        }
        let tmp45 = null;
        if (null != creator2) {
          const obj9 = { type: "link", content: null, target: null };
          const obj10 = { type: "text", content: tmp25.creator.name };
          const items1 = [obj10];
          obj9.content = items1;
          const obj11 = {};
          const merged5 = Object.assign(tmp25.creator.onClick);
          let creatorColor = tmp25.creator.onClick.linkColor;
          if (creatorColor == null) {
            creatorColor = tmp12.creatorColor;
          }
          obj11.linkColor = creatorColor;
          obj11.medium = null == tmp25.creator.onClick.fontId;
          obj9.target = obj11;
          const items2 = [obj9];
          tmp45 = items2;
        }
        obj6.creatorNameContent = tmp45;
        let creatorAvatarUrl;
        if (tmp25 != null) {
          creatorAvatarUrl = tmp25.creatorAvatarUrl;
        }
        if (creatorAvatarUrl == null) {
          creatorAvatarUrl = null;
        }
        obj6.creatorAvatarUrl = creatorAvatarUrl;
        obj6.projectTypes = items;
        let stringResult2 = null;
        if (null == tmp25) {
          const intl4 = util.intl;
          stringResult2 = intl4.string(_modDef4499["2DSRxV"]);
        }
        obj6.noticeText = stringResult2;
        obj6.iconUrl = iconURL;
        let tmp51 = null;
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
          const obj12 = { character, backgroundColor: null, foregroundColor: null };
          let tmp56 = processColor(conjureDefaultAppIconColors.backgroundColor);
          if (tmp56 == null) {
            tmp56 = null;
          }
          obj12.backgroundColor = tmp56;
          let tmp55Result = processColor(conjureDefaultAppIconColors.foregroundColor);
          if (tmp55Result == null) {
            tmp55Result = null;
          }
          obj12.foregroundColor = tmp55Result;
          tmp51 = obj12;
        }
        obj6.iconFallback = tmp51;
        let coverImageURL = application.getCoverImageURL(1024);
        if (coverImageURL == null) {
          coverImageURL = null;
        }
        obj6.coverUrl = coverImageURL;
        let canRemix;
        if (tmp25 != null) {
          canRemix = tmp25.canRemix;
        }
        let stringResult3 = null;
        if (true === canRemix) {
          const intl5 = util.intl;
          stringResult3 = intl5.string(_modDef4499.XWgAfc);
        }
        obj6.installLabel = stringResult3;
        obj6.accessibilityLabel = application.name;
        return obj6;
      }
    }
    const tmpResult = conjureProjectLinkCard2;
  } else {
    return null;
  }
  obj = ConjureGuildExperiment;
}
