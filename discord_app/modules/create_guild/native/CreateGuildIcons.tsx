// === Module 14250: CreateGuildIcons ===

// Module 14250 (CreateGuildIcons)
import _modDef13866 from "module_13866" /* 13866 */;
import _modDef13867 from "module_13867" /* 13867 */;
import _modDef13868 from "module_13868" /* 13868 */;
import _modDef13869 from "module_13869" /* 13869 */;
import _modDef13870 from "module_13870" /* 13870 */;
import _modDef13871 from "module_13871" /* 13871 */;
import _modDef13872 from "module_13872" /* 13872 */;
import PencilIllocon from "PencilIllocon" /* 14251 */;
import ControllerIllocon from "ControllerIllocon" /* 14254 */;
import HeartIllocon from "HeartIllocon" /* 14258 */;
import AppleIllocon from "AppleIllocon" /* 14262 */;
import BookIllocon from "BookIllocon" /* 14266 */;
import PaintIllocon from "PaintIllocon" /* 14270 */;
import LeafIllocon from "LeafIllocon" /* 14274 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13866, GAMING: _modDef13870, FRIENDS: _modDef13868, STUDY: _modDef13869, CLUBS: _modDef13871, CREATORS: _modDef13872, LOCAL_COMMUNITY: _modDef13867, SCHOOL_CLUB: _modDef13871 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };