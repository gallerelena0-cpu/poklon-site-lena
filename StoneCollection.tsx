import React from 'react'
import { ArrowRightIcon } from 'lucide-react'

import { SLAB_IMAGE, STONES } from '../data'

export function StoneCollection() {
  return (
    <section id="stones" className="scroll-mt-16 bg-coal px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="font-serif text-5xl font-medium leading-[1.05] sm:text-6xl">Цветные граниты</h2>
          <p className="max-w-md text-sm leading-6 text-ash">
            Одними из первых привезли в Москву импортный цветной гранит. Образцы можно посмотреть вживую на выставке в Перепечино.
          </p>
        </div>

        <div className="no-scrollbar -mx-5 mt-12 flex snap-x gap-5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
          {STONES.map((stone) => (
            <a key={stone.title} href="#catalog" className="group flex w-[78%] shrink-0 snap-start flex-col bg-slab sm:w-auto">
              <div className="lit-edge relative aspect-[4/3] overflow-hidden" style={{ backgroundColor: stone.color }}>
                <img src={SLAB_IMAGE} alt="" className="h-full w-full object-cover opacity-25 mix-blend-luminosity" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-serif text-2xl font-medium transition-colors duration-200 ease-out-strong group-hover:text-ember">{stone.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ash">{stone.text}</p>
                <p className="mt-auto pt-4 font-serif text-base italic text-ember">{stone.names}</p>
              </div>
            </a>
          ))}
          <a
            href="#catalog"
            className="group flex w-[78%] shrink-0 snap-start flex-col justify-between border border-ember/35 p-6 transition-colors duration-200 ease-out-strong hover:border-ember sm:w-auto"
          >
            <span className="font-serif text-3xl">Все граниты</span>
            <span className="mt-6 flex items-center gap-2 text-sm font-semibold text-ember">
              Смотреть каталог камня
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-200 ease-out-strong group-hover:translate-x-1" />
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
