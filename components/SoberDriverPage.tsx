import Link from "next/link";
import type { Metadata } from "next";
import type { Region } from "@/lib/cities";

export function soberDriverMetadata(region: Region): Metadata {
  const title = `Трезвый водитель ${region.inCity} — заказать услугу | Мой водитель 33`;
  const description = region.name === "Владимир"
    ? "Трезвый водитель во Владимире на вашем автомобиле: поездка по городу 2 500 ₽, ожидание 35 ₽/мин. Позвоните, чтобы согласовать маршрут и время."
    : `Трезвый водитель ${region.inCity} на вашем автомобиле. Согласуйте адрес подачи, маршрут, время и стоимость поездки по телефону.`;
  return {
    title,
    description,
    alternates: { canonical: `${region.path}trezvyj-voditel` },
  };
}

export default function SoberDriverPage({ region }: { region: Region }) {
  return (
    <main className="mx-auto max-w-5xl px-4 pb-16 md:px-8 lg:px-12">
      <nav aria-label="Хлебные крошки" className="mb-8 text-sm text-black/60">
        <Link href={region.path} className="underline underline-offset-4">Услуги {region.inCity}</Link>
        <span aria-hidden="true"> / </span><span aria-current="page">Трезвый водитель</span>
      </nav>
      <article className="[&_h2]:mt-12 [&_h2]:mb-5 [&_h2]:text-2xl [&_h2]:font-medium md:[&_h2]:text-3xl [&_p]:leading-relaxed [&_p+p]:mt-4">
        <header className="rounded-2xl bg-[#303236] p-6 text-white md:p-10">
          <h1 className="mb-6 text-4xl font-medium leading-tight md:text-5xl">
            Трезвый водитель {region.inCity}
          </h1>
          <p>Приехали на машине на ужин, а обратно садиться за руль уже нельзя? Закажите услугу «Трезвый водитель»: водитель приедет к вашему автомобилю, сядет за руль и отвезёт вас по согласованному маршруту. Вы поедете пассажиром, а за машиной не придётся возвращаться на следующий день.</p>
          <p>Чтобы заказать поездку, назовите адрес, где стоит машина, и куда нужно ехать. Мы уточним доступное время и согласуем стоимость.</p>
          <a href="tel:+79203669096" className="site-button mt-6 bg-accent text-black hover:bg-white">Позвонить</a>
        </header>

        <h2>Когда стоит вызвать трезвого водителя</h2>
        <p>Услуга пригодится после свадьбы, корпоратива или встречи с друзьями, когда утром машина снова нужна. Водителя можно вызвать и после долгого дня, если вы слишком устали, чтобы вести автомобиль. Если домой нужно отвезти только пассажиров и за машиной удобно вернуться позже, подойдёт обычное такси.</p>

        <h2>Как заказать трезвого водителя</h2>
        <ol className="list-decimal space-y-4 pl-6 leading-relaxed">
          <li><strong>Назовите адрес подачи и маршрут.</strong> Сообщите, где стоит машина, куда нужно ехать и к какому времени нужен водитель.</li>
          <li><strong>Согласуйте стоимость.</strong> Предупредите о дополнительных остановках или возможном ожидании.</li>
          <li><strong>Встретьтесь с водителем у автомобиля.</strong> Проверьте водительское удостоверение и допуск по вашему ОСАГО. Если у машины есть особенности управления, расскажите о них до поездки.</li>
          <li><strong>Заберите ключи после поездки.</strong> Согласуйте место парковки. Оплата производится после оказания услуги, если не договорились иначе.</li>
        </ol>

        <h2>Сколько стоит трезвый водитель {region.inCity}</h2>
        {region.name === "Владимир" ? (
          <>
            <p>Поездка в пределах Владимира стоит 2 500 ₽. Если потребуется платное ожидание, оно рассчитывается по 35 ₽ за минуту.</p>
            <div className="mt-5 overflow-x-auto rounded-xl border border-black/10">
              <table className="w-full border-collapse text-left">
                <thead className="bg-[#303236] text-white">
                  <tr><th scope="col" className="p-4">Что оплачивается</th><th scope="col" className="p-4">Стоимость</th></tr>
                </thead>
                <tbody className="[&_tr]:border-t [&_tr]:border-black/10 [&_td]:p-4">
                  <tr><td>Поездка в пределах Владимира</td><td>2 500 ₽</td></tr>
                  <tr><td>10 минут платного ожидания по 35 ₽</td><td>350 ₽</td></tr>
                  <tr><td>Итого в этом примере</td><td>2 850 ₽</td></tr>
                </tbody>
              </table>
            </div>
          </>
        ) : (
          <p>Стоимость поездки уточняется при заказе. Назовите адрес подачи, пункт назначения и возможные остановки — мы согласуем цену до поездки.</p>
        )}
        {region.name === "Москва" && (
          <p className="mt-4">В Москве сервис оказывает услугу трезвого водителя, но не оказывает услуги такси и доставки малогабаритных вещей.</p>
        )}

        <h2>Что проверить в ОСАГО перед поездкой</h2>
        <p>Если полис действует и список допущенных водителей не ограничен, отдельно вписывать водителя сервиса не нужно. Если список ограничен, водитель должен быть включён в него до поездки. Присутствие владельца в салоне этого условия не меняет.</p>
        <a href="https://mv33.ru/oferta" className="mt-4 inline-block underline underline-offset-4">Условия услуги в публичной оферте</a>

        <h2>Вызвать трезвого водителя {region.inCity}</h2>
        <p>Позвоните и назовите адрес, где находится машина, маршрут и желаемое время встречи. Мы уточним доступность и согласуем стоимость поездки.</p>
        <a href="tel:+79203669096" className="site-button mt-6 bg-accent text-black hover:bg-black hover:text-white">Вызвать трезвого водителя</a>
      </article>
    </main>
  );
}
