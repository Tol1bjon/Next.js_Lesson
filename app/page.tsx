const features = [
  ["Роутинг", "Папка в app становится адресом, а page.js показывает страницу. Поддерживаются общие макеты и динамические адреса, например /blog/[slug]."],
  ["Рендеринг", "Статические страницы (SSG) готовятся заранее, SSR создаёт страницу при запросе, а ISR обновляет статику без пересборки всего сайта."],
  ["Server Components", "Выполняются на сервере и не добавляют свой код в браузерный JavaScript. Для состояния и кликов нужны клиентские компоненты с 'use client'."],
  ["Работа с данными", "Данные можно получать прямо в серверном компоненте через async/await, часто без useEffect."],
  ["Backend", "API создаётся в route.js, а Server Actions позволяют обрабатывать формы функциями на сервере."],
  ["Оптимизация", "next/image уменьшает вес картинок, next/font подключает шрифты, код делится по страницам."],
  ["SEO", "Заголовок и описание страницы задаются через metadata, а готовый HTML легче читать поисковикам."],
];

const reasons = [
  "Меньше ручной настройки, чем при сборке React-приложения из отдельных библиотек",
  "Быстрая первая загрузка при правильном использовании рендеринга",
  "Frontend и backend в одном проекте",
  "Знания React остаются полезными",
];

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16">
      <section className="fade-up">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">Урок · Главная</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          Что такое Next.js?
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
          Next.js — фреймворк на основе React, который разрабатывает компания Vercel.
          React отвечает за интерфейс, а Next.js добавляет роутинг, рендеринг,
          работу с сервером и сборку проекта.
        </p>
      </section>

      <h2 className="fade-up mt-16 text-2xl font-semibold tracking-tight text-white" style={{ animationDelay: "80ms" }}>
        Возможности
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {features.map(([title, text], index) => (
          <section
            key={title}
            className={`feature-card fade-up rounded-2xl p-5 ${index === features.length - 1 ? "sm:col-span-2" : ""}`}
            style={{ animationDelay: `${140 + index * 70}ms` }}
          >
            <h3 className="text-lg font-medium text-white">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{text}</p>
          </section>
        ))}
      </div>

      <h2 className="fade-up mt-16 text-2xl font-semibold tracking-tight text-white" style={{ animationDelay: "200ms" }}>
        Почему стоит перейти с React?
      </h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {reasons.map((reason, index) => (
          <li
            key={reason}
            className="fade-up rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 text-sm leading-relaxed text-zinc-200"
            style={{ animationDelay: `${260 + index * 70}ms` }}
          >
            {reason}
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <section className="fade-up rounded-2xl border border-white/10 bg-white/[0.03] p-6" style={{ animationDelay: "480ms" }}>
          <h2 className="text-xl font-semibold text-white">Когда хватит обычного React?</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Для админок и небольших приложений, где не важны SEO и серверный рендеринг.
          </p>
        </section>
        <section className="fade-up rounded-2xl border border-white/10 bg-white/[0.03] p-6" style={{ animationDelay: "540ms" }}>
          <h2 className="text-xl font-semibold text-white">Где применяют?</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Интернет-магазины, блоги, лендинги, новостные сайты и SaaS-сервисы.
          </p>
        </section>
      </div>
    </main>
  );
}
