import BackToStreetButton from "./_components/BackToStreetButton";

export default function NotFound() {
  return (
    <main
      lang="en"
      className="scene @container grid grid-rows-[1fr_auto_1fr] bg-sky-300 text-center text-black"
    >
      <div className="row-start-2 px-[6cqw]">
        <div
          aria-hidden="true"
          className="flex justify-center text-[46cqw] leading-none font-black"
        >
          <span>4</span>
          <span>0</span>
          <span className="-scale-x-100">4</span>
        </div>
        <h1>
          <span className="sr-only">404 </span>
          <span className="text-[8cqw] font-bold">Page not found</span>
        </h1>
        <p className="mx-auto mt-[3cqw] max-w-[34ch] text-[clamp(11px,4.2cqw,24px)]">
          The page you’re looking for may have moved or been deleted.
        </p>
      </div>
      <BackToStreetButton
        className="row-start-3 mt-[7cqw] self-start justify-self-center text-[clamp(11px,4cqw,24px)] focus-visible:outline-black"
        label="街へ戻る"
      />
    </main>
  );
}
