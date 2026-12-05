// discord_app/modules/in_app_reports/native/AlreadyReportedVoiceCallMenu.tsx
import util from "../../../intl/index.native.tsx";
import size from "../../../../_runtime/metro/00002__.js";

const result = size.fileFinishedImporting("modules/in_app_reports/native/AlreadyReportedVoiceCallMenu.tsx");

export function getAlreadyReportedVoiceCallMenu() {
  const obj = {
    name: "voice_call",
    variant: "",
    version: "",
    postback_url: "",
    language: null,
    root_node_id: 0,
    success_node_id: 0,
    fail_node_id: 0,
    nodes: null,
  };
  const obj2 = { 0: null };
  const obj3 = {
    id: 0,
    key: "already_reported",
    header: null,
    subheader: null,
    info: null,
    children: null,
    elements: null,
    button: null,
  };
  const intl = util.intl;
  obj3.header = intl.string(util.t.OI28bW);
  const intl2 = util.intl;
  obj3.subheader = intl2.string(util.t.KyJJ2U);
  const intl3 = util.intl;
  obj3.info = intl3.string(util.t.k2Kyqz);
  obj3.children = [];
  items = [
    { type: "success", name: "success", data: null, should_submit_data: false },
    { type: "leave_voice_call", name: "leave_voice_call", data: null, should_submit_data: false },
    { type: "leave_guild", name: "leave_guild", data: null, should_submit_data: false },
  ];
  obj3.elements = items;
  obj3.button = { type: "done", target: null };
  obj2[0] = obj3;
  obj.nodes = obj2;
  return obj;
}
