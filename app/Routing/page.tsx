import Link from "next/link";

const rules = [
  ["page.js", "Содержимое страницы. Без него адрес не откроется как страница."],
  ["layout.js", "Общая обёртка, например меню и подвал. Сохраняется при переходах."],
  ["loading.js", "Показывается, пока страница загружается."],
  ["error.js", "Показывается при ошибке. Должен быть клиентским компонентом."],
  ["not-found.js", "Страница «404, не найдено»."],
];

const example = `app/
  page.js               → /
  routing/page.js       → /routing
  blog/page.js          → /blog
  blog/[slug]/page.js   → /blog/любое-название`;

export default function Routing() {
  return (
    <main className="mx-auto w-full max-w-5xl px-6 py-16">
      <section className="fade-up">
        <p className="text-xs font-medium uppercase tracking-[0.22em] text-zinc-400">Урок · Роутинг</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl">
          Роутинг в Next.js
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
          Маршруты создаются папками внутри app: отдельно настраивать роутер не нужно.
        </p>
      </section>

      <h2 className="fade-up mt-16 text-2xl font-semibold tracking-tight text-white" style={{ animationDelay: "80ms" }}>
        Структура
      </h2>
      <pre
        className="fade-up mt-6 overflow-x-auto rounded-2xl border border-white/10 bg-black/40 p-6 font-mono text-sm leading-7 text-zinc-200"
        style={{ animationDelay: "140ms" }}
      >
        {example}
      </pre>

      <h2 className="fade-up mt-16 text-2xl font-semibold tracking-tight text-white" style={{ animationDelay: "180ms" }}>
        Специальные файлы
      </h2>
      <ul className="mt-6 grid gap-3">
        {rules.map(([file, text], index) => (
          <li
            key={file}
            className="feature-card fade-up rounded-2xl px-5 py-4 text-sm leading-relaxed text-zinc-300"
            style={{ animationDelay: `${220 + index * 70}ms` }}
          >
            <b className="font-mono text-white">{file}</b>
            <span className="text-zinc-500"> — </span>
            {text}
          </li>
        ))}
      </ul>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <section className="fade-up rounded-2xl border border-white/10 bg-white/[0.03] p-6" style={{ animationDelay: "520ms" }}>
          <h2 className="text-xl font-semibold text-white">Переходы</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Для ссылок используют компонент Link: страница меняется без полной перезагрузки.
            Для перехода из кода, например после отправки формы, есть useRouter
            из next/navigation (в клиентском компоненте).
          </p>
        </section>
        <section className="fade-up rounded-2xl border border-white/10 bg-white/[0.03] p-6" style={{ animationDelay: "580ms" }}>
          <h2 className="text-xl font-semibold text-white">Динамические маршруты</h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            Папка [slug] позволяет одним файлом показывать много страниц, например статьи или товары.
          </p>
        </section>
      </div>

      <Link
        href="/"
        className="fade-up mt-10 inline-flex items-center rounded-full border border-white/15 px-4 py-2 text-sm text-zinc-200 transition hover:-translate-y-0.5 hover:border-white/40 hover:text-white"
        style={{ animationDelay: "640ms" }}
      >
        ← На главную
      </Link>
    </main>
  );
}
