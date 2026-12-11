import { Menu } from 'lucide-react';
import { useEffect, useState } from 'react';

import { PageLink as Link } from '@/components/page-link';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet';
import { useAuth } from '@/context/auth-provider';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { auth, logout } = useAuth();
  useEffect(() => {
    const media = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = () => {
      if (media.matches) setOpen(false);
    };
    media.addEventListener('change', closeOnDesktop);
    return () => media.removeEventListener('change', closeOnDesktop);
  }, []);
  const navigation = (
    <>
      {auth?._id ? (
        <>
          <Link to='/admin' onClick={() => setOpen(false)}>
            Patients
          </Link>
          <Link to='/admin/profile' onClick={() => setOpen(false)}>
            Profile
          </Link>
          <Button
            type='button'
            variant='secondary'
            onClick={() => {
              setOpen(false);
              logout();
            }}
          >
            Log out
          </Button>
        </>
      ) : (
        <>
          <Link to='/about' onClick={() => setOpen(false)}>
            About
          </Link>
          <Button asChild variant='secondary'>
            <Link to='/login' onClick={() => setOpen(false)}>
              Log in
            </Link>
          </Button>
        </>
      )}
    </>
  );
  return (
    <header className='flex items-center justify-between bg-sky-500 px-6 py-4 text-white md:px-10'>
      <Link className='inline-flex rounded-lg bg-white p-2' to={auth?._id ? '/admin' : '/'}>
        <img
          className='h-10 w-auto md:h-12'
          src='/APV-full-logo.svg'
          alt='APV'
          width={1120}
          height={400}
        />
      </Link>
      <nav aria-label='Main' className='hidden items-center gap-6 text-base md:flex'>
        {navigation}
      </nav>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button
            type='button'
            variant='ghost'
            size='icon'
            className='md:hidden'
            aria-label='Open navigation menu'
          >
            <Menu />
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>APV</SheetTitle>
            <SheetDescription>Navigate your account and patient care.</SheetDescription>
          </SheetHeader>
          <nav aria-label='Mobile' className='flex flex-col items-start gap-6 px-6 text-base'>
            {navigation}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
