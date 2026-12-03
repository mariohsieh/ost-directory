'use client';

import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import searchIcon from '../../public/search-icon.svg';

export default function MainHeader() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  function handleSearch(formData: FormData) {
    const params = new URLSearchParams(searchParams);
    const searchQuery = formData.get('searchQuery')?.toString();
    if (searchQuery) {
      params.set('query', searchQuery);
    } else {
      params.delete('query');
    }
    replace(`${pathname}?${params.toString()}`);
  }

  return (
    <header className='bg-black container flex items-center justify-between'>
      <section className='header-title'>
        <h2 className='flex items-center'>
          <span className='font-[GFS_Didot] text-6xl text-blue-400 mr-[20px]'>ΩΣΤ</span>
          <span className='text-gray-400 font-extrabold tracking-widest'>DIRECTORY</span>
        </h2>
      </section>
      <section className=''>
        <form className='flex' action={handleSearch}>
          <input className='border-none bg-white text-black text-2xl py-2 px-3 mr-3' type='search' name='searchQuery' defaultValue={searchParams.get('query')?.toString()} placeholder='Search by name' />
          <button className='size-11 cursor-pointer border-none bg-blue-400 rounded-full flex items-center justify-center' type='submit'>
            <Image className='size-6' src={searchIcon} alt='search icon' />
          </button>
        </form>
      </section>
      <section>
        <p className='text-white'>filter options</p>
      </section>
    </header>
  );
}

export const instant = false;
