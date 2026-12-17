// === Module 13898: CreateGuildIcons ===

// Module 13898 (CreateGuildIcons)
import _modDef13511 from "module_13511" /* 13511 */;
import _modDef13512 from "module_13512" /* 13512 */;
import _modDef13513 from "module_13513" /* 13513 */;
import _modDef13514 from "module_13514" /* 13514 */;
import _modDef13515 from "module_13515" /* 13515 */;
import _modDef13516 from "module_13516" /* 13516 */;
import _modDef13517 from "module_13517" /* 13517 */;
import PencilIllocon from "PencilIllocon" /* 13899 */;
import ControllerIllocon from "ControllerIllocon" /* 13902 */;
import HeartIllocon from "HeartIllocon" /* 13906 */;
import AppleIllocon from "AppleIllocon" /* 13910 */;
import BookIllocon from "BookIllocon" /* 13914 */;
import PaintIllocon from "PaintIllocon" /* 13918 */;
import LeafIllocon from "LeafIllocon" /* 13922 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13511, GAMING: _modDef13515, FRIENDS: _modDef13513, STUDY: _modDef13514, CLUBS: _modDef13516, CREATORS: _modDef13517, LOCAL_COMMUNITY: _modDef13512, SCHOOL_CLUB: _modDef13516 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };