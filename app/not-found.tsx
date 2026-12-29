"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

export default function NotFound() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-2">
      <h1 className="text-4xl font-medium mb-2">404</h1>

      <p className="mb-4 text-base opacity-80">
        Упс! Страница не найдена
      </p>

      <Image
        src="/images/travolta-404.gif"
        alt="Растерянный Джон Траволта оглядывается по сторонам"
        width={400}
        height={300}
        unoptimized
        className="mb-6 h-auto w-full max-w-sm rounded-xl"
      />

      <button
        onClick={() => router.back()}
        className="
          site-button w-full max-w-md
          bg-accent text-light
          hover:bg-black
          transition
          mx-[10px]
          lg:w-auto lg:px-12
        "
      >
        Вернуться назад
      </button>
    </main>
  );
}
