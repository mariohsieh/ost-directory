import { API_HISTORY_ENDPOINT } from '@/constants';
import MainHeader from '@/components/main-header';
import { PledgeClassType } from '@/types';

interface SearchResultDisplayType {
  name: string;
  pledgeClass: string;
  year: string;
}

export async function getSearchResults(searchName: string) {
  console.log('getSearchResults searchName:', searchName);

  const url = `${API_HISTORY_ENDPOINT}?name=${searchName}&type=year,pledgeClass,members`;

  try {
    const response = await fetch(url);
    const searchResults: PledgeClassType[] = await response.json();


    console.log('>>>>>>>>>>>>>>>>>>>>>>>> search results', {
      method: 'GET',
      url,
      response: searchResults
    });

    let combinedMembers: SearchResultDisplayType[] = [];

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

      // console.log('debug: matching members per pledge class', formattedMembers);
      combinedMembers = combinedMembers.concat(formattedMembers);
      // dispatch to redux state
    });

    console.log('debug: final list of members', combinedMembers);
  } catch (err) {
    console.log('err', err);
  }
}

function DisplaySearchResults() {
  // check redux state for members

  return (
    ''
    // <ul>
    //   {
    //     members?.map(
    //       (item: SearchResultDisplayType) => <li key={item.name}>{item.name}</li>)
    //   }
    // </ul>
  );
}

export default function Home() {
  return (
    <div className='flex flex-col'>
      <MainHeader></MainHeader>
      <main className='min-h-screen flex-1 flex flex-col items-center justify-between bg-gray-900'>
        <DisplaySearchResults></DisplaySearchResults>
      </main>
    </div>
  );
}
