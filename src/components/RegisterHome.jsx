import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { IconArrowRight } from '@tabler/icons-react'
import { events, eventsData } from '../constants'
import { styles } from '../styles'
import scrollToTop from '../utils/scrollToTop'

const Fact = ({ label, children }) => (
  <div className='flex justify-between gap-6 border-t border-slate-800 py-3'>
    <dt className='text-slate-400'>{label}</dt>
    <dd className='text-right font-medium'>{children}</dd>
  </div>
)

const RegisterHome = () => {
  useEffect(() => {
    scrollToTop()
  }, [])

  return (
    <section className='relative isolate overflow-hidden'>
      <div className='absolute inset-x-0 top-0 -z-10 h-[620px] bg-[radial-gradient(ellipse_at_50%_0%,rgba(23,70,162,0.45),transparent_65%)]' aria-hidden='true' />
      <div className='mx-auto w-full max-w-7xl px-4 pb-24 pt-32 sm:px-8 sm:pt-36'>
        <h1 className={styles.sectionHeadText}>Register for InC 2027</h1>
        <p className='mt-4 max-w-[60ch] text-lg text-slate-300'>
          Select an event to begin. Please keep each member&apos;s college identity card at hand, as an image of up to 512 KB.
        </p>
        <ul className='mt-12 grid gap-6 lg:grid-cols-3'>
          {Object.values(eventsData).map(({ id, logo, name, short_desc, criteria, registrations: { fees, min_team_size, max_team_size, isRegistrationOpen } }) => (
            <li key={id} className='panel flex flex-col p-6 sm:p-8'>
              <div className='flex items-center gap-5 lg:block'>
                <img src={events.find((event) => event._id === id)?.art || logo} alt='' className='size-24 shrink-0 object-contain sm:size-36 lg:mx-auto lg:size-48' />
                <div className='lg:mt-4'>
                  <h2 className='text-2xl font-semibold tracking-tight sm:text-3xl'>{name}</h2>
                  <p className='mt-1 text-slate-300 sm:mt-2 lg:min-h-[3rem]'>{short_desc}</p>
                </div>
              </div>
              <dl className='mb-8 mt-6'>
                <Fact label='Team size'>{min_team_size} to {max_team_size} members</Fact>
                <Fact label='National fee'>{fees.national} per team</Fact>
                <Fact label='International fee'>Free</Fact>
                <div className='border-t border-slate-800 pt-3'>
                  <dt className='text-slate-400'>Eligibility</dt>
                  <dd className='mt-1 font-medium'>
                    {criteria.split('#$').map((line) => <span key={line} className='mt-1 block'>{line}</span>)}
                  </dd>
                </div>
              </dl>
              {isRegistrationOpen ? (
                <Link to={`/register/${id}`} className='btn btn-primary mt-auto w-full' aria-label={`Register for ${name}`}>
                  Register <IconArrowRight size={20} aria-hidden='true' />
                </Link>
              ) : (
                <p className='mt-auto py-3 text-center font-medium text-slate-400'>Registration closed</p>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default RegisterHome
