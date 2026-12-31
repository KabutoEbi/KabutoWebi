import type { IconType } from "react-icons";
import {
  SiArduino, SiBlender, SiC, SiCplusplus, SiCss, SiFirebase, SiFlutter, SiGithub,
  SiHtml5, SiJavascript, SiNextdotjs, SiNvidia, SiOllama, SiPython,
  SiRaspberrypi, SiReact, SiSwift, SiTypescript, SiUnity, SiYolo,
} from "react-icons/si";
import { TbBrandCSharp, TbBrush, TbCode, TbTrophy } from "react-icons/tb";

const icons: Readonly<Record<string, IconType>> = {
  Arduino: SiArduino,
  AtCoder: TbTrophy,
  Blender: SiBlender,
  C: SiC,
  "C++": SiCplusplus,
  "C#": TbBrandCSharp,
  CSS: SiCss,
  Firebase: SiFirebase,
  Flutter: SiFlutter,
  "Git/GitHub": SiGithub,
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

export default function TechnologyIcon({ name }: { name: string }) {
  const Icon = icons[name] ?? TbCode;
  return <Icon aria-hidden="true" />;
}
