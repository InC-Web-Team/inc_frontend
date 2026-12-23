import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { IconCurrencyRupee, IconSchool, IconUsers, IconWorld } from '@tabler/icons-react'
import { events, eventsData } from '../constants'
import { styles } from '../styles'
import { EventBanner } from './ui/EventMark'
import { FactLabel } from './ui/FactLabel'
import { Reveal } from './ui/Reveal'
import scrollToTop from '../utils/scrollToTop'

const Fact = ({ Icon, label, children }) => (
  <div className='flex justify-between gap-6 border-t border-line py-3'>
    <FactLabel Icon={Icon} className='text-base'>{label}</FactLabel>
    <dd className='text-right font-medium'>{children}</dd>
  </div>
)

const RegisterHome = () => {
  useEffect(() => {
    scrollToTop()
  }, [])

  return (
    <section>
      <div className='mx-auto w-full max-w-7xl px-4 pb-20 pt-28 sm:px-8 sm:pb-24 sm:pt-36'>
        <h1 className={styles.sectionHeadText}>Register for InC 2027</h1>
        <p className='mt-4 max-w-[60ch] text-lg text-slate-300'>
          Select an event to begin. Please keep a clear photo of each member&apos;s college identity card at hand.
          The fee is paid by UPI, and a screenshot of the payment is needed at the last step.
        </p>
        <ul className='mt-9 grid gap-5 sm:mt-12 sm:gap-6 lg:grid-cols-3'>
          {Object.values(eventsData).map(({ id, logo, name, criteria, registrations: { fees, min_team_size, max_team_size, isRegistrationOpen } }, order) => (
            <Reveal as='li' key={id} delay={order * 0.08} whileHover={{ y: -6, transition: { duration: 0.25 } }} className='panel group flex flex-col overflow-hidden md:max-lg:flex-row'>
              <EventBanner as='h2' id={id} logo={logo} title={name} type={events.find((event) => event._id === id).type} markClassName="md:max-lg:-right-14 md:max-lg:top-1/2 md:max-lg:size-48 md:max-lg:-translate-y-1/2" className='h-44 md:max-lg:h-auto md:max-lg:w-[38%] md:max-lg:shrink-0 lg:h-56' />
              <div className='flex grow flex-col p-6 sm:p-7'>
              <dl className='-mt-3 mb-7 [&>div:first-child]:border-t-0'>
                <Fact Icon={IconUsers} label='Team size'>{min_team_size} to {max_team_size} members</Fact>
                <Fact Icon={IconCurrencyRupee} label='National fee'>{fees.national} per team</Fact>
                <Fact Icon={IconWorld} label='International fee'>Free</Fact>
                <div className='border-t border-line pt-3'>
                  <FactLabel Icon={IconSchool} className='text-base'>Eligibility</FactLabel>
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
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default RegisterHome
