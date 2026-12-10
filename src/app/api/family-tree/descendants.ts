import mongodb from '@/lib/mongo-db';
import { OST_COLLECTION } from '@/constants';
import {
  MemberProfileType,
  PledgeClassType,
  PledgeClassMemberType,
  ProjectionFilterType
} from '@/types';

interface GetAllDescendantsRequestType {
  name: string;
  year: string;
  descendants: AllDescendantsResponseType;
}

interface AllDescendantsResponseType {
  [key: string]: MemberProfileType[];
}

interface addMemberToFamilyTreeRequestType {
  member: MemberProfileType;
  familyTree: AllDescendantsResponseType;
}

async function getAllDescendants({ name, year, descendants }: GetAllDescendantsRequestType): Promise<AllDescendantsResponseType> {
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


  console.log('>>>>>>>>>>>>>>>>>>>>>> getAllDescendants: search params', {
    name,
    year,
    queryFilter,
    projectionFilter
  });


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


  console.log('');
  console.log('>>>>>>>>>>>>>>>>>>>>>>>>>> getAllDescendants: mongodb response');
  console.log(JSON.stringify(response));
  console.log('');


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


      console.log('');
      console.log('>>>>>>>>>>>>>>>>>>>>>>>>>> getAllDescendants: newMember');
      console.log(JSON.stringify(newMember));
      console.log('');


      addMemberToFamilyTree({ member: newMember, familyTree: descendants });

      await getAllDescendants({
        name: newMember.name,
        year: newMember.year,
        descendants
      });
    }));
  }));

  return descendants;
}

//////////////////////////////
// helper functions
//////////////////////////////
function getNewYear(year: string, newYear: number): string {
  return (parseInt(year, 10) + newYear).toString();
}

function addMemberToFamilyTree({ member, familyTree }: addMemberToFamilyTreeRequestType) {
  const yearExists = !!familyTree[member.year];

  if (!yearExists) {
    familyTree[member.year] = [member];
    return;
  }

  const memberExists = familyTree[member.year].find((item: MemberProfileType) => JSON.stringify(item) === JSON.stringify(member));

  if (!memberExists) {
    familyTree[member.year].push(member);
  }


  console.log('');
  console.log('>>>>>>>>>>>>>>>>>>>>>>>>>> addMemberToFamilyTree: familyTree');
  console.log(JSON.stringify(familyTree));
  console.log('');
}

export {
  getAllDescendants
};
