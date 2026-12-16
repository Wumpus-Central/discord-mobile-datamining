// === Module 11102: keepLocalCopy ===

// Module 11102 (keepLocalCopy)
import NativeDocumentPicker from "NativeDocumentPicker" /* 11103 */;
import _mod11105 from "module_11105" /* 11105 */;
import _mod11106 from "module_11106" /* 11106 */;
import errorCodes from "errorCodes" /* 11107 */;
import _pickDirectory from "_pickDirectory" /* 11108 */;
import _pick from "_pick" /* 11109 */;
import _saveDocuments from "_saveDocuments" /* 11111 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 11112 */;


export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11105.keepLocalCopy;
export const types = _mod11106.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;