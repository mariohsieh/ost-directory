import { API_FAMILY_TREE_ENDPOINT } from '@/constants';
import { MemberProfileType } from '@/types';

interface FamilyTreePropsType {
  name: string;
  year: string;
  bigBro: string[];
}

interface FamilyTreeType {
  ancestors: {
    [key: string]: MemberProfileType[];
  },
  descendants: {
    [key: string]: MemberProfileType[];
  }
}

async function FamilyTree({ name, year, bigBro }: FamilyTreePropsType) {
  const url = new URL(`${process.env.API_BASE_URL}${API_FAMILY_TREE_ENDPOINT}`);
  url.searchParams.set('name', name);
  url.searchParams.set('year', year);
  url.searchParams.set('bigBro', bigBro.join(','));


  console.log('>>>>>>>>>>>>>>>>>>>>> family tree GET url', url);


  let familyTree: FamilyTreeType | undefined;

  try {
    const response = await fetch(url);
    familyTree = await response.json();


    console.log('>>>>>>>>>>>>>>>> get family tree response', {
      url,
      familyTree
    });


  } catch (err) {
    console.log('error', err);
  }

  if (!familyTree) {
    return null;
  }

  return (
    <article>
      <h6>family tree</h6>
      <ul>
        {
          Object.entries(familyTree.ancestors).map(([year, members]) => (
            <li key={year}>
              {year}: {members.map((member) => <div key={member.name}>{member.name}</div>)}
            </li>
          ))
        }
        <li>
          {year}: <div>{name}</div>
        </li>
        {
          Object.entries(familyTree.descendants).map(([year, members]) => (
            <li key={year}>
              {year}: {members.map((member) => <div key={member.name}>{member.name}</div>)}
            </li>
          ))
        }
      </ul>
    </article>
  );
}

export default FamilyTree;
