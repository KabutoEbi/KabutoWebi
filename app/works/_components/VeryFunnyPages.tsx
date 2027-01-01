import { TbChevronLeft, TbChevronRight } from "react-icons/tb";
import { jokes } from "../../../data/veryfunny.json";

const perPage = 5;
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
  spread: number;
  onTurn: (spread: number) => void;
};

export default function VeryFunnyPages({ title, modal, spread, onTurn }: Props) {
  const Title = modal ? "h2" : "h1";
  const start = (spread - 1) * 2 * perPage;

  return (
    <>
      <div className="book-page joke-page">
        <Title className="work-title" id="work-title">{title}</Title>
        <JokeList start={start} />
        <button type="button" autoFocus onClick={() => onTurn(spread - 1)}>
          <TbChevronLeft aria-hidden="true" />
          {spread === 1 ? "作品詳細へ" : "前のページ"}
        </button>
      </div>
      <div className="book-page joke-page">
        <span aria-live="polite" aria-atomic="true">{spread} / {spreadCount}</span>
        <JokeList start={start + perPage} />
        <button type="button" disabled={spread === spreadCount} onClick={() => onTurn(spread + 1)}>
          次のページ <TbChevronRight aria-hidden="true" />
        </button>
      </div>
    </>
  );
}
