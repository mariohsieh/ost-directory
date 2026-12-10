import { API_FAMILY_TREE_ENDPOINT } from '@/constants';
import { MemberProfileType } from '@/types';

interface FamilyTreePropsType {
  name: string;
  year: string;
  bigBro: string[];
}

interface FamilyTreeType {
  directDescendants: MemberProfileType[]
}

async function FamilyTree({ name, year, bigBro }: FamilyTreePropsType) {
  const url = new URL(`${process.env.API_BASE_URL}${API_FAMILY_TREE_ENDPOINT}`);
  url.searchParams.set('name', name);
  url.searchParams.set('year', year);
  url.searchParams.set('bigBro', bigBro.join(','));


  console.log('family tree GET url', url);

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
      <h6>name: {name}</h6>
      <h6>year: {year}</h6>
      <h6>big bro(s): {bigBro.join(', ')}</h6>
      <h6>
        lil bro(s): {familyTree.directDescendants.join(', ')}
      </h6>
    </article>
  );
}

export default FamilyTree;
