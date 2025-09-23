import type { SxProps, Theme } from "@mui/material";
import type { CSSProperties } from "react";

type MuiStyles<
  Props extends Record<string, unknown> = Record<string, unknown>
> = (
  props?: Props
) => Record<string, SxProps<Theme> | CSSProperties | undefined>;

export type { MuiStyles };