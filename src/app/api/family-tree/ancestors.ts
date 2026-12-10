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

interface GetAllAncestorsRequestType {
  name: string;
  year: string;
  ancestors: FamilyTreeResponseType;
}

async function getAllAncestors({ name, year, ancestors }: GetAllAncestorsRequestType): Promise<FamilyTreeResponseType> {
  const queryName = name.replaceAll(',', '|');
  const queryFilter = {
    'members.name': {
      $regex: new RegExp(`^.*${queryName}.*$`, 'i')
    },
    year: {
      $gte: getNewYear(year, -5),
      $lte: getNewYear(year, -1)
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
    return ancestors;
  }

  await Promise.allSettled(response.map(async (pledgeClass: PledgeClassType) => {
    const filteredMembers = pledgeClass.members.filter((member: PledgeClassMemberType) => {
      return new RegExp(`^.*${queryName}.*$`, 'i').test(member.name);
    });

    await Promise.allSettled(filteredMembers.map(async (member: PledgeClassMemberType) => {
      const newMember = {
        name: member?.name || '',
        year: pledgeClass.year,
        pledgeClass: pledgeClass.pledgeClass,
        bigBro: member?.bigBro || []
      };

      addMemberToFamilyTree({ member: newMember, familyTree: ancestors });

      await getAllAncestors({
        name: newMember.bigBro.join('&'),
        year: newMember.year,
        ancestors
      });
    }));
  }));

  console.log('');
  console.log('>>>>>>>>>>>>>>>>>>>>>>>>>> getAllAncestors: ancestors');
  console.log(JSON.stringify(ancestors));
  console.log('');

  return ancestors;
}

export {
  getAllAncestors
};
