import { useEffect, useState, useMemo } from "react";
import { useLocation, useSearchParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Navbar from "../Shared/Navbar/Navbar";
import FilterSection from "./FilterSection/FilterSection";
import DetailCard from "./DetailCard/DetailCard";
import Pagination from "./PaginationSection/PaginationSection";
import Error404 from "../../../public/assets/loadingLottie/404";
import LoadingLottie from "../../../public/assets/loadingLottie/loadingLottie";

import { useGetProjectsQuery } from "../../redux/api/detailApi";

const Detail = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const location = useLocation();
  const { housingId } = location.state || {};
  const [searchParams, setSearchParams] = useSearchParams();

  // Initialize filters from URL search params
  const [filters, setFilters] = useState({
    sortOption: searchParams.get("sortOption") || "",
    bedCount: searchParams.get("bedCount") || "",
    bathCount: searchParams.get("bathCount") || "",
    balconyCount: searchParams.get("balconyCount") || "",
    housing: housingId || "",
    minPrice: searchParams.get("minPrice") || "",
    maxPrice: searchParams.get("maxPrice") || "",
    minSqr: searchParams.get("minSqr") || "",
    maxSqr: searchParams.get("maxSqr") || "",
    divisionId: searchParams.get("division") || "",
    districtId: searchParams.get("district") || "",
    upazilaId: searchParams.get("upazila") || "",
  });

  const [page, setPage] = useState(1);

  // Fetch projects from RTK Query
  const { data, isLoading, error } = useGetProjectsQuery({
    page,
    limit: 10,
    minPrice: filters.minPrice,
    maxPrice: filters.maxPrice,
    division: filters.divisionId,
    district: filters.districtId,
    upazila: filters.upazilaId,
    housing: filters.housing,
    bed: filters.bedCount,
    bath: filters.bathCount,
    balcony: filters.balconyCount,
    minArea: filters.minSqr,
    maxArea: filters.maxSqr,
  });

  const projects = data?.data || [];
  const totalProjects = data?.meta?.total || 0;

  // Sorting logic
  const sortedProjects = useMemo(() => {
    return [...projects].sort((a, b) => {
      switch (filters.sortOption) {
        case "newest":
          return new Date(b.createdAt) - new Date(a.createdAt);
        case "oldest":
          return new Date(a.createdAt) - new Date(b.createdAt);
        case "priceHighToLow":
          return b.total_price - a.total_price;
        case "priceLowToHigh":
          return a.total_price - b.total_price;
        default:
          return 0;
      }
    });
  }, [projects, filters.sortOption]);

  // Update URL search params whenever filters change
  useEffect(() => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.set(key, value);
    });
    setSearchParams(params);
  }, [filters, setSearchParams]);

  if (error)
    return (
      <div className="flex justify-center items-center text-red-600">
        <Error404 />
      </div>
    );

  return (
    <div>
      <Helmet>
        <title>স্বপ্ননীড় | ফ্ল্যাট সমূহ</title>
      </Helmet>

      <div className="max-w-screen-2xl mx-auto">
        <div className="md:mx-32 2xl:mx-20">
          <Navbar visible={true} />
          <div className="flex flex-wrap">
            <FilterSection filters={filters} setFilters={setFilters} />
            <div className="flex-1 p-3 lg:pr-0">
              {isLoading ? (
                <LoadingLottie />
              ) : (
                <>
                  <DetailCard sortedProjects={sortedProjects} isLoading={isLoading} />
                  <div className="mt-3 lg:mt-8 lg:pl-6 px-3">
                    <Pagination onPageChange={setPage} totalProjects={totalProjects} />
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Detail;
