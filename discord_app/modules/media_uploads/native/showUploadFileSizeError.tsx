// discord_app/modules/media_uploads/native/showUploadFileSizeError.tsx
import ConstantsIOS from "../../../ConstantsIOS.tsx";
import util from "../../../intl/index.native.tsx";
import PremiumTypeUtils from "../../../utils/PremiumTypeUtils.tsx";
import _modDef3036 from "../../premium/file_upload/Heron.messages.js";
import AppAnalyticsUtils from "../../app_analytics/AppAnalyticsUtils.tsx";
import AlertActionCreatorsDefault from "../../../actions/AlertActionCreators.tsx";
import FileSizeUtils from "../../../utils/FileSizeUtils.tsx";
import UploadUtils from "../../../utils/UploadUtils.tsx";
import NitroFileUploadExperiments from "../../premium/experiments/NitroFileUploadExperiments.tsx";
import utils_UploadUtils from "../../../utils/native/UploadUtils.tsx";
import AnalyticsLocationDefault from "../../app_analytics/AnalyticsLocation.tsx";
import logMessageSendFailure from "../../messages/logMessageSendFailure.tsx";
import buildFileSizeLimitEventProperties from "../buildFileSizeLimitEventProperties.tsx";
import getUploaderFileSizeMetrics from "../getUploaderFileSizeMetrics.tsx";
import FileUploadAlertType2 from "../FileUploadAlertType.tsx";
import PremiumUpsellUtilsDefault from "../../../utils/native/PremiumUpsellUtils.tsx";
import PremiumFeatureUtils from "../../../utils/PremiumFeatureUtils.tsx";
import UnsyncedUserSettingsStore from "../../user_settings/UnsyncedUserSettingsStore.tsx";
import UserStore from "../../../stores/UserStore.tsx";

require = fn;
const Constants = fn(1071);
({ AnalyticEvents: hasOwnProperty, AnalyticsSections: closure_6 } = Constants);
const FileUploadErrorTypes = fn(5332).FileUploadErrorTypes;
const PremiumConstants = fn(1393);
({ PremiumTypes: closure_8, PremiumUpsellTypes: closure_9 } = PremiumConstants);
const size = fn(2);
let result = size.fileFinishedImporting("modules/media_uploads/native/showUploadFileSizeError.tsx");

export default function showUploadFileSizeError(arg0) {
  ({ file, maxSize, analyticsLocations, errorReason } = arg0);
  items = undefined;
  let items1;
  ({ baseMaxSize, guildId, appEntryKey } = arg0);
  const currentUser = UserStore.getCurrentUser();
  const isPremiumExactlyResult = PremiumTypeUtils.isPremiumExactly(currentUser, TIER_2.TIER_2);
  if (null != file.items) {
    let attachmentMimeTypes = logMessageSendFailure.getAttachmentMimeTypes(file.items);
    const tmp2Result = logMessageSendFailure;
  } else {
    attachmentMimeTypes = [];
  }
  items = [];
  items1 = [];
  if (null != file.items) {
    const items2 = file.items;
    const item = items2.forEach((postCompressionSize) => {
      let num = postCompressionSize.postCompressionSize;
      if (num == null) {
        num = 0;
      }
      items.push(num);
      items1.push(postCompressionSize.preCompressionSize);
    });
  }
  const tmp2Result10 = AppAnalyticsUtils;
  const obj2 = {
    guildId,
    channelId: null,
    userIndividualFileSizeLimit: null,
    numAttachments: null,
    preCompressionFileSizes: null,
    preCompressionAggregateSize: null,
    postCompressionFileSizes: null,
    postCompressionAggregateSize: null,
    attachmentMimeTypes: null,
    errorType: null,
  };
  const tmp2Result11 = buildFileSizeLimitEventProperties;
  obj2.channelId = getUploaderFileSizeMetrics.getUploaderChannelId(file);
  obj2.userIndividualFileSizeLimit = baseMaxSize;
  obj2.numAttachments = file.attachmentsCount;
  obj2.preCompressionFileSizes = items1;
  obj2.preCompressionAggregateSize = file.totalPreCompressionSize;
  obj2.postCompressionFileSizes = items;
  obj2.postCompressionAggregateSize = file.totalPostCompressionSize;
  obj2.attachmentMimeTypes = attachmentMimeTypes;
  let ERROR_SOURCE_UNKNOWN = errorReason;
  if (errorReason == null) {
    ERROR_SOURCE_UNKNOWN = FileUploadErrorTypes.ERROR_SOURCE_UNKNOWN;
  }
  obj2.errorType = ERROR_SOURCE_UNKNOWN;
  tmp2Result10.trackWithMetadata(
    constants.FILE_SIZE_LIMIT_EXCEEDED,
    tmp2Result11.buildFileSizeLimitEventProperties(obj2),
  );
  let num = 0;
  if (!isPremiumExactlyResult) {
    let applyResult = maxSize;
    if (null != file.items) {
      applyResult = maxSize;
      if (errorReason !== FileUploadErrorTypes.ERROR_SOURCE_UNKNOWN) {
        const _Math = Math;
        if (errorReason === tmp10.POSTCOMPRESSION_INDIVIDUAL_FILE_TOO_LARGE) {
          items1 = items;
        }
        const items3 = [];
        HermesBuiltin.arraySpread(items1, 0);
        applyResult = HermesBuiltin.apply(items3, _Math);
      }
    }
    num = applyResult;
  }
  let tmp20 = isPremiumExactlyResult;
  if (!isPremiumExactlyResult) {
    tmp20 =
      num > NitroFileUploadExperiments.getNitroFileUploadLimitBytes({ location: "native.showUploadFileSizeError" });
    const tmp2Result13 = NitroFileUploadExperiments;
  }
  if (!tmp20) {
    tmp20 = tmp19;
  }
  if (!tmp20) {
    tmp20 = errorReason === FileUploadErrorTypes.ERROR_SOURCE_UNKNOWN;
  }
  const tmp2Result12 = getUploaderFileSizeMetrics;
  const FileUploadAlertType = FileUploadAlertType2.FileUploadAlertType;
  const obj3 = {
    alert_type: tmp20 ? FileUploadAlertType.OVER_MAX_SIZE : FileUploadAlertType.NITRO_UPSELL,
    num_attachments: file.attachmentsCount,
    total_attachment_size: file.currentSize,
    has_image: file.hasImage,
    has_video: file.hasVideo,
    is_premium: isPremiumExactlyResult,
    image_compression_quality: null,
    image_compression_setting_enabled: null,
  };
  const tmp2Result14 = AppAnalyticsUtils;
  obj3.image_compression_quality = utils_UploadUtils.getImageCompressionQuality();
  obj3.image_compression_setting_enabled = UnsyncedUserSettingsStore.dataSavingMode;
  tmp2Result14.trackWithMetadata(constants.FILE_UPLOAD_ALERT_VIEWED, obj3);
  if (tmp20) {
    if (errorReason === FileUploadErrorTypes.ERROR_SOURCE_UNKNOWN) {
      const intl2 = util.intl;
      let stringResult = intl2.string(util.t.B3vFdU);
      const intl3 = util.intl;
      let stringResult1 = intl3.string(util.t.zMEjJg);
    } else {
      const intl4 = util.intl;
      const stringResult2 = intl4.string(util.t["/tGlcj"]);
      if (tmp2Result16.hasEclairUploadLimit(currentUser, "native.showUploadFileSizeError")) {
        let fxEKdS = _modDef3036["pWVgH/"];
      } else {
        fxEKdS = util.t.fxEKdS;
      }
      const intl = util.intl;
      const formatToPlainString = intl.formatToPlainString;
      if (tmp19) {
        const obj4 = {
          maxSize: FileSizeUtils.formatSize(UploadUtils.MAX_TOTAL_ATTACHMENT_SIZE / FileSizeUtils.BYTE_IN_KB, {
            useKibibytes: true,
          }),
        };
        stringResult1 = formatToPlainString(util.t.tUOJdH, obj4);
        const tmp2Result17 = FileSizeUtils;
      } else {
        const obj5 = { maxSize: FileSizeUtils.formatSize(maxSize / FileSizeUtils.BYTE_IN_KB, { useKibibytes: true }) };
        stringResult1 = formatToPlainString(fxEKdS, obj5);
        const tmp2Result18 = FileSizeUtils;
      }
      stringResult = stringResult2;
      tmp2Result16 = PremiumFeatureUtils;
    }
    const obj6 = { title: stringResult, body: stringResult1 };
    AlertActionCreatorsDefault.show(obj6);
  } else {
    const obj7 = {
      initialUpsellKey: ConstantsIOS.UpsellTypes.UPLOAD,
      analyticsLocation: null,
      analyticsLocations: null,
      analyticsProperties: null,
      largestFileSize: null,
      appEntryKey: null,
    };
    const obj8 = { section: constants2.FILE_UPLOAD_POPOUT };
    obj7.analyticsLocation = obj8;
    const items4 = [];
    const obj11 = PremiumUpsellUtilsDefault;
    items4[HermesBuiltin.arraySpread(analyticsLocations, 0)] = AnalyticsLocationDefault.FILE_UPLOAD_POPOUT;
    obj7.analyticsLocations = items4;
    const obj9 = { type: constants3.UPLOAD_ERROR_UPSELL };
    obj7.analyticsProperties = obj9;
    obj7.largestFileSize = num;
    obj7.appEntryKey = appEntryKey;
    const result = obj11.handleShowUpsellAlert(obj7);
    const arraySpreadResult2 = HermesBuiltin.arraySpread(analyticsLocations, 0);
  }
  const tmp2Result15 = utils_UploadUtils;
}
