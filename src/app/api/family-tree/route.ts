import 'server-only';

import { NextRequest, NextResponse } from 'next/server';

import {
  getAllDescendants
} from './descendants';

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

  let descendants;

  try {
    descendants = await getAllDescendants({
      name,
      year,
      descendants: {}
    });
  } catch (err) {
    console.log('getAllDescendants error', err);
  }

  const familyTreeResponse = {
    // directDescendants: result?.map((item) => item.name)
    descendants
  };


  console.log('');
  console.log('>>>>>>>>>>>>>>>>>>>>> api /family-tree result');
  console.log(JSON.stringify(familyTreeResponse));
  console.log('');


  return NextResponse.json(familyTreeResponse);



  // TODO: steps to find big bro
  // scan previous 5 pledge classes for match between bigBro name and pledge member name
}
