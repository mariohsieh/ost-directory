import mongodb from '@/lib/mongo-db';
import { OST_COLLECTION } from '@/constants';
import {
  addMemberToFamilyTree,
  getNewYear
} from './utilities';
import {
  FamilyTreeResponseType,
  PledgeClassType,
  PledgeClassMemberType,
  ProjectionFilterType
} from '@/types';

interface GetAllDescendantsRequestType {
  name: string;
  year: string;
  descendants: FamilyTreeResponseType;
}

async function getAllDescendants({ name, year, descendants }: GetAllDescendantsRequestType): Promise<FamilyTreeResponseType> {
  const queryFilter = {
    'members.bigBro': {
      $regex: new RegExp(`^.*${name}.*$`, 'i')
    },
    year: {
      $gte: getNewYear(year, 1),
      $lte: getNewYear(year, 5)
    }
  };

  const projectionFilter: ProjectionFilterType = {
    projection: {
      _id: 0
    }
  };

  let response;

  try {
    const database = await mongodb();

    response = await database
      .collection(OST_COLLECTION)
      .find(queryFilter, projectionFilter)
      .sort()
      .toArray();
  } catch (err) {
    console.log('\x1b[31m%s\x1b[0m', `error reading from ost database, ${err}`);
    throw err;
  }

  if (!response.length) {
    return descendants;
  }

  await Promise.allSettled(response.map(async (pledgeClass: PledgeClassType) => {
    // filter members to only those match name
    // loop through array to add to family tree
    // recurse same function with direct descendant
    const filteredMembers = pledgeClass.members.filter((member: PledgeClassMemberType) => member.bigBro.includes(name));

    await Promise.allSettled(filteredMembers.map(async (member: PledgeClassMemberType) => {
      const newMember = {
        name: member?.name || '',
        year: pledgeClass.year,
        pledgeClass: pledgeClass.pledgeClass,
        bigBro: member?.bigBro || []
      };

      addMemberToFamilyTree({ member: newMember, familyTree: descendants });

      await getAllDescendants({
        name: newMember.name,
        year: newMember.year,
        descendants
      });
    }));
  }));

  console.log('');
  console.log('>>>>>>>>>>>>>>>>>>>>>>>>>> getAllDescendants: descendants');
  console.log(JSON.stringify(descendants));
  console.log('');

  return descendants;
}

export {
  getAllDescendants
};
