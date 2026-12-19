import React, { FormEvent, useEffect, useState } from 'react'
import { ArrowRightIcon, CheckIcon, MessageCircleIcon, PhoneIcon } from 'lucide-react'

import { HERO_IMAGE, PHONES } from '../data'
import { Messengers } from './Messengers'

interface EstimateSectionProps {
  initialState: string
  onSubmit?: () => void
}

export function EstimateSection({ initialState, onSubmit }: EstimateSectionProps) {
  const [submitted, setSubmitted] = useState(initialState === 'submitted')
  useEffect(() => setSubmitted(initialState === 'submitted'), [initialState])

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
    onSubmit?.()
  }

  const inputClass =
    'w-full border border-bone/15 bg-night/70 px-4 py-3.5 text-sm text-bone placeholder:text-ash/70 outline-none transition-colors duration-200 ease-out-strong focus:border-ember'

  return (
    <section id="estimate" className="relative isolate scroll-mt-16 overflow-hidden px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <img src={HERO_IMAGE} alt="" className="absolute inset-0 -z-10 h-full w-full -scale-x-100 object-cover" />
      <div className="absolute inset-0 -z-10 bg-night/55" aria-hidden="true" />
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <h2 className="max-w-xl font-serif text-5xl font-medium leading-[1.05] sm:text-6xl">Рассчитаем стоимость вашего проекта</h2>
          <p className="mt-6 max-w-lg text-base leading-7 text-bone/75">
            Оставьте телефон — специалист перезвонит, ответит на вопросы и предложит несколько вариантов под ваш бюджет. Консультация бесплатная.
          </p>
          <div className="mt-8 flex flex-col gap-3 text-sm sm:flex-row sm:flex-wrap sm:gap-x-7">
            {PHONES.map((phone) => (
              <a key={phone.href} href={phone.href} className="flex items-center gap-2 whitespace-nowrap font-semibold">
                <PhoneIcon className="h-4 w-4 text-ember" aria-hidden="true" />
                {phone.label}
              </a>
            ))}
            <span className="flex items-center gap-2 text-bone/75">
              <MessageCircleIcon className="h-4 w-4 shrink-0 text-ember" aria-hidden="true" />
              <Messengers />
            </span>
          </div>
        </div>

        {submitted ? (
          <div className="lit-edge bg-slab p-8 sm:p-10" role="status">
            <div className="flex h-12 w-12 items-center justify-center rounded-full border border-ember/50 text-ember">
              <CheckIcon className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-6 font-serif text-4xl font-medium">Заявка принята</h3>
            <p className="mt-3 text-sm leading-6 text-ash">Спасибо! Специалист свяжется с вами в ближайшее рабочее время.</p>
            <button type="button" onClick={() => setSubmitted(false)} className="mt-7 text-sm font-semibold text-ember underline underline-offset-4">
              Отправить ещё одну заявку
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="lit-edge bg-slab p-7 sm:p-9">
            <h3 className="font-serif text-3xl font-medium">Расскажите, что вам нужно</h3>
            <div className="mt-6 space-y-4">
              <label className="block">
                <span className="mb-2 block text-xs font-semibold text-bone/80">Ваше имя</span>
                <input name="name" autoComplete="name" required className={inputClass} placeholder="Как к вам обращаться" />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-semibold text-bone/80">Телефон</span>
                <input name="phone" type="tel" autoComplete="tel" required className={inputClass} placeholder="+7 (___) ___-__-__" />
              </label>
              <label className="block">
                <span className="mb-2 block text-xs font-semibold text-bone/80">Комментарий</span>
                <textarea name="comment" rows={3} className={`${inputClass} resize-none`} placeholder="Например: нужен семейный памятник" />
              </label>
            </div>
            <button
              type="submit"
              className="glow-copper mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-copper px-6 py-4 font-serif text-xl text-bone transition-colors duration-200 ease-out-strong hover:bg-copper-hover"
            >
              Получить расчёт <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </button>
            <p className="mt-4 text-[11px] leading-4 text-ash">Нажимая кнопку, вы соглашаетесь с политикой обработки персональных данных.</p>
          </form>
        )}
      </div>
    </section>
  )
}
