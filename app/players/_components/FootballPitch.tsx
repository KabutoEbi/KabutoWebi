import type { Work } from "../types";

const positionBottom: Readonly<Record<string, number>> = {
  GK: 10,
  DF: 32,
  MF: 54,
  FW: 76,
};

function getPlacements(works: readonly Work[]) {
  const positionTotals = new Map<string, number>();

  for (const work of works) {
    const position = work.position.toUpperCase();
    positionTotals.set(position, (positionTotals.get(position) ?? 0) + 1);
  }

  const positionIndexes = new Map<string, number>();

  return works.map((work, index) => {
    const position = work.position.toUpperCase();
    const positionIndex = positionIndexes.get(position) ?? 0;
    const positionTotal = positionTotals.get(position) ?? 1;

    positionIndexes.set(position, positionIndex + 1);

    return {
      bottom: positionBottom[position] ?? 50,
      key: `${work.position}-${work.title}-${index}`,
      left: ((positionIndex + 1) / (positionTotal + 1)) * 100,
      work,
    };
  });
}

export default function FootballPitch({ works }: { works: readonly Work[] }) {
  const placements = getPlacements(works);

  return (
    <section aria-labelledby="court-title" className="mt-8">
      <h2 className="sr-only" id="court-title">
        メイン選手の配置
      </h2>
      <div className="relative mx-auto aspect-video w-full max-w-3xl overflow-hidden border-2 border-white bg-[repeating-linear-gradient(90deg,#257a45_0_12.5%,#2c8550_12.5%_25%)] shadow-[0_0_0_1px_#1b5f35]">
        <span
          aria-hidden="true"
          className="absolute top-0 left-1/2 aspect-square w-[22%] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 left-1/2 h-[36%] w-[48%] -translate-x-1/2 border-2 border-white"
        />
        <span
          aria-hidden="true"
          className="absolute -bottom-0.5 left-1/2 h-[16%] w-[22%] -translate-x-1/2 border-2 border-white"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-1/4 left-1/2 size-2 -translate-x-1/2 rounded-full bg-white"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-[36%] left-1/2 box-border h-[7%] w-[16%] -translate-x-1/2 rounded-t-full border-2 border-b-0 border-white"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-[-4%] left-[-2.25%] aspect-square w-[4.5%] rounded-full border-2 border-white"
        />
        <span
          aria-hidden="true"
          className="absolute right-[-2.25%] bottom-[-4%] aspect-square w-[4.5%] rounded-full border-2 border-white"
        />

        <ul aria-label="メイン選手の配置" className="m-0 list-none p-0">
          {placements.map(({ bottom, key, left, work }) => (
            <li
              className="absolute z-10 flex w-max max-w-20 translate-x-[-50%] translate-y-[50%] flex-col items-center sm:max-w-36"
              key={key}
              style={{ bottom: `${bottom}%`, left: `${left}%` }}
            >
              <span className="relative block">
                <span
                  aria-hidden="true"
                  className="block size-5 rounded-full border-2 border-teal-950 bg-white sm:size-7"
                />
                {work.isInDevelopment && (
                  <>
                    <span
                      aria-hidden="true"
                      className="absolute -right-1 -bottom-1 h-3 w-2 rounded-[1px] border border-white bg-red-600"
                    />
                    <span className="sr-only">開発中</span>
                  </>
                )}
              </span>
              <span className="mt-1 block max-w-20 overflow-hidden text-ellipsis whitespace-nowrap text-[0.65rem] font-bold text-white [text-shadow:0_1px_2px_rgb(0_0_0/70%)] sm:max-w-36 sm:text-sm">
                {work.title}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
