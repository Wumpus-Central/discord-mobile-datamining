// discord_app/modules/conjure/share/native/createConjureProjectLinkEmbed.tsx
import _mod17 from "../../../../../_runtime/metro/00017__.js";
import nativeDefault from "../../../../../discord_common/js/packages/tokens/native.tsx";
import util from "../../../../intl/index.native.tsx";
import _modDef4434 from "../../intl/ConjureUntranslated.messages.js";
import ConjureGuildExperiment from "../../experiments/ConjureGuildExperiment.tsx";
import getEmbedThemeColorsDefault from "../../../messages/native/renderer/row_data/embeds/getEmbedThemeColors.tsx";
import conjureDefaultAppIcon2 from "../../projects/conjureDefaultAppIcon.tsx";
import conjureProjectLinkCard2 from "conjureProjectLinkCard.tsx";
import conjureSharedProjectSurfaces from "../conjureSharedProjectSurfaces.tsx";
import conjureProjectLinkExpansion from "conjureProjectLinkExpansion.tsx";
import CodedLinksConstants from "../../../messages/native/renderer/row_data/embeds/coded_links/CodedLinksConstants.tsx";
import CodedLinksTypes from "../../../messages/native/renderer/row_data/embeds/coded_links/CodedLinksTypes.tsx";
import createStyles from "../../../../design/components/Styles/native/createStyles.tsx";
import size from "../../../../../_runtime/metro/00002__.js";

const processColor = _mod17.processColor;
const CodedLinkExtendedType = CodedLinksConstants.CodedLinkExtendedType;
let closure_5 = createStyles.createNativeStyleProperties({
  titleColor: nativeDefault.colors.TEXT_STRONG,
  bodyTextColor: nativeDefault.colors.TEXT_SUBTLE,
  headerColor: nativeDefault.colors.TEXT_MUTED,
  coverBackgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGHEST,
  tagBackgroundColor: nativeDefault.colors.BACKGROUND_MOD_SUBTLE,
  tagCoverBackgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH,
  tagTextColor: nativeDefault.colors.TEXT_DEFAULT,
});
const result = size.fileFinishedImporting("modules/conjure/share/native/createConjureProjectLinkEmbed.tsx");

export default function createConjureProjectLinkEmbed(applicationId, ticket, theme, channelId, id) {
  if (obj.hasConjureGuildWithoutExposure("createConjureProjectLinkEmbed")) {
    const conjureProjectLinkCard = conjureProjectLinkCard2.readConjureProjectLinkCard(applicationId, ticket, channelId);
    if (null == conjureProjectLinkCard) {
      return null;
    } else {
      let tmp9 = "no_access" === conjureProjectLinkCard.type;
      if (!tmp9) {
        tmp9 = "expired" === conjureProjectLinkCard.type;
      }
      const tmp12 = closure_5(theme);
      const obj2 = {};
      const merged = Object.assign(getEmbedThemeColorsDefault(theme).baseColors);
      const merged1 = Object.assign(tmp12);
      obj2.extendedType = CodedLinkExtendedType.CONJURE_PROJECT_EMBED;
      obj2.type = null;
      obj2.headerText = null;
      obj2.applicationId = applicationId;
      obj2.embedCanBeTapped = false;
      if (tmp9) {
        const intl5 = util.intl;
        if ("expired" === conjureProjectLinkCard.type) {
          let mQma36 = _modDef4434.wahvH2;
        } else {
          mQma36 = _modDef4434.mQma36;
        }
        const stringResult = intl5.string(mQma36);
        const obj3 = {};
        const merged2 = Object.assign(obj2);
        obj3.displayType = CodedLinksTypes.ConjureProjectEmbedDisplayType.NO_ACCESS;
        obj3.title = null;
        obj3.description = null;
        obj3.descriptionExpanded = false;
        obj3.creatorContent = null;
        obj3.creatorAvatarUrl = null;
        obj3.projectTypes = [];
        obj3.noticeText = stringResult;
        obj3.iconUrl = null;
        obj3.iconFallback = null;
        obj3.coverUrl = null;
        obj3.installLabel = null;
        obj3.remixLabel = null;
        obj3.accessibilityLabel = stringResult;
        return obj3;
      } else {
        const application = conjureProjectLinkCard.application;
        let iconURL = application.getIconURL(80);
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
        let tmp21 = null;
        if ("ready" === conjureProjectLinkCard.type) {
          tmp21 = conjureProjectLinkCard;
        }
        const obj4 = {};
        const merged3 = Object.assign(obj2);
        if (null != tmp21) {
          let INFO_ONLY = CodedLinksTypes.ConjureProjectEmbedDisplayType.READY;
        } else {
          INFO_ONLY = CodedLinksTypes.ConjureProjectEmbedDisplayType.INFO_ONLY;
        }
        obj4.displayType = INFO_ONLY;
        obj4.title = application.name;
        let tmp25 = null;
        if ("" !== str3) {
          tmp25 = str3;
        }
        obj4.description = tmp25;
        obj4.descriptionExpanded = conjureProjectLinkExpansion.isConjureProjectLinkDescriptionExpanded(
          id,
          applicationId,
        );
        let creatorName;
        if (tmp21 != null) {
          creatorName = tmp21.creatorName;
        }
        let formatToPartsResult = null;
        if (null != creatorName) {
          const intl = util.intl;
          const obj5 = { name: tmp21.creatorName, nameOnClick: null };
          const obj6 = {
            action: "bindUserMenu",
            userId: tmp21.ownerId,
            linkColor: tmp12.titleColor,
            roleColor: null,
            roleColors: null,
            shouldShowRoleDot: false,
            messageChannelId: channelId.channelId,
            fontId: null,
          };
          obj5.nameOnClick = obj6;
          formatToPartsResult = intl.formatToParts(_modDef4434.dMdop9, obj5);
        }
        obj4.creatorContent = formatToPartsResult;
        let creatorAvatarUrl;
        if (tmp21 != null) {
          creatorAvatarUrl = tmp21.creatorAvatarUrl;
        }
        if (creatorAvatarUrl == null) {
          creatorAvatarUrl = null;
        }
        obj4.creatorAvatarUrl = creatorAvatarUrl;
        let projectTypes;
        if (tmp21 != null) {
          projectTypes = tmp21.projectTypes;
        }
        if (projectTypes == null) {
          projectTypes = [];
        }
        obj4.projectTypes = projectTypes.map((type) => {
          const obj = { type, label: conjureSharedProjectSurfaces.conjureSharedProjectTypeLabel(type) };
          return obj;
        });
        let stringResult1 = null;
        if (null == tmp21) {
          const intl2 = util.intl;
          stringResult1 = intl2.string(_modDef4434["2DSRxV"]);
        }
        obj4.noticeText = stringResult1;
        obj4.iconUrl = iconURL;
        let tmp31 = null;
        if (null == iconURL) {
          ({ id, name } = application);
          const tmpResult4 = conjureDefaultAppIcon2;
          const conjureDefaultAppIcon = tmpResult4.getConjureDefaultAppIcon(id, name);
          ({ color, character } = conjureDefaultAppIcon);
          const internal = nativeDefault.internal;
          const conjureDefaultAppIconColors = tmpResult4.getConjureDefaultAppIconColors(
            color,
            internal.resolveSemanticColor(theme, nativeDefault.colors.BACKGROUND_BASE_LOWER),
          );
          const obj7 = { character, backgroundColor: null, foregroundColor: null };
          let tmp35 = processColor(conjureDefaultAppIconColors.backgroundColor);
          if (tmp35 == null) {
            tmp35 = null;
          }
          obj7.backgroundColor = tmp35;
          let tmp34Result = processColor(conjureDefaultAppIconColors.foregroundColor);
          if (tmp34Result == null) {
            tmp34Result = null;
          }
          obj7.foregroundColor = tmp34Result;
          tmp31 = obj7;
        }
        obj4.iconFallback = tmp31;
        let coverImageURL = application.getCoverImageURL(1024);
        if (coverImageURL == null) {
          coverImageURL = null;
        }
        obj4.coverUrl = coverImageURL;
        let canRemix;
        if (tmp21 != null) {
          canRemix = tmp21.canRemix;
        }
        let stringResult2 = null;
        if (true === canRemix) {
          const intl3 = util.intl;
          stringResult2 = intl3.string(_modDef4434.XWgAfc);
        }
        obj4.installLabel = stringResult2;
        let canMakeYourOwn;
        if (tmp21 != null) {
          canMakeYourOwn = tmp21.canMakeYourOwn;
        }
        let stringResult3 = null;
        if (true === canMakeYourOwn) {
          const intl4 = util.intl;
          stringResult3 = intl4.string(_modDef4434["wjP/aC"]);
        }
        obj4.remixLabel = stringResult3;
        obj4.accessibilityLabel = application.name;
        return obj4;
      }
    }
    const tmpResult = conjureProjectLinkCard2;
  } else {
    return null;
  }
  obj = ConjureGuildExperiment;
}
