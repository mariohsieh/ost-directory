export interface PledgeClassType {
  pledgeClass: string,
  president?: string,
  pledgeMom?: string,
  year: string,
  members: PledgeClassMemberType[]
}

export interface PledgeClassMemberType {
  name: string,
  pledgeCaptain?: boolean,
  bigBro: string[]
}

export interface MemberProfileType {
  name: string;
  year: string;
  pledgeClass: string;
  bigBro: string[];
}

export interface ProjectionFilterType {
  projection: {
    [key: string]: number;
  }
}

export interface FamilyTreeResponseType {
  [key: string]: MemberProfileType[];
}
