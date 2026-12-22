import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { IconArrowRight } from '@tabler/icons-react'
import { eventsData } from '../constants'
import FormsBanner from './forms/formBanner'
import { styles } from '../styles'
import scrollToTop from '../utils/scrollToTop'

const RegisterHome = () => {
  useEffect(() => {
    scrollToTop()
  }, [])

  return (
    <section className='mx-auto w-full max-w-7xl px-4 pb-24 pt-32 sm:px-8 sm:pt-36'>
      <h1 className={styles.sectionHeadText}>Register for InC 2027</h1>
      <p className='mt-4 max-w-[60ch] text-lg text-slate-300'>
        Select an event to begin. Please keep each member&apos;s college identity card at hand, as an image of up to 512 KB.
      </p>
      <div className='mt-12 flex flex-col gap-6'>
        {Object.values(eventsData).map((event) => (
          <FormsBanner
            key={event.id}
            as='h2'
            logo={event.logo}
            eventName={event.name}
            eventDescription={event.short_desc}
            eventEligibility={event.criteria}
            fees={event.registrations.fees.national}
            min_team_size={event.registrations.min_team_size}
            max_team_size={event.registrations.max_team_size}
          >
            {event.registrations.isRegistrationOpen ? (
              <Link to={`/register/${event.id}`} className='btn btn-primary max-sm:w-full' aria-label={`Register for ${event.name}`}>
                Register <IconArrowRight size={20} aria-hidden='true' />
              </Link>
            ) : (
              <p className='font-medium text-slate-400'>Registration closed</p>
            )}
          </FormsBanner>
        ))}
      </div>
    </section>
  )
}

export default RegisterHome
