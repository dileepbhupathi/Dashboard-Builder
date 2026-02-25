import { Responsive } from "react-grid-layout";
import {
    useEffect,
    useMemo,
    useRef,
    useState,
} from "react";

import "react-grid-layout/css/styles.css";
import "react-resizable/css/styles.css";

import { useDashboardStore } from "../../store/dashboardStore";
import WidgetWrapper from "./WidgetWrapper";


type LayoutItem = {
    i: string;
    x: number;
    y: number;
    w: number;
    h: number;
};

type SafeGridProps = {
    compactType?: "vertical" | "horizontal" | null;
    preventCollision?: boolean;
};


export default function Dashboard() {
    const widgets = useDashboardStore(
        (s) => s.widgets
    );

    const containerRef =
        useRef<HTMLDivElement>(null);

    const [width, setWidth] =
        useState<number>(1200);

    useEffect(() => {
        const observer =
            new ResizeObserver((entries) => {
                if (entries[0]) {
                    setWidth(
                        entries[0].contentRect.width
                    );
                }
            });

        if (containerRef.current) {
            observer.observe(
                containerRef.current
            );
        }

        return () => observer.disconnect();
    }, []);

    const layout = useMemo<
        LayoutItem[]
    >(() => {
        return widgets.map((w, index) => ({
            i: w.id,
            x: (index * 3) % 12,
            y: Infinity,
            w: 3,
            h: 3,
        }));
    }, [widgets]);

    const gridConfig: SafeGridProps = {
        compactType: null,
        preventCollision: true,
    };

    return (
        <div
            ref={containerRef}
        >
            <Responsive
                width={width}
                layouts={{ lg: layout }}
                breakpoints={{
                    lg: 1200,
                    md: 996,
                    sm: 768,
                }}
                cols={{
                    lg: 12,
                    md: 10,
                    sm: 6,
                }}
                rowHeight={110}
                margin={[32, 32]}
                {...gridConfig}
            >
                {widgets.map((widget) => (
                    <div key={widget.id}>
                        <WidgetWrapper
                            widget={widget}
                        />
                    </div>
                ))}
            </Responsive>
        </div>
    );
}