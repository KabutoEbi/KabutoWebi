import TechnologyIcon from "../../_components/TechnologyIcon";

type Props = { items: readonly string[]; showNames?: boolean };

export default function Technologies({ items, showNames = false }: Props) {
  const names = items.flatMap(name => name === "HTML/CSS" ? ["HTML", "CSS"] : name);

  return (
    <ul className="tech-list" aria-label="使用技術">
      {names.map(name => (
        <li key={name} title={name}>
          <TechnologyIcon name={name} />
          <span className={showNames ? undefined : "sr-only"}>{name}</span>
        </li>
      ))}
    </ul>
  );
}
