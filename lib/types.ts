export type ProjectOption = { id: number; name: string };

export type TaskView = {
  id: number;
  title: string;
  note: string | null;
  done: boolean;
  project: ProjectOption;
};
