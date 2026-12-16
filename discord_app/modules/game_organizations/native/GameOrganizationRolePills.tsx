// discord_app/modules/game_organizations/native/GameOrganizationRolePills.tsx
import noop from "../../../../_runtime/metro/00019__.js";

const View = fn(17).View;
const jsx = fn(21).jsx;
const createStyles = fn(5310);
let closure_2 = createStyles.createStyles({ roles: { flexDirection: "row", flexWrap: "wrap" } });
const size = fn(2);
const result = size.fileFinishedImporting("modules/game_organizations/native/GameOrganizationRolePills.tsx");

export default function GameOrganizationRolePills(children) {
  return (
    <View style={closure_2().roles} accessibilityRole="list">
      {children.children}
    </View>
  );
}
