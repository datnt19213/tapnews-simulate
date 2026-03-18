import { useTheme } from "next-themes";
import { useMemo } from "react";

const useSvgFill = (opt: string) => {
  const { theme } = useTheme();
  console.log(theme);
  const fill = useMemo(() => {
    if (theme === "dark" && opt == "normal") {
      return "#0d1117";
    } else if (theme === "dark" && opt == "reverse") {
      return "#f0f6fc";
    }

    if (theme === "light" && opt == "normal") {
      return "#f0f6fc";
    } else if (theme === "light" && opt == "reverse") {
      return "#0d1117";
    }

    if (theme === "default") {
      const isDarkSystem = window.matchMedia(
        "(prefers-color-scheme: dark)"
      ).matches;
      return isDarkSystem ? "#f0f6fc" : "#0d1117";
    }

    // Fallback to light theme color
    return "#0d1117";
  }, [theme]);

  return fill;
};

export default useSvgFill;
