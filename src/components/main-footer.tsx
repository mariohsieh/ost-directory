'use cache';

export default async function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className='bg-black flex justify-center p-3'>
      <h6 className='text-gray-400 text-sm font-extrabold'>
        &copy; {currentYear} Omega Sigma Tau, all rights reserved.
      </h6>
    </footer>
  );
}
