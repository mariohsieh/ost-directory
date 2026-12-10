import { Suspense } from 'react';

import { API_HISTORY_ENDPOINT } from '@/constants';
import { PledgeClassType } from '@/types';
import Loading from '@/app/loading';
import FamilyTree from './family-tree';

interface ProfileQueryType {
  name?: string;
  year?: string;
}

interface ProfilePageParamsType {
  searchParams?: Promise<ProfileQueryType>
}

interface MemberProfileType {
  name: string;
  year: string;
  pledgeClass: string;
  bigBro: string[];
}

async function Profile({ searchParams }: ProfilePageParamsType) {
  let profileParams;

  try {
    profileParams = await searchParams;
  } catch (err) {
    console.log('profile params error', err);
  }

  const profileName = profileParams?.name || '';
  const profileYear = profileParams?.year || '';

  console.log('/profile: search params name and year', {
    profileName,
    profileYear
  });

  if (!profileName && !profileYear) {
    return null;
  }

  const url = new URL(`${process.env.API_BASE_URL}${API_HISTORY_ENDPOINT}`);
  url.searchParams.set('name', profileName);
  url.searchParams.set('range', profileYear);

  let memberProfile: MemberProfileType | undefined;

  try {
    const response = await fetch(url);
    const pledgeClass: PledgeClassType[] = await response.json();

    console.log('>>>>>>>>>>>>>>>>>>>>>>>> get pledge class info from name/year', {
      method: 'GET',
      url,
      response: pledgeClass
    });

    const targetMember = pledgeClass?.[0]?.members?.find((member) => member.name === profileName);

    if (targetMember) {
      memberProfile = {
        name: targetMember.name,
        year: pledgeClass[0].year,
        pledgeClass: pledgeClass[0].pledgeClass,
        bigBro: targetMember.bigBro
      };
    }
  } catch (err) {
    console.log('err', err);
  }

  if (!memberProfile) {
    return null;
  }

  return (
    <>
      <article>
        <h4>Name: {memberProfile.name}</h4>
        <h4>Year: {memberProfile.year}</h4>
        <h4>Pledge Class: {memberProfile.pledgeClass}</h4>
        <h4>Big bro(s): {memberProfile.bigBro?.join(', ')}</h4>
      </article>
      <FamilyTree name={memberProfile.name} year={memberProfile.year} bigBro={memberProfile.bigBro}></FamilyTree>
    </>
  );
}

function ProfilePage({ searchParams }: PageProps<'/profile'> ) {
  return (
    <Suspense fallback={<Loading></Loading>}>
      <main className='min-h-screen flex-1 flex flex-col justify-start bg-gray-900 px-16'>
        <header className='flex flex-col items-center justify-center'>
          <h4>Profile</h4>
        </header>
        <Profile searchParams={ searchParams }></Profile>
      </main>
    </Suspense>
  );
}

export default ProfilePage;
