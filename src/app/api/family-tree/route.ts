import 'server-only';

import { NextRequest, NextResponse } from 'next/server';
import mongodb from '@/lib/mongo-db';
import { OST_COLLECTION } from '@/constants';
import { PledgeClassMemberType } from '@/types';
import { getDirectDescendants } from './descendants';

export async function GET(request: NextRequest): Promise<NextResponse> {
  const searchParams = request?.nextUrl?.searchParams;
  const name = searchParams.get('name');
  const bigBro = searchParams.get('bigBro');
  const year = searchParams.get('year');

  console.log('>>>>>>>>>>>>>>>>>>>>> api-family-tree: search params', {
    name,
    year,
    bigBro
  });

  if (!name || !year || !bigBro) {
    return NextResponse.json(
      {
        error: 'Missing name, year or bigBro search query parameter'
      },
      {
        status: 400
      }
    );
  }

  let result;

  try {
    result = await getDirectDescendants({
      name,
      year,
      directDescendants: [],
      counter: 5
    });
  } catch (err) {
    console.log('getLilBro error', err);
  }

  const familyTreeResponse = {
    directDescendants: result?.map((item) => item.name)
  };

  console.log('>>>>>>>>>>>>>>>>>>>>> api /family-tree result', familyTreeResponse);


  return NextResponse.json(familyTreeResponse);



  // TODO: steps to find big bro
  // scan previous 5 pledge classes for match between bigBro name and pledge member name
}
