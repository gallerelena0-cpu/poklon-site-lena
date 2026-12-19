import React from 'react'
import { ArrowRightIcon, MailIcon, MapPinIcon } from 'lucide-react'

import { BRAND, EMAILS, EXHIBITION_ADDRESS, LOCATIONS, MENU, PHONES, YANDEX_MAPS_URL, YANDEX_WIDGET_URL } from '../data'
import { BrandMark } from './BrandMark'
import { Messengers } from './Messengers'

export function ContactsAndFooter() {
  return (
    <>
      <section id="contacts" className="scroll-mt-16 bg-night px-5 py-20 sm:px-8 lg:px-12 lg:py-28" aria-labelledby="contacts-heading">
        <div className="mx-auto max-w-[1400px]">
          <h2 id="contacts-heading" className="font-serif text-5xl font-medium leading-[1.05] sm:text-6xl">Где нас найти</h2>

          <div className="mt-12 grid gap-px bg-bone/10 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="flex flex-col bg-night p-7 sm:p-10">
              <MapPinIcon className="h-5 w-5 text-ember" aria-hidden="true" />
              <h3 className="mt-5 font-serif text-3xl font-medium">Выставка</h3>
              <p className="mt-4 text-xl font-medium leading-8">{EXHIBITION_ADDRESS}</p>
              <p className="mt-2 text-sm leading-6 text-ash">Основная точка для розничных клиентов: здесь можно увидеть модели вживую.</p>
              <div className="mt-6 space-y-1.5 text-sm">
                {PHONES.map((phone) => (
                  <a key={phone.href} href={phone.href} className="block font-semibold transition-colors duration-200 ease-out-strong hover:text-ember">{phone.label}</a>
                ))}
                <Messengers className="pt-1 text-bone/80" />
              </div>
              <a
                href={YANDEX_MAPS_URL}
                target="_blank"
                rel="noreferrer"
                className="glow-copper mt-8 inline-flex w-full items-center justify-center gap-2 self-start whitespace-nowrap rounded-full bg-copper px-7 py-3.5 font-serif text-lg text-bone transition-colors duration-200 ease-out-strong hover:bg-copper-hover sm:w-auto lg:mt-auto"
              >
                Открыть на Яндекс.Картах
                <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
            <div className="relative min-h-[360px] bg-coal lg:min-h-[460px]">
              <iframe
                src={YANDEX_WIDGET_URL}
                title="Поклон.ру — Перепечинское кладбище на Яндекс.Картах"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                allowFullScreen
              />
            </div>
          </div>

          <div className="mt-px grid gap-px bg-bone/10 md:grid-cols-2">
            {LOCATIONS.filter((location) => location.title !== 'Выставка').map((location) => {
              const Icon = location.icon
              return (
                <article key={location.title} className="flex flex-col bg-night p-7 sm:p-10">
                  <Icon className="h-5 w-5 text-ember" aria-hidden="true" />
                  <h3 className="mt-5 font-serif text-3xl font-medium">{location.title}</h3>
                  <p className="mt-4 max-w-xl text-base font-medium leading-7">{location.address}</p>
                  <p className="mt-2 max-w-xl text-sm leading-6 text-ash">{location.note}</p>
                  <a href={location.ctaHref} className="group mt-auto inline-flex items-center gap-2 pt-7 text-sm font-semibold text-ember">
                    {location.ctaLabel}
                    <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-out-strong group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                </article>
              )
            })}
            <article className="flex flex-col bg-night p-7 sm:p-10">
              <MailIcon className="h-5 w-5 text-ember" aria-hidden="true" />
              <h3 className="mt-5 font-serif text-3xl font-medium">Почта</h3>
              <div className="mt-4 space-y-2">
                {EMAILS.map((email) => (
                  <a key={email} href={`mailto:${email}`} className="block text-base font-medium transition-colors duration-200 ease-out-strong hover:text-ember">{email}</a>
                ))}
              </div>
            </article>
          </div>
        </div>
      </section>

      <footer className="border-t border-bone/10 bg-coal px-5 pb-10 pt-14 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-[1400px]">
          <div className="grid gap-10 border-b border-bone/10 pb-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-start gap-3">
              <BrandMark className="h-11 w-11 shrink-0 text-ember" />
              <div>
                <p className="font-serif text-base text-ember">{BRAND.studio}</p>
                <p className="font-serif text-base italic text-bone/80">{BRAND.author}</p>
                <p className="mt-1.5 whitespace-nowrap font-brand text-xl tracking-[0.06em]">{BRAND.name}</p>
                <p className="mt-1.5 text-xs text-ash">{BRAND.tagline}</p>
              </div>
            </div>
            <div>
              <p className="font-serif text-lg italic text-ash">Связаться</p>
              {PHONES.map((phone) => (
                <a key={phone.href} href={phone.href} className="mt-2 block text-sm first-of-type:mt-3">{phone.label}</a>
              ))}
              <p className="mt-3 text-sm text-ash">Выставка: {EXHIBITION_ADDRESS}</p>
            </div>
            <div>
              <p className="font-serif text-lg italic text-ash">Написать</p>
              {EMAILS.map((email) => (
                <a key={email} href={`mailto:${email}`} className="mt-2 flex items-center gap-2 text-sm first-of-type:mt-3">
                  <MailIcon className="h-4 w-4 text-ember" aria-hidden="true" />
                  {email}
                </a>
              ))}
              <Messengers className="mt-3 text-sm text-bone/75" />
            </div>
            <div>
              <p className="font-serif text-lg italic text-ash">Разделы</p>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {MENU.map((item) => (
                  <a key={item.label} href={item.href} className="text-sm text-bone/75 transition-colors duration-200 ease-out-strong hover:text-ember">
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-between gap-3 pt-7 text-xs text-ash sm:flex-row">
            <p>© 2026 POKLON.RU</p>
            <p>Изделия из натурального гранита</p>
          </div>
        </div>
      </footer>
    </>
  )
}
