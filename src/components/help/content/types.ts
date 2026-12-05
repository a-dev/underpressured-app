import type { Table } from "../../../shared/types/table";
import type { ScreenshotName } from "../../screenshots";

export type Block =
  | { type: "p"; text: string }
  | { type: "h3"; text: string }
  | { type: "list"; items: readonly string[] }
  | { type: "table"; table: Table }
  | { type: "shot"; name: ScreenshotName; alt: string }
  | { type: "pendingScreenshot"; file: string; caption: string };

export type Section = { id: string; title: string; blocks: readonly Block[] };
