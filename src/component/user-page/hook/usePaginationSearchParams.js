import { useState } from "react";
import { useSearchParams } from "react-router-dom";

export const usePaginationSearchParams = ({
  defaultPage = 1,
  defaultPageSize = 10,
} = {}) => {
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCurrentPage =
    Number(searchParams.get("currentPage")) || defaultPage;
  const initialPageSize =
    Number(searchParams.get("pageSize")) || defaultPageSize;

  const [currentPage, setCurrentPage] = useState(initialCurrentPage);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const updateSearchParams = (page, size) => {
    setSearchParams({
      currentPage: page,
      pageSize: size,
    });
  };

  const resetPage = () => {
    setCurrentPage(defaultPage);
    updateSearchParams(defaultPage, pageSize);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    updateSearchParams(page, pageSize);
  };

  const handlePageSizeChange = (size) => {
    setPageSize(size);
    setCurrentPage(defaultPage);
    updateSearchParams(defaultPage, size);
  };

  return {
    currentPage,
    pageSize,
    resetPage,
    handlePageChange,
    handlePageSizeChange,
  };
};
