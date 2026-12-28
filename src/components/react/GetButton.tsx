import { latestDownload } from "../../lib/links";
import { systemFiles, useSystem } from "./useSystem";

interface Props {
  labels: { any: string; windows: string; linux: string };
  className: string;
}

// The main button points at the visitor's system.
export default function GetButton({ labels, className }: Props) {
  const system = useSystem();

  return (
    <a id="get" className={className} href={system ? latestDownload + systemFiles[system] : "#download"}>
      {labels[system ?? "any"]}
    </a>
  );
}
