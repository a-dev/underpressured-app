export type Outro =
  | string
  | {
      readonly before: string;
      readonly word: string;
      readonly wordHint: string;
      readonly after: string;
    };
