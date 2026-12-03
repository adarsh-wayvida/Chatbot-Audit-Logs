import React, { useState, useRef, useEffect } from "react";
import { 
  FiChevronDown, FiGrid, FiList, FiPlus, FiBookOpen, 
  FiFolder, FiFileText, FiChevronRight, FiEdit2, FiFolderPlus, 
  FiSearch, FiZap, FiCheckCircle, FiHelpCircle, FiCopy, 
  FiCheck, FiClock, FiLayers, FiEye, FiTag, FiSend, FiX,
  FiMoreVertical, FiHelpCircle as FiFaq, FiGlobe, FiRotateCcw,
  FiCheckSquare, FiSquare, FiTrash2, FiSliders
} from "react-icons/fi";
import "./KnowledgeBase.css";

// Custom Dropdown Pill Component (Matches Chatbot Audit Log filter style exactly)
function CustomDropdownPill({ label, options, selectedValue, onChange, enableSearch }) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef(null);

  const filteredOptions = enableSearch && searchTerm
    ? options.filter(opt => opt.label.toLowerCase().includes(searchTerm.toLowerCase()))
    : options;

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const displayLabel = selectedValue === "All" || selectedValue.startsWith("All ") || selectedValue === "Date"
    ? label 
    : selectedValue;

  return (
    <div className="custom-dropdown-container" ref={dropdownRef}>
      <button 
        type="button" 
        className={`custom-dropdown-pill ${isOpen ? 'active' : ''}`} 
        title={displayLabel}
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="dropdown-pill-text">{displayLabel}</span>
        <FiChevronDown className={`chevron-icon ${isOpen ? 'rotate' : ''}`} size={14} />
      </button>

      {isOpen && (
        <div className="custom-dropdown-menu">
          {enableSearch && (
            <div className="dropdown-search-wrapper">
              <input
                type="text"
                className="dropdown-search-input"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          )}
          <div className="dropdown-options-scroll">
            {filteredOptions.map((opt) => (
              <div
                key={opt.value}
                className={`custom-dropdown-item ${selectedValue === opt.value ? 'selected' : ''}`}
                onClick={() => {
                  onChange(opt.value);
                  setIsOpen(false);
                  setSearchTerm("");
                }}
              >
                {opt.label}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Mock Knowledge Base Folder & Document Structure
const initialMockTree = [
  {
    id: "folder-courses",
    name: "Courses",
    type: "folder",
    expanded: true,
    aiRetrieval: true,
    scope: "Wayvida Internal",
    children: [
      {
        id: "doc-course-mgmt",
        name: "Course Management & Curriculum Setup",
        type: "doc",
        status: "Draft",
        scope: "Wayvida Internal",
        category: "Courses",
        updatedAt: "2 Dec 2026, 04:30 pm",
        author: "Admin User",
        chunks: 6,
        views: 142,
        auditMatches: 38,
        vectorIndexed: true,
        versions: [
          { version: "v2.1 (Current)", date: "2 Dec 2026, 04:30 pm", author: "Admin User", changes: "Added FAQ for student portal retrieval" },
          { version: "v2.0", date: "28 Nov 2026, 11:20 am", author: "Sarah Admin", changes: "Updated module drip schedule documentation" },
          { version: "v1.0", date: "15 Nov 2026, 09:00 am", author: "System Auto", changes: "Initial import from Wayvida Docs" }
        ],
        content: `### Course Management Overview\nWayvida empowers institute owners and instructors to build, organize, and deliver multi-module online courses with video lessons, quiz assessments, and downloadable PDF resources.\n\n#### Key Features:\n1. **Structured Modules**: Organize video, live classes, and downloadable files into weekly or topic-based modules.\n2. **Drip Content**: Release course sections based on enrollment schedule or student progress.\n3. **Prerequisites & Certifications**: Lock advanced modules until foundational assessments are passed.\n\n#### FAQ for AI Bot Retrieval:\n- **Q: How do students access course materials?**\n  - A: Students can log in to their student portal on web or mobile app, navigate to 'My Courses', and select the active course module.`
      },
      {
        id: "doc-enrollment-refunds",
        name: "Enrollment & Refund Policy",
        type: "doc",
        status: "Published",
        scope: "Public Help Docs",
        category: "Courses",
        updatedAt: "28 Nov 2026, 11:15 am",
        author: "Compliance Team",
        chunks: 4,
        views: 310,
        auditMatches: 84,
        vectorIndexed: true,
        versions: [
          { version: "v1.2 (Current)", date: "28 Nov 2026, 11:15 am", author: "Compliance Team", changes: "Updated live class cohort refund rules" },
          { version: "v1.0", date: "10 Nov 2026, 02:30 pm", author: "Legal Desk", changes: "Original 7-day money back clause created" }
        ],
        content: `### Wayvida Enrollment & Refund Guidelines\nStudents enrolling in Wayvida Marketplace or Whitelabel institute courses are governed by standard enrollment terms.\n\n#### Refund Timeline:\n- **7-Day Money Back Guarantee**: Eligible for full refund within 7 days of purchase if less than 20% of video content has been consumed.\n- **Live Class Cancellations**: Instant full refund if the instructor cancels a scheduled live cohort.`
      }
    ]
  },
  {
    id: "folder-features",
    name: "Features and Services",
    type: "folder",
    expanded: false,
    aiRetrieval: true,
    scope: "Wayvida Internal",
    children: [
      {
        id: "doc-live-classes",
        name: "Live Classes & Zoom Integration",
        type: "doc",
        status: "Published",
        scope: "Wayvida Internal",
        category: "Features & Services",
        updatedAt: "20 Nov 2026, 02:10 pm",
        author: "Tech Team",
        chunks: 5,
        views: 95,
        auditMatches: 19,
        vectorIndexed: false,
        versions: [
          { version: "v1.0 (Current)", date: "20 Nov 2026, 02:10 pm", author: "Tech Team", changes: "Initial documentation" }
        ],
        content: `### Live Class Hosting\nInstructors can conduct interactive live sessions directly through integrated video streaming or external Zoom links with automatic attendance logging.`
      },
      {
        id: "doc-payment-gateway",
        name: "Payment Gateway & Payout Setup",
        type: "doc",
        status: "Published",
        scope: "Wayvida Internal",
        category: "Features & Services",
        updatedAt: "15 Nov 2026, 10:00 am",
        author: "Finance Dept",
        chunks: 8,
        views: 520,
        auditMatches: 112,
        vectorIndexed: true,
        versions: [
          { version: "v1.1 (Current)", date: "15 Nov 2026, 10:00 am", author: "Finance Dept", changes: "Added Razorpay UPI payout steps" }
        ],
        content: `### Payments & Payouts\nWayvida supports Stripe, Razorpay, and manual bank transfers for institute subscription plans and student course sales.`
      }
    ]
  },
  {
    id: "doc-getting-started",
    name: "Getting Started with Wayvida",
    type: "doc",
    status: "Published",
    scope: "Public Help Docs",
    category: "Getting Started",
    updatedAt: "01 Dec 2026, 09:45 am",
    author: "Product Team",
    chunks: 3,
    views: 890,
    auditMatches: 145,
    vectorIndexed: true,
    versions: [
      { version: "v1.0 (Current)", date: "01 Dec 2026, 09:45 am", author: "Product Team", changes: "Onboarding overview for new institutes" }
    ],
    content: `### Welcome to Wayvida Admin Panel\nThis guide introduces new administrators to setting up institution branding, user roles, chatbot AI prompts, and course catalogs.`
  }
];

export default function KnowledgeBase() {
  const [itemCount] = useState(24);
  const [scopeFilter, setScopeFilter] = useState("All Scope");
  const [contentTypeFilter, setContentTypeFilter] = useState("All Content Type");
  const [categoryFilter, setCategoryFilter] = useState("All Category");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [dateFilter, setDateFilter] = useState("Date");
  const [viewMode, setViewMode] = useState("split");

  // Content Area States
  const [treeData, setTreeData] = useState(initialMockTree);
  const [selectedDocId, setSelectedDocId] = useState("doc-course-mgmt");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedFaq, setCopiedFaq] = useState(false);

  // Checkbox Selection State
  const [selectedIds, setSelectedIds] = useState([]);

  // Active Context Menu State
  const [activeMenuId, setActiveMenuId] = useState(null);
  const menuRef = useRef(null);

  // Version History Modal State
  const [showVersionModal, setShowVersionModal] = useState(false);
  const [versionModalDoc, setVersionModalDoc] = useState(null);

  // Notification Toast State
  const [toastMessage, setToastMessage] = useState("");

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3000);
  };

  // Close context menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setActiveMenuId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Toggle folder open/close
  const toggleFolder = (folderId) => {
    setTreeData(prev => prev.map(item => {
      if (item.id === folderId) {
        return { ...item, expanded: !item.expanded };
      }
      return item;
    }));
  };

  // Checkbox Selection Handlers
  const toggleSelectItem = (id, e, isFolder = false, children = []) => {
    e.stopPropagation();
    setSelectedIds(prev => {
      let next = [...prev];
      if (isFolder && children.length > 0) {
        const allChildIds = children.map(c => c.id);
        const isAllSelected = next.includes(id) && allChildIds.every(cid => next.includes(cid));
        if (isAllSelected) {
          next = next.filter(item => item !== id && !allChildIds.includes(item));
        } else {
          if (!next.includes(id)) next.push(id);
          allChildIds.forEach(cid => {
            if (!next.includes(cid)) next.push(cid);
          });
        }
      } else {
        if (next.includes(id)) {
          next = next.filter(item => item !== id);
        } else {
          next.push(id);
        }
      }
      return next;
    });
  };

  // Find selected document in tree
  const findDocInTree = (id) => {
    for (const item of treeData) {
      if (item.id === id) return item;
      if (item.children) {
        const found = item.children.find(c => c.id === id);
        if (found) return found;
      }
    }
    return null;
  };

  const selectedDoc = findDocInTree(selectedDocId);

  // Toggle Vector Indexing / AI Retrieval
  const toggleVectorIndexing = (id, e) => {
    e.stopPropagation();
    setTreeData(prev => prev.map(item => {
      if (item.id === id) {
        if (item.type === "folder") {
          return { ...item, aiRetrieval: !item.aiRetrieval };
        }
        return { ...item, vectorIndexed: !item.vectorIndexed };
      }
      if (item.children) {
        return {
          ...item,
          children: item.children.map(child => {
            if (child.id === id) {
              return { ...child, vectorIndexed: !child.vectorIndexed };
            }
            return child;
          })
        };
      }
      return item;
    }));
    setActiveMenuId(null);
    showToast("AI Indexing setting updated!");
  };

  // Toggle Status (Publish / Un-Publish)
  const togglePublishStatus = (id, e) => {
    e.stopPropagation();
    setTreeData(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, status: item.status === "Published" ? "Draft" : "Published" };
      }
      if (item.children) {
        return {
          ...item,
          children: item.children.map(child => {
            if (child.id === id) {
              return { ...child, status: child.status === "Published" ? "Draft" : "Published" };
            }
            return child;
          })
        };
      }
      return item;
    }));
    setActiveMenuId(null);
    showToast("Document publish status updated!");
  };

  // Open Version History Modal
  const handleOpenVersionHistory = (doc, e) => {
    e.stopPropagation();
    setVersionModalDoc(doc);
    setShowVersionModal(true);
    setActiveMenuId(null);
  };

  return (
    <div className="knowledge-base-page">
      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="kb-toast-notification">
          <FiCheckCircle size={15} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* HEADER SECTION MATCHING CHATBOT AUDIT LOG HEADER EXACTLY */}
      <div className="audit-top-header-row">
        <div className="kb-header-left-group">
          <h2 className="audit-log-title">
            Knowledge Base ({itemCount})
          </h2>

          {/* FILTER BAR WITH CUSTOM DROPDOWN PILLS */}
          <div className="audit-filter-bar">
            <CustomDropdownPill
              label="All Scope"
              selectedValue={scopeFilter}
              onChange={setScopeFilter}
              options={[
                { label: "All Scope", value: "All Scope" },
                { label: "Wayvida Internal", value: "Wayvida Internal" },
                { label: "Public Help Docs", value: "Public Help Docs" }
              ]}
            />

            <CustomDropdownPill
              label="All Content Type"
              selectedValue={contentTypeFilter}
              onChange={setContentTypeFilter}
              options={[
                { label: "All Content Type", value: "All Content Type" },
                { label: "Articles & Documents", value: "Articles & Documents" },
                { label: "Video Scripts", value: "Video Scripts" },
                { label: "FAQs & QA Pairs", value: "FAQs & QA Pairs" },
                { label: "PDF Guides", value: "PDF Guides" }
              ]}
            />

            <CustomDropdownPill
              label="All Category"
              selectedValue={categoryFilter}
              onChange={setCategoryFilter}
              options={[
                { label: "All Category", value: "All Category" },
                { label: "Courses", value: "Courses" },
                { label: "Features & Services", value: "Features & Services" },
                { label: "Getting Started", value: "Getting Started" },
                { label: "Troubleshooting", value: "Troubleshooting" }
              ]}
            />

            <CustomDropdownPill
              label="All Status"
              selectedValue={statusFilter}
              onChange={setStatusFilter}
              options={[
                { label: "All Status", value: "All Status" },
                { label: "Published", value: "Published" },
                { label: "Draft", value: "Draft" },
                { label: "In Review", value: "In Review" },
                { label: "Archived", value: "Archived" }
              ]}
            />

            <CustomDropdownPill
              label="Date"
              selectedValue={dateFilter}
              onChange={setDateFilter}
              options={[
                { label: "Date", value: "Date" },
                { label: "Today", value: "Today" },
                { label: "This Week", value: "This Week" },
                { label: "This Month", value: "This Month" },
                { label: "Last Month", value: "Last Month" }
              ]}
            />

            {/* VIEW MODE TOGGLE BUTTONS */}
            <div className="view-mode-toggle-group">
              <button
                type="button"
                className={`view-toggle-btn ${viewMode === "split" ? "active" : ""}`}
                onClick={() => setViewMode("split")}
                title="Split View"
              >
                <FiGrid size={14} />
              </button>
              <button
                type="button"
                className={`view-toggle-btn ${viewMode === "list" ? "active" : ""}`}
                onClick={() => setViewMode("list")}
                title="List View"
              >
                <FiList size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* ADD CONTENT ACTION BUTTON ON THE RIGHT */}
        <button type="button" className="kb-add-content-btn">
          <FiPlus size={14} />
          <span>Add content</span>
        </button>
      </div>

      {/* BULK ACTION SELECTION BANNER */}
      {selectedIds.length > 0 && (
        <div className="kb-bulk-actions-banner">
          <div className="bulk-count">
            <FiCheckSquare size={16} />
            <span>{selectedIds.length} items selected</span>
          </div>
          <div className="bulk-btn-group">
            <button className="bulk-btn" onClick={() => showToast("Selected items published!")}>
              Bulk Publish
            </button>
            <button className="bulk-btn" onClick={() => showToast("Selected items set to draft!")}>
              Bulk Un-Publish
            </button>
            <button className="bulk-btn" onClick={() => showToast("Scope updated for selected items!")}>
              Change Scope
            </button>
            <button className="bulk-btn danger" onClick={() => { setSelectedIds([]); showToast("Selected items deleted."); }}>
              <FiTrash2 size={13} /> Delete
            </button>
            <button className="bulk-clear-btn" onClick={() => setSelectedIds([])}>
              Deselect All
            </button>
          </div>
        </div>
      )}

      {/* CONTENT AREA CONTAINER */}
      <div className="kb-content-card">
        {/* TWO-PANE SPLIT LAYOUT */}
        <div className="kb-split-container">
          {/* INNER TOOLBAR (SEARCH CONTENT) */}
          <div className="kb-inner-toolbar">
            <div className="kb-search-box-wrapper">
              <FiSearch size={15} className="kb-search-icon" />
              <input
                type="text"
                className="kb-search-input"
                placeholder="Search content..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button className="kb-clear-search" onClick={() => setSearchQuery("")}>
                  <FiX size={13} />
                </button>
              )}
            </div>
          </div>

          {/* TWO-PANE BODY */}
          <div className="kb-panes-wrapper">
            {/* LEFT PANE: FOLDERS AND FILES TREE */}
            <div className="kb-left-tree-pane">
              <div className="kb-pane-header">
                <span>Folders and files</span>
              </div>

              <div className="kb-tree-list">
                {treeData.map((item) => {
                  if (item.type === "folder") {
                    const isFolderSelected = selectedIds.includes(item.id);
                    return (
                      <div key={item.id} className="kb-tree-folder-group">
                        <div 
                          className="kb-tree-folder-row"
                          onClick={() => toggleFolder(item.id)}
                        >
                          {/* LEFT CHECKBOX */}
                          <div 
                            className="kb-tree-checkbox"
                            onClick={(e) => toggleSelectItem(item.id, e, true, item.children || [])}
                          >
                            {isFolderSelected ? (
                              <FiCheckSquare size={15} className="checkbox-icon checked" />
                            ) : (
                              <FiSquare size={15} className="checkbox-icon" />
                            )}
                          </div>

                          <FiChevronDown 
                            size={14} 
                            className={`folder-arrow ${item.expanded ? 'open' : ''}`} 
                          />
                          <FiFolder size={15} className="folder-icon" />
                          <span className="folder-name">{item.name}</span>

                          {/* 3-DOTS CONTEXT MENU BUTTON FOR FOLDER */}
                          <div className="kb-tree-action-wrapper" ref={activeMenuId === item.id ? menuRef : null}>
                            <button
                              type="button"
                              className={`kb-three-dots-btn ${activeMenuId === item.id ? 'active' : ''}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveMenuId(activeMenuId === item.id ? null : item.id);
                              }}
                            >
                              <FiMoreVertical size={15} />
                            </button>

                            {/* WAYVIDA DARK BLUE POPOVER MENU (OPTION A - FOLDER CONTEXT) */}
                            {activeMenuId === item.id && (
                              <div className="wayvida-popover-menu" onClick={(e) => e.stopPropagation()}>
                                <div className="popover-arrow" />
                                <div className="popover-item" onClick={() => { setActiveMenuId(null); showToast("Opened Add Document modal"); }}>
                                  <FiPlus size={14} />
                                  <span>Add Document</span>
                                </div>
                                <div className="popover-item" onClick={() => { setActiveMenuId(null); showToast("Opened Add FAQ Pair modal"); }}>
                                  <FiPlus size={14} />
                                  <span>Add FAQ Pair</span>
                                </div>
                                <div className="popover-item" onClick={() => { setActiveMenuId(null); showToast("Opened Add Sub-folder modal"); }}>
                                  <FiPlus size={14} />
                                  <span>Add Sub-folder</span>
                                </div>

                                <div className="popover-divider" />

                                <div className="popover-item" onClick={() => { setActiveMenuId(null); showToast("Rename folder trigger"); }}>
                                  <span>Edit Name</span>
                                </div>
                                <div className="popover-item" onClick={() => { setActiveMenuId(null); showToast("Scope menu trigger"); }}>
                                  <span>Change Scope</span>
                                </div>

                                {/* TOGGLE SWITCH FOR FOLDER AI BOT RETRIEVAL */}
                                <div className="popover-item toggle-row" onClick={(e) => toggleVectorIndexing(item.id, e)}>
                                  <span>AI Bot Retrieval</span>
                                  <div className={`wayvida-toggle-switch ${item.aiRetrieval !== false ? 'on' : ''}`}>
                                    <div className="toggle-handle" />
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* CHILD DOCUMENTS / ARTICLES */}
                        {item.expanded && item.children && (
                          <div className="kb-tree-children">
                            {item.children.map((child) => {
                              const isChildSelected = selectedIds.includes(child.id);
                              return (
                                <div
                                  key={child.id}
                                  className={`kb-tree-doc-row ${selectedDocId === child.id ? 'selected' : ''}`}
                                  onClick={() => setSelectedDocId(child.id)}
                                >
                                  {/* LEFT CHECKBOX */}
                                  <div 
                                    className="kb-tree-checkbox"
                                    onClick={(e) => toggleSelectItem(child.id, e)}
                                  >
                                    {isChildSelected ? (
                                      <FiCheckSquare size={15} className="checkbox-icon checked" />
                                    ) : (
                                      <FiSquare size={15} className="checkbox-icon" />
                                    )}
                                  </div>

                                  <FiFileText size={14} className="doc-icon" />
                                  <span className="doc-name">{child.name}</span>
                                  {child.status && (
                                    <span className={`status-badge ${child.status.toLowerCase()}`}>
                                      {child.status}
                                    </span>
                                  )}

                                  {/* 3-DOTS CONTEXT MENU BUTTON FOR ARTICLE */}
                                  <div className="kb-tree-action-wrapper" ref={activeMenuId === child.id ? menuRef : null}>
                                    <button
                                      type="button"
                                      className={`kb-three-dots-btn ${activeMenuId === child.id ? 'active' : ''}`}
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setActiveMenuId(activeMenuId === child.id ? null : child.id);
                                      }}
                                    >
                                      <FiMoreVertical size={15} />
                                    </button>

                                    {/* WAYVIDA DARK BLUE POPOVER MENU (ARTICLE CONTEXT) */}
                                    {activeMenuId === child.id && (
                                      <div className="wayvida-popover-menu" onClick={(e) => e.stopPropagation()}>
                                        <div className="popover-arrow" />
                                        <div className="popover-item" onClick={() => { setActiveMenuId(null); showToast("Editing article content..."); }}>
                                          <span>Edit Content</span>
                                        </div>
                                        <div className="popover-item" onClick={() => { setActiveMenuId(null); showToast("Simulating AI chatbot response..."); }}>
                                          <span>Test with Chatbot</span>
                                        </div>
                                        <div className="popover-item" onClick={() => { setActiveMenuId(null); showToast("Extracting AI FAQs..."); }}>
                                          <span>Extract Auto-FAQs</span>
                                        </div>
                                        <div className="popover-item" onClick={(e) => handleOpenVersionHistory(child, e)}>
                                          <span>Version History</span>
                                        </div>

                                        <div className="popover-divider" />

                                        <div className="popover-item" onClick={(e) => togglePublishStatus(child.id, e)}>
                                          <span>{child.status === "Published" ? "Un-Publish" : "Publish Document"}</span>
                                        </div>
                                        <div className="popover-item" onClick={() => { setActiveMenuId(null); showToast("Changing document scope..."); }}>
                                          <span>Change Scope</span>
                                        </div>

                                        {/* TOGGLE SWITCH FOR ARTICLE AI VECTOR INDEXING */}
                                        <div className="popover-item toggle-row" onClick={(e) => toggleVectorIndexing(child.id, e)}>
                                          <span>AI Vector Indexing</span>
                                          <div className={`wayvida-toggle-switch ${child.vectorIndexed !== false ? 'on' : ''}`}>
                                            <div className="toggle-handle" />
                                          </div>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  } else {
                    const isDocSelected = selectedIds.includes(item.id);
                    return (
                      <div
                        key={item.id}
                        className={`kb-tree-doc-row top-level ${selectedDocId === item.id ? 'selected' : ''}`}
                        onClick={() => setSelectedDocId(item.id)}
                      >
                        {/* LEFT CHECKBOX */}
                        <div 
                          className="kb-tree-checkbox"
                          onClick={(e) => toggleSelectItem(item.id, e)}
                        >
                          {isDocSelected ? (
                            <FiCheckSquare size={15} className="checkbox-icon checked" />
                          ) : (
                            <FiSquare size={15} className="checkbox-icon" />
                          )}
                        </div>

                        <FiFileText size={14} className="doc-icon" />
                        <span className="doc-name">{item.name}</span>
                        {item.status && (
                          <span className={`status-badge ${item.status.toLowerCase()}`}>
                            {item.status}
                          </span>
                        )}

                        {/* 3-DOTS CONTEXT MENU BUTTON FOR TOP-LEVEL ARTICLE */}
                        <div className="kb-tree-action-wrapper" ref={activeMenuId === item.id ? menuRef : null}>
                          <button
                            type="button"
                            className={`kb-three-dots-btn ${activeMenuId === item.id ? 'active' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveMenuId(activeMenuId === item.id ? null : item.id);
                            }}
                          >
                            <FiMoreVertical size={15} />
                          </button>

                          {/* WAYVIDA DARK BLUE POPOVER MENU */}
                          {activeMenuId === item.id && (
                            <div className="wayvida-popover-menu" onClick={(e) => e.stopPropagation()}>
                              <div className="popover-arrow" />
                              <div className="popover-item" onClick={() => { setActiveMenuId(null); showToast("Editing article content..."); }}>
                                <span>Edit Content</span>
                              </div>
                              <div className="popover-item" onClick={() => { setActiveMenuId(null); showToast("Simulating AI chatbot response..."); }}>
                                <span>Test with Chatbot</span>
                              </div>
                              <div className="popover-item" onClick={() => { setActiveMenuId(null); showToast("Extracting AI FAQs..."); }}>
                                <span>Extract Auto-FAQs</span>
                              </div>
                              <div className="popover-item" onClick={(e) => handleOpenVersionHistory(item, e)}>
                                <span>Version History</span>
                              </div>

                              <div className="popover-divider" />

                              <div className="popover-item" onClick={(e) => togglePublishStatus(item.id, e)}>
                                <span>{item.status === "Published" ? "Un-Publish" : "Publish Document"}</span>
                              </div>
                              <div className="popover-item" onClick={() => { setActiveMenuId(null); showToast("Changing document scope..."); }}>
                                <span>Change Scope</span>
                              </div>

                              {/* TOGGLE SWITCH FOR ARTICLE AI VECTOR INDEXING */}
                              <div className="popover-item toggle-row" onClick={(e) => toggleVectorIndexing(item.id, e)}>
                                <span>AI Vector Indexing</span>
                                <div className={`wayvida-toggle-switch ${item.vectorIndexed !== false ? 'on' : ''}`}>
                                  <div className="toggle-handle" />
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  }
                })}
              </div>
            </div>

            {/* RIGHT PANE: DOCUMENT PREVIEW PANEL */}
            <div className="kb-right-preview-pane">
              <div className="kb-pane-header">
                <span>Preview</span>
                {selectedDoc && (
                  <div className="kb-preview-top-actions">
                    <button type="button" className="kb-mini-action-btn" onClick={() => handleOpenVersionHistory(selectedDoc, { stopPropagation: () => {} })}>
                      <FiClock size={12} /> Version History
                    </button>
                    <button type="button" className="kb-mini-action-btn">
                      <FiEdit2 size={12} /> Edit
                    </button>
                    <button 
                      type="button" 
                      className="kb-mini-action-btn primary"
                      onClick={() => {
                        setCopiedFaq(true);
                        setTimeout(() => setCopiedFaq(false), 2000);
                      }}
                    >
                      <FiZap size={12} /> Test with AI
                    </button>
                  </div>
                )}
              </div>

              {!selectedDoc ? (
                <div className="kb-preview-empty">
                  <p>Select an article or document to preview it.</p>
                </div>
              ) : (
                <div className="kb-preview-content">
                  {/* DOCUMENT HEADER META */}
                  <div className="kb-doc-title-block">
                    <h3 className="kb-doc-title">{selectedDoc.name}</h3>
                    <div className="kb-doc-tags-row">
                      <span className={`status-badge-lg ${selectedDoc.status?.toLowerCase()}`}>
                        {selectedDoc.status}
                      </span>
                      <span className="scope-badge">
                        {selectedDoc.scope}
                      </span>
                      <span className="vector-badge">
                        <FiLayers size={12} /> AI Vector Indexed ({selectedDoc.chunks} Chunks)
                      </span>
                    </div>
                  </div>

                  {/* METADATA STRIP */}
                  <div className="kb-doc-meta-strip">
                    <div className="meta-item">
                      <FiClock size={13} />
                      <span>Updated: {selectedDoc.updatedAt}</span>
                    </div>
                    <div className="meta-item">
                      <FiEye size={13} />
                      <span>Views: {selectedDoc.views}</span>
                    </div>
                    <div className="meta-item highlight">
                      <FiCheckCircle size={13} />
                      <span>Matched {selectedDoc.auditMatches} Audit Queries</span>
                    </div>
                  </div>

                  {/* RENDERED DOCUMENT TEXT */}
                  <div className="kb-doc-body-preview">
                    {selectedDoc.content.split("\n\n").map((paragraph, idx) => {
                      if (paragraph.startsWith("### ")) {
                        return <h3 key={idx} className="doc-h3">{paragraph.replace("### ", "")}</h3>;
                      }
                      if (paragraph.startsWith("#### ")) {
                        return <h4 key={idx} className="doc-h4">{paragraph.replace("#### ", "")}</h4>;
                      }
                      return <p key={idx} className="doc-p">{paragraph}</p>;
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* VERSION HISTORY MODAL */}
      {showVersionModal && versionModalDoc && (
        <div className="kb-modal-overlay" onClick={() => setShowVersionModal(false)}>
          <div className="kb-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="kb-modal-header">
              <div className="kb-modal-title">
                <FiClock size={16} />
                <span>Version History — {versionModalDoc.name}</span>
              </div>
              <button className="kb-modal-close" onClick={() => setShowVersionModal(false)}>
                <FiX size={16} />
              </button>
            </div>

            <div className="kb-modal-body">
              <div className="version-timeline">
                {(versionModalDoc.versions || [
                  { version: "v1.0 (Current)", date: versionModalDoc.updatedAt, author: versionModalDoc.author || "Admin", changes: "Published revision" }
                ]).map((ver, idx) => (
                  <div key={idx} className={`version-item ${idx === 0 ? 'current' : ''}`}>
                    <div className="version-dot" />
                    <div className="version-details">
                      <div className="version-top-row">
                        <span className="version-tag">{ver.version}</span>
                        <span className="version-date">{ver.date}</span>
                      </div>
                      <div className="version-author">Updated by: {ver.author}</div>
                      <div className="version-changes">{ver.changes}</div>
                      {idx !== 0 && (
                        <button 
                          className="restore-version-btn"
                          onClick={() => {
                            showToast(`Restored to revision ${ver.version.split(' ')[0]}`);
                            setShowVersionModal(false);
                          }}
                        >
                          <FiRotateCcw size={12} /> Restore this version
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
