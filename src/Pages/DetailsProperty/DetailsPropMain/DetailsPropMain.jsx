import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../../Shared/Navbar/Navbar";
import DetailPropBanner from "../DetailPropBanner/DetailPropBanner";
import DetailsPropMainCard from "../DetailsPropMainCard/DetailsPropMainCard";
import NearestFacilities from "../NearestFacilities/NearestFacilities";
import Amenities from "../Amenities/Amenities";
import LoadingLottie from "../../../../public/assets/loadingLottie/loadingLottie";
import { useGetSingleProjectQuery } from "../../../redux/api/detailApi";

const DetailsPropMain = () => {
  const { id } = useParams();

  const { data, isLoading, error } = useGetSingleProjectQuery(id);
  // Scroll to top when component mounts
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (isLoading) return <LoadingLottie />;

  if (error || !data?.data) {
    return (
      <div className="text-center text-gray-500 my-10">Property not found.</div>
    );
  }

  const property = data.data;
  const facilities = property.housing?.facilities || []; // ✅ get from housing
  const amenities = property.amenities || [];

  return (
    <div className="max-w-screen-2xl mx-auto mb-3">
      <div className="md:mx-32 2xl:mx-20">
        <Navbar visible={true} />
        <DetailPropBanner property={property} />
        <div className="mx-5 lg:mx-0">
          <DetailsPropMainCard property={property} />
          <NearestFacilities facilities={facilities} />
          <Amenities amenities={amenities} />
        </div>
      </div>
    </div>
  );
};

export default DetailsPropMain;
