export type ClozeTest = {
  id: number;
  lesson: string;
  part: string;
  title?: string | null;
  display_order: number;
  body: string;
  trans?: string | null;
};
