import Image from "next/image";
import CallButton from "./CallButton";

export default function AboutTeam() {
  return (
    <section aria-labelledby="about-team-title" className="px-4 py-12 md:px-8 md:py-16 lg:px-12">
      <h2 id="about-team-title" className="heading mb-6 text-black">О команде</h2>
      <p className="max-w-3xl text-lg leading-relaxed">
        «Мой водитель 33» основал Константин Алексеев. Мы помогаем, когда нужно добраться домой на своей машине, а за руль лучше не садиться. При заказе согласуем маршрут, время встречи и стоимость. Если по дороге нужны остановки или у автомобиля есть особенности, расскажите нам об этом заранее.
      </p>
      <div className="mt-6">
        <CallButton />
      </div>
      <Image
        src="/images/team-4.png"
        alt="Команда сервиса „Мой водитель 33“ в фирменных футболках"
        width={1857}
        height={847}
        sizes="(min-width: 1024px) calc(100vw - 6rem), (min-width: 768px) calc(100vw - 4rem), calc(100vw - 2rem)"
        className="mt-8 h-auto w-full rounded-2xl"
      />
    </section>
  );
}
