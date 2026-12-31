// === Module 17363: AgeNoticeLazy ===

// Module 17363 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 17364 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 17365 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export const useShowAgeNoticePromoSheet = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;