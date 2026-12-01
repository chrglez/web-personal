import { Section } from '../Section';
import { teaching } from '../../data/teaching';
import { useLang } from '../../context/LanguageContext';
import { ExternalLink } from 'lucide-react';

export const Teaching = () => {
    const { t } = useLang();

    return (
        <Section id="teaching" title={t.sections.teaching} className="bg-ulpgc-gray-5 dark:bg-[#1e2023]">
            <p className="text-sm font-semibold text-ulpgc-blue dark:text-[#7fb2d0] mb-4 tracking-wide uppercase">
                2026-27
            </p>
            <div className="grid md:grid-cols-2 gap-3 md:gap-4 max-w-3xl">
                {teaching.map((course) => {
                    const Icon = course.icon;
                    return (
                        <div
                            key={course.id}
                            className="bg-white dark:bg-[#222428] p-4 md:p-5 rounded-lg border border-ulpgc-gray-10 dark:border-[#2e3033] hover:border-ulpgc-blue-10 dark:hover:border-[#3385b4] hover:shadow-sm transition-all flex gap-3 md:gap-4 items-start"
                        >
                            <div className="w-9 h-9 md:w-10 md:h-10 bg-ulpgc-blue-10 dark:bg-[#1c3244] rounded-lg flex items-center justify-center text-ulpgc-blue dark:text-[#7fb2d0] shrink-0 mt-0.5">
                                <Icon size={18} />
                            </div>
                            <div>
                                <span className="text-xs font-bold text-ulpgc-blue dark:text-[#7fb2d0] tracking-wider uppercase">
                                    {course.code} · {course.role}
                                </span>
                                <h3 className="text-sm font-semibold text-ulpgc-gray-dark dark:text-[#e8eaed] mt-0.5 mb-1">
                                    {course.title}
                                </h3>
                                <p className="text-xs text-ulpgc-gray dark:text-[#b0b3b5] leading-relaxed">
                                    {course.description}
                                </p>
                                {course.link && (
                                    <a
                                        href={course.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ulpgc-gray-5 dark:bg-[#2a2d31] text-ulpgc-gray dark:text-[#b0b3b5] text-xs font-medium hover:bg-ulpgc-blue-10 dark:hover:bg-[#1c3244] hover:text-ulpgc-blue dark:hover:text-[#7fb2d0] transition-colors mt-2"
                                    >
                                        <ExternalLink size={11} />
                                        {t.teaching.linkLabel}
                                    </a>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>
        </Section>
    );
};
