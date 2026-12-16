import { createFileRoute } from "@tanstack/react-router";
import { Player } from "@/components/golf/player";
import { Shell } from "@/components/golf/shell";

export const Route = createFileRoute("/players/$name")({
  component: PlayerRoute,
});

function PlayerRoute() {
  const { name } = Route.useParams();
  return (
    <Shell>
      <Player name={name} />
    </Shell>
  );
}
