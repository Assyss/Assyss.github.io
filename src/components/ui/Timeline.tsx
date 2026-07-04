import { motion } from 'framer-motion';
import { cn } from '@/utils/cn';
import type { TimelineItem } from '@/types';

interface TimelineProps {
  items: TimelineItem[];
}

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative">
      <div
        className="absolute left-4 top-0 hidden h-full w-px bg-gradient-to-b from-primary-blue via-border to-transparent md:left-1/2 md:block md:-translate-x-px"
        aria-hidden="true"
      />

      <div className="space-y-8 md:space-y-12">
        {items.map((item, index) => {
          const isEven = index % 2 === 0;

          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: isEven ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={cn(
                'relative md:grid md:grid-cols-2 md:gap-8',
                !isEven && 'md:direction-rtl',
              )}
            >
              <div
                className={cn(
                  'md:direction-ltr',
                  isEven ? 'md:col-start-1 md:text-right' : 'md:col-start-2',
                )}
              >
                <div
                  className={cn(
                    'ml-10 rounded-2xl border border-border bg-card p-6 shadow-card md:ml-0',
                    isEven ? 'md:mr-8' : 'md:ml-8',
                  )}
                >
                  <span className="mb-2 inline-block rounded-full bg-primary-blue/10 px-3 py-1 text-xs font-medium text-primary-blue">
                    {item.period}
                  </span>
                  <h3 className="font-display text-xl font-bold text-white">
                    {item.company}
                  </h3>
                  <p className="mb-3 text-sm font-medium text-success-green">
                    {item.role}
                  </p>
                  <p className="mb-4 text-sm leading-relaxed text-secondary-gray">
                    {item.description}
                  </p>
                  <ul
                    className={cn(
                      'space-y-1.5',
                      isEven ? 'md:text-right' : 'md:text-left',
                    )}
                    role="list"
                  >
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-center gap-2 text-sm text-gray md:inline-flex"
                      >
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary-blue"
                          aria-hidden="true"
                        />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div
                className="absolute left-4 top-6 hidden h-3 w-3 -translate-x-1/2 rounded-full border-2 border-primary-blue bg-background md:left-1/2 md:block"
                aria-hidden="true"
              />

              <div className="hidden md:block" aria-hidden="true" />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
