import { Suspense } from 'react';
import Link from 'next/link';

import { API_HISTORY_ENDPOINT } from '@/constants';
import { PledgeClassType } from '@/types';
import Loading from '@/app/loading';

interface SinglePledgeYearParamsType {
  params: Promise<{ id: string }>;
}

async function getPledgeYearData(year: string): Promise<PledgeClassType> {
  'use cache';

  const url = `${process.env.API_BASE_URL}${API_HISTORY_ENDPOINT}?range=${year}`;
  let pledgeYearData;

  try {
    const response = await fetch(url);
    pledgeYearData = await response.json();


    console.log('GET /history api response', {
      method: 'GET',
      url,
      response: pledgeYearData
    });


  } catch (err) {
    console.log('err', err);
  }

  return pledgeYearData?.[0];
}

async function SinglePledgeYearDetails({ params }: SinglePledgeYearParamsType) {
  let pledgeYearData;

  try {
    const { id } = await params;
    pledgeYearData = await getPledgeYearData(id);
    console.log('pledgeYearData', pledgeYearData);
  } catch (err) {
    console.log('err', err);
  }

  if (!pledgeYearData) {
    return null;
  }

  return (
    <main className='min-h-screen bg-gray-900 flex flex-col px-16 py-8'>
      <header className='flex flex-col items-center justify-center'>
        <h2>{pledgeYearData.year}: {pledgeYearData.pledgeClass}</h2>
      </header>
      <section>
        <ul>
          <li>Year: { pledgeYearData.year }</li>
          <li>Name: { pledgeYearData.pledgeClass }</li>
          <li>President: { pledgeYearData.president }</li>
          <li>Pledge Mom: { pledgeYearData.pledgeMom }</li>
          <li>Members:
            {
              pledgeYearData.members.map((item, index) =>
                <div key={index}>
                  <Link href={`/profile?name=${item.name}&year=${pledgeYearData.year}`}>
                    {item.name}
                  </Link>
                </div>
              )
            }
          </li>
        </ul>
      </section>
    </main>
  );
}

function SinglePledgeYearPage({ params }: PageProps<'/years/[id]'>) {
  return (
    <Suspense fallback={<Loading></Loading>}>
      <SinglePledgeYearDetails params={ params }></SinglePledgeYearDetails>
    </Suspense>
  );
}

export default SinglePledgeYearPage;
