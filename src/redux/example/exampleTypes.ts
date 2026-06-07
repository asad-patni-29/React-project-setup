// Example Types - Define your data structure here
export interface ExampleItem {
  id: number;
  title: string;
  description: string;
}

export interface ExampleState {
  items: ExampleItem[];
  loading: boolean;
  error: string | null;
}
