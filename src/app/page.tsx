import { Suspense } from 'react';
import { API_HISTORY_ENDPOINT } from '@/constants';
import MainHeader from '@/components/main-header';
import { PledgeClassType } from '@/types';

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
    <ul>
      {
        combinedMembers.map(
          (item: SearchResultDisplayType) => <li key={`${item.name}-${item.pledgeClass}`}>{item.name}</li>)
      }
    </ul>
  );
}

export default async function Home(props: {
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
    <div className='flex flex-col'>
      <MainHeader></MainHeader>
      <main className='min-h-screen flex-1 flex flex-col items-center justify-between bg-gray-900'>
        <Suspense fallback={<></>}>
          <SearchResults query={query}></SearchResults>
        </Suspense>
      </main>
    </div>
  );
}

export const instant = false;
