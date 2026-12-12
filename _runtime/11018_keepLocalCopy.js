// === Module 11018: keepLocalCopy ===

// Module 11018 (keepLocalCopy)
import NativeDocumentPicker from "NativeDocumentPicker" /* 11019 */;
import _mod11021 from "module_11021" /* 11021 */;
import _mod11022 from "module_11022" /* 11022 */;
import errorCodes from "errorCodes" /* 11023 */;
import _pickDirectory from "_pickDirectory" /* 11024 */;
import _pick from "_pick" /* 11025 */;
import _saveDocuments from "_saveDocuments" /* 11027 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 11028 */;


export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod11021.keepLocalCopy;
export const types = _mod11022.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;