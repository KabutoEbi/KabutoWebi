import { withWorkImage, works } from "./projects";
import WorkList from "./_components/WorkList";

export default function WorksPage() {
  return (
    <main className="wrap interior">
      <h1>Works</h1>
      <WorkList works={works.map(withWorkImage)} />
    </main>
  );
}
