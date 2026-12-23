import { Link, useLocation } from 'react-router-dom'
import { IconArrowUp, IconMail, IconMapPin } from '@tabler/icons-react'
import { logo } from '../assets'
import { events, navLinks } from '../constants'
import { cn } from '../lib/utils'
import scrollToTop from '../utils/scrollToTop'

const linkClass = 'inline-block py-1.5 transition-colors duration-200 hover:text-orange-100'

const Column = ({ title, links }) => (
  <nav aria-label={`Footer: ${title}`}>
    <h3 className='text-sm text-slate-400'>{title}</h3>
    <ul className='mt-3 font-medium'>
      {links.map(({ to, label }) => <li key={to}><Link to={to} className={linkClass}>{label}</Link></li>)}
    </ul>
  </nav>
)

const Footer = () => {
  // no invitation to register for visitors who are already registering, nor for organisers and judges
  const { pathname } = useLocation()
  const isTool = /^\/(admin|judge)(\/|$)/.test(pathname)
  const isInvited = !/^\/(register|admin|auth|judge)/.test(pathname)

  return (
  <footer className='w-full border-t border-line bg-tertiary'>
    <div className='mx-auto w-full max-w-7xl px-4 sm:px-8'>
      {isInvited && <div className='flex flex-col gap-7 border-b border-line py-14 sm:py-16 md:flex-row md:items-end md:justify-between lg:py-20'>
        <h2 className='text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl'>
          Join us at PICT, Pune <span className='block text-orange-100'>for InC 2027</span>
        </h2>
        <Link to='/register' className='btn btn-primary min-h-[54px] px-7 text-lg'>Register now</Link>
      </div>}

      {!isTool && <div className='grid grid-cols-2 gap-x-8 gap-y-10 py-12 md:grid-cols-[1.8fr_1fr_1fr] sm:py-14 lg:grid-cols-[1.7fr_1.5fr_0.8fr_0.8fr]'>
        <Link to='/' className='col-span-2 flex items-center gap-4 self-start md:col-span-3 lg:col-span-1'>
          <img loading='lazy' src={logo} alt='' className='size-16' />
          <span>
            <span className='block text-2xl font-semibold tracking-tight'>InC 2027</span>
            <span className='block text-slate-300'>Impetus and Concepts</span>
          </span>
        </Link>
        <div className='col-span-2 md:col-span-1'>
          <h3 className='text-sm text-slate-400'>Contact</h3>
          <a href='mailto:inc@pict.edu' className={cn(linkClass, 'mt-3 inline-flex items-center gap-2.5 text-lg font-medium')}><IconMail size={20} stroke={1.75} className='shrink-0 text-orange-100' aria-hidden='true' />inc@pict.edu</a>
          <address className='mt-2 flex max-w-[40ch] gap-2.5 not-italic leading-relaxed text-slate-300'>
            <IconMapPin size={20} stroke={1.75} className='mt-0.5 shrink-0 text-orange-100' aria-hidden='true' />
            Pune Institute of Computer Technology, Sr. No. 27, near Trimurti Chowk, Dhankawadi, Pune, Maharashtra 411043
          </address>
        </div>
        <Column title='Events' links={events.filter((event) => event.art).map(({ _id, title }) => ({ to: `/events/${_id}`, label: title }))} />
        <Column title='Explore' links={navLinks.map(({ id, isHome, title }) => ({ to: isHome ? `/#${id}` : `/${id}`, label: title }))} />
      </div>}

      {/* the space on the right keeps the last line clear of the notification button */}
      <div className={cn('flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 pr-16 text-sm text-slate-400 min-[1440px]:pr-0', !isTool && 'border-t border-line')}>
        <p>© 2027 PICT InC. All rights reserved.</p>
        <p>Designed and developed by the InC web team.</p>
        <button type='button' onClick={scrollToTop} className='inline-flex items-center gap-1.5 py-2 font-medium text-white-100 transition-colors duration-200 hover:text-orange-100'>
          Back to top <IconArrowUp size={18} aria-hidden='true' />
        </button>
      </div>
    </div>
  </footer>
  )
}

export default Footer
