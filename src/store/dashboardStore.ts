import { create } from "zustand";

export type WidgetType =
  | "todo"
  | "notes"
  | "weather"
  | "chart";

export interface Widget {
  id: string;
  type: WidgetType;
}

interface DashboardState {
  widgets: Widget[];
  addWidget: (type: WidgetType) => void;
  removeWidget: (id: string) => void;
}

export const useDashboardStore =
  create<DashboardState>((set) => ({
    widgets: [],

    addWidget: (type) =>
      set((state) => {
        const exists = state.widgets.some(
          (w) => w.type === type
        );

        if (exists) return state;

        return {
          widgets: [
            ...state.widgets,
            {
              id: crypto.randomUUID(),
              type,
            },
          ],
        };
      }),

    removeWidget: (id) =>
      set((state) => ({
        widgets: state.widgets.filter(
          (w) => w.id !== id
        ),
      })),
  }));