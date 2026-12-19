import React, { useState } from 'react'
import { ArrowRightIcon, ChevronDownIcon } from 'lucide-react'

import { CATALOG_CARDS, CATALOG_TREE } from '../data'

const RECIPIENTS = ['Все', 'Маме', 'Папе', 'Дочери', 'Сыну', 'Ребёнку', 'Военному']
const PRICES = ['Недорогие', 'Премиум']

export function CatalogSection() {
  const [treeOpen, setTreeOpen] = useState(false)
  const [activeFilter, setActiveFilter] = useState('Все')
  const filterClass = (filter: string) =>
    `whitespace-nowrap rounded-full border px-4 py-1.5 text-sm transition-colors duration-200 ease-out-strong ${
      activeFilter === filter ? 'border-ember bg-ember text-night' : 'border-bone/20 text-bone/80 hover:border-ember/70 hover:text-bone'
    }`

  return (
    <section id="catalog" className="scroll-mt-16 border-t border-bone/10 bg-night px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <h2 className="max-w-3xl font-serif text-5xl font-medium leading-[1.05] sm:text-6xl">Памятники из натурального гранита</h2>
          <p className="max-w-md text-sm leading-6 text-ash">Подберём форму, камень и оформление под ваш бюджет. Каждый проект можно изменить индивидуально.</p>
        </div>

        <button
          type="button"
          className="mt-10 flex w-full items-center justify-between border border-bone/15 bg-slab px-5 py-4 text-sm font-semibold lg:hidden"
          onClick={() => setTreeOpen((open) => !open)}
          aria-expanded={treeOpen}
        >
          Разделы каталога
          <ChevronDownIcon className={`h-5 w-5 transition-transform duration-200 ease-out-strong ${treeOpen ? 'rotate-180' : ''}`} />
        </button>

        <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-[250px_1fr] lg:gap-12">
          <aside className={`${treeOpen ? 'block' : 'hidden'} h-fit lg:block`} aria-label="Разделы каталога">
            {CATALOG_TREE.map((group, groupIndex) => (
              <div key={group.title} className={groupIndex > 0 ? 'mt-8' : ''}>
                <h3 className="border-b border-bone/15 pb-2.5 font-serif text-xl text-ember">{group.title}</h3>
                <ul className="mt-3 space-y-2">
                  {group.items.map((item, itemIndex) => (
                    <li key={item.name} className={item.count === 0 ? 'opacity-40' : ''}>
                      <a
                        href="#estimate"
                        className={`flex justify-between gap-3 text-sm transition-colors duration-200 ease-out-strong hover:text-ember ${
                          groupIndex === 0 && itemIndex === 0 ? 'font-semibold text-bone' : 'text-bone/80'
                        }`}
                      >
                        <span>{item.name}</span>
                        {item.count > 0 ? <span className="text-ash">{item.count}</span> : item.count === 0 ? <span className="text-[11px] text-ash">скоро</span> : null}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </aside>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Фильтр каталога">
              <span className="mr-1 font-serif text-lg italic text-ash">Кому</span>
              {RECIPIENTS.map((filter) => (
                <button key={filter} type="button" onClick={() => setActiveFilter(filter)} className={filterClass(filter)} aria-pressed={activeFilter === filter}>
                  {filter}
                </button>
              ))}
              <span className="ml-0 mr-1 font-serif text-lg italic text-ash sm:ml-4">Цена</span>
              {PRICES.map((filter) => (
                <button key={filter} type="button" onClick={() => setActiveFilter(filter)} className={filterClass(filter)} aria-pressed={activeFilter === filter}>
                  {filter}
                </button>
              ))}
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {CATALOG_CARDS.map((card, index) => (
                <a
                  key={card.id}
                  href={card.id === 'color-granite' ? '#stones' : '#estimate'}
                  className="group flex flex-col bg-slab focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember"
                >
                  <div className="relative aspect-[4/4.5] overflow-hidden bg-coal">
                    <img
                      src={card.image}
                      alt={card.name}
                      className="h-full w-full object-cover brightness-[0.82] transition-[transform,filter] duration-300 ease-out-strong group-hover:scale-[1.03] group-hover:brightness-95"
                    />
                    {index === 0 && (
                      <span className="absolute left-4 top-4 rounded-full bg-night/80 px-3 py-1.5 font-serif text-sm italic text-ember">Популярное</span>
                    )}
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-4 border border-t-0 border-bone/10 p-5">
                    <div>
                      <h3 className="font-serif text-2xl font-medium leading-tight">{card.name}</h3>
                      <p className="mt-1 text-xs text-ash">{card.count}</p>
                    </div>
                    <ArrowRightIcon className="mt-1.5 h-5 w-5 shrink-0 text-ember transition-transform duration-200 ease-out-strong group-hover:translate-x-1" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
