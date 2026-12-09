// === Module 14499: BlankAudienceTile ===

// Module 14499 (BlankAudienceTile)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1500 */;
import AudienceTile from "AudienceTile" /* 14500 */;
import noop from "module_19" /* 19 */;

require = fn;
const View = fn(17).View;
const jsx = fn(21).jsx;
const size = fn(2);
const result = size.fileFinishedImporting("modules/stage_channels/native/components/BlankAudienceTile.tsx");

export default noop.memo(function BlankAudienceTile() {
  const audienceTileStyles = AudienceTile.useAudienceTileStyles();
  const obj3 = { style: null };
  items = [audienceTileStyles.container, ];
  items[1] = { width: AudienceTile.getTileWidthStyle(useWindowDimensionsDefault().width) };
  obj3.style = items;
  return <View style={null} />;
});