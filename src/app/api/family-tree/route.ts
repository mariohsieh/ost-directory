import 'server-only';

import { NextRequest, NextResponse } from 'next/server';

import { FamilyTreeResponseType } from '@/types';
import { getAllAncestors } from './ancestors';
import { getAllDescendants } from './descendants';

export async function GET(request: NextRequest): Promise<NextResponse> {
  const searchParams = request?.nextUrl?.searchParams;
  const name = searchParams.get('name');
  const bigBro = searchParams.get('bigBro');
  const year = searchParams.get('year');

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

  let ancestors: FamilyTreeResponseType = {};
  let descendants: FamilyTreeResponseType = {};

  try {
    const [getAncestorsResponse, getDescendantsResponse] = await Promise.allSettled([
      getAllAncestors({ name: bigBro, year, ancestors: {} }),
      getAllDescendants({ name, year, descendants: {}})
    ]);

    if (getAncestorsResponse.status === 'fulfilled') {
      ancestors = getAncestorsResponse.value;
    } else {
      console.log('getAllAncestors error', getAncestorsResponse.reason);
    }

    if (getDescendantsResponse.status === 'fulfilled') {
      descendants = getDescendantsResponse.value;
    } else {
      console.log('getAllDescendants error', getDescendantsResponse.reason);
    }
  } catch (err) {
    console.log('getAllAncestors/getAllDescendants error', err);
  }

  const familyTreeResponse = {
    ancestors,
    descendants
  };

  console.log('');
  console.log('>>>>>>>>>>>>>>>>>>>>> api /family-tree result');
  console.log(JSON.stringify(familyTreeResponse));
  console.log('');

  return NextResponse.json(familyTreeResponse);
}
