import type { Table } from "../../../shared/types/table";

export type Bar = {
  label: string;
  value: number;
  display: string;
  pick?: boolean;
};

export type Section = {
  id: string;
  label: string;
  title: string;
  lead: string;
  verdict: string;
  chart?: { title: string; note: string; max: number; bars: readonly Bar[] };
  table: Table;
  notes: readonly string[];
};
