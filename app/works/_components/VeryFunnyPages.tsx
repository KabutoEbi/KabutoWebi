import { type ReactNode, useState } from "react";
import { TbChevronLeft, TbChevronRight } from "react-icons/tb";
import { jokes } from "../../../data/veryfunny.json";

const perPage = 10;
const spreadCount = Math.ceil(jokes.length / (2 * perPage));

function JokeList({ start }: { start: number }) {
  return (
    <ul key={start}>
      {jokes.slice(start, start + perPage).map(joke => <li key={joke}>{joke}</li>)}
    </ul>
  );
}

type Props = {
  title: string;
  modal: boolean;
  children: ReactNode;
};

export default function VeryFunnyPages({ title, modal, children }: Props) {
  const [spread, setSpread] = useState(0);
  const Title = modal ? "h2" : "h1";
  const start = (spread - 1) * 2 * perPage;

  return (
    <>
      {spread === 0 ? children : (
        <>
          <div className="book-page joke-page">
            <Title className="work-title" id="work-title">{title}</Title>
            <JokeList start={start} />
          </div>
          <div className="book-page joke-page">
            <span aria-live="polite" aria-atomic="true">{spread} / {spreadCount}</span>
            <JokeList start={start + perPage} />
          </div>
        </>
      )}
      <button
        className="book-turn book-prev"
        type="button"
        aria-label={spread === 1 ? "作品詳細に戻る" : "前のページ"}
        disabled={spread === 0}
        onClick={() => setSpread(spread - 1)}
      >
        <TbChevronLeft aria-hidden="true" />
      </button>
      <button
        className="book-turn book-next"
        type="button"
        aria-label="次のページ"
        disabled={spread === spreadCount}
        onClick={() => setSpread(spread + 1)}
      >
        <TbChevronRight aria-hidden="true" />
      </button>
    </>
  );
}
