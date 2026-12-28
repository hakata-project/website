import { amberButton, pane, paneColors } from "../../lib/classes";
import { latestDownload } from "../../lib/links";
import { systemFiles, useSystem } from "./useSystem";

interface Props {
  texts: { windows: string; linux: string; mac: string };
}

const button = "rounded-[10px] border px-4 py-[9px] font-semibold no-underline decoration-auto";
const plain = "border-[color:light-dark(#A1A1AA,#52525B)] hover:border-ink focus-visible:outline-ink";

export default function DownloadList({ texts }: Props) {
  const system = useSystem();
  const platforms = [
    { name: "Windows", text: texts.windows, files: [{ label: systemFiles.windows, file: systemFiles.windows }] },
    { name: "Linux", text: texts.linux, files: [{ label: systemFiles.linux, file: systemFiles.linux }] },
    {
      name: "macOS",
      text: texts.mac,
      files: [
        { label: "Apple Silicon", file: "Hakata-osx-arm64-Setup.pkg" },
        { label: "Intel", file: "Hakata-osx-x64-Setup.pkg" },
      ],
    },
  ];

  return (
    <ul className="grid grid-cols-3 gap-4 max-tablet:grid-cols-1">
      {platforms.map(platform => (
        <li key={platform.name} className={`flex flex-col items-start gap-3 ${pane} ${paneColors}`}>
          {/* the platform names are Latin, so they stay tight on the Japanese and Chinese pages too */}
          <b className="text-[22px] leading-[1.2] tracking-[-.02em]! text-ink">{platform.name}</b>
          <span className="flex-1 text-muted">{platform.text}</span>
          <div className="flex flex-wrap gap-2.5">
            {platform.files.map(({ label, file }) => (
              <a
                key={file}
                href={latestDownload + file}
                className={`${button} ${system && systemFiles[system] === file ? `border-amber ${amberButton}` : plain}`}
              >
                {label}
              </a>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}
