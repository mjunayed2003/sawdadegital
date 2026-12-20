"use client";

import React, { useState } from 'react';
import Image from 'next/image';

export interface FilterOption {
  id: string;
  name: string;
}

export interface ProjectCardItem {
  id: number;
  image: string;
  title: string;
  category: string;
  filterKey: string;
}

interface ProjectsFilterGridProps {
  filters: FilterOption[];
  projects3Col: ProjectCardItem[];
  projects2Col: ProjectCardItem[];
}

export default function ProjectsFilterGrid({
  filters,
  projects3Col,
  projects2Col,
}: ProjectsFilterGridProps) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered3Col =
    activeFilter === 'all'
      ? projects3Col
      : projects3Col.filter((p) => p.filterKey === activeFilter);
  const filtered2Col =
    activeFilter === 'all'
      ? projects2Col
      : projects2Col.filter((p) => p.filterKey === activeFilter);

  return (
    <>
      <div className="flex justify-center mb-12 px-4">
        <div className="flex flex-wrap items-center justify-center gap-2 bg-white/70 dark:bg-white/5 backdrop-blur-sm p-1.5 sm:p-2 rounded-2xl sm:rounded-full border border-slate-200/80 dark:border-white/10 shadow-sm">
          {filters.map((filter) => (
            <button
              type="button"
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 sm:px-6 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-300 cursor-pointer ${
                activeFilter === filter.id
                  ? 'bg-[#9D224D] text-white shadow-md'
                  : 'bg-transparent text-slate-600 dark:text-gray-300 hover:bg-white dark:hover:bg-white/10 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 max-w-7xl">
        {filtered3Col.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {filtered3Col.map((project) => (
              <div
                key={project.id}
                className="group relative rounded-3xl overflow-hidden bg-white dark:bg-[#1a1a1a] shadow-sm border border-slate-100 dark:border-white/10 hover:shadow-2xl transition-all duration-500 aspect-[4/3] flex flex-col"
              >
                <div className="h-8 bg-slate-50 dark:bg-white/5 border-b border-slate-100 dark:border-white/10 flex items-center px-4 gap-1.5 shrink-0">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 relative overflow-hidden bg-slate-100 dark:bg-[#262626]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={600}
                    height={400}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="text-[#9D224D] text-xs font-bold uppercase tracking-wider mb-1">
                      {project.category}
                    </span>
                    <h3 className="text-white text-lg font-bold translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filtered2Col.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-24">
            {filtered2Col.map((project) => (
              <div
                key={project.id}
                className="group relative rounded-3xl overflow-hidden bg-white dark:bg-[#1a1a1a] shadow-sm border border-slate-100 dark:border-white/10 hover:shadow-2xl transition-all duration-500 aspect-[16/10] flex flex-col"
              >
                <div className="h-8 bg-slate-50 dark:bg-white/5 border-b border-slate-100 dark:border-white/10 flex items-center px-4 gap-1.5 shrink-0">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
                </div>
                <div className="flex-1 relative overflow-hidden bg-slate-100 dark:bg-[#262626]">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={800}
                    height={500}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                    <span className="text-[#9D224D] text-xs font-bold uppercase tracking-wider mb-1">
                      {project.category}
                    </span>
                    <h3 className="text-white text-2xl font-bold translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
