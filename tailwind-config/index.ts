import colorConfig from "./color.json";
import fontConfig from "./font.json";
import borderConfig from "./border.json";
import gapConfig from "./gap.json";

export default {
  colors: colorConfig,
  fontFamily: fontConfig.fontFamily,
  fontWeight: fontConfig.fontWeight,
  fontSize: fontConfig.fontSize,
  borderWidth: borderConfig.borderWidth,
  borderRadius: borderConfig.borderRadius,
  padding: gapConfig.padding,
  gap: gapConfig.gap,
  margin: gapConfig.margin,
};
