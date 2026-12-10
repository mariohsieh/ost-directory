import {
  FamilyTreeResponseType,
  MemberProfileType
} from '@/types';

interface addMemberToFamilyTreeRequestType {
  member: MemberProfileType;
  familyTree: FamilyTreeResponseType;
}

export function getNewYear(year: string, newYear: number): string {
  return (parseInt(year, 10) + newYear).toString();
}

export function addMemberToFamilyTree({ member, familyTree }: addMemberToFamilyTreeRequestType) {
  const yearExists = !!familyTree[member.year];

  if (!yearExists) {
    familyTree[member.year] = [member];
    return;
  }

  const memberExists = familyTree[member.year].find((item: MemberProfileType) => JSON.stringify(item) === JSON.stringify(member));

  if (!memberExists) {
    familyTree[member.year].push(member);
  }
}
