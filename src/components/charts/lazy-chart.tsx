import { ClientOnly } from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import type { ChartCanvasProps } from "./chart-canvas";

const ChartCanvas = lazy(() => import("./chart-canvas"));

function Skeleton({ height }: { height: number }) {
  return <div className="w-full animate-pulse rounded-xl bg-muted" style={{ height }} />;
}

export function LazyChart({ height = 260, ...props }: ChartCanvasProps & { height?: number }) {
  return (
    <div style={{ height }} className="w-full">
      <ClientOnly fallback={<Skeleton height={height} />}>
        <Suspense fallback={<Skeleton height={height} />}>
          <ChartCanvas {...props} />
        </Suspense>
      </ClientOnly>
    </div>
  );
}