import type { PropsWithChildren, ReactNode } from 'react';

import { PageLink as Link } from '@/components/page-link';
import { Card, CardContent } from '@/components/ui/card';

export function AccountFormLayout({
  title,
  children,
  links = true,
}: PropsWithChildren<{ title: ReactNode; links?: boolean }>) {
  return (
    <section className='mx-auto w-full max-w-4xl px-6 py-10'>
      <h1 className='text-center text-[26px] leading-tight font-black text-sky-950 md:text-4xl'>
        {title}
      </h1>
      <Card className='mx-auto mt-8 w-full max-w-xl'>
        <CardContent>
          {children}
          {links && (
            <nav
              aria-label='Account'
              className='mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-slate-600'
            >
              <Link to='/login'>Log in</Link>
              <Link to='/register'>Create an account</Link>
              <Link to='/forgot-password'>Forgot password?</Link>
            </nav>
          )}
        </CardContent>
      </Card>
    </section>
  );
}
