// === Module 11301: keepLocalCopy ===

// Module 11301 (keepLocalCopy)
import NativeDocumentPicker from "NativeDocumentPicker" /* 11302 */;
import _mod11304 from "module_11304" /* 11304 */;
import _mod11305 from "module_11305" /* 11305 */;
import errorCodes from "errorCodes" /* 11306 */;
import _pickDirectory from "_pickDirectory" /* 11307 */;
import _pick from "_pick" /* 11308 */;
import _saveDocuments from "_saveDocuments" /* 11310 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 11311 */;


export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11304.keepLocalCopy;
export const types = _mod11305.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;