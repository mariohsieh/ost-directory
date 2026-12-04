'use client';

import {
  useSearchParams,
  usePathname,
  useRouter
} from 'next/navigation';
import Image from 'next/image';
import searchIcon from '../../../public/search-icon.svg';

function SearchInput() {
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
    <article className='flex flex-col items-center justify-between'>
      <header>
        <h2 className='text-gray-400 tracking-widest'>MEMBER SEARCH</h2>
      </header>
      <form action={handleSearch} className='flex flex-row items-center'>
        <section className=''>
          <h6>time dropdown</h6>
        </section>
        <section className='flex flex-row'>
          <input className='border-none bg-white text-black text-2xl py-2 px-3 mr-3' type='search' name='searchQuery' defaultValue={searchParams.get('query')?.toString()} placeholder='Search by name' />
          <button className='size-11 cursor-pointer border-none bg-blue-400 rounded-full flex items-center justify-center' type='submit'>
            <Image className='size-6' src={searchIcon} alt='search icon' />
          </button>
        </section>
        <section className='flex flex-col'>
          <label htmlFor=''>
            <input type='checkbox' />
            President
          </label>
          <label htmlFor=''>
            <input type='checkbox' />
            Pledge Mom
          </label>
          <label htmlFor=''>
            <input type='checkbox' />
            Pledge Captain
          </label>
        </section>
      </form>
    </article>
  );
}

export default SearchInput;
