export type Table = {
  caption: string;
  columns: readonly string[];
  rows: readonly (readonly string[])[];
  pickRow?: number;
  cellWrap?: "nowrap" | "wrap";
};
