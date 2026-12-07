import { Suspense } from 'react';
import Link from 'next/link';

import { API_HISTORY_ENDPOINT } from '@/constants';
import { PledgeClassType } from '@/types';
import Loading from '@/app/loading';
import SearchInput from './search-input';

interface SearchQueryType {
  name?: string;
  range?: string;
}

interface SearchPageParamsType {
  searchParams?: Promise<SearchQueryType>
}

interface SearchResultDisplayType {
  name: string;
  pledgeClass: string;
  year: string;
}

async function SearchResults({ searchParams }: SearchPageParamsType) {
  let queryParams;

  try {
    queryParams = await searchParams;
  } catch (err) {
    console.log('search params error', err);
  }

  const searchName = queryParams?.name || '';
  const timeRange = queryParams?.range || '';

  if (!searchName && !timeRange) {
    return null;
  }

  const url = new URL(`${process.env.API_BASE_URL}${API_HISTORY_ENDPOINT}`);
  url.searchParams.set('name', searchName);
  url.searchParams.set('range', timeRange);
  url.searchParams.set('type', 'members,pledgeClass,year');

  let combinedMembers: SearchResultDisplayType[] = [];

  try {
    const response = await fetch(url);
    const searchResults: PledgeClassType[] = await response.json();

    console.log('>>>>>>>>>>>>>>>>>>>>>>>> search results', {
      method: 'GET',
      url,
      response: searchResults
    });

    searchResults.forEach((item) => {
      const regExp = new RegExp(`^.*${searchName}.*$`, 'i');
      const formattedMembers = item.members
        .filter((member) => regExp.test(member.name))
        .map((member) => {
          return {
            name: member.name,
            pledgeClass: item.pledgeClass,
            year: item.year
          };
        });
      combinedMembers = combinedMembers.concat(formattedMembers);
    });

    console.log(`debug: search results`, combinedMembers);
  } catch (err) {
    console.log('err', err);
  }

  return (
    <article>
      <ul className='flex flex-row flex-wrap justify-stretch'>
        {
          combinedMembers.map((item: SearchResultDisplayType) =>
            <li className='w-48 m-4' key={`${item.name}-${item.pledgeClass}`}>
              <Link href={`/profile?name=${item.name}&year=${item.year}`}>
                <h6>{item.name}</h6>
                <p className='italic'>{`${item.year} ${item.pledgeClass}`}</p>
              </Link>
            </li>
          )
        }
      </ul>
    </article>
  );
}

function SearchPage({ searchParams }: PageProps<'/search'>) {
  return (
    <Suspense fallback={<Loading></Loading>}>
      <main className='min-h-screen flex-1 flex flex-col justify-start bg-gray-900 px-16 py-8'>
        <SearchInput></SearchInput>
        <SearchResults searchParams={ searchParams }></SearchResults>
      </main>
    </Suspense>
  );
}

export default SearchPage;
