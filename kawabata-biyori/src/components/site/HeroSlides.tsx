import Image from "next/image";
import Link from "next/link";

export type HeroSlide = { href: string; title: string; img: string; alt: string };

function Arrow() {
  return (
    <svg viewBox="0 0 24 12" className="h-3 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
      <path d="M0 6h22M17 1l5 5-5 5" />
    </svg>
  );
}

/** 巻頭特集：管理画面で「編集部のおすすめ（特集）」にチェックした記事を、横にめくって見られるようにする */
export function HeroSlides({ slides, vol, fallbackImg }: { slides: HeroSlide[]; vol: string; fallbackImg: string }) {
  const n = slides.length;
  // めくる・点・自動送りの動きは public/js/kawabata-hero.js（静的書き出しでは React を使わないため）
  const list = n ? slides : [{ href: "", title: "", img: fallbackImg, alt: "" }];

  return (
    <div className="relative">
      <div
        data-kb-hero=""
        className="flex snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-roledescription="carousel"
        aria-label="巻頭特集"
      >
        {list.map((s, i) => (
          <div key={s.href || i} className="relative min-h-[440px] w-full shrink-0 snap-start overflow-hidden bg-cocoa md:min-h-[540px]" aria-roledescription="slide" aria-label={n > 1 ? `${i + 1} / ${n}` : undefined}>
            <div className="absolute inset-y-0 right-0 w-full md:w-[62%]">
              <Image src={s.img} alt={s.alt} fill priority={i === 0} sizes="(min-width:1200px) 750px, 100vw" className="object-cover object-right" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-[#2a1a19]/90 via-[#2a1a19]/55 to-transparent md:from-cocoa md:from-40% md:via-cocoa/70 md:via-55%" />
            <div className="relative flex min-h-[440px] flex-col justify-center px-6 py-10 text-white md:min-h-[540px] md:px-14">
              <p className="w-fit border border-white/80 px-3 py-1 font-mincho text-sm tracking-[0.2em]">
                {vol && <span className="mr-2 font-en italic tracking-[0.08em]">{vol}</span>}巻頭特集
              </p>
              <p className="mt-5 font-mincho text-[2.6rem] font-medium leading-[1.2] tracking-[0.04em] drop-shadow md:text-[4rem]">
                今夜、
                <br />
                川反に
                <br />
                行きたくなる。
              </p>
              {s.title ? (
                <p className="mt-4 max-w-md font-mincho text-[1rem] font-bold leading-[1.8] tracking-[0.08em] text-white/95 md:text-[1.15rem]">{s.title}</p>
              ) : (
                <p className="mt-4 font-mincho text-[0.95rem] leading-[1.9] tracking-[0.12em] text-white/95 md:text-[1.05rem]">
                  お酒、食、そして人。
                  <br />
                  この街が愛される理由を、
                  <br />
                  編集部がたどります。
                </p>
              )}
              {s.href && (
                <Link href={s.href} className="mt-6 inline-flex min-h-12 w-fit items-center gap-6 bg-blush px-8 font-mincho font-bold tracking-[0.2em] text-white transition hover:brightness-110">
                  特集を読む <Arrow />
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
      {n > 1 && (
        <div data-kb-dots="" className="absolute bottom-4 left-6 flex items-center gap-2 md:left-14">
          {slides.map((s, i) => (
            <button
              key={s.href}
              type="button"
              data-kb-dot={i}
              aria-label={`${i + 1}番目の特集：${s.title}`}
              aria-current={i === 0}
              className={`h-2 rounded-full transition-all ${i === 0 ? "w-6 bg-white" : "w-2 bg-white/50"}`}
            />
          ))}
          <span data-kb-count="" className="ml-2 font-en text-xs italic tracking-[0.1em] text-white/80">1 / {n}</span>
        </div>
      )}
    </div>
  );
}
