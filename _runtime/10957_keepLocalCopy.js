// === Module 10957: keepLocalCopy ===

// Module 10957 (keepLocalCopy)
import NativeDocumentPicker from "NativeDocumentPicker" /* 10958 */;
import _mod10960 from "module_10960" /* 10960 */;
import _mod10961 from "module_10961" /* 10961 */;
import errorCodes from "errorCodes" /* 10962 */;
import _pickDirectory from "_pickDirectory" /* 10963 */;
import _pick from "_pick" /* 10964 */;
import _saveDocuments from "_saveDocuments" /* 10966 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 10967 */;


export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod10960.keepLocalCopy;
export const types = _mod10961.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;