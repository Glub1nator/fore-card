import { createFileRoute } from "@tanstack/react-router";
import { Play } from "@/components/golf/play";
import { Shell } from "@/components/golf/shell";

export const Route = createFileRoute("/play")({
  component: () => (
    <Shell>
      <Play />
    </Shell>
  ),
});
