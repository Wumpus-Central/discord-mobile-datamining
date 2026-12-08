// === Module 10939: keepLocalCopy ===

// Module 10939 (keepLocalCopy)
import NativeDocumentPicker from "NativeDocumentPicker" /* 10940 */;
import _mod10942 from "module_10942" /* 10942 */;
import _mod10943 from "module_10943" /* 10943 */;
import errorCodes from "errorCodes" /* 10944 */;
import _pickDirectory from "_pickDirectory" /* 10945 */;
import _pick from "_pick" /* 10946 */;
import _saveDocuments from "_saveDocuments" /* 10948 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 10949 */;


export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod10942.keepLocalCopy;
export const types = _mod10943.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;