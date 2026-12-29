import { useEffect, useRef, type KeyboardEvent } from "react";

interface Props {
  label: string;
  current: string;
  links: { code: string; name: string; href: string }[];
}

const arrow =
  "after:box-content after:mr-0.5 after:mb-[3px] after:ml-[7px] after:inline-block after:size-1.5 after:rotate-45 after:border-r-[1.5px] after:border-b-[1.5px] after:border-current after:content-[''] max-narrow:after:hidden";

export default function LanguageMenu({ label, current, links }: Props) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function closeOutside(event: MouseEvent) {
      if (!menu.current!.contains(event.target as Node)) menu.current!.open = false;
    }
    document.addEventListener("click", closeOutside);
    return () => document.removeEventListener("click", closeOutside);
  }, []);

  function closeOnEscape(event: KeyboardEvent) {
    if (event.key !== "Escape" || !menu.current!.open) return;
    menu.current!.open = false;
    menu.current!.querySelector("summary")!.focus();
  }

  return (
    <details ref={menu} id="languages" className="relative" onKeyDown={closeOnEscape}>
      <summary className={`cursor-pointer list-none whitespace-nowrap py-[9px][&::-webkit-details-marker]:hidden ${arrow}`} aria-label={label}>
        {current.slice(0, 2).toUpperCase()}
      </summary>
      <div className="absolute top-full -right-3 z-[1] grid min-w-40 rounded-[10px] border border-line bg-pane p-1.5 [box-shadow:0_12px_32px_#0006]">
        {links.map(link => (
          <a
            key={link.code}
            href={link.href}
            lang={link.code}
            aria-current={link.code === current ? "page" : undefined}
            className="rounded-md px-3 py-[9px] whitespace-nowrap no-underline decoration-auto hover:underline aria-[current]:bg-field aria-[current]:font-semibold"
          >
            {link.name}
          </a>
        ))}
      </div>
    </details>
  );
}
