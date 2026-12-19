import React from 'react'

import { ESTIMATE_HREF, HERO_IMAGE, SLAB_IMAGE, TRUST_ITEMS } from '../data'

interface HeroProps {
  title: string
  subtitle: string
}

export function Hero({ title, subtitle }: HeroProps) {
  return (
    <section className="bg-night" aria-labelledby="hero-heading">
      <div className="relative isolate overflow-hidden">
        <img src={HERO_IMAGE} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-night/45" aria-hidden="true" />
        <div className="mx-auto flex min-h-[560px] max-w-[1100px] flex-col items-center justify-center px-5 py-24 text-center sm:min-h-[640px] sm:px-8 lg:min-h-[700px]">
          <h1
            id="hero-heading"
            className="whitespace-pre-line font-serif text-[44px] font-medium leading-[1.02] tracking-[-0.01em] text-bone sm:text-7xl lg:text-[96px]"
          >
            {title}
          </h1>
          <p className="mt-7 max-w-xl font-serif text-xl leading-snug text-bone/80 sm:text-2xl">{subtitle}</p>
          <div className="mt-11 flex w-full flex-col items-center justify-center gap-4 sm:w-auto sm:flex-row sm:gap-5">
            <a
              href={ESTIMATE_HREF}
              target="_blank"
              rel="noreferrer"
              className="glow-copper inline-flex w-full items-center justify-center whitespace-nowrap rounded-full bg-copper px-9 py-4 font-serif text-xl text-bone transition-colors duration-200 ease-out-strong hover:bg-copper-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember sm:w-auto"
            >
              Рассчитать стоимость
            </a>
            <a
              href="#catalog"
              className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-full border border-bone/25 bg-night/40 px-9 py-4 font-serif text-xl text-bone/90 transition-colors duration-200 ease-out-strong hover:border-ember/60 hover:text-bone focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ember sm:w-auto"
            >
              Смотреть каталог
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] px-5 pb-20 pt-14 sm:px-8 lg:px-12 lg:pb-24">
        <p className="text-center font-serif text-xl italic text-ash sm:text-2xl">
          Каждый камень хранит память. Мы поможем её сохранить.
        </p>
        <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_ITEMS.map(({ title, text }) => (
            <li key={title} className="lit-edge relative isolate flex min-h-[150px] flex-col items-center justify-center overflow-hidden bg-slab px-6 py-8 text-center">
              <img src={SLAB_IMAGE} alt="" className="absolute inset-0 -z-10 h-full w-full object-cover opacity-60" />
              <div className="absolute inset-0 -z-10 bg-night/35" aria-hidden="true" />
              <p className="font-serif text-2xl text-ember">{title}</p>
              <p className="mt-1.5 text-sm text-bone/85">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
