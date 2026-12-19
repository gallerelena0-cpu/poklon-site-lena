import React, { useState } from 'react'
import { MailIcon, MenuIcon, PhoneIcon, XIcon } from 'lucide-react'

import { BRAND, EMAILS, ESTIMATE_HREF, MENU, PHONES } from '../data'
import { BrandMark } from './BrandMark'
import { Messengers } from './Messengers'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      <header className="border-b border-bone/10 bg-coal">
        <div className="mx-auto grid max-w-[1400px] gap-8 px-5 py-6 sm:px-8 lg:grid-cols-[1fr_auto] lg:items-center lg:px-12">
          <a href="#top" className="flex min-w-0 items-center gap-4 sm:gap-5" aria-label="POKLON.RU — на главную">
            <BrandMark className="h-12 w-12 shrink-0 text-ember sm:h-16 sm:w-16" />
            <span className="min-w-0">
              <span className="block font-serif text-base text-ember sm:text-lg">{BRAND.studio}</span>
              <span className="block font-serif text-base italic text-bone/85 sm:text-lg">{BRAND.author}</span>
              <span className="mt-1.5 block whitespace-nowrap font-brand text-3xl leading-none tracking-[0.06em] text-bone sm:text-4xl">{BRAND.name}</span>
              <span className="mt-2 block text-xs text-ash sm:text-sm">{BRAND.tagline}</span>
            </span>
          </a>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-8">
            <div className="flex flex-col gap-1 text-sm lg:items-end lg:text-right">
              {PHONES.map((phone, index) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className={`flex items-center gap-2 whitespace-nowrap transition-colors duration-200 ease-out-strong hover:text-ember ${index === 0 ? 'text-lg font-semibold text-bone sm:text-xl' : 'text-base font-semibold text-bone/85'}`}
                >
                  {index === 0 && <PhoneIcon className="h-4 w-4 text-ember" aria-hidden="true" />}
                  {phone.label}
                </a>
              ))}
              <Messengers className="mt-1 text-bone/80 lg:justify-end" />
              <span className="mt-1 flex flex-wrap gap-x-3 gap-y-1 lg:justify-end">
                {EMAILS.map((email) => (
                  <a key={email} href={`mailto:${email}`} className="flex items-center gap-1.5 text-ash transition-colors duration-200 ease-out-strong hover:text-bone">
                    <MailIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    {email}
                  </a>
                ))}
              </span>
            </div>
            <a
              href={ESTIMATE_HREF}
              target="_blank"
              rel="noreferrer"
              className="glow-copper inline-flex items-center justify-center whitespace-nowrap rounded-full bg-copper px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-bone transition-colors duration-200 ease-out-strong hover:bg-copper-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember"
            >
              Рассчитать стоимость
            </a>
          </div>
        </div>
      </header>

      <nav className="sticky top-0 z-50 border-b border-bone/10 bg-night/95 backdrop-blur" aria-label="Основное меню">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:justify-center lg:px-12">
          {/* Кнопка бургер-меню для телефонов и планшетов */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex items-center gap-2.5 py-3.5 font-serif text-lg text-bone transition-colors hover:text-ember lg:hidden"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <XIcon className="h-5 w-5 text-ember" aria-hidden="true" />
            ) : (
              <MenuIcon className="h-5 w-5 text-ember" aria-hidden="true" />
            )}
            <span>Разделы каталога</span>
          </button>

          {/* Десктопное меню (скрыто на мобильных) */}
          <div className="hidden lg:flex lg:items-center lg:justify-center">
            {MENU.map((item, index) => (
              <React.Fragment key={item.label}>
                {index > 0 && <span className="px-5 text-ash/50" aria-hidden="true">·</span>}
                <a
                  href={item.href}
                  className="whitespace-nowrap py-4 font-serif text-lg text-bone/85 transition-colors duration-200 ease-out-strong hover:text-ember"
                >
                  {item.label}
                </a>
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Выпадающий список для телефонов */}
        {mobileMenuOpen && (
          <div className="border-t border-bone/10 bg-coal px-5 py-3 lg:hidden">
            <div className="flex flex-col divide-y divide-bone/10">
              {MENU.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 font-serif text-lg text-bone/90 transition-colors hover:text-ember"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>
    </>
  )
}
