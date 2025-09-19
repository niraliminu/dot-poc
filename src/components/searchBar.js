import { useState, useEffect } from "react";
import 'bootstrap-icons/font/bootstrap-icons.css';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";

import data from "../data.json";

export default function Searchbar() {
  const [items, setItems] = useState(data);
  const [search, setSearch] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [activeFilters, setActiveFilters] = useState(["Files", "People"]); 
  const [tooltip, setTooltip] = useState("New Tab");

  const filterList = [
    { filterName: "Files", iconClass: "bi bi-paperclip" },
    { filterName: "People", iconClass: "bi bi-person" },
    { filterName: "Chats", iconClass: "bi bi-chat" },
    { filterName: "List", iconClass: "bi bi-list" },
  ];

  const filteredItems = items.filter(
    (item) =>
      item.Name && item.Name.toLowerCase().includes(search.toLowerCase())
  );

  const counts = {
    All: filteredItems.length,
    People: filteredItems.filter((item) => item.type === "People").length,
    Files: filteredItems.filter((item) => item.type === "Files").length,
    Chats: filteredItems.filter((item) => item.type === "Chats").length,
    List: filteredItems.filter((item) => item.type === "List").length,
  };

  const toggleFilter = (filter) => {
    setActiveFilters((prev) =>
      prev.includes(filter) ? prev.filter((f) => f !== filter) : [...prev, filter]
    );
  };

  const highlightText = (text, query) => {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, "gi");
    const parts = text.split(regex);
    return parts.map((part, index) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={index} style={{ backgroundColor: "#fde68a", padding: 0 }}>
          {part}
        </mark>
      ) : (
        part
      )
    );
  }

  const AnimatedNumber = ({ value }) => {
    const motionValue = useMotionValue(0);
    const rounded = useTransform(motionValue, (latest) => Math.round(latest));
    useEffect(() => {
      const controls = animate(motionValue, value, { duration: 1 });
      return controls.stop;
    }, [value, motionValue]);
    return <motion.span>{rounded}</motion.span>;
  };

  return (
    <div className="searchwrapper">
      <div className="container searchBar">
        <motion.div
          className="searchbarInnner"
          initial={{ marginTop: "30vh", marginBottom: "30vh" }}
          animate={{ marginTop: search ? "5vh" : "30vh" }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
          <div className="row">
            <div className="col-lg-12 mx-auto">
              <form className="searchform form-inline position-relative">
                <i class="bi bi-search inputSearch"></i>
                <input
                  className="form-control"
                  placeholder="Searching is easier"
                  aria-label="Search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
                {search && (
                  <span className="clearSearch" onClick={() => setSearch("")}>
                    Clear
                  </span>
                )}       
              </form>
            </div>
          </div>

          {search && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              className="row mt-4"
            >
              <div className="col-lg-12">
                <div className="searchList">
                  <div className="searchfilter d-flex align-items-center">
                    <div className="d-flex ">
                      <ul className="d-flex visibleList gap-3 justify-content-left list-unstyled m-0 p-0">
                        <li className="activeBorder">
                          All <AnimatedNumber value={counts.All} />
                        </li>
                        {filterList
                          .filter((f) => activeFilters.includes(f.filterName))
                          .map((list, index) => (
                            <li key={index}>
                             <i className={`${list.iconClass} mx-1`} style={{ fontSize: "16px" }}></i>                    
                              {list.filterName}{" "}
                              <AnimatedNumber value={counts[list.filterName]} />
                            </li>
                          ))}
                      </ul>
                    </div>

                    <div className="settings position-relative d-flex ms-auto">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        className="bi bi-gear setingsAnimation"
                        viewBox="0 0 16 16"
                        onClick={() => setShowSettings(!showSettings)}
                      >
                        <path d="M8 4.754a3.246 3.246 0 1 0 0 6.492 3.246 3.246 0 0 0 0-6.492M5.754 8a2.246 2.246 0 1 1 4.492 0 2.246 2.246 0 0 1-4.492 0" />
                        <path d="M9.796 1.343c-.527-1.79-3.065-1.79-3.592 0l-.094.319a.873.873 0 0 1-1.255.52l-.292-.16c-1.64-.892-3.433.902-2.54 2.541l.159.292a.873.873 0 0 1-.52 1.255l-.319.094c-1.79.527-1.79 3.065 0 3.592l.319.094a.873.873 0 0 1 .52 1.255l-.16.292c-.892 1.64.901 3.434 2.541 2.54l.292-.159a.873.873 0 0 1 1.255.52l.094.319c.527 1.79 3.065 1.79 3.592 0l.094-.319a.873.873 0 0 1 1.255-.52l.292.16c1.64.893 3.434-.902 2.54-2.541l-.159-.292a.873.873 0 0 1 .52-1.255l.319-.094c1.79-.527 1.79-3.065 0-3.592l-.319-.094a.873.873 0 0 1-.52-1.255l.16-.292c.893-1.64-.902-3.433-2.541-2.54l-.292.159a.873.873 0 0 1-1.255-.52zm-2.633.283c.246-.835 1.428-.835 1.674 0l.094.319a1.873 1.873 0 0 0 2.693 1.115l.291-.16c.764-.415 1.6.42 1.184 1.185l-.159.292a1.873 1.873 0 0 0 1.116 2.692l.318.094c.835.246.835 1.428 0 1.674l-.319.094a1.873 1.873 0 0 0-1.115 2.693l.16.291c.415.764-.42 1.6-1.185 1.184l-.291-.159a1.873 1.873 0 0 0-2.693 1.116l-.094.318c-.246.835-1.428.835-1.674 0l-.094-.319a1.873 1.873 0 0 0-2.692-1.115l-.292.16c-.764.415-1.6-.42-1.184-1.185l.159-.291A1.873 1.873 0 0 0 1.945 8.93l-.319-.094c-.835-.246-.835-1.428 0-1.674l.319-.094A1.873 1.873 0 0 0 3.06 4.377l-.16-.292c-.415-.764.42-1.6 1.185-1.184l.292.159a1.873 1.873 0 0 0 2.692-1.115z" />
                      </svg>

                      <AnimatePresence>
                        {showSettings && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 25,
                            }}
                            className="filterOption"
                          >
                            <ul className="d-flex flex-column gap-2 list-unstyled m-0 p-0">
                              {filterList.map((list, index) => (
                                <li
                                  key={index}
                                  className="d-flex align-items-center justify-content-start"
                                >
                                  <div className="d-flex  align-items-center flex-grow-1 gap-2">                               
                                    <i className={`${list.iconClass} mx-1`}></i>
                                    <span>{list.filterName}</span>
                                  </div>
                                  <div className="form-check form-switch m-0">
                                    <input
                                      className="form-check-input customCheckbox"
                                      type="checkbox"
                                      checked={activeFilters.includes(list.filterName)}
                                      onChange={() =>
                                        toggleFilter(list.filterName)
                                      }
                                    />
                                  </div>
                                </li>
                              ))}
                            </ul>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          <AnimatePresence>
            {search && (
              <motion.div
                key="searchResults"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="searchResultWrapper"
              >
                <motion.div
                  className="row"
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={{
                    hidden: { opacity: 0 },
                    visible: {
                      opacity: 1,
                      transition: { staggerChildren: 0.1 },
                    },
                  }}
                >
                  {filteredItems.length > 0 ? (
                    filteredItems.map((list) => (
                      <motion.div
                        key={list.id}
                        className="col-lg-12 searchResultLists d-flex"
                        variants={{
                          hidden: { opacity: 0, y: 15 },
                          visible: { opacity: 1, y: 0 },
                        }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                      >
                        <div className="col-lg-1 d-flex justify-content-center userIcon align-items-center">
                          <img src={list.userImage} alt="user" className="memberImg"/>
                          <span></span>
                        </div>
                        <div className="col-lg-8 d-flex justify-content-start flex-column">
                            <div className="mx-2">
                                <h5 className="memberName">{highlightText(list.Name, search)}</h5>
                          <p className="status">{list.status}</p>
                            </div>                          
                        </div>
                        <div className="col-lg-3 d-flex align-items-center justify-content-end listOptions position-relative ">
                          
                          <i className="bi bi-box-arrow-up-right"></i>
                          <i className="bi bi-link-45deg new-tab" width="15px" height="15px"></i>
                        
                          <span className="tooltipNewTab">{tooltip}</span>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <p className="text-muted">No results found</p>
                  )}
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
