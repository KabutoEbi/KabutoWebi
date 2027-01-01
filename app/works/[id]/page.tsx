import Link from "next/link";
import "../shelves.css";
import { TbX } from "react-icons/tb";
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
    <main className="scene work-library work-detail">
      <Link className="back-to-street work-close" href={`/works#${encodeURIComponent(work.id)}`}>
        <TbX aria-hidden="true" /> 本を閉じる
      </Link>
      <WorkDetail work={work} />
    </main>
  );
}
