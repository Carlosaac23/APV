export default function Footer() {
  return (
    <footer className='mt-auto bg-sky-500 p-2 text-white'>
      <p className='text-center text-sm'>
        <img
          className='inline-block size-6 rounded-md border border-white align-middle'
          src='/favicon.svg'
          alt='APV'
          width={400}
          height={400}
        />{' '}
        - {''}
        <a
          className='hover:underline hover:underline-offset-2'
          href='https://github.com/Carlosaac23'
          target='_blank'
          rel='noopener noreferrer'
        >
          Carlos Acosta
        </a>{' '}
        {new Date().getFullYear()} &copy; All rights reserved
      </p>
    </footer>
  );
}
