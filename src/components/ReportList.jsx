import React, { useState, useEffect } from "react";
import csvImg from "../assets/csv-img.png";
import { faAngleDoubleLeft, faAngleLeft, faAngleRight, faAngleDoubleRight } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const reports = [
  {
    id: "rid_26",
    name: "sales_downloadedddddddddddddddddd-29-10-2025",
    taskid: "tid_01",
    scheduled: "29 Oct 2025, 12:58pm",
    uploaded: "29 Oct 2025, 01:10pm",
    status: "Queued",
    category: "Sales",
    brand: "BrandX",
  },
  {
    id: "rid_25",
    name: "report_new_0001",
    taskid: "tid_03",  
    taskid: "tid_02",
    scheduled: "29 Oct 2025, 10:09am",
    uploaded: "29 Oct 2025, 11:11am",
    status: "Uploaded",
    category: "Report",
    brand: "BrandY",
  },
  {
    id: "rid_24",
    name: "sales_report_09",
    taskid: "tid_04",
    scheduled: "28 Oct 2025, 05:15pm",
    uploaded: "28 Oct 2025, 05:25pm",
    status: "Uploaded",
    category: "Sales",
    brand: "BrandZ",
  },
  {
    id: "rid_23",
    name: "report_0012",
    taskid: "tid_05",
    scheduled: "28 Oct 2025, 04:24pm",
    uploaded: "28 Oct 2025, 04:45pm",
    status: "Uploaded",
    category: "Market",
    brand: "BrandX",
  },
  {
    id: "rid_22",
    name: "report-upload-28oct",
    taskid: "tid_06",
    scheduled: "28 Oct 2025, 04:00pm",
    uploaded: "28 Oct 2025, 04:35pm",
    status: "Interrupted",
    category: "Online",
    brand: "BrandY",
  },
  {
    id: "rid_21",
    name: "report_approved_new",
    taskid: "tid_07",  
    scheduled: "28 Oct 2025, 03:11pm",
    uploaded: "28 Oct 2025, 03:43pm",
    status: "Uploaded",
    category: "Retail",
    brand: "BrandZ",
  },
  {
    id: "rid_20",
    name: "report_010",
    taskid: "tid_08",
    scheduled: "28 Oct 2025, 01:09pm",
    uploaded: "28 Oct 2025, 01:55pm",
    status: "Interrupted",
    category: "Retail",
    brand: "BrandX",
  },
  {
    id: "rid_19",
    name: "report_0109",
    taskid: "tid_09",
    scheduled: "28 Oct 2025, 10:14am",
    uploaded: "28 Oct 2025, 12:20pm",
    status: "Uploaded",
    category: "Market",
    brand: "BrandY",
  },
  {
    id: "rid_18",
    name: "sales-download-report",
    taskid: "tid_10",
    scheduled: "27 Oct 2025, 06:00pm",
    uploaded: "27 Oct 2025, 07:35pm",
    status: "Uploaded",
    category: "Sales",
    brand: "BrandZ",
  },
  {
    id: "rid_17",
    name: "report_new_002",
    taskid: "tid_11",
    scheduled: "27 Oct 2025, 03:59pm",
    uploaded: "27 Oct 2025, 01:52pm",
    status: "Uploaded",
    category: "Online",
    brand: "BrandX",
  },
  {
    id: "rid_16",
    name: "report_0201",
    taskid: "tid_12",
    scheduled: "27 Oct 2025, 11:18am",
    uploaded: "27 Oct 2025, 01:25pm",
    status: "Uploaded",
    category: "Market",
    brand: "BrandY",
  },
  {
    id: "rid_15",
    name: "sales_uploaded-27-10-2025",
    taskid: "tid_12",
    scheduled: "27 Oct 2025, 03:00pm",
    uploaded: "27 Oct 2025, 04:10pm",
    status: "Uploaded",
    category: "Sales",
    brand: "BrandZ",
  },
  {
    id: "rid_14",
    name: "market_report_04",
    taskid: "tid_13",
    scheduled: "26 Oct 2025, 09:00am",
    uploaded: "26 Oct 2025, 09:30am",
    status: "Interrupted",
    category: "Market",
    brand: "BrandX",
  },
  {
    id: "rid_13",
    name: "retail_report_09",
    taskid: "tid_14",
    scheduled: "25 Oct 2025, 02:45pm",
    uploaded: "25 Oct 2025, 03:20pm",
    status: "Uploaded",
    category: "Retail",
    brand: "BrandY",
  },
  {
    id: "rid_12",
    name: "sales_downloaded-26-10-2025",
    taskid: "tid_15",
    scheduled: "26 Oct 2025, 10:18am",
    uploaded: "26 Oct 2025, 10:48am",
    status: "Uploaded",
    category: "Sales",
    brand: "BrandZ",
  },
  {
    id: "rid_11",
    name: "report_summary_05",
    taskid: "tid_16",
    scheduled: "25 Oct 2025, 11:10am",
    uploaded: "25 Oct 2025, 11:58am",
    status: "Uploaded",
    category: "Report",
    brand: "BrandX",
  },
  {
    id: "rid_10",
    name: "marketplace_report_final",
    taskid: "tid_17",
    scheduled: "25 Oct 2025, 01:15pm",
    uploaded: "25 Oct 2025, 01:50pm",
    status: "Uploaded",
    category: "Market",
    brand: "BrandY",
  },
  {
    id: "rid_09",
    name: "online_sales_report",
    taskid: "tid_18",
    scheduled: "24 Oct 2025, 02:00pm",
    uploaded: "24 Oct 2025, 02:45pm",
    status: "Uploaded",
    category: "Online",
    brand: "BrandX",
  },
  {
    id: "rid_08",
    name: "retail_report_summary",
    taskid: "tid_19",
    scheduled: "23 Oct 2025, 09:20am",
    uploaded: "23 Oct 2025, 10:00am",
    status: "Uploaded",
    category: "Retail",
    brand: "BrandY",
  },
  {
    id: "rid_07",
    name: "category_sales_report",
    taskid: "tid_20",
    scheduled: "23 Oct 2025, 03:43pm",
    uploaded: "23 Oct 2025, 04:30pm",
    status: "Interrupted",
    category: "Sales",
    brand: "BrandZ",
  },
];

const headers = [
  { label: "Report ID", align: "left" },
  { label: "Task ID", align: "left" },
  { label: "Report Name", align: "left" },
  { label: "Category", align: "center" },
  { label: "Brand", align: "center" },
  { label: "Scheduled On", align: "center" },
  { label: "Uploaded On", align: "center" },
  { label: "Upload Status", align: "center" },
];

// Pagination configuration
const PAGE_SIZE = 5; // Show 10 items per page

const getStatusColor = (status) => {
  if (status === "Uploaded") return "text-green-600";
  if (status === "Interrupted") return "text-red-500";
  if (status === "Queued") return "text-yellow-500";
  return "text-gray-500";
};

const ReportList = () => {
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const totalPages = Math.ceil(reports.length / PAGE_SIZE);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer); // Cleanup on unmount
  }, []);

  // Calculate page reports
  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const pageReports = reports.slice(start, end);

  return (
    <div className="w-full px-2">
      {/* Page Loader Overlay */}
      {loading && (
        <div className="fixed inset-0 bg-black bg-opacity-20 z-50 flex items-center justify-center">
          <div className="flex flex-col items-center justify-center">
            <div className="w-14 h-14 border-4 border-[#A98467] border-t-transparent border-solid rounded-full animate-spin mb-4"></div>
            <p className="text-[#8D6E53] font-medium text-lg">Loading reports...</p>
          </div>
        </div>
      )}

      {/* Header Row */}
      <div className="grid grid-cols-8 gap-4 px-4 py-2 text-sm font-semibold mb-2 w-full">
        {headers.map((header) => (
          <div
            key={header.label}
            className={`font-poppins font-bold text-[12px] leading-[100%] text-[#8F8F8F] align-middle ${
              header.align === "center" ? "text-center" : ""
            }`}
          >
            {header.label}
          </div>
        ))}
      </div>
      <div className="space-y-4 w-full">
        {pageReports.map((r) => (
          <div key={r.id} className="shadow-[2px_2px_4px_0px_#6C584C12,-2px_-2px_4px_0px_#6C584C12] grid grid-cols-8 items-center gap-4 border rounded-lg px-4 py-4 bg-white w-full">
            <div className="flex items-center gap-2">
              <img src={csvImg} alt="CSV Icon" className="w-7 h-7" />
              <span className="truncate max-w-xs font-poppins font-normal text-[14px] leading-[100%] text-[#4C4C4C] align-middle">
                {r.id}
              </span>
            </div>
            <div className="truncate max-w-xs font-poppins font-normal text-[14px] leading-[100%] text-[#4C4C4C] align-middle">
              {r.taskid}
            </div>
            <div className="truncate max-w-xs font-poppins font-semibold text-[14px] leading-[100%] text-[#4C4C4C] align-middle">
              {r.name}
            </div>
            <div className="text-center truncate max-w-xs font-poppins font-normal text-[12px] leading-[100%] text-[#4C4C4C] align-middle">{r.category}</div>
            <div className="text-center truncate max-w-xs font-poppins font-normal text-[12px] leading-[100%] text-[#4C4C4C] align-middle">{r.brand}</div>
            <div className="text-center truncate max-w-xs font-poppins font-normal text-[12px] leading-[100%] text-[#4C4C4C] align-middle">{r.scheduled}</div>
            <div className="text-center truncate max-w-xs font-poppins font-normal text-[12px] leading-[100%] text-[#4C4C4C] align-middle">{r.uploaded}</div>
            <div className={`text-center truncate max-w-xs font-bold text-[12px] leading-[100%] align-middle text-sm ${getStatusColor(r.status)}`}>
              {r.status}
            </div>
          </div>
        ))}
      </div>
      {/* Pagination Controls */}
      <div className="flex items-center justify-center gap-2 mt-8">
        {/* First Page */}
        <button
          disabled={page === 1}
          onClick={() => setPage(1)}
          className={`text-lg px-1 ${page === 1 ? "text-gray-400" : "text-[#6C584C]"}`}
          aria-label="First page"
        >
          <FontAwesomeIcon icon={faAngleDoubleLeft} />
        </button>
        {/* Previous */}
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className={`text-lg px-1 ${page === 1 ? "text-gray-400" : "text-[#6C584C]"}`}
          aria-label="Previous page"
        >
          <FontAwesomeIcon icon={faAngleLeft} />
        </button>
        {/* Page Indicator */}
        <span className="border px-4 py-1 rounded text-lg font-medium">
          {String(page).padStart(2, '0')}
        </span>
        <span className="mx-2">of {String(totalPages).padStart(2, '0')}</span>
        {/* Next */}
        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className={`text-lg px-1 ${page === totalPages ? "text-gray-400" : "text-[#6C584C]"}`}
          aria-label="Next page"
        >
          <FontAwesomeIcon icon={faAngleRight} />
        </button>
        {/* Last Page */}
        <button
          disabled={page === totalPages}
          onClick={() => setPage(totalPages)}
          className={`text-lg px-1 ${page === totalPages ? "text-gray-400" : "text-[#6C584C]"}`}
          aria-label="Last page"
        >
          <FontAwesomeIcon icon={faAngleDoubleRight} />
        </button>
      </div>
    </div>
  );
};

export default ReportList;
