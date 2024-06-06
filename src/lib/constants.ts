import resolveConfig from "tailwindcss/resolveConfig";

import tailwindConfig from "../../tailwind.config";

const fullConfig = resolveConfig(tailwindConfig);

export const SM_SCREEN_WIDTH = Number(
  fullConfig.theme.screens.sm.replace("px", ""),
);
