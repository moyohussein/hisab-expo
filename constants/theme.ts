/**
 * Below are the colors that are used in the app. The colors are defined in the light and dark mode.
 * There are many other ways to style your app. For example, [Nativewind](https://www.nativewind.dev/), [Tamagui](https://tamagui.dev/), [unistyles](https://reactnativeunistyles.vercel.app), etc.
 */

import { Platform, useColorScheme } from "react-native";

const tintColorLight = "#4F7942";
const tintColorDark = "#fff";

export const Colors = {
  light: {
    text: "#4F7942",
    background: "#F1F0E7",
    tint: tintColorLight,
    icon: "#4F7942",
    tabIconDefault: "#4F7942",
    tabIconSelected: tintColorLight,
    color: "black",
    card: "#FFFFFF",
    border: "#E0E0E0",
    success: "#4CAF50",
    warning: "#FF9800",
    error: "#F44336",
    gradient: {
      primary: ["#4F7942", "#6B9E4C"],
      secondary: ["#F1F0E7", "#E8F5E8"],
      accent: ["#FFF9C4", "#FFF3C4"],
    },
  },
  dark: {
    text: "#ECEDEE",
    background: "#151718",
    tint: tintColorDark,
    icon: "#9BA1A6",
    tabIconDefault: "#9BA1A6",
    tabIconSelected: tintColorDark,
    color: "white",
    card: "#2A2D2F",
    border: "#404040",
    success: "#4CAF50",
    warning: "#FF9800",
    error: "#F44336",
    gradient: {
      primary: ["#4F7942", "#6B9E4C"],
      secondary: ["#151718", "#2A2D2F"],
      accent: ["#2A2D2F", "#404040"],
    },
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

export const useTheme = (): typeof Colors.dark | typeof Colors.light => {
  const scheme = useColorScheme();
  return scheme === "dark" ? Colors.dark : Colors.light;
};
