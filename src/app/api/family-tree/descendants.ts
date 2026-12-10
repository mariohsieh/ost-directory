import mongodb from '@/lib/mongo-db';
import { OST_COLLECTION } from '@/constants';
import {
  MemberProfileType,
  PledgeClassMemberType,
  ProjectionFilterType
} from '@/types';

interface GetLilBroParamType {
  name: string;
  year: string;
  directDescendants: MemberProfileType[];
  counter: number;
}

interface HistoryGetResponseType {
  pledgeClass: string,
  president?: string,
  pledgeMom?: string,
  year: string,
  members: PledgeClassMemberType[]
}

// move to a utily file????
function getNextYear(year: string): string {
  return (parseInt(year, 10) + 1).toString();
}

async function getDirectDescendants({ name, year, directDescendants, counter }: GetLilBroParamType): Promise<MemberProfileType[]> {
  // steps to find lil bro
  // scan subsequent pledge classes for match between name and bigBro's name
  const queryFilter = {
    'members.bigBro': {
      $regex: new RegExp(`^.*${name}.*$`, 'i')
    },
    year: getNextYear(year)
  };

  const projectionFilter: ProjectionFilterType = {
    projection: {
      _id: 0
    }
  };


  console.log('>>>>>>>>>>>>>>>>>>>>>> getDirectDescendants: search params', {
    name,
    year,
    directDescendants,
    counter,
    queryFilter,
    projectionFilter
  });


  try {
    const database = await mongodb();

    const response: HistoryGetResponseType[] = await database
      .collection(OST_COLLECTION)
      .find(queryFilter, projectionFilter)
      .sort()
      .toArray();


    console.log('>>>>>>>>>>>>>>>>>>>>>>>>>> api-family-tree: mongodb response', JSON.stringify(response));

    const targetMember = response[0].members.find((item) => item.bigBro.includes(name));


    console.log('>>>>>>>>>>>>>>>>>>>>>>>>>> api-family-tree: target member', JSON.stringify(targetMember));


    if (targetMember) {
      directDescendants.push({
        name: targetMember.name,
        year: response[0].year,
        pledgeClass: response[0].pledgeClass,
        bigBro: targetMember.bigBro
      });
    }
  } catch (err) {
    console.log('\x1b[31m%s\x1b[0m', `error reading from ost database, ${err}`);
  }

  // iterate through this again
  if (counter > 0) {
    return getDirectDescendants({
      name,
      year: getNextYear(year),
      directDescendants,
      counter: --counter
    });
  }

  console.log('>>>>>>>>>>>>>>>>>>>>> getDirectDescendants response', directDescendants);

  return directDescendants;
}

export {
  getDirectDescendants
};
