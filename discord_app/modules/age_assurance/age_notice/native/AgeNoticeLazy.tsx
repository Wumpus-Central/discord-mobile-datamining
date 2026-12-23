// === Module 17212: AgeNoticeLazy ===

// Module 17212 (AgeNoticeLazy)
import AgeNoticeVisibility from "AgeNoticeVisibility" /* 17213 */;
import useShowAgeNoticePromoSheet from "useShowAgeNoticePromoSheet" /* 17214 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/age_assurance/age_notice/native/AgeNoticeLazy.tsx");

export const useShouldShowAgeNotice = AgeNoticeVisibility.useShouldShowAgeNotice;
export const useIsAgeNoticeEligible = useShowAgeNoticePromoSheet.useIsAgeNoticeEligible;
export const useShowAgeNoticePromoSheet = useShowAgeNoticePromoSheet.useShowAgeNoticePromoSheet;