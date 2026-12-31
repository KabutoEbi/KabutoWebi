import type { IconType } from "react-icons";
import {
  SiArduino, SiBlender, SiC, SiCplusplus, SiCss, SiFirebase, SiFlutter,
  SiHtml5, SiJavascript, SiNextdotjs, SiNvidia, SiOllama, SiPython,
  SiRaspberrypi, SiReact, SiSwift, SiTypescript, SiUnity, SiYolo,
} from "react-icons/si";
import { TbBrandCSharp, TbBrush, TbCode } from "react-icons/tb";

const icons: Readonly<Record<string, IconType>> = {
  Arduino: SiArduino,
  Blender: SiBlender,
  C: SiC,
  "C++": SiCplusplus,
  "C#": TbBrandCSharp,
  CSS: SiCss,
  Firebase: SiFirebase,
  Flutter: SiFlutter,
  HTML: SiHtml5,
  JavaScript: SiJavascript,
  JetsonNano: SiNvidia,
  "Next.js": SiNextdotjs,
  Ollama: SiOllama,
  Python: SiPython,
  "Raspberry Pi": SiRaspberrypi,
  React: SiReact,
  Swift: SiSwift,
  TypeScript: SiTypescript,
  Unity: SiUnity,
  YOLO: SiYolo,
  ibisPaint: TbBrush,
};

type Props = { items: readonly string[]; showNames?: boolean };

export default function Technologies({ items, showNames = false }: Props) {
  const names = items.flatMap(name => name === "HTML/CSS" ? ["HTML", "CSS"] : name);

  return (
    <ul className="tech-list" aria-label="使用技術">
      {names.map(name => {
        const Icon = icons[name] ?? TbCode;
        return (
          <li key={name} title={name}>
            <Icon aria-hidden="true" />
            <span className={showNames ? undefined : "sr-only"}>{name}</span>
          </li>
        );
      })}
    </ul>
  );
}
