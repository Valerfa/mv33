import Image from "next/image";
import type { ReactNode } from "react";

type FounderQuoteProps = {
  children: ReactNode;
  variant: "portrait" | "advice";
};

export default function FounderQuote({ children, variant }: FounderQuoteProps) {
  const isPortrait = variant === "portrait";

  return (
    <figure className={`my-8 rounded-2xl bg-black/5 p-6 md:p-8 ${isPortrait ? "md:grid md:grid-cols-[180px_minmax(0,1fr)] md:gap-x-8" : ""}`}>
      {isPortrait && (
        <Image
          src="/images/konstantin.png"
          alt="Константин Алексеев — основатель сервиса «Мой водитель 33»"
          width={180}
          height={220}
          sizes="(min-width: 768px) 180px, 140px"
          className="mb-6 h-[170px] w-[140px] rounded-2xl object-cover object-[50%_10%] md:row-span-3 md:mb-0 md:h-[220px] md:w-[180px]"
        />
      )}
        <p className="mb-3 text-sm font-semibold text-black/60">
          {isPortrait ? "Комментарий основателя" : "Совет основателя"}
        </p>
        <blockquote className="text-xl leading-relaxed">{children}</blockquote>
        <figcaption className="mt-5 flex items-center gap-4 text-sm">
          {!isPortrait && (
            <Image
              src="/images/konstantin.png"
              alt=""
              width={80}
              height={80}
              sizes="(min-width: 768px) 80px, 64px"
              className="h-16 w-16 shrink-0 rounded-full object-cover object-top md:h-20 md:w-20"
            />
          )}
          <span>
            <strong className="font-semibold">Константин Алексеев</strong>
            <br />
            {isPortrait ? "Основатель и руководитель сервиса «Мой водитель 33»" : "Основатель сервиса «Мой водитель 33»"}
          </span>
        </figcaption>
    </figure>
  );
}
