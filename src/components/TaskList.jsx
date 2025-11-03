import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
  import "./TaskList.css";
import {
  faAngleDoubleLeft,
  faAngleLeft,
  faAngleRight,
  faAngleDoubleRight,   
} from "@fortawesome/free-solid-svg-icons";

const tasks = [
  {
    id: "tid_01",
    title: "Schedule Reports",
    brand: "Myntra",
    status: "Live (Initiated)",
    created: "30 Oct 2025, 12:58pm",
    logs: [
      "Reports scheduled successfully",
      "Scheduling report from 1-10-2025 to 28-10-2025",
      "Login successful",
    ],
  },
  {
    id: "tid_02",
    title: "Auto Email Reports",
    brand: "Ajio",
    status: "Success",
    created: "30 Oct 2025, 11:14am",
    logs: ["Email sent", "Login successful"],
  },
  {
    id: "tid_03",
    title: "Data Sync",
    brand: "Flipkart",
    status: "Failure",
    created: "29 Oct 2025, 05:02pm",
    logs: ["Sync failed", "Authentication error"],
  },
  {
    id: "tid_04",
    title: "User Onboarding",
    brand: "Amazon",
    status: "Success",
    created: "29 Oct 2025, 04:30pm",
    logs: ["User created", "Profile setup complete"],
  },
  {
    id: "tid_05",
    title: "Payout Processing",
    brand: "Paytm",
    status: "Failure",
    created: "29 Oct 2025, 03:15pm",
    logs: ["Payout failed", "Insufficient funds"],
  },
  {
    id: "tid_06",
    title: "Sales Report Download",
    brand: "Reliance",
    status: "Success",
    created: "28 Oct 2025, 09:00am",
    logs: ["Report downloaded", "Mail sent"],
  },
];

const statusColor = {
  Success: "text-green-600",
  Failure: "text-red-500",
  "Live (Initiated)": "text-[#8D6E53]",
};

const TaskList = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTask, setSelectedTask] = useState(null);
  const [modalLoading, setModalLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true); // New loader
  const tasksPerPage = 5;

  useEffect(() => {
    // Initial page loader
    setPageLoading(true);
    const timer = setTimeout(() => setPageLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (selectedTask || modalLoading || pageLoading) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedTask, modalLoading, pageLoading]);

  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;
  const currentTasks = tasks.slice(indexOfFirstTask, indexOfLastTask);

  const totalPages = Math.ceil(tasks.length / tasksPerPage);

  const handlePrev = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };
  const handleNext = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  // Loader before modal
  const handleCardClick = (task) => {
    setModalLoading(true);
    setTimeout(() => {
      setModalLoading(false);
      setSelectedTask(task);
    }, 2000);
  };

  // Close modal
  const closeModal = () => {
    setSelectedTask(null);
    setModalLoading(false);
  };

  return (
    <div className="space-y-4">
      {/* Page Loader Overlay */}
      {pageLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-20 z-50 flex items-center justify-center">
          <div className="flex flex-col items-center justify-center">
            <div className="w-14 h-14 border-4 border-[#A98467] border-t-transparent border-solid rounded-full animate-spin mb-4"></div>
            <p className="text-[#8D6E53] font-medium text-lg">Loading tasks...</p>
          </div>
        </div>
      )}

      {!pageLoading && currentTasks.map((task) => (
        <div
          key={task.id}
          className="border-b flex flex-col shadow-[2px_2px_4px_0px_#6C584C12,_-2px_-2px_4px_0px_#6C584C12] p-[20px] bg-[#FFFFFF] rounded-[8px] cursor-pointer"
          onClick={() => handleCardClick(task)}
        >
          <div className="flex justify-between items-center mb-1">
            <span className="font-poppins font-bold text-[12px] leading-[100%] align-middle text-[#8F8F8F]">
              {task.id}
            </span>
            <span className={`font-semibold text-sm ${statusColor[task.status]}`}>
              {task.status}
            </span>
          </div>
          <div className="mt-[15px] font-poppins font-medium text-[14px] leading-[100%] text-[#4C4C4C]">
            {task.title}
          </div>
          <div className="mt-[10px] flex justify-between items-center text-sm border-t-2 border-[#F1EFEE]">
            <div>
              <span className="mt-[10px] block font-poppins font-normal text-[12px] leading-[100%] align-middle text-[#8F8F8F]">
                Brand
              </span>
              <span className="mt-[10px] block font-poppins font-normal text-[12px] leading-[100%] align-middle text-[#4C4C4C]">
                {task.brand}
              </span>
            </div>
            <div className="text-right">
              <span className="mt-[10px] block font-poppins font-normal text-[12px] leading-[100%] text-right align-middle text-[#8F8F8F]">
                Created On
              </span>
              <span className="mt-[10px] block font-poppins font-normal text-[12px] leading-[100%] text-right align-middle text-[#4C4C4C]">
                {task.created}
              </span>
            </div>
          </div>
        </div>
      ))}

      {!pageLoading && (
        <div className="flex justify-center items-center gap-2 mt-6">
          <button
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
            className={`text-lg px-1 ${currentPage === 1 ? "text-gray-400" : "text-[#6C584C]"}`}
            aria-label="First page"
          >
            <FontAwesomeIcon icon={faAngleDoubleLeft} />
          </button>
          <button
            onClick={() => setCurrentPage(currentPage - 1)}
            disabled={currentPage === 1}
            className={`text-lg px-1 ${currentPage === 1 ? "text-gray-400" : "text-[#6C584C]"}`}
            aria-label="Previous page"
          >
            <FontAwesomeIcon icon={faAngleLeft} />
          </button>
          <span className="border px-4 py-1 rounded text-lg font-medium">
            {String(currentPage).padStart(2, "0")}
          </span>
          <span className="mx-2">of {String(totalPages).padStart(2, "0")}</span>
          <button
            onClick={() => setCurrentPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`text-lg px-1 ${currentPage === totalPages ? "text-gray-400" : "text-[#6C584C]"}`}
            aria-label="Next page"
          >
            <FontAwesomeIcon icon={faAngleRight} />
          </button>
          <button
            onClick={() => setCurrentPage(totalPages)}
            disabled={currentPage === totalPages}
            className={`text-lg px-1 ${currentPage === totalPages ? "text-gray-400" : "text-[#6C584C]"}`}
            aria-label="Last page"
          >
            <FontAwesomeIcon icon={faAngleDoubleRight} />
          </button>
        </div>
      )}

      {/* Loader Modal Overlay */}
      {(modalLoading || selectedTask) && (
        <div className="fixed inset-0 bg-black bg-opacity-20 z-50 flex justify-center items-center" onClick={closeModal}>
          <div className="bg-white rounded-lg w-full max-w-2xl shadow-xl relative p-8 mx-4 min-h-[400px] flex flex-col" onClick={(e) => e.stopPropagation()}>
            {modalLoading ? (
              <div className="flex items-center justify-center w-full h-[400px]">
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 border-4 border-[#A98467] border-t-transparent border-solid rounded-full animate-spin mb-4"></div>
                  <p className="text-[#8D6E53] font-medium text-lg">Loading task...</p>
                </div>
              </div>
            ) : (
              <>
                <button className="absolute top-[5px] right-4 text-gray-400 hover:text-gray-900 text-2xl"
                  onClick={closeModal}
                >&times;</button>
                <div className="flex justify-between items-center mb-6">
                  <span className="font-poppins font-bold text-[12px] text-[#8F8F8F]">
                    {selectedTask.id}
                  </span>
                  <span className={`font-semibold text-sm ${statusColor[selectedTask.status]}`}>
                    {selectedTask.status}
                  </span>
                </div>
                <div className="font-poppins font-medium text-[20px] text-[#4C4C4C]">
                  {selectedTask.title}
                </div>
                <div className="mt-[20px] flex justify-between items-center">
                  <div>
                    <span className="block font-poppins text-[14px] text-[#8D8F8F]">Brand</span>
                    <span className="block font-poppins text-[16px] text-[#4C4C4C]">
                      {selectedTask.brand}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="block font-poppins text-[14px] text-[#8D8F8F]">Created On</span>
                    <span className="block font-poppins text-[16px] text-[#4C4C4C]">
                      {selectedTask.created}
                    </span>
                  </div>
                </div>
                {selectedTask.logs && (
                  <div className="mt-8 p-4 bg-[#F1EFEE] rounded-md max-h-48 overflow-y-auto">
                    <h3 className="font-semibold mb-2">Task Logs</h3>
                    <ul className="list-disc pl-6 pr-2">
                      {selectedTask.logs.map((log, idx) => (
                        <li key={idx} className="mb-1 text-[#444]">
                          {log}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskList;