import React from "react";
import Dropdown from "@/app/[locale]/components/dropdown/Dropdown";

const Paginator = ({
  currentPage,
  limit,
  count,
  onPageChange,
  onLimitChange,
}) => {
  if (!count || !limit) {
    return null;
  }
  const totalPages = Math.ceil(count / limit);
  if (totalPages <= 1) return null;

  const limitOptions = [10, 25, 50];

  const generatePagination = () => {
    let pages = [];

    if (totalPages <= 1) return pages;

    if (currentPage <= 3) {
      for (let i = 1; i <= Math.min(4, totalPages); i++) {
        pages.push(i);
      }
      if (totalPages > 4) {
        pages.push("...");
      }
      pages.push(totalPages);
    } else if (currentPage > 3 && currentPage < totalPages - 2) {
      pages.push(1, "...");
      for (let i = currentPage - 1; i <= currentPage + 1; i++) {
        pages.push(i);
      }
      pages.push("...", totalPages);
    } else {
      pages.push(1, "...");
      for (let i = totalPages - 3; i <= totalPages; i++) {
        pages.push(i);
      }
    }

    return pages;
  };

  const paginationLinks = generatePagination();

  return (
    <div className="flex land:flex-row flex-col land:justify-between items-center mt-5 ">
      <div className="flex space-x-2 items-center text-xs land:mb-0 mb-5">
        <span className="font-semibold dark:text-[#929cac]">Raws</span>
        <Dropdown
          trigger={
            <div className="min-w-9 rounded-md border pointer-events-none border-slate-300 py-2 px-3  dark:text-[#929cac]">
              {limit}
            </div>
          }
          triggerClass="!p-0 hover:bg-transparent"
          contentClass="w-9 py-2"
          position="bottom-10 !left-0 !right-auto"
        >
          {limitOptions.map((option) => (
            <li
              key={option}
              className={`cursor-pointer w-full flex justify-center py-1 hover:bg-[#f5f5f5] ${option === limit ? "font-bold" : ""}`}
              onClick={() => onLimitChange(option)}
            >
              {option}
            </li>
          ))}
        </Dropdown>
      </div>
      <div className="flex items-center land:flex-row flex-col">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className={`land:flex hidden rounded-md bg-bright-blue dark:bg-gray-700 text-white py-2 px-3 text-center text-sm transition-all shadow-sm hover:shadow-lg disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2`}
        >
          Prev
        </button>
        <div className="flex flex-row">
          {paginationLinks.map((page, index) =>
            typeof page === "number" ? (
              <button
                onClick={() => onPageChange(page)}
                key={index}
                className={`${currentPage === page && "bg-bright-blue text-white"} min-w-9 rounded-md border border-slate-300 py-2 px-3 text-center text-sm transition-all shadow-sm hover:shadow-lg text-slate-600 hover:text-white hover:bg-light-blue disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2`}
              >
                {page}
              </button>
            ) : (
              <button
                onClick={() => onPageChange(page)}
                key={index}
                className="min-w-9 rounded-md border pointer-events-none border-slate-300 py-2 px-3 text-center text-sm transition-all shadow-sm hover:shadow-lg text-slate-600 hover:text-white hover:bg-slate-800 hover:border-slate-800 focus:text-white focus:bg-slate-800 focus:border-slate-800 active:border-slate-800 active:text-white active:bg-slate-800 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2"
              >
                {page}
              </button>
            ),
          )}
        </div>
        <div className="flex flex-row land:mt-0 mt-5">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`land:hidden flex rounded-md bg-bright-blue dark:bg-gray-700 text-white py-2 px-3 text-center text-sm transition-all shadow-sm hover:shadow-lg disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2`}
          >
            Prev
          </button>
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`rounded-md bg-bright-blue dark:bg-gray-700  text-white py-2 px-3 text-center text-sm transition-all shadow-sm hover:shadow-lg disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none ml-2`}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
export default Paginator;
