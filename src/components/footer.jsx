import { Link } from 'react-router-dom'
import { logo } from '../assets'
import { navLinks } from '../constants'

const linkClass = 'underline-offset-4 transition-colors duration-200 hover:text-orange-100 hover:underline'

const Footer = () => (
  <footer className='w-full bg-tertiary'>
    <div className='h-px bg-gradient-to-r from-dark-blue via-light-blue to-orange-100' aria-hidden='true' />
    <div className='mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-8 md:grid-cols-[1.4fr_1.4fr_1fr_1fr]'>
      <Link to='/' className='flex items-center gap-3 self-start'>
        <img loading='lazy' src={logo} alt='' className='size-14' />
        <span>
          <span className='block text-xl font-semibold'>InC 2027</span>
          <span className='block text-sm text-slate-300'>Impetus and Concepts</span>
        </span>
      </Link>
      <div>
        <h2 className='font-semibold'>Address</h2>
        <address className='mt-3 max-w-[34ch] text-sm not-italic leading-relaxed text-slate-300'>
          Pune Institute of Computer Technology, Sr. No. 27, near Trimurti Chowk, Dhankawadi, Pune, Maharashtra 411043
        </address>
      </div>
      <div>
        <h2 className='font-semibold'>Contact</h2>
        <a href='mailto:inc@pict.edu' className={`mt-3 inline-block text-sm text-slate-300 ${linkClass}`}>inc@pict.edu</a>
      </div>
      <nav aria-label='Footer'>
        <h2 className='font-semibold'>Explore</h2>
        <ul className='mt-3 space-y-2 text-sm text-slate-300'>
          {navLinks.map(({ id, isHome, title }) => (
            <li key={id}><Link to={isHome ? `/#${id}` : `/${id}`} className={linkClass}>{title}</Link></li>
          ))}
        </ul>
      </nav>
    </div>
    <div className='mx-auto w-full max-w-7xl px-4 sm:px-8'>
    <div className='flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-slate-800 py-6 text-sm text-slate-400'>
      <p>© 2027 PICT InC. All rights reserved.</p>
      <p>Designed and developed by the InC web team.</p>
    </div>
    </div>
  </footer>
)

export default Footer
