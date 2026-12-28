import { useEffect, useState } from 'react';
import { STORY_CHAPTERS } from '../data/productStory';
import { t } from '../data/content';
import { Language } from '../types/site';

interface ChapterNavProps {
  lang: Language;
}

export function ChapterNav({ lang }: ChapterNavProps) {
  const isAr = lang === 'ar';
  const [activeId, setActiveId] = useState<string>(STORY_CHAPTERS[0].id);

  useEffect(() => {
    const sections = STORY_CHAPTERS.map((chapter) =>
      document.getElementById(chapter.id)
    ).filter((el): el is HTMLElement => Boolean(el));

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollToChapter = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isDarkSection = activeId === 'ch0' || activeId === 'ch1';

  return (
    <nav
      aria-label={isAr ? 'فصول الصفحة' : 'Story chapters'}
      className={`hidden 2xl:flex fixed top-1/2 -translate-y-1/2 ${
        isAr ? 'left-5' : 'right-5'
      } z-30 flex-col gap-1 transition-colors duration-300`}
    >
      {STORY_CHAPTERS.map((chapter) => {
        const active = activeId === chapter.id;
        return (
          <button
            key={chapter.id}
            type="button"
            onClick={() => scrollToChapter(chapter.id)}
            aria-current={active ? 'location' : undefined}
            className={`group flex items-center gap-2.5 ${
              isAr ? 'flex-row' : 'flex-row-reverse'
            } px-2 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap`}
          >
            <span
              className={`h-[1.5px] transition-all duration-200 ${
                active
                  ? 'w-7 bg-[#10B981]'
                  : isDarkSection
                  ? 'w-3 bg-white/35 group-hover:w-5 group-hover:bg-white/75'
                  : 'w-3 bg-[#101814]/25 group-hover:w-5 group-hover:bg-[#064E3B]'
              }`}
            />
            <span
              className={`font-mono font-tabular transition-colors ${
                active
                  ? isDarkSection
                    ? 'text-[#34D399]'
                    : 'text-[#064E3B] font-semibold'
                  : isDarkSection
                  ? 'text-white/50 group-hover:text-white/90'
                  : 'text-[#5D6A62] group-hover:text-[#101814]'
              }`}
            >
              {chapter.code}
            </span>
            <span
              className={`transition-opacity duration-200 ${
                active
                  ? isDarkSection
                    ? 'opacity-100 text-white'
                    : 'opacity-100 text-[#101814]'
                  : isDarkSection
                  ? 'opacity-0 group-hover:opacity-90 text-white/80'
                  : 'opacity-0 group-hover:opacity-90 text-[#435048]'
              }`}
            >
              {t(chapter.label, lang)}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
