export type WidgetType = 'todo' | 'notes' | 'weather' | 'chart';

export interface Widget {
  id: string;
  type: WidgetType;
}
