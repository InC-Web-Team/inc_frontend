import { cn } from '../../lib/utils';
import { EventBanner } from '../ui/EventMark';

// The page around a form: the event stays in view on the left, the form is on the right
const FormShell = ({ event, eventData, type, aside, asideClassName, children }) => (
  <div className="mx-auto grid w-full max-w-7xl items-start gap-6 px-4 pb-16 pt-24 sm:px-8 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-8 sm:pb-24 lg:pt-28">
    <aside className="panel overflow-hidden lg:sticky lg:top-24">
      <EventBanner as="h1" id={event} logo={eventData?.logo} title={eventData?.name || 'InC 2027'} type={type} className="h-32 max-lg:[&>p]:max-w-none lg:h-52" markClassName="size-40 sm:size-40 lg:-right-6 lg:-top-6 lg:size-44" />
      <div className={cn('p-5 lg:p-7', asideClassName)}>{aside}</div>
    </aside>
    <div className="panel min-w-0">{children}</div>
  </div>
);

export default FormShell;
