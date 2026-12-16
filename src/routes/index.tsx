import { createFileRoute } from "@tanstack/react-router";
import { Home } from "@/components/golf/home";
import { Shell } from "@/components/golf/shell";

export const Route = createFileRoute("/")({
  component: () => (
    <Shell>
      <Home />
    </Shell>
  ),
});
