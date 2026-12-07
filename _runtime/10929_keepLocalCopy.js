// === Module 10929: keepLocalCopy ===

// Module 10929 (keepLocalCopy)
import NativeDocumentPicker from "NativeDocumentPicker" /* 10930 */;
import _mod10932 from "module_10932" /* 10932 */;
import _mod10933 from "module_10933" /* 10933 */;
import errorCodes from "errorCodes" /* 10934 */;
import _pickDirectory from "_pickDirectory" /* 10935 */;
import _pick from "_pick" /* 10936 */;
import _saveDocuments from "_saveDocuments" /* 10938 */;
import releaseLongTermAccess from "releaseLongTermAccess" /* 10939 */;


export const isKnownType = NativeDocumentPicker.isKnownType;
export const keepLocalCopy = _mod10932.keepLocalCopy;
export const types = _mod10933.types;
export const errorCodes = errorCodes.errorCodes;
export const isErrorWithCode = errorCodes.isErrorWithCode;
export const pickDirectory = _pickDirectory.pickDirectory;
export const pick = _pick.pick;
export const saveDocuments = _saveDocuments.saveDocuments;
export const releaseLongTermAccess = releaseLongTermAccess.releaseLongTermAccess;
export const releaseSecureAccess = releaseLongTermAccess.releaseSecureAccess;