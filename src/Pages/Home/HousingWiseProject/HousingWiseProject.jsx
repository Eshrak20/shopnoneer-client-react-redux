import { Link } from "react-router-dom";
import { FaHome } from "react-icons/fa";
import SectionTitle from "../../../Components/SectionTitle/SectionTitle";
import "./HousingWiseProject.css";
import { useGetHomeHousingsQuery } from "../../../redux/api/homeApi";

// Fisher-Yates shuffle function
const shuffleArrayFisherYates = (array) => {
  let shuffledArray = [...array];
  for (let i = shuffledArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledArray[i], shuffledArray[j]] = [shuffledArray[j], shuffledArray[i]];
  }
  return shuffledArray;
};

const HousingWiseProject = () => {
  // Fetch housings via Redux RTK Query
  const { data, isLoading, isError } = useGetHomeHousingsQuery({ page: 1, size: 10 });

  if (isLoading) return <p>Loading housings...</p>;
  if (isError) return <p>Failed to load housings.</p>;

  const housings = data?.data?.data || [];

  // Shuffle and pick first 6 housings
  const shuffledHousings = shuffleArrayFisherYates(housings).slice(0, 6);

  return (
    <>
      <hr className="border-2" />
      <div className="mt-20 mb-32">
        <SectionTitle
          heading="হাউজিং অনুযায়ী ফ্ল্যাট/প্রপার্টি"
          subHeading="আমাদের ফ্ল্যাটগুলি হাউজিং অনুযায়ী দেখুন"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 px-6 mt-7">
          {shuffledHousings.map((housing) => (
            <Link
              key={housing.id}
              to="/detail"
              state={{ housingId: housing.id }}
              className="relative transform transition-transform duration-300 hover:scale-105"
            >
              <div className="project-card flex flex-col items-center justify-center text-center p-6 border border-[#9CA3AF]">
                {/* Icon */}
                <div className="icon-bg flex items-center justify-center text-white w-20 h-20 mb-4">
                  <FaHome className="text-4xl" />
                </div>

                {/* Housing Details */}
                <div className="p-4">
                  <h2 className="text-2xl font-bold text-[#e5e5e5] mb-2">
                    {housing.name_bn}
                  </h2>
                  <span className="text-lg font-semibold text-[#6c757d] mb-2">
                    মোট প্রজেক্ট: {housing._count.projects}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
};

export default HousingWiseProject;
