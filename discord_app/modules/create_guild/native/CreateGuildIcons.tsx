// === Module 13921: CreateGuildIcons ===

// Module 13921 (CreateGuildIcons)
import _modDef13534 from "module_13534" /* 13534 */;
import _modDef13535 from "module_13535" /* 13535 */;
import _modDef13536 from "module_13536" /* 13536 */;
import _modDef13537 from "module_13537" /* 13537 */;
import _modDef13538 from "module_13538" /* 13538 */;
import _modDef13539 from "module_13539" /* 13539 */;
import _modDef13540 from "module_13540" /* 13540 */;
import PencilIllocon from "PencilIllocon" /* 13922 */;
import ControllerIllocon from "ControllerIllocon" /* 13925 */;
import HeartIllocon from "HeartIllocon" /* 13929 */;
import AppleIllocon from "AppleIllocon" /* 13933 */;
import BookIllocon from "BookIllocon" /* 13937 */;
import PaintIllocon from "PaintIllocon" /* 13941 */;
import LeafIllocon from "LeafIllocon" /* 13945 */;
import size from "module_2" /* 2 */;

const obj = { CREATE: _modDef13534, GAMING: _modDef13538, FRIENDS: _modDef13536, STUDY: _modDef13537, CLUBS: _modDef13539, CREATORS: _modDef13540, LOCAL_COMMUNITY: _modDef13535, SCHOOL_CLUB: _modDef13539 };
const result = size.fileFinishedImporting("modules/create_guild/native/CreateGuildIcons.tsx");

export const GUILD_TEMPLATE_ICONS = obj;
export const GUILD_TEMPLATE_ICON_COMPONENTS = { CREATE: PencilIllocon.PencilIllocon, GAMING: ControllerIllocon.ControllerIllocon, FRIENDS: HeartIllocon.HeartIllocon, STUDY: AppleIllocon.AppleIllocon, CLUBS: BookIllocon.BookIllocon, CREATORS: PaintIllocon.PaintIllocon, LOCAL_COMMUNITY: LeafIllocon.LeafIllocon, SCHOOL_CLUB: BookIllocon.BookIllocon };