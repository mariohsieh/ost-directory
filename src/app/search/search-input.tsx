'use client';

import {
  useEffect,
  useState
} from 'react';
import {
  useSearchParams,
  usePathname,
  useRouter
} from 'next/navigation';
import Image from 'next/image';

import searchIcon from '../../../public/search-icon.svg';
import { API_HISTORY_ENDPOINT } from '@/constants';

interface PledgeYearType {
  year: string;
};

interface DisplayPledgeYearType {
  [key: string]: string[];
}

function SearchInput() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const [pledgeYears, setPledgeYears] = useState<DisplayPledgeYearType>({});

  useEffect(() => {
    async function getAllPledgeYears() {
      try {
        const url = `${API_HISTORY_ENDPOINT}?show=year`;
        const rawResponse = await fetch(url);
        const response = await rawResponse.json();
        const formattedPledgeYears = response.map((item: PledgeYearType) => item.year);
        const allPledgeYearsObj: DisplayPledgeYearType = {};

        formattedPledgeYears.forEach((item: string) => {
          const decade = `${item.toString().slice(0, 3)}0s`;

          if (!allPledgeYearsObj[decade]) {
            allPledgeYearsObj[decade] = [ item ];
          } else {
            allPledgeYearsObj[decade].push(item);
          }
        });

        setPledgeYears(allPledgeYearsObj);

        console.log('search-input: GET /history api response', {
          method: 'GET',
          url,
          response: formattedPledgeYears
        });
      } catch (err) {
        console.log('search-input: error getting all pledge years', err)
      }
    }
    getAllPledgeYears();
  }, []);

  function handleSearch(formData: FormData) {
    const params = new URLSearchParams(searchParams);
    const searchName = formData.get('searchName')?.toString();
    const timeRange = formData.get('timeRange')?.toString();

    // validate form data
    if (searchName) {
      params.set('name', searchName);
    } else {
      params.delete('name');
    }

    if (timeRange) {
      params.set('range', timeRange);
    } else {
      params.delete('range');
    }

    replace(`${pathname}?${params.toString()}`);
  }

  function setSearchTimeRange(year: string) {
    document.getElementById('timeRange')?.setAttribute('value', year);
    toggleDropdown();
  }

  function toggleDropdown() {
    document.getElementById('timeDropdown')?.classList.toggle('hidden');
  }

  const searchName = searchParams.get('name')?.toString();
  const timeRange = searchParams.get('range')?.toString() || '';

  return (
    <article className='flex flex-col items-center justify-between'>
      <header>
        <h2 className='text-gray-400 tracking-widest'>MEMBER SEARCH</h2>
      </header>
      <form action={handleSearch} className='flex flex-row items-center'>
        <section className='mr-3'>
          <input readOnly id='timeRange' name='timeRange' defaultValue={timeRange} className='bg-white text-black text-2xl text-center cursor-pointer py-2 px-3 w-24' onClick={() => toggleDropdown()} />
          <ul id='timeDropdown' className='absolute bg-white text-black hidden text-xl'>
            <li className='cursor-pointer text-center'>
              <div className='cursor-pointer w-16 m-2' onClick={() => setSearchTimeRange('')}>&nbsp;-&nbsp;</div>
            </li>
            {
              Object.entries(pledgeYears).map(([decade, value]) => (
                <li key={decade} className='flex flex-row'>
                  <div className='cursor-pointer w-15 m-2' onClick={() => setSearchTimeRange(decade)}>{decade}</div>
                  {
                    value.map((year: string) =>
                      <div key={year} className='w-12 m-2 cursor-pointer' onClick={() => setSearchTimeRange(year)}>{year}</div>
                    )
                  }
                </li>
              ))
            }
          </ul>
        </section>
        <section className='flex flex-row mr-3'>
          <input className='border-none bg-white text-black text-2xl py-2 px-3 mr-3' type='search' name='searchName' defaultValue={searchName} placeholder='Search by name' />
          <button className='size-11 cursor-pointer border-none bg-blue-400 rounded-full flex items-center justify-center' type='submit'>
            <Image className='size-6' src={searchIcon} alt='search icon' />
          </button>
        </section>
        <section className='flex flex-col mr-3'>
          <label htmlFor='president' className='flex flex-row items-center'>
            <input type='checkbox' id='president' name='president' className='mr-2' />
            <span>President</span>
          </label>
          <label htmlFor='pledgeMom' className='flex flex-row items-center'>
            <input type='checkbox' id='pledgeMom' name='pledgeMom' className='mr-2' />
            <span>Pledge Mom</span>
          </label>
          <label htmlFor='pledgeCaptain' className='flex flex-row items-center'>
            <input type='checkbox' id='pledgeCaptain' name='pledgeCaptain' className='mr-2' />
            <span>Pledge Captain</span>
          </label>
        </section>
      </form>
    </article>
  );
}

export default SearchInput;
