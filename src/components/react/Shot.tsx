import { useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import type { Screenshot } from "../../lib/screenshot";
import { useTheme } from "./useTheme";

interface Props {
  light: Screenshot;
  dark?: Screenshot;
  alt: string;
  closeLabel: string;
  lazy?: boolean;
  className?: string;
}

// what the large view shows: the picture on screen, opened at the tapped spot (0..1)
interface View {
  src: string;
  x: number;
  y: number;
}

// The screenshots are too small to read on a narrow screen: a tap shows one large.
export default function Shot({ light, dark, alt, closeLabel, lazy, className = "" }: Props) {
  const theme = useTheme();
  const [view, setView] = useState<View | null>(null);
  const picture = useRef<HTMLImageElement>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const large = useRef<HTMLImageElement>(null);

  useLayoutEffect(() => {
    if (!view) return;
    const dialog = viewer.current!;
    dialog.showModal();
    dialog.scrollTo(
      view.x * large.current!.offsetWidth - dialog.clientWidth / 2,
      view.y * large.current!.offsetHeight - dialog.clientHeight / 2,
    );
  }, [view]);

  function open(event: MouseEvent) {
    const box = picture.current!.getBoundingClientRect();
    // a key press has no position, it opens the middle
    setView({
      src: picture.current!.currentSrc || picture.current!.src,
      x: event.detail ? (event.clientX - box.left) / box.width : 0.5,
      y: event.detail ? (event.clientY - box.top) / box.height : 0.5,
    });
  }

  const image = (
    <img
      ref={picture}
      className="h-auto w-full rounded-xl border border-line [box-shadow:0_12px_32px_light-dark(#00000014,#00000073)]"
      src={light.url}
      width={light.width}
      height={light.height}
      loading={lazy ? "lazy" : undefined}
      alt={alt}
    />
  );

  return (
    <>
      <button type="button" className={`block w-full cursor-zoom-in ${className}`} onClick={open}>
        {dark ? (
          <picture>
            <source
              media={theme === null ? "(prefers-color-scheme: dark)" : theme === "dark" ? "all" : "not all"}
              srcSet={dark.url}
            />
            {image}
          </picture>
        ) : (
          image
        )}
      </button>
      <dialog
        ref={viewer}
        className="m-0 size-full max-h-none max-w-none cursor-zoom-out overflow-auto overscroll-contain bg-[#0C0C0E] [scrollbar-width:none] open:grid"
        onClick={() => viewer.current!.close()}
        onClose={() => setView(null)}
      >
        <button type="button" aria-label={closeLabel} className="fixed top-3 right-3 size-11 rounded-full bg-[#2B2B31] text-[26px] leading-none text-[#FAFAFA]">
          ×
        </button>
        {view && (
          // a finger can pan, so never below the size of the app: the screenshots have two pixels to a point
          <img
            ref={large}
            className="m-auto h-auto w-[min(var(--pixels)*1px,96vw)] max-w-none pointer-coarse:w-[max(var(--pixels)*.5px,min(var(--pixels)*1px,96vw))]"
            style={{ "--pixels": light.width } as CSSProperties}
            src={view.src}
            width={light.width}
            height={light.height}
            alt={alt}
          />
        )}
      </dialog>
    </>
  );
}
