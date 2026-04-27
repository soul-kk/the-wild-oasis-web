import CabinCard from './CabinCard';
import { getCabins } from '@/app/_lib/data-service';

//filter的名字及其对应区间
const capacityFilterMap = {
  all: [1, Infinity],
  small: [1, 3],
  medium: [4, 7],
  large: [8, Infinity],
};

async function CabinList({ filter }) {
  const cabinsRaw = await getCabins();
  if (!cabinsRaw.length) return null;
  const cabins = cabinsRaw.filter(
    (cabin) =>
      cabin.maxCapacity >= capacityFilterMap[filter][0] &&
      cabin.maxCapacity <= capacityFilterMap[filter][1]
  );

  return (
    <div className="grid gap-8 sm:grid-cols-1 md:grid-cols-2 lg:gap-12 xl:gap-14">
      {cabins.map((cabin) => (
        <CabinCard cabin={cabin} key={cabin.id} />
      ))}
    </div>
  );
}

export default CabinList;
