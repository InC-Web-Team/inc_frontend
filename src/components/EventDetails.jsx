import { useEffect } from 'react';
import { Link, Navigate, NavLink, useParams } from 'react-router-dom';
import { IconCurrencyRupee, IconDownload, IconSchool, IconTrophy, IconUsers } from '@tabler/icons-react';

import { eventsData, ruleBookLinks } from '../constants';
import { EventMark } from './ui/EventMark';
import { FactLabel } from './ui/FactLabel';
import { Reveal } from './ui/Reveal';
import { Accordion, AccordionHeader, AccordionItem, AccordionPanel } from './ui/accordian';
import scrollToTop from '../utils/scrollToTop';
import { cn } from '../lib/utils';

const Fact = ({ Icon, label, children }) => (
  <div className='border-t border-line py-4 first:border-t-0 md:max-lg:[&:nth-child(2)]:border-t-0'>
    <FactLabel Icon={Icon}>{label}</FactLabel>
    <dd className='mt-1.5 font-medium'>{children}</dd>
  </div>
);

const Block = ({ title, children }) => (
  <Reveal as='section'>
    <h2 className='text-2xl font-semibold tracking-tight sm:text-3xl'>{title}</h2>
    <div className='mt-5'>{children}</div>
  </Reveal>
);

const EventDetails = () => {
  const { id } = useParams();

  useEffect(() => {
    scrollToTop();
  }, [id]);

  if (!Object.hasOwn(eventsData, id)) return <Navigate to='/page-not-found' replace />;

  const data = eventsData[id];
  const { isRegistrationOpen = true, fees, min_team_size, max_team_size } = data.registrations;

  return (
    <article className='mx-auto w-full max-w-7xl px-4 pb-24 pt-28 sm:px-8'>
      <nav aria-label='Events' className='border-b border-line'>
        <ul className='flex gap-8'>
          {Object.values(eventsData).map((event) => (
            <li key={event.id}>
              <NavLink
                to={`/events/${event.id}`}
                className={({ isActive }) => cn(
                  '-mb-px block border-b-2 py-3 font-medium transition-colors duration-200 hover:text-white-100',
                  isActive ? 'border-orange-100 text-white-100' : 'border-transparent text-slate-300'
                )}
              >
                {event.name}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <header className='flex flex-col gap-x-14 gap-y-6 py-9 sm:py-16 md:flex-row md:items-center'>
        <EventMark key={data.id} src={data.logo} className='size-24 animate-pop shrink-0 sm:size-52' />
        <div>
          <h1 className='text-5xl font-semibold tracking-tight sm:text-7xl'>{data.name}</h1>
          <p className='mt-3 text-lg text-slate-300 sm:text-xl'>{data.short_desc}</p>
          <div className='mt-6 flex flex-wrap gap-3 max-sm:[&>a]:flex-1 sm:mt-7 sm:gap-4'>
            {isRegistrationOpen ? (
              <Link to={`/register/${data.id}`} className='btn btn-primary'>
                Register now
              </Link>
            ) : (
              <p className='self-center font-medium text-slate-400'>Registration closed</p>
            )}
            {ruleBookLinks.get(data.id) && (
              <a href={ruleBookLinks.get(data.id)} target='_blank' rel='noopener noreferrer' className='btn btn-outline'>
                <IconDownload size={20} aria-hidden='true' /> Rule book
              </a>
            )}
          </div>
        </div>
      </header>

      <div className='grid gap-x-16 gap-y-10 sm:gap-y-12 lg:grid-cols-[1fr_1.9fr]'>
        <div className='panel self-start p-6 sm:p-8 lg:sticky lg:top-24'>
        <dl className='-mt-4 md:max-lg:grid md:max-lg:grid-cols-2 md:max-lg:gap-x-10'>
          <Fact Icon={IconSchool} label='Eligibility'>
            {data.criteria.split('#$').map((c) => <span key={c} className='block [&+&]:mt-2'>{c}</span>)}
          </Fact>
          <Fact Icon={IconUsers} label='Team size'>{min_team_size} to {max_team_size} members</Fact>
          <Fact Icon={IconCurrencyRupee} label='Fee per team'>{fees.national} for national entries, free for international entries</Fact>
          <Fact Icon={IconTrophy} label='Prizes'>{data.prize}</Fact>
        </dl>
        {isRegistrationOpen && (
          <Link to={`/register/${data.id}`} className='btn btn-primary mt-4 w-full'>
            Register for {data.name}
          </Link>
        )}
        </div>

        <div className='space-y-14'>
          <Block title='About the event'>
            <p className='max-w-[70ch] leading-relaxed text-slate-300'>{data.description[0]}</p>
          </Block>

          {data.domains && (
            <Block title='Domains'>
              <ul className='flex flex-wrap gap-3'>
                {data.domains.map((domain) => (
                  <li key={domain} className='rounded-lg border border-line bg-tertiary px-4 py-2.5 text-slate-200'>{domain}</li>
                ))}
              </ul>
            </Block>
          )}

          {data.rounds && (
            <Block title='Rounds'>
              <Accordion defaultIndex={0}>
                {data.rounds.map((round) => (
                  <AccordionItem key={round.name}>
                    <AccordionHeader>{round.name}</AccordionHeader>
                    <AccordionPanel>{round.details}</AccordionPanel>
                  </AccordionItem>
                ))}
              </Accordion>
            </Block>
          )}

          <Block title='Rules'>
            <ul className='max-w-[70ch] list-disc space-y-2 pl-5 text-slate-300 marker:text-orange-100'>
              {data.rules?.map((rule) => <li key={rule}>{rule}</li>)}
            </ul>
          </Block>
        </div>
      </div>
    </article>
  );
};

export default EventDetails;
