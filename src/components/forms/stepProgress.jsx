import { IconCheck } from '@tabler/icons-react';
import { cn } from '../../lib/utils';

const StepProgressBar = ({ steps, currentStep }) => (
  <div className="mx-auto w-full max-w-5xl">
    <ol className="flex">
      {steps.map(({ id, label }, index) => {
        const done = currentStep > index;
        const current = currentStep === index;
        return (
          <li key={id} aria-current={current ? 'step' : undefined} className="relative flex flex-1 flex-col items-center">
            {index > 0 && (
              <span
                aria-hidden="true"
                className={cn('absolute right-1/2 top-5 h-px w-full transition-colors duration-500', done || current ? 'bg-orange-100' : 'bg-slate-700')}
              />
            )}
            <span
              className={cn(
                'relative z-10 grid size-10 place-items-center rounded-full border font-semibold transition-colors duration-300',
                done ? 'border-orange-100 bg-orange-100 text-primary'
                  : current ? 'border-orange-100 bg-tertiary text-orange-100'
                    : 'border-slate-600 bg-tertiary text-slate-400'
              )}
            >
              {done ? <IconCheck size={20} aria-hidden="true" /> : id}
            </span>
            <span className={cn('mt-3 text-sm font-medium max-sm:sr-only', done || current ? 'text-white-100' : 'text-slate-400')}>
              {label}
            </span>
          </li>
        );
      })}
    </ol>
    <p className="mt-4 text-center font-medium sm:hidden" aria-hidden="true">{steps[currentStep]?.label}</p>
  </div>
);

export default StepProgressBar;
