import { Suspense } from 'react';
import { API_HISTORY_ENDPOINT } from '@/constants';
import { PledgeClassType } from '@/types';
import SearchInput from './search-input';
import Loading from '@/app/loading';

interface SearchQueryType {
  query?: string;
}

interface SearchResultDisplayType {
  name: string;
  pledgeClass: string;
  year: string;
}

async function SearchResults({
  query
}: {
  query: string;
}) {

  if (!query) {
    return ('');
  }

  const url = `${process.env.API_BASE_URL}${API_HISTORY_ENDPOINT}?name=${query}&type=year,pledgeClass,members`;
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
      const regExp = new RegExp(`^.*${query}.*$`, 'i');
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

    console.log(`debug: search results: ${query}`, combinedMembers);
  } catch (err) {
    console.log('err', err);
  }

  return (
    <ul className='flex flex-row'>
      {
        combinedMembers.map((item: SearchResultDisplayType) =>
          <li key={`${item.name}-${item.pledgeClass}`}>
            <h6>{item.name}</h6>
            <p className='italic'>{`${item.year} - ${item.pledgeClass}`}</p>
          </li>
        )
      }
    </ul>
  );
}

export default async function SearchPage(props: {
  searchParams?: Promise<SearchQueryType>
}) {
  let searchParams;

  try {
    searchParams = await props.searchParams;
  } catch (err) {
    console.log('err', err);
  }

  const query = searchParams?.query || '';

  return (
    <Suspense fallback={<Loading></Loading>}>
      <main className='min-h-screen flex-1 flex flex-col justify-start bg-gray-900'>
        <SearchInput></SearchInput>
        <SearchResults query={query}></SearchResults>
      </main>
    </Suspense>
  );
}

export const instant = false;
