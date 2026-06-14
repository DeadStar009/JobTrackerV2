export type Command = {
  id: string;
  label: string;
  hint?: string;
  run: () => void;
};
