import Link from "next/link";
import Counter from "./Counter";

const types = [
  ["SSG (статика)", "HTML готовится заранее, при сборке. Подходит для блога и лендинга."],
  ["SSR (на сервере)", "HTML создаётся при каждом запросе. Подходит для личных и часто меняющихся данных."],
  ["ISR", "Статическая страница, которая обновляется через заданное время. Подходит для каталога товаров."],
  ["CSR (в браузере)", "Данные загружаются и отображаются в браузере. Подходит для интерактивных панелей."],
];

export default function Rendering() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16">
      <section className="fade-up">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">Урок · Рендеринг</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          Рендеринг в Next.js
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
          Рендеринг — это превращение компонентов в то, что видит пользователь.
        </p>
      </section>

      <h2 className="fade-up mt-16 text-2xl font-semibold tracking-tight text-white" style={{ animationDelay: "80ms" }}>
        Виды рендеринга
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {types.map(([name, text], index) => (
          <section
            key={name}
            className="feature-card fade-up rounded-2xl p-5"
            style={{ animationDelay: `${140 + index * 70}ms` }}
          >
            <h3 className="text-lg font-medium text-white">{name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{text}</p>
          </section>
        ))}
      </div>

      <section className="fade-up mt-8 rounded-2xl border border-white/10 bg-white/[0.03] p-6" style={{ animationDelay: "420ms" }}>
        <h2 className="text-xl font-semibold text-white">Серверные и клиентские компоненты</h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-400">
          В папке app компоненты по умолчанию серверные. Если нужны useState,
          useEffect или onClick, в начале файла пишут &quot;use client&quot;.
        </p>
      </section>

      <section className="fade-up mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-6" style={{ animationDelay: "480ms" }}>
        <h2 className="text-xl font-semibold text-white">Пример клиентского компонента</h2>
        <div className="mt-4">
          <Counter />
        </div>
      </section>

      <Link
        href="/"
        className="fade-up mt-10 inline-flex items-center rounded-full border border-white/15 px-4 py-2 text-sm text-zinc-200 transition hover:-translate-y-0.5 hover:border-white/40 hover:text-white"
        style={{ animationDelay: "540ms" }}
      >
        ← На главную
      </Link>
    </main>
  );
}
