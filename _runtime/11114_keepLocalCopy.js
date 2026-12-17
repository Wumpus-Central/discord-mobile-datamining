// === Module 11114: keepLocalCopy ===

// Module 11114 (keepLocalCopy)
import NativeDocumentPicker from "NativeDocumentPicker" /* 11115 */;
import _mod11117 from "module_11117" /* 11117 */;
import _mod11118 from "module_11118" /* 11118 */;
import errorCodes from "errorCodes" /* 11119 */;
import _pickDirectory from "_pickDirectory" /* 11120 */;
import _pick from "_pick" /* 11121 */;
import _saveDocuments from "_saveDocuments" /* 11123 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 11124 */;


export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11117.keepLocalCopy;
export const types = _mod11118.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;