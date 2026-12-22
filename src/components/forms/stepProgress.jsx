import { IconCheck } from '@tabler/icons-react';
import { cn } from '../../lib/utils';

// A list of steps beside the form on wide screens, and a bar above it on narrow ones
const StepProgressBar = ({ steps, currentStep }) => (
  <>
    <div className="lg:hidden">
      <p className="flex justify-between gap-4 font-medium">
        {steps[currentStep]?.label ?? 'Submitted'}
        <span className="tabular-nums text-slate-400">{Math.min(currentStep + 1, steps.length)} of {steps.length}</span>
      </p>
      <div className="mt-3 flex gap-1.5" aria-hidden="true">
        {steps.map(({ id }, index) => (
          <span key={id} className={cn('h-1 flex-1 rounded-full transition-colors duration-500', index <= currentStep ? 'bg-orange-100' : 'bg-white-100/15')} />
        ))}
      </div>
    </div>

    <ol className="max-lg:hidden">
      {steps.map(({ id, label }, index) => {
        const done = currentStep > index;
        const current = currentStep === index;
        return (
          <li key={id} aria-current={current ? 'step' : undefined} className="group/step relative flex items-center gap-4 pb-6 last:pb-0">
            <span aria-hidden="true" className={cn('absolute left-[17px] top-9 h-[calc(100%-36px)] w-px group-last/step:hidden', done ? 'bg-orange-100' : 'bg-white-100/15')} />
            <span
              className={cn(
                'grid size-9 shrink-0 place-items-center rounded-full border text-sm font-semibold transition-colors duration-300',
                done ? 'border-orange-100 bg-orange-100 text-primary' : current ? 'border-orange-100 text-orange-100' : 'border-white-100/20 text-slate-400'
              )}
            >
              {done ? <IconCheck size={18} aria-label="Completed" /> : id}
            </span>
            <span className={cn(current ? 'font-semibold' : 'font-medium', !done && !current && 'text-slate-400')}>{label}</span>
          </li>
        );
      })}
    </ol>
  </>
);

export default StepProgressBar;
