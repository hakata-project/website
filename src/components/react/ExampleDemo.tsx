import { useState } from "react";

interface Props {
  sourceLanguage: string;
  source: string;
  // prewritten translations, one per button
  targets: { code: string; label: string; formal: string; informal: string }[];
  texts: {
    exampleLabel: string;
    translateInto: string;
    formality: string;
    formal: string;
    informal: string;
    note: string;
  };
}

type Tone = "formal" | "informal";

// where the five language tabs may not fit one row, they break after the third so that none is left alone;
// narrower than three tabs they wrap as they fit
const breakAfterThird =
  "@min-[280px]:@max-[520px]:after:order-1 @min-[280px]:@max-[520px]:after:w-full @min-[280px]:@max-[520px]:after:content-['']";
const movedDown = "@min-[280px]:@max-[520px]:nth-[n+4]:order-2";

const languageButton =
  "min-h-11 text-muted hover:text-ink aria-pressed:font-semibold aria-pressed:text-ink aria-pressed:underline aria-pressed:decoration-amber aria-pressed:decoration-2 aria-pressed:underline-offset-8";
const toneButton =
  "min-h-[38px] rounded-[7px] px-3.5 text-muted hover:text-ink aria-pressed:bg-amber aria-pressed:text-charcoal aria-pressed:hover:text-charcoal focus-visible:outline-ink max-phone:flex-[1_0_auto] max-phone:px-2.5";

export default function ExampleDemo({ sourceLanguage, source, targets, texts }: Props) {
  const [target, setTarget] = useState(targets[0]);
  const [tone, setTone] = useState<Tone>("formal");

  return (
    <section aria-label={texts.exampleLabel}>
      {/* As in the icon: the target pane has a ring in the background colour that cuts into the source pane. */}
      <div className="w-[82%] rounded-[26px] border border-edge bg-source px-8 pt-6 pb-[92px] text-[length:clamp(18px,1.7vw,21px)] leading-[1.45] text-[#A1A1AA] max-phone:mx-auto max-phone:w-[92%] max-phone:rounded-[20px] max-phone:px-[22px] max-phone:pt-5 max-phone:pb-20">
        <p className="text-[15px] font-semibold text-[#E4E4E7]">{sourceLanguage}</p>
        <p className="mt-1.5">{source}</p>
      </div>

      <div className="@container relative -mt-[58px] ml-auto w-[90%] rounded-[26px] border border-edge bg-target px-8 pt-[18px] pb-[26px] [box-shadow:0_0_0_12px_var(--field),0_24px_48px_light-dark(#0000001A,#00000080)] max-phone:w-full max-phone:rounded-[20px] max-phone:px-[18px] max-phone:pt-3 max-phone:pb-[18px] max-phone:[box-shadow:0_0_0_9px_var(--field),0_16px_32px_light-dark(#0000001A,#00000080)]">
        <div id="langs" role="group" aria-label={texts.translateInto} className={`flex flex-wrap gap-x-5 text-[15px] max-phone:gap-x-3 max-phone:text-[14px] ${breakAfterThird}`}>
          {targets.map(option => (
            <button
              key={option.code}
              type="button"
              className={`${languageButton} ${movedDown}`}
              aria-pressed={option.code === target.code}
              onClick={() => setTarget(option)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <p id="say" lang={target.code} className="say mt-1.5 min-h-[4.05em] text-[length:clamp(21px,2vw,26px)] leading-[1.35] tracking-[-.015em] max-phone:min-h-[6.75em]">
          {target[tone]}
        </p>
        <div id="tones" role="group" aria-label={texts.formality} className="mt-[18px] flex w-fit flex-wrap rounded-[10px] border border-line p-[3px] text-[15px]">
          {(["formal", "informal"] as const).map(option => (
            <button key={option} type="button" className={toneButton} aria-pressed={option === tone} onClick={() => setTone(option)}>
              {texts[option]}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-7 ml-auto w-[90%] pl-8 text-[14px] text-muted max-phone:w-full max-phone:px-[22px]">{texts.note}</p>
    </section>
  );
}
