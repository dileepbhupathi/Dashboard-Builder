import {
    useDashboardStore,
    type Widget,

} from "../../store/dashboardStore";

import TodoWidget from "../widgets/TodoWidget";
import NotesWidget from "../widgets/NotesWidget";
import WeatherWidget from "../widgets/WeatherWidget";
import ChartWidget from "../widgets/ChartWidget";

export default function WidgetWrapper({
    widget,
}: {
    readonly widget: Widget;
}) {
    const removeWidget =
        useDashboardStore(
            (s) => s.removeWidget
        );

    const renderWidget = () => {
        switch (widget.type) {
            case "todo":
                return <TodoWidget />;
            case "notes":
                return <NotesWidget />;
            case "weather":
                return <WeatherWidget />;
            case "chart":
                return <ChartWidget />;
        }
    };

    return (
        <div className="widget">
            <div className="widget-header">
                <span>
                    {widget.type.toUpperCase()}
                </span>

                <button
                    className="delete-btn"
                    onClick={() =>
                        removeWidget(widget.id)
                    }
                >
                    ✕
                </button>
            </div>

            <div className="widget-body">
                {renderWidget()}
            </div>
        </div>
    );
}