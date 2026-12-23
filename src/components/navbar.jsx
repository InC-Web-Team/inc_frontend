import { useEffect, useState, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  IconArrowsExchange, IconCalendarEvent, IconChartBar, IconClipboardCheck, IconClock, IconHome, IconInfoCircle, IconLayoutDashboard,
  IconLogout, IconMail, IconMenu2, IconRosetteDiscountCheck, IconUser, IconUserMinus, IconUserPlus, IconUserSearch, IconUsers, IconUsersGroup, IconX,
} from '@tabler/icons-react'

import { navLinks, adminNavlinks, judgeNavLinks, } from '../constants'

import { logo, pict } from '../assets'

import { useLazyProcessLogoutQuery } from '../app/services/authAPI'
import { useDispatch } from 'react-redux'
import { resetAuthState } from '../app/features/auth/authSlice'
import { toast } from 'react-toastify'
import { cn } from '../lib/utils'

// The icons of the menu on phones and tablets, by the title of the link
const ICONS = {
  About: IconInfoCircle, Events: IconCalendarEvent, Committee: IconUsersGroup, Contact: IconMail,
  Dashboard: IconLayoutDashboard, Verify: IconRosetteDiscountCheck, 'Follow-up': IconClock, Teams: IconUsers, Allocate: IconUserPlus, Deallocate: IconUserMinus,
  'View Allocations': IconClipboardCheck, 'Project Judges': IconUserSearch, Analytics: IconChartBar, Reallocate: IconArrowsExchange,
  Home: IconHome, Evaluate: IconClipboardCheck, Profile: IconUser, Logout: IconLogout,
}

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef(null);
  const [ processLogout, { isFetching } ] = useLazyProcessLogoutQuery();
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();

  const isAdmin = location.pathname.startsWith('/admin');
  const isPublic = !isAdmin && !location.pathname.startsWith('/judge');
  const navItems = isAdmin ? adminNavlinks : isPublic ? navLinks : judgeNavLinks;

  useEffect(() => {
    if (location.hash) {
      const scrollToElement = () => {
        const element = document.querySelector(location.hash);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      };

      setTimeout(scrollToElement, 300);
    }
    setToggle(false);
  }, [location]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setToggle(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = async (e) => {
    e.preventDefault();
    try {
      await processLogout().unwrap();
      dispatch(resetAuthState());
      toast.success("You have been signed out.");
      navigate('/auth/login');
    } catch (error) {
      toast.error(error?.data?.message || error?.message || 'Unable to sign out. Please try again.');
    }
  }

  const isActive = ({ id, isHome }) =>
    isHome ? location.pathname === '/' && location.hash === `#${id}` : location.pathname === `/${id}`;

  const renderItem = (link) => {
    if (link.id.endsWith('/logout')) {
      return (
        <button type='button' className='py-2 font-medium hover:text-orange-100 disabled:opacity-60' onClick={handleLogout} disabled={isFetching}>
          {isFetching ? 'Signing out…' : 'Sign out'}
        </button>
      );
    }
    const isCta = link.id === 'register';
    return (
      <Link
        to={link.isHome ? `/#${link.id}` : `/${link.id}`}
        aria-current={isActive(link) ? 'page' : undefined}
        onClick={() => setToggle(false)}
        className={cn(
          'block whitespace-nowrap py-2 font-medium transition-colors duration-200 hover:text-orange-100',
          isActive(link) && 'text-orange-100',
          isCta ? 'btn btn-primary inline-flex min-h-[44px] px-5 py-2 text-primary hover:text-primary' : 'nav-line w-fit'
        )}
      >
        {link.title}
      </Link>
    );
  };

  return (
    <header ref={menuRef} className={cn(
      'fixed inset-x-0 top-0 z-30 border-b transition-[background-color,border-color,backdrop-filter] duration-300',
      toggle ? 'border-line bg-primary' : scrolled ? 'border-line bg-primary/90 backdrop-blur-lg' : 'border-transparent'
    )}>
      <div className='mx-auto flex h-[72px] w-full max-w-7xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-8'>
        <div className='flex shrink-0 items-center gap-2 sm:gap-3'>
          <a href="https://pict.edu" target="_blank" rel="noopener noreferrer" className='shrink-0'>
            <img src={pict} alt="Pune Institute of Computer Technology" className="h-10 w-auto" />
          </a>
          <span className='h-9 w-px bg-slate-600' aria-hidden='true'></span>
          <Link to='/' aria-label='PICT InC 2027' className='flex items-center gap-2.5'>
            <img src={logo} alt="" className='size-10' />
            <span className='font-semibold max-[359px]:hidden sm:text-lg'><span className='max-sm:hidden'>PICT </span>InC 2027</span>
          </Link>
        </div>

        <nav aria-label='Main' className={cn('hidden', isAdmin ? 'text-sm 2xl:block' : 'md:block')}>
          <ul className={cn('flex items-center', isAdmin ? 'gap-5' : 'gap-8')}>
            {navItems.map((link) => <li key={link.id}>{renderItem(link)}</li>)}
          </ul>
        </nav>

        {isPublic && (
          <Link to='/register' className='btn btn-primary ml-auto min-h-[44px] px-4 py-2 md:hidden'>Register</Link>
        )}

        <button
          type='button'
          aria-expanded={toggle}
          aria-controls='mobile-menu'
          aria-label={toggle ? 'Close menu' : 'Open menu'}
          onClick={() => setToggle((prev) => !prev)}
          className={cn('-mr-2 grid size-11 place-items-center', isAdmin ? '2xl:hidden' : 'md:hidden')}
        >
          {toggle ? <IconX size={28} /> : <IconMenu2 size={28} />}
        </button>
      </div>

      {toggle && (
        <nav
          id='mobile-menu'
          aria-label='Main'
          className={cn('max-h-[calc(100svh-72px)] overflow-y-auto animate-drop border-t border-line bg-tertiary px-4 py-5 sm:px-8', isAdmin ? '2xl:hidden' : 'md:hidden')}
        >
          <ul className='mx-auto flex max-w-7xl flex-col gap-2 text-lg'>
            {navItems.map((link) => {
              const Icon = ICONS[link.title]
              return (
                <li key={link.id} className='flex items-center gap-4'>
                  {Icon && <Icon size={22} stroke={1.75} className='shrink-0 text-orange-100' aria-hidden='true' />}
                  {renderItem(link)}
                </li>
              )
            })}
          </ul>
        </nav>
      )}
    </header>
  )
}

export default Navbar
