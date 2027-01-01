import { withWorkImage, works } from "./projects";
import WorkList from "./_components/WorkList";
import "./shelves.css";

export default function WorksPage() {
  return (
    <main className="scene work-library">
      <h1 className="sr-only">Works</h1>
      <WorkList works={works.map(withWorkImage)} />
    </main>
  );
}
