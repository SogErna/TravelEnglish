const modules = [
  {
    title: '1. Аэропорт без стресса',
    text: 'Регистрация, паспортный контроль, вопросы на таможне — всё на английском.',
    result: 'Уверенность уже в первые часы за границей.',
    icon: '✈️',
  },
  {
    title: '2. В отеле: заселение и помощь',
    text: 'Как попросить сменить номер, вызвать уборку или спросить про Wi‑Fi.',
    result: 'Практика вежливых фраз и повседневной лексики.',
    icon: '🏨',
  },
  {
    title: '3. Кафе и рестораны',
    text: 'Заказ еды, вопросы про аллергены, счёт и чаевые.',
    result: 'Развитие гастрономического словаря и уверенности в общении.',
    icon: '🍽️',
  },
  {
    title: '4. На улице: ориентирование и просьбы',
    text: 'Как спросить дорогу, вызвать такси или найти аптеку.',
    result: 'Понимание устной речи и произношения в реальных ситуациях.',
    icon: '🗺️',
  },
  {
    title: '5. Экстренные случаи',
    text: 'Потеря вещей, болезнь, помощь полиции — всё это на английском.',
    result: 'Важные фразы, которые могут спасти отпуск.',
    icon: '🚨',
  },
  {
    title: '6–8. Туризм и развлечения',
    text: 'Покупка билетов, экскурсии, общение с гидами, музеи и парки.',
    result: 'Погружение в культурный контекст через язык.',
    icon: '🎟️',
  },
  {
    title: '9. Дружба в путешествиях',
    text: 'Как познакомиться с другими детьми или подростками за границей.',
    result: 'Игровая практика диалогов и неформального общения.',
    icon: '🤝',
  },
  {
    title: '10. Дипломный проект: «Мой идеальный отпуск»',
    text: 'Ребёнок планирует воображаемое путешествие и представляет его на английском.',
    result: 'Развитие связной речи и творческого самовыражения.',
    icon: '🌍',
  },
]

const features = [
  'Акцент на практическую, живую речь, а не на грамматику ради грамматики.',
  'Все ситуации — из реальной жизни путешественника.',
  'Интерактивные задания: ролевые игры, аудиоситуации, мини-квесты.',
  'Ребёнок выходит на уровень A2–B1 (Pre-Intermediate) за курс.',
]

const routePreview = [
  ['Check-in', 'Аэропорт, паспортный контроль, таможня'],
  ['Stay', 'Отель, помощь, Wi‑Fi, бытовые ситуации'],
  ['Food', 'Кафе, рестораны, заказ, счёт'],
  ['City', 'Как спросить дорогу, вызвать такси, найти аптеку'],
  ['Safety', 'Потеря вещей, здоровье, полиция'],
]

const groups = [
  ['Первая группа', '4–5 класс'],
  ['Вторая группа', '6–8 класс'],
]

const schedule = [
  ['Четверг, 15:00 (МСК)', 'группа 4–5 класс'],
  ['Пятница, 15:30 (МСК)', 'группа 6–8 класс'],
]

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#07111a] text-white">
      <div className="relative isolate">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(34,211,238,0.20),transparent_30%),radial-gradient(circle_at_80%_20%,rgba(251,146,60,0.18),transparent_24%),linear-gradient(180deg,#07111a_0%,#08131d_45%,#050b12_100%)]" />
        <div className="absolute inset-x-0 top-0 -z-10 h-72 bg-gradient-to-b from-cyan-400/10 via-amber-300/5 to-transparent blur-3xl" />
        <div className="absolute left-0 right-0 top-[26rem] -z-10 h-px bg-gradient-to-r from-transparent via-amber-300/50 to-transparent" />

        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07111a]/70 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/80">Travel English</p>
              <h1 className="text-lg font-semibold sm:text-xl">Английский для путешествий</h1>
            </div>
            <a
              href="#signup"
              className="rounded-full border border-cyan-300/40 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:border-cyan-200 hover:bg-cyan-300/20 hover:shadow-[0_0_25px_rgba(34,211,238,0.2)]"
            >
              Записаться
            </a>
          </div>
        </header>

        <main>
          <section className="mx-auto grid max-w-7xl gap-12 px-4 pb-20 pt-14 sm:px-6 md:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:pt-24">
            <div className="self-center">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/20 bg-white/5 px-4 py-2 text-sm text-amber-200 shadow-[0_0_30px_rgba(251,146,60,0.08)] backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-amber-300 shadow-[0_0_12px_rgba(252,211,77,0.9)]" />
                Набор открыт
              </div>

              <h2 className="max-w-3xl text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                Курс, после которого ребёнок
                <span className="bg-gradient-to-r from-cyan-300 via-teal-200 to-amber-200 bg-clip-text text-transparent">
                  {' '}заговорит в путешествии{' '}
                </span>
                без страха
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                Мечтаете свободно общаться за границей — от заказа кофе до поиска утраченного чемодана? Этот курс
                научит вашего ребёнка реальному разговорному английскому, который пригодится в отпуске, поездках и
                будущих путешествиях.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#program"
                  className="rounded-2xl bg-gradient-to-r from-cyan-300 to-teal-300 px-6 py-4 text-center text-base font-semibold text-slate-950 transition hover:-translate-y-0.5 hover:shadow-[0_15px_50px_rgba(45,212,191,0.25)]"
                >
                  Смотреть программу
                </a>
                <a
                  href="#schedule"
                  className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-center text-base font-semibold text-white transition hover:bg-white/10"
                >
                  Узнать расписание
                </a>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {[
                  ['2 группы', '4–5 класс и 6–8 класс'],
                  ['До 6 детей', 'максимум внимания каждому'],
                  ['A2–B1', 'результат за курс'],
                ].map(([title, text]) => (
                  <div
                    key={title}
                    className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-[0_10px_40px_rgba(0,0,0,0.25)] backdrop-blur-sm"
                  >
                    <div className="text-xl font-semibold text-cyan-200">{title}</div>
                    <div className="mt-2 text-sm leading-6 text-slate-300">{text}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-300/20 via-transparent to-amber-300/20 blur-2xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-8">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.35em] text-cyan-300/75">Departure board</p>
                    <p className="mt-2 text-2xl font-semibold">Маршрут курса</p>
                  </div>
                  <div className="rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm text-amber-200">
                    10 уроков
                  </div>
                </div>

                <div className="space-y-4">
                  {routePreview.map(([title, text], index) => (
                    <div key={title} className="flex items-start gap-4 rounded-2xl border border-white/10 bg-black/20 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-cyan-300/15 text-sm font-bold text-cyan-200 shadow-neon">
                        {index + 1}
                      </div>
                      <div>
                        <div className="font-medium text-white">{title}</div>
                        <div className="mt-1 text-sm leading-6 text-slate-300">{text}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-2xl border border-dashed border-cyan-300/30 bg-cyan-300/10 p-5 text-sm leading-7 text-cyan-50">
                  Курс собран так, чтобы ребёнок не просто учил слова, а чувствовал себя уверенно в реальных поездках —
                  от аэропорта до прогулки по незнакомому городу.
                </div>
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-7 shadow-[0_10px_50px_rgba(0,0,0,0.2)] backdrop-blur-sm">
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Для кого</p>
                <h3 className="mt-3 text-2xl font-semibold">Две возрастные группы</h3>
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {groups.map(([label, value]) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-black/20 p-5">
                      <div className="text-sm text-slate-400">{label}</div>
                      <div className="mt-2 text-xl font-semibold text-amber-200">{value}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/6 to-white/3 p-7 shadow-[0_10px_50px_rgba(0,0,0,0.2)] backdrop-blur-sm">
                <p className="text-sm uppercase tracking-[0.35em] text-amber-200/80">Что потребуется</p>
                <h3 className="mt-3 text-2xl font-semibold">Техника для комфортных занятий</h3>
                <div className="mt-6 space-y-4">
                  {[
                    'Стационарный компьютер или ноутбук с наушниками и микрофоном',
                    'Стабильный интернет и Zoom',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-black/20 p-4">
                      <span className="mt-1 text-amber-200">✦</span>
                      <span className="text-slate-200">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section id="program" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Программа курса</p>
                <h3 className="mt-3 text-3xl font-semibold sm:text-4xl">Маршрут из 10 уроков</h3>
              </div>
              <p className="max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Каждый модуль — это не сухая тема из учебника, а узнаваемая жизненная ситуация, в которой английский
                нужен здесь и сейчас.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {modules.map((module) => (
                <article
                  key={module.title}
                  className="group rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-[0_10px_40px_rgba(0,0,0,0.18)] transition duration-300 hover:-translate-y-1 hover:border-cyan-300/30 hover:shadow-[0_16px_60px_rgba(34,211,238,0.14)]"
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300/20 to-amber-300/20 text-2xl shadow-neon">
                    {module.icon}
                  </div>
                  <h4 className="text-xl font-semibold leading-8">{module.title}</h4>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{module.text}</p>
                  <div className="mt-5 rounded-2xl border border-amber-300/15 bg-amber-300/10 p-4 text-sm leading-7 text-amber-50">
                    👉 {module.result}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-7 shadow-[0_10px_50px_rgba(0,0,0,0.2)] backdrop-blur-sm sm:p-8 lg:p-10">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Почему курс особенный</p>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {features.map((feature, index) => (
                  <div key={feature} className="rounded-2xl border border-white/10 bg-black/20 p-5">
                    <div className="mb-3 text-sm font-semibold text-cyan-200">0{index + 1}</div>
                    <div className="text-base leading-7 text-slate-200">{feature}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section id="schedule" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
              <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-300/10 via-transparent to-transparent p-7 shadow-[0_10px_50px_rgba(0,0,0,0.18)] backdrop-blur-sm">
                <p className="text-sm uppercase tracking-[0.35em] text-cyan-300/80">Расписание</p>
                <h3 className="mt-3 text-3xl font-semibold">Удобные слоты для двух групп</h3>
                <div className="mt-8 space-y-4">
                  {schedule.map(([time, group]) => (
                    <div key={time} className="rounded-2xl border border-white/10 bg-black/20 p-5">
                      <div className="text-lg font-semibold text-amber-200">{time}</div>
                      <div className="mt-2 text-slate-300">{group}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-white/5 p-7 shadow-[0_10px_50px_rgba(0,0,0,0.2)] backdrop-blur-sm">
                <p className="text-sm uppercase tracking-[0.35em] text-amber-200/80">Стоимость</p>
                <h3 className="mt-3 text-3xl font-semibold">Формат оплаты</h3>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-cyan-300/20 bg-cyan-300/10 p-6 shadow-neon">
                    <div className="text-sm text-cyan-100/80">Полный курс</div>
                    <div className="mt-3 text-3xl font-bold text-white">12 000 руб</div>
                    <div className="mt-3 text-sm leading-6 text-slate-300">
                      10 уроков с практикой разговорных ситуаций для путешествий.
                    </div>
                  </div>
                  <div className="rounded-3xl border border-amber-300/20 bg-amber-300/10 p-6 shadow-sunset">
                    <div className="text-sm text-amber-100/80">Абонемент</div>
                    <div className="mt-3 text-3xl font-bold text-white">1 300 руб / урок</div>
                    <div className="mt-3 text-sm leading-6 text-slate-300">
                      Подойдёт тем, кто предпочитает оплачивать занятия поэтапно.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(34,211,238,0.12),rgba(251,146,60,0.12))] p-8 shadow-[0_20px_80px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:p-10 lg:p-12">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/80">Набор открыт</p>
              <h3 className="mt-4 max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl">
                Маленькие группы, максимум 6 детей, много живой практики и реальное ощущение: «Я правда могу говорить
                по-английски»
              </h3>
              <p className="mt-5 max-w-3xl text-base leading-8 text-slate-200">
                Места ограничены. Запишитесь сейчас — и следующее путешествие станет первым, где ваш ребёнок заговорит
                по-английски без страха.
              </p>
            </div>
          </section>
        </main>

        <footer id="signup" className="px-4 pb-10 pt-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <a
              href="#"
              className="group flex w-full items-center justify-center rounded-[2rem] border border-amber-300/30 bg-gradient-to-r from-amber-300 via-orange-300 to-cyan-300 px-6 py-6 text-center text-xl font-bold text-slate-950 shadow-sunset transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_80px_rgba(34,211,238,0.25)] sm:text-2xl"
            >
              Записаться на курс
            </a>
          </div>
        </footer>
      </div>
    </div>
  )
}
