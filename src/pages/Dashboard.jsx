  import React, { useState, useRef, useEffect } from "react";
  import { DateRange } from "react-date-range";
  import { enUS } from "date-fns/locale";
  import TaskList from "../components/TaskList";
  import ReportList from "../components/ReportList";
  import "./Dashboard.css";
  import "react-date-range/dist/styles.css";
  import "react-date-range/dist/theme/default.css";
  import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
  import { faCaretDown, faCaretUp } from "@fortawesome/free-solid-svg-icons";
  import { Listbox } from "@headlessui/react";

  const categoryOptions = [
    { id: "", name: "All" },
    { id: "marketplace", name: "Marketplace" },
    { id: "retail", name: "Retail" },
    { id: "online", name: "Online" }
  ];
  const brandOptions = [
    { id: "", name: "All" },
    { id: "Myntra", name: "Myntra" },
    { id: "ajio", name: "Ajio" },
    { id: "flipkart", name: "Flipkart" }
  ];
  const statusOptions = [
    { id: "", name: "All" },
    { id: "pending", name: "Pending" },
    { id: "completed", name: "Completed" },
    { id: "inprogress", name: "In Progress" }
  ];

  const Dashboard = () => {
    const [tab, setTab] = useState("Tasks");
    const [dateRange, setDateRange] = useState([
      {
        startDate: new Date(),
        endDate: new Date(),
        key: "selection"
      }
    ]);
    const [showCalendar, setShowCalendar] = useState(false);

    // State for each Listbox dropdown
    const [categoryValue, setCategoryValue] = useState(categoryOptions[0]);
    const [brandValue, setBrandValue] = useState(brandOptions[0]);
    const [statusValue, setStatusValue] = useState(statusOptions[0]);

    // The refs below are kept for modal-style outside-click handling if you wish to add more behaviors
    const brandRef = useRef(null);
    const categoryRef = useRef(null);
    const statusRef = useRef(null);

    useEffect(() => {
      const handleClickOutside = (event) => {
        if (brandRef.current && !brandRef.current.contains(event.target))
          setBrandValue(brandValue);
        if (categoryRef.current && !categoryRef.current.contains(event.target))
          setCategoryValue(categoryValue);
        if (statusRef.current && !statusRef.current.contains(event.target))
          setStatusValue(statusValue);
      };
      document.addEventListener("mousedown", handleClickOutside);
      return () => document.removeEventListener("mousedown", handleClickOutside);
      // eslint-disable-next-line
    }, []);

    return (
      <div className="p-8">
        <div className="flex gap-4 mb-6">
          {["Tasks", "Reports"].map((item) => (
            <button
              key={item}
              className={`px-4 py-2 cursor-pointer ${
                tab === item ? "selected-tab" : "unselected-tab"
              }`}
              onClick={() => setTab(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* 🔽 Filter Row: Only show for Tasks tab */}
        {tab === "Tasks" && (
          <div className="grid grid-cols-4 gap-6 mb-6">

{/* Category */}
<div className="relative flex flex-col min-w-[180px]">
  <label className="label-dropdown font-semibold">
    Category
  </label>
  <Listbox value={categoryValue} onChange={setCategoryValue}>
    {({ open }) => (
      <div className="relative">
        <Listbox.Button className="text-[14px] font-poppins font-normal text-[#4C4C4C] w-full cursor-pointer border border-[#6C584C] rounded-lg px-4 py-3 text-left bg-white font-medium text-base shadow-md flex items-center justify-between focus:outline-none">
          {categoryValue.name}
          <span>
            <FontAwesomeIcon icon={open ? faCaretUp : faCaretDown} color="#6C584C"/>
          </span>
        </Listbox.Button>
        <Listbox.Options className="absolute mt-2 w-full rounded-lg bg-white shadow-lg z-10 py-2">
          {categoryOptions.map((option) => (
            <Listbox.Option
              key={option.id}
              value={option}
              className={({ selected, active }) =>
                `cursor-pointer select-none px-4 py-3 
                ${selected ? " text-[#A98467] font-medium" : "text-[#4C4C4C] font-normal"}
                ${active ? "bg-gray-100" : ""}
                rounded-lg`
              }
            >
              {option.name}
            </Listbox.Option>
          ))}
        </Listbox.Options>
      </div>
    )}
  </Listbox>
</div>

{/* Brand - Only visible if category selected (not All or blank) */}
{categoryValue.id !== "" && (
  <div className="relative flex flex-col min-w-[180px]">
    <label className="label-dropdown font-semibold">
      Brand
    </label>
    <Listbox value={brandValue} onChange={setBrandValue}>
      {({ open }) => (
        <div className="relative">
          <Listbox.Button className="text-[14px] font-poppins font-normal text-[#4C4C4C] w-full cursor-pointer border border-[#6C584C] rounded-lg px-4 py-3 text-left bg-white font-medium text-base shadow-md flex items-center justify-between focus:outline-none">
            {brandValue.name}
            <span>
              <FontAwesomeIcon icon={open ? faCaretUp : faCaretDown} color="#6C584C"/>
            </span>
          </Listbox.Button>
          <Listbox.Options className="absolute mt-2 w-full rounded-lg bg-white shadow-lg z-10 py-2">
            {brandOptions.map((option) => (
              <Listbox.Option
                key={option.id}
                value={option}
                className={({ selected, active }) =>
                  `cursor-pointer select-none px-4 py-3 
                  ${selected ? " text-[#A98467] font-medium" : "text-[#4C4C4C] font-normal"}
                  ${active ? "bg-gray-100" : ""}
                  rounded-lg`
                }
              >
                {option.name}
              </Listbox.Option>
            ))}
          </Listbox.Options>
        </div>
      )}
    </Listbox>
  </div>
)}

            {/* Status */}
            
            {/* <div className="relative flex flex-col min-w-[180px]">
              <label className="label-dropdown   font-semibold">
                Task Status
              </label>
              <Listbox value={statusValue} onChange={setStatusValue}>
                {({ open }) => (
                  <div className="relative">
                    <Listbox.Button className="w-full cursor-pointer border border-[#6C584C] rounded-lg px-4 py-3 text-left bg-white text-[14px] font-poppins font-normal text-[#4C4C4C] text-base shadow-md flex items-center justify-between focus:outline-none">
                      {statusValue.name}
                      <span>
                        <FontAwesomeIcon icon={open ? faCaretUp : faCaretDown} color="#6C584C"/>
                      </span>
                    </Listbox.Button>
                    <Listbox.Options className="absolute mt-2 w-full rounded-lg bg-white shadow-lg z-10 py-2">
                      {statusOptions.map((option) => (
                        <Listbox.Option
                          key={option.id}
                          value={option}
                          className={({ selected, active }) =>
                            `cursor-pointer select-none px-4 py-3 
                            ${selected ? " text-[#A98467] font-medium" : "text-[#4C4C4C] font-normal"}
                            ${active ? "bg-gray-100" : ""}
                            rounded-lg`
                          }
                        >
                          {option.name}
                        </Listbox.Option>
                      ))}
                    </Listbox.Options>
                  </div>
                )}
              </Listbox>
            </div> */}

            {/* Date Range Picker */}

            {/* <div className="flex flex-col relative">
              <label className="label-dropdown">Date</label>
              <button
                onClick={() => setShowCalendar(!showCalendar)}
                className=" h-[50px] border border-[#6C584C] rounded-lg px-3 py-2 text-gray-700 text-left focus:outline-none focus:ring-2 focus:ring-[#6C584C]"
              >
                {`${dateRange[0].startDate.toLocaleDateString()} → ${dateRange[0].endDate.toLocaleDateString()}`}
              </button>
              {showCalendar && (
                <div
                  className="absolute left-0 top-full mt-2 z-50 bg-white shadow-lg rounded-lg p-2"
                  style={{
                    right: 0,
                    left: "auto",
                    minWidth: 300,
                    maxWidth: "96vw"
                  }}
                >
                  <DateRange
                    editableDateInputs={true}
                    onChange={(item) => {
                      setDateRange([item.selection]);
                      setShowCalendar(false);
                    }}
                    moveRangeOnFirstSelection={false}
                    ranges={dateRange}
                    locale={enUS}
                  />
                </div>
              )}
            </div> */}
          </div>
        )}

        {tab === "Tasks" ? <TaskList /> : <ReportList />}
      </div>
    );
  };

  export default Dashboard;
