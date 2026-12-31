import Link from "next/link";
import Arrow from "../../_components/Arrow";
import { siteName } from "../../site";
import WorkDetail from "../_components/WorkDetail";
import { getWork, works } from "../projects";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return works.map(work => ({ id: work.id }));
}

export async function generateMetadata({ params }: Props) {
  const work = getWork((await params).id);
  return { title: `${work.title} | Works | ${siteName}`, description: work.description };
}

export default async function WorkPage({ params }: Props) {
  const work = getWork((await params).id);

  return (
    <main className="wrap work-detail">
      <Link className="work-back" href={`/works#${encodeURIComponent(work.id)}`}>
        <Arrow /> Worksに戻る
      </Link>
      <WorkDetail work={work} />
    </main>
  );
}
