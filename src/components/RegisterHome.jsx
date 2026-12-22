import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { events, eventsData } from '../constants'
import { styles } from '../styles'
import { EventBanner } from './ui/EventMark'
import scrollToTop from '../utils/scrollToTop'

const Fact = ({ label, children }) => (
  <div className='flex justify-between gap-6 border-t border-line py-3'>
    <dt className='text-slate-400'>{label}</dt>
    <dd className='text-right font-medium'>{children}</dd>
  </div>
)

const RegisterHome = () => {
  useEffect(() => {
    scrollToTop()
  }, [])

  return (
    <section>
      <div className='mx-auto w-full max-w-7xl px-4 pb-24 pt-32 sm:px-8 sm:pt-36'>
        <h1 className={styles.sectionHeadText}>Register for InC 2027</h1>
        <p className='mt-4 max-w-[60ch] text-lg text-slate-300'>
          Select an event to begin. Please keep each member&apos;s college identity card at hand, as an image of up to 512 KB.
        </p>
        <ul className='mt-12 grid gap-6 lg:grid-cols-3'>
          {Object.values(eventsData).map(({ id, logo, name, criteria, registrations: { fees, min_team_size, max_team_size, isRegistrationOpen } }) => (
            <li key={id} className='panel group flex flex-col overflow-hidden'>
              <EventBanner as='h2' id={id} logo={logo} title={name} type={events.find((event) => event._id === id).type} className='h-56' />
              <div className='flex grow flex-col p-6 sm:p-7'>
              <dl className='-mt-3 mb-7 [&>div:first-child]:border-t-0'>
                <Fact label='Team size'>{min_team_size} to {max_team_size} members</Fact>
                <Fact label='National fee'>{fees.national} per team</Fact>
                <Fact label='International fee'>Free</Fact>
                <div className='border-t border-line pt-3'>
                  <dt className='text-slate-400'>Eligibility</dt>
                  <dd className='mt-1 font-medium'>
                    {criteria.split('#$').map((line) => <span key={line} className='mt-1 block'>{line}</span>)}
                  </dd>
                </div>
              </dl>
              {isRegistrationOpen ? (
                <Link to={`/register/${id}`} className='btn btn-primary mt-auto w-full' aria-label={`Register for ${name}`}>
                  Register
                </Link>
              ) : (
                <p className='mt-auto py-3 text-center font-medium text-slate-400'>Registration closed</p>
              )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default RegisterHome
