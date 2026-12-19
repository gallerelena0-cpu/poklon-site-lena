import React from 'react'
import { StarIcon } from 'lucide-react'

import { FEATURES, PROCESS_STEPS, REVIEWS } from '../data'

export function EditorialSections() {
  return (
    <>
      <section id="process" className="scroll-mt-16 bg-night px-5 py-20 sm:px-8 lg:px-12 lg:py-28" aria-labelledby="process-heading">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 id="process-heading" className="font-serif text-5xl font-medium leading-[1.05] sm:text-6xl">Как заказать памятник</h2>
            <p className="max-w-sm text-sm leading-6 text-ash">Мы ведём проект целиком — вам не придётся координировать разных исполнителей.</p>
          </div>
          <ol className="mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {PROCESS_STEPS.map((step, index) => (
              <li key={step.title} className="border-t border-bone/15 pt-6 lg:pr-10">
                <span className="font-serif text-5xl italic leading-none text-ember">{index + 1}</span>
                <h3 className="mt-5 font-serif text-2xl font-medium">{step.title}</h3>
                <p className="mt-3 text-sm leading-6 text-ash">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-bone/10 bg-coal px-5 py-20 sm:px-8 lg:px-12 lg:py-28" aria-labelledby="why-heading">
        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <h2 id="why-heading" className="font-serif text-5xl font-medium leading-[1.05] sm:text-6xl">Более 20 лет работаем с гранитом</h2>
            <p className="mt-6 max-w-md text-base leading-7 text-ash">
              Не просто продаём памятники — отвечаем за весь результат от выбора камня до аккуратной установки.
            </p>
          </div>
          <div className="grid sm:grid-cols-2">
            {FEATURES.map(({ icon: Icon, title, text }, index) => (
              <article
                key={title}
                className={`border-t border-bone/10 py-7 sm:px-7 ${index % 2 === 1 ? 'sm:border-l' : ''} ${index < 2 ? 'sm:border-t-0 sm:pt-0' : ''}`}
              >
                <Icon className="h-5 w-5 text-ember" aria-hidden="true" />
                <h3 className="mt-4 font-serif text-2xl font-medium">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-ash">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="reviews" className="scroll-mt-16 bg-night px-5 py-20 sm:px-8 lg:px-12 lg:py-28" aria-labelledby="reviews-heading">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <h2 id="reviews-heading" className="font-serif text-5xl font-medium leading-[1.05] sm:text-6xl">Нам доверяют самое важное</h2>
            <div className="flex items-center gap-4">
              <span className="font-serif text-6xl leading-none text-ember">5,0</span>
              <div>
                <div className="flex gap-1" aria-label="5 из 5 звёзд">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <StarIcon key={star} className="h-4 w-4 fill-ember text-ember" aria-hidden="true" />
                  ))}
                </div>
                <p className="mt-1.5 text-xs text-ash">48 оценок на Яндекс Картах</p>
              </div>
            </div>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {REVIEWS.map((review, index) => (
              <article key={`${review.name}-${index}`} className="flex min-h-[260px] flex-col border border-bone/10 bg-slab p-7">
                <span className="font-serif text-6xl leading-none text-ember" aria-hidden="true">“</span>
                <p className="mt-2 font-serif text-xl leading-7 text-bone/90">{review.text}</p>
                <footer className="mt-auto border-t border-bone/10 pt-5">
                  <p className="text-sm font-semibold">{review.name}</p>
                  <p className="mt-1 text-xs text-ash">{review.source}</p>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
