import React, { useState, useRef, useEffect } from "react";
import { 
  FiChevronDown, FiGrid, FiList, FiPlus, FiBookOpen, 
  FiFolder, FiFileText, FiChevronRight, FiEdit2, FiFolderPlus, 
  FiSearch, FiZap, FiCheckCircle, FiHelpCircle, FiCopy, 
  FiCheck, FiClock, FiLayers, FiTag, FiSend, FiX,
  FiMoreVertical, FiHelpCircle as FiFaq, FiGlobe, FiRotateCcw,
  FiCheckSquare, FiSquare, FiTrash2, FiSliders, FiBookmark, FiUser,
  FiBold, FiItalic, FiUnderline, FiList as FiListIcon, FiLink, FiRotateCcw as FiUndo, FiRotateCw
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
        author: "Sajan Kumar",
        chunks: 6,
        auditMatches: 38,
        vectorIndexed: true,
        versions: [
          { version: "v2.1 (Current)", date: "2 Dec 2026, 04:30 pm", author: "Sajan Kumar", changes: "Added FAQ for student portal retrieval", isPinned: false },
          { version: "v2.0", date: "28 Nov 2026, 11:20 am", author: "Sarah Admin", changes: "Updated module drip schedule documentation", isPinned: true },
          { version: "v1.2", date: "20 Nov 2026, 03:15 pm", author: "Archana S", changes: "Added instructor permissions guide", isPinned: false },
          { version: "v1.1", date: "18 Nov 2026, 10:00 am", author: "Sajan Kumar", changes: "Refactored course creation steps", isPinned: false },
          { version: "v1.0", date: "15 Nov 2026, 09:00 am", author: "System Auto", changes: "Initial import from Wayvida Docs", isPinned: false }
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
        author: "Archana S",
        chunks: 4,
        auditMatches: 84,
        vectorIndexed: true,
        versions: [
          { version: "v1.2 (Current)", date: "28 Nov 2026, 11:15 am", author: "Archana S", changes: "Updated live class cohort refund rules", isPinned: false },
          { version: "v1.0", date: "10 Nov 2026, 02:30 pm", author: "Legal Desk", changes: "Original 7-day money back clause created", isPinned: true }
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
        author: "Manukrishna",
        chunks: 5,
        auditMatches: 19,
        vectorIndexed: false,
        versions: [
          { version: "v1.0 (Current)", date: "20 Nov 2026, 02:10 pm", author: "Manukrishna", changes: "Initial documentation", isPinned: false }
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
        author: "Daliya C Abraham",
        chunks: 8,
        auditMatches: 112,
        vectorIndexed: true,
        versions: [
          { version: "v1.1 (Current)", date: "15 Nov 2026, 10:00 am", author: "Daliya C Abraham", changes: "Added Razorpay UPI payout steps", isPinned: false }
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
    author: "Anand V",
    chunks: 3,
    auditMatches: 145,
    vectorIndexed: true,
    versions: [
      { version: "v1.0 (Current)", date: "01 Dec 2026, 09:45 am", author: "Anand V", changes: "Onboarding overview for new institutes", isPinned: false }
    ],
    content: `### Welcome to Wayvida Admin Panel\nThis guide introduces new administrators to setting up institution branding, user roles, chatbot AI prompts, and course catalogs.`
  }
];

export default function KnowledgeBase() {
  const [itemCount] = useState(24);
  const [contentTypeFilter, setContentTypeFilter] = useState("All Content Type");
  const [categoryFilter, setCategoryFilter] = useState("All folders");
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

  // Edit Content Screen State
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("Course Management & Curriculum Setup");
  const [editVectorIndexed, setEditVectorIndexed] = useState(true);
  const [editHeading, setEditHeading] = useState("Heading 2");
  const [qaPairs, setQaPairs] = useState([
    {
      id: "qa-1",
      question: "How do students access course materials?",
      answer: "Students can log in to their student portal on web or mobile app, navigate to 'My Courses', and select the active course module."
    }
  ]);
  const editorRef = useRef(null);

  // Add Content Screen State
  const [isAdding, setIsAdding] = useState(false);
  const [addType, setAddType] = useState("article"); // 'article' | 'faq'
  const [addTitle, setAddTitle] = useState("");
  const [addFolder, setAddFolder] = useState("Courses");
  const [addScope, setAddScope] = useState("Wayvida Internal");
  const [addVectorIndexed, setAddVectorIndexed] = useState(true);
  const [addHeading, setAddHeading] = useState("Normal text");
  const [addFaqPairs, setAddFaqPairs] = useState([
    { id: "add-qa-1", question: "", answer: "" }
  ]);
  const [addQaMenuId, setAddQaMenuId] = useState(null);
  const [addDirty, setAddDirty] = useState(false);
  const [showUnsavedConfirm, setShowUnsavedConfirm] = useState(false);
  const [addIndexingState, setAddIndexingState] = useState(null); // null | 'indexing' | 'done'
  const [addValidationError, setAddValidationError] = useState("");
  const addEditorRef = useRef(null);
  const addQaMenuRef = useRef(null);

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

  useEffect(() => {
    function handleClickOutside(event) {
      if (addQaMenuRef.current && !addQaMenuRef.current.contains(event.target)) {
        setAddQaMenuId(null);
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
    if (isAdding) {
      const folder = treeData.find((i) => i.id === folderId && i.type === "folder");
      if (folder) {
        setAddFolder(folder.name);
        setAddDirty(true);
      }
    }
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

  // Toggle Version Pin / Flag State
  const toggleVersionPin = (docId, versionIndex) => {
    const updateVersions = (doc) => {
      const newVersions = [...(doc.versions || [])];
      if (newVersions[versionIndex]) {
        newVersions[versionIndex] = {
          ...newVersions[versionIndex],
          isPinned: !newVersions[versionIndex].isPinned
        };
      }
      return { ...doc, versions: newVersions };
    };

    setTreeData(prev => prev.map(item => {
      if (item.id === docId) {
        return updateVersions(item);
      }
      if (item.children) {
        return {
          ...item,
          children: item.children.map(child => {
            if (child.id === docId) {
              return updateVersions(child);
            }
            return child;
          })
        };
      }
      return item;
    }));

    if (versionModalDoc && versionModalDoc.id === docId) {
      setVersionModalDoc(prev => updateVersions(prev));
    }

    showToast("Version retention flag updated!");
  };

  // Open Version History Modal
  const handleOpenVersionHistory = (doc, e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    setVersionModalDoc(doc);
    setShowVersionModal(true);
    setActiveMenuId(null);
  };

  // Edit Content Screen handlers
  const renderTreeStatusDot = (status) => {
    if (!status) return null;
    const normalized = status.toLowerCase();
    const colorClass =
      normalized === "published" ? "published" : normalized === "archived" ? "archived" : "draft";
    const label = normalized === "published" ? "Published" : normalized === "archived" ? "Archived" : "Draft";
    return (
      <span
        className={`kb-tree-status-dot ${colorClass}`}
        data-tooltip={label}
        aria-label={`Status: ${label}`}
        tabIndex={0}
        role="img"
      />
    );
  };

  const formatUpdatedAt = (value) => {
    if (!value) return "";
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime()) && /[-T:]/.test(String(value))) {
      const day = String(parsed.getDate()).padStart(2, "0");
      const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const mon = months[parsed.getMonth()];
      const year = parsed.getFullYear();
      let hours = parsed.getHours();
      const minutes = String(parsed.getMinutes()).padStart(2, "0");
      const ampm = hours >= 12 ? "PM" : "AM";
      hours = hours % 12 || 12;
      const hh = String(hours).padStart(2, "0");
      return `${day} ${mon} ${year}, ${hh}:${minutes} ${ampm}`;
    }
    const m = String(value).match(/^(\d{1,2})\s+([A-Za-z]{3})\s+(\d{4}),\s+(\d{1,2}):(\d{2})\s*(AM|PM|am|pm)$/);
    if (m) {
      return `${m[1].padStart(2, "0")} ${m[2]} ${m[3]}, ${m[4].padStart(2, "0")}:${m[5]} ${m[6].toUpperCase()}`;
    }
    return String(value);
  };

  const openEditScreen = (doc, e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    if (!doc) return;
    setSelectedDocId(doc.id);
    setEditTitle(doc.name || "Course Management & Curriculum Setup");
    setEditVectorIndexed(doc.vectorIndexed !== false);
    setIsEditing(true);
    setActiveMenuId(null);
  };

  const closeEditScreen = () => {
    setIsEditing(false);
  };

  const handleSaveDraft = () => {
    showToast("Draft saved.");
    setIsEditing(false);
  };

  const handleUpdatePublish = () => {
    showToast("Content updated and published.");
    setIsEditing(false);
  };

  const addQaPair = () => {
    setQaPairs((prev) => [
      ...prev,
      { id: `qa-${Date.now()}`, question: "", answer: "" }
    ]);
  };

  const updateQaPair = (id, field, value) => {
    setQaPairs((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const execEditorCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    if (editorRef.current) editorRef.current.focus();
  };

  const handleHeadingChange = (value) => {
    setEditHeading(value);
    const map = { "Normal text": "P", "Heading 1": "H2", "Heading 2": "H3", "Heading 3": "H4" };
    document.execCommand("formatBlock", false, map[value] || "P");
    if (editorRef.current) editorRef.current.focus();
  };

  const getFolderOptions = () => {
    const folders = treeData.filter((i) => i.type === "folder").map((f) => f.name);
    return folders.length ? folders : ["Courses"];
  };

  const getDefaultFolderForSelection = () => {
    if (!selectedDoc) return "Courses";
    // if selected is a folder
    if (selectedDoc.type === "folder") return selectedDoc.name;
    // find parent folder
    for (const item of treeData) {
      if (item.type === "folder" && item.children?.some((c) => c.id === selectedDocId)) {
        return item.name;
      }
    }
    return selectedDoc.category || "Courses";
  };

  const resetAddForm = (type = "article", folderName = "Courses") => {
    setAddType(type);
    setAddTitle("");
    setAddFolder(folderName);
    setAddScope("Wayvida Internal");
    setAddVectorIndexed(true);
    setAddHeading("Normal text");
    setAddFaqPairs([{ id: `add-qa-${Date.now()}`, question: "", answer: "" }]);
    setAddQaMenuId(null);
    setAddDirty(false);
    setShowUnsavedConfirm(false);
    setAddIndexingState(null);
    setAddValidationError("");
    if (addEditorRef.current) addEditorRef.current.innerHTML = "";
  };

  const openAddScreen = (type = "article", folderName = null) => {
    const resolvedFolder = folderName || getDefaultFolderForSelection();
    resetAddForm(type, resolvedFolder);
    setIsAdding(true);
    setIsEditing(false);
    setActiveMenuId(null);
  };

  const hasAddContent = () => {
    const titleFilled = addTitle.trim().length > 0;
    const articleText = addEditorRef.current ? addEditorRef.current.innerText.trim().length > 0 : false;
    const faqFilled = addFaqPairs.some((p) => p.question.trim() || p.answer.trim());
    return titleFilled || (addType === "article" ? articleText : false) || faqFilled;
  };

  const closeAddScreen = () => {
    setIsAdding(false);
    setShowUnsavedConfirm(false);
    setAddIndexingState(null);
    setAddValidationError("");
  };

  const handleAddCancel = () => {
    if (addDirty || hasAddContent()) {
      setShowUnsavedConfirm(true);
      return;
    }
    closeAddScreen();
  };

  const confirmDiscardAdd = () => {
    setShowUnsavedConfirm(false);
    closeAddScreen();
  };

  const markAddDirty = () => {
    if (!addDirty) setAddDirty(true);
    if (addValidationError) setAddValidationError("");
  };

  const handleAddHeadingChange = (value) => {
    setAddHeading(value);
    const map = { "Normal text": "P", "Heading 1": "H2", "Heading 2": "H3", "Heading 3": "H4" };
    document.execCommand("formatBlock", false, map[value] || "P");
    if (addEditorRef.current) addEditorRef.current.focus();
    markAddDirty();
  };

  const execAddEditorCommand = (command, value = null) => {
    document.execCommand(command, false, value);
    if (addEditorRef.current) addEditorRef.current.focus();
    markAddDirty();
  };

  const updateAddFaqPair = (id, field, value) => {
    setAddFaqPairs((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
    markAddDirty();
  };

  const addAnotherFaqPair = () => {
    setAddFaqPairs((prev) => [...prev, { id: `add-qa-${Date.now()}-${prev.length}`, question: "", answer: "" }]);
    markAddDirty();
  };

  const removeAddFaqPair = (id) => {
    setAddFaqPairs((prev) => {
      const next = prev.filter((p) => p.id !== id);
      return next.length ? next : [{ id: `add-qa-${Date.now()}`, question: "", answer: "" }];
    });
    setAddQaMenuId(null);
    markAddDirty();
  };

  const moveAddFaqPair = (id, direction) => {
    setAddFaqPairs((prev) => {
      const idx = prev.findIndex((p) => p.id === id);
      if (idx < 0) return prev;
      const target = direction === "up" ? idx - 1 : idx + 1;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      const [item] = next.splice(idx, 1);
      next.splice(target, 0, item);
      return next;
    });
    setAddQaMenuId(null);
    markAddDirty();
  };

  const validateAddForm = (publish) => {
    if (addType === "article") {
      if (!addTitle.trim()) return "Content title is required.";
      if (!addFolder) return "Folder is required.";
      if (!addScope) return "Scope is required.";
      if (publish) {
        const text = addEditorRef.current ? addEditorRef.current.innerText.trim() : "";
        if (!text) return "Please add content before publishing.";
      }
      return "";
    }
    // faq
    if (!addFolder) return "Folder is required.";
    if (!addScope) return "Scope is required.";
    const hasAny = addFaqPairs.some((p) => p.question.trim() && p.answer.trim());
    if (!hasAny) return publish ? "Add at least one complete Q&A pair before publishing." : "Add at least one Q&A pair before saving.";
    return "";
  };

  const buildNewDoc = (status) => {
    const now = new Date();
    const stamp = formatUpdatedAt(now.toISOString());
    const isFaq = addType === "faq";
    const name = isFaq ? (addFaqPairs.find((p) => p.question.trim())?.question.trim().slice(0, 60) || "New FAQ") : addTitle.trim();
    return {
      id: `doc-${Date.now()}`,
      name,
      type: "doc",
      status,
      scope: addScope,
      category: addFolder,
      updatedAt: stamp,
      author: "Sajan Kumar",
      chunks: isFaq ? addFaqPairs.filter((p) => p.question.trim() && p.answer.trim()).length : 1,
      auditMatches: 0,
      vectorIndexed: addVectorIndexed,
      versions: [
        { version: "v1.0 (Current)", date: stamp, author: "Sajan Kumar", changes: status === "Published" ? "Published new content" : "Saved as draft", isPinned: false }
      ],
      content: isFaq
        ? addFaqPairs.filter((p) => p.question.trim() && p.answer.trim()).map((p) => `#### Q: ${p.question.trim()}\n${p.answer.trim()}`).join("\n\n")
        : (addEditorRef.current ? addEditorRef.current.innerText.trim() : "")
    };
  };

  const insertDocIntoFolder = (doc, folderName) => {
    setTreeData((prev) => {
      const folderIndex = prev.findIndex((i) => i.type === "folder" && i.name === folderName);
      if (folderIndex >= 0) {
        return prev.map((item, idx) => {
          if (idx !== folderIndex) return item;
          return { ...item, expanded: true, children: [...(item.children || []), doc] };
        });
      }
      // no matching folder: add as top-level
      return [...prev, doc];
    });
  };

  const handleSaveDraftAdd = () => {
    if (addIndexingState === "indexing") return;
    const err = validateAddForm(false);
    if (err) { setAddValidationError(err); return; }
    const doc = buildNewDoc("Draft");
    insertDocIntoFolder(doc, addFolder);
    setSelectedDocId(doc.id);
    closeAddScreen();
    showToast("Draft created.");
  };

  const handleCreatePublishAdd = () => {
    if (addIndexingState === "indexing") return;
    const err = validateAddForm(true);
    if (err) { setAddValidationError(err); return; }
    const doc = buildNewDoc("Published");
    insertDocIntoFolder(doc, addFolder);
    setSelectedDocId(doc.id);
    if (addVectorIndexed) {
      setAddIndexingState("indexing");
      setAddValidationError("");
      setTimeout(() => {
        setAddIndexingState("done");
        setTimeout(() => {
          closeAddScreen();
          showToast("Content published and indexed.");
        }, 900);
      }, 1400);
    } else {
      closeAddScreen();
      showToast("Content published.");
    }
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

          {/* FILTER BAR WITH SEARCH AND CUSTOM DROPDOWN PILLS */}
          <div className="audit-filter-bar">
            {/* SEARCH INPUT WITH FILTER PILL STYLING */}
            <div className="header-search-pill-wrapper">
              <FiSearch className="header-search-icon" size={14} />
              <input
                type="text"
                className="header-search-pill-input"
                placeholder="Search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button 
                  type="button" 
                  className="header-clear-search-btn" 
                  onClick={() => setSearchQuery("")}
                >
                  <FiX size={12} />
                </button>
              )}
            </div>

            {/* CONTENT TYPE FILTER (REMOVED Video Scripts AND PDF Guides) */}
            <CustomDropdownPill
              label="All Content Type"
              selectedValue={contentTypeFilter}
              onChange={setContentTypeFilter}
              options={[
                { label: "All Content Type", value: "All Content Type" },
                { label: "Articles & Documents", value: "Articles & Documents" },
                { label: "FAQs & QA Pairs", value: "FAQs & QA Pairs" }
              ]}
            />

            {/* RENAMED 'All Category' TO 'All folders' */}
            <CustomDropdownPill
              label="All folders"
              selectedValue={categoryFilter}
              onChange={setCategoryFilter}
              options={[
                { label: "All folders", value: "All folders" },
                { label: "Courses", value: "Courses" },
                { label: "Features & Services", value: "Features & Services" },
                { label: "Getting Started", value: "Getting Started" },
                { label: "Troubleshooting", value: "Troubleshooting" }
              ]}
            />

            {/* STATUS FILTER (REMOVED In Review) */}
            <CustomDropdownPill
              label="All Status"
              selectedValue={statusFilter}
              onChange={setStatusFilter}
              options={[
                { label: "All Status", value: "All Status" },
                { label: "Published", value: "Published" },
                { label: "Draft", value: "Draft" },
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


          </div>
        </div>

        {/* ADD CONTENT ACTION BUTTON ON THE RIGHT */}
        {!isAdding && (
          <button type="button" className="kb-add-content-btn" onClick={() => openAddScreen("article")}>
            <FiPlus size={14} />
            <span>Add content</span>
          </button>
        )}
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

                          {/* 3-DOTS CONTEXT MENU BUTTON FOR FOLDER (UNTOUCHED BLUE MODAL TRIGGER) */}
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

                            {/* UNTOUCHED WAYVIDA DARK BLUE POPOVER MENU */}
                            {activeMenuId === item.id && (
                              <div className="wayvida-popover-menu" onClick={(e) => e.stopPropagation()}>
                                <div className="popover-arrow" />
                                <div className="popover-item" onClick={() => { setActiveMenuId(null); openAddScreen("article", item.name); }}>
                                  <FiPlus size={14} />
                                  <span>Add Document</span>
                                </div>
                                <div className="popover-item" onClick={() => { setActiveMenuId(null); openAddScreen("faq", item.name); }}>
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
                                  onClick={() => {
                                    setSelectedDocId(child.id);
                                    if (isAdding) { setAddFolder(item.name); setAddDirty(true); }
                                  }}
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
                                  {child.status && renderTreeStatusDot(child.status)}

                                  {/* 3-DOTS CONTEXT MENU BUTTON FOR ARTICLE (UNTOUCHED BLUE MODAL TRIGGER) */}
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

                                    {/* UNTOUCHED WAYVIDA DARK BLUE POPOVER MENU */}
                                    {activeMenuId === child.id && (
                                      <div className="wayvida-popover-menu" onClick={(e) => e.stopPropagation()}>
                                        <div className="popover-arrow" />
                                        <div className="popover-item" onClick={(e) => openEditScreen(child, e)}>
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
                        {item.status && renderTreeStatusDot(item.status)}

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

                          {/* UNTOUCHED WAYVIDA DARK BLUE POPOVER MENU */}
                          {activeMenuId === item.id && (
                            <div className="wayvida-popover-menu" onClick={(e) => e.stopPropagation()}>
                              <div className="popover-arrow" />
                              <div className="popover-item" onClick={(e) => openEditScreen(item, e)}>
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

            {/* RIGHT PANE: PREVIEW / EDIT / ADD CONTENT */}
            <div className="kb-right-preview-pane">
              {isAdding ? (
                <>
                  <div className="kb-pane-header kb-editor-pane-header">
                    <span>ADD CONTENT</span>
                    <div className="kb-editor-header-actions">
                      <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={handleAddCancel} disabled={addIndexingState === "indexing"}>
                        Cancel
                      </button>
                      <button type="button" className="kb-editor-btn kb-editor-btn-save-draft" onClick={handleSaveDraftAdd} disabled={addIndexingState === "indexing"}>
                        Save draft
                      </button>
                      <button type="button" className="kb-editor-btn kb-editor-btn-publish" onClick={handleCreatePublishAdd} disabled={addIndexingState === "indexing"}>
                        {addIndexingState === "indexing" ? "Publishing..." : "Create & Publish"}
                      </button>
                    </div>
                  </div>

                  <div className="kb-editor-workspace">
                    {addValidationError && (
                      <div className="kb-add-validation-error" role="alert">
                        {addValidationError}
                      </div>
                    )}

                    {addIndexingState && (
                      <div className={`kb-add-indexing-banner ${addIndexingState}`}>
                        <div className="kb-add-indexing-left">
                          {addIndexingState === "indexing" ? (
                            <span className="kb-add-indexing-spinner" aria-hidden="true" />
                          ) : (
                            <FiCheckCircle size={15} />
                          )}
                          <span>
                            {addIndexingState === "indexing"
                              ? "Publishing content and indexing for AI retrieval..."
                              : "Content published. AI indexing complete."}
                          </span>
                        </div>
                        {addIndexingState === "indexing" && <span className="kb-add-indexing-meta">Indexing in progress</span>}
                      </div>
                    )}

                    <div className="kb-add-type-section">
                      <p className="kb-add-section-label">What would you like to add?</p>
                      <div className="kb-add-type-cards">
                        <button
                          type="button"
                          className={`kb-add-type-card ${addType === "article" ? "active" : ""}`}
                          onClick={() => { setAddType("article"); markAddDirty(); }}
                          aria-pressed={addType === "article"}
                        >
                          <span className="kb-add-type-card-top">
                            <span className={`kb-add-type-radio ${addType === "article" ? "checked" : ""}`} aria-hidden="true">
                              {addType === "article" && <span className="kb-add-type-radio-dot" />}
                            </span>
                            <FiFileText size={16} className="kb-add-type-icon" />
                            <span className="kb-add-type-title">Article or Document</span>
                          </span>
                          <span className="kb-add-type-desc">Create structured knowledge content, guides or documentation.</span>
                        </button>

                        <button
                          type="button"
                          className={`kb-add-type-card ${addType === "faq" ? "active" : ""}`}
                          onClick={() => { setAddType("faq"); markAddDirty(); }}
                          aria-pressed={addType === "faq"}
                        >
                          <span className="kb-add-type-card-top">
                            <span className={`kb-add-type-radio ${addType === "faq" ? "checked" : ""}`} aria-hidden="true">
                              {addType === "faq" && <span className="kb-add-type-radio-dot" />}
                            </span>
                            <FiHelpCircle size={16} className="kb-add-type-icon" />
                            <span className="kb-add-type-title">FAQ or Q&amp;A Pair</span>
                          </span>
                          <span className="kb-add-type-desc">Add questions and answers for direct AI retrieval.</span>
                        </button>
                      </div>
                    </div>

                    {addType === "article" ? (
                      <div className="kb-add-form">
                        <label className="kb-editor-field">
                          <span className="kb-editor-field-label">Content title <span className="kb-required">*</span></span>
                          <input
                            type="text"
                            className="kb-editor-input"
                            value={addTitle}
                            onChange={(e) => { setAddTitle(e.target.value); markAddDirty(); }}
                            placeholder="Enter content title"
                          />
                        </label>

                        <div className="kb-add-form-row">
                          <label className="kb-editor-field">
                            <span className="kb-editor-field-label">Folder <span className="kb-required">*</span></span>
                            <select className="kb-editor-input kb-add-select" value={addFolder} onChange={(e) => { setAddFolder(e.target.value); markAddDirty(); }}>
                              {getFolderOptions().map((f) => <option key={f} value={f}>{f}</option>)}
                            </select>
                          </label>
                          <label className="kb-editor-field">
                            <span className="kb-editor-field-label">Scope <span className="kb-required">*</span></span>
                            <select className="kb-editor-input kb-add-select" value={addScope} onChange={(e) => { setAddScope(e.target.value); markAddDirty(); }}>
                              <option value="Wayvida Internal">Wayvida Internal</option>
                              <option value="Public Help Docs">Public Help Docs</option>
                              <option value="Student Facing">Student Facing</option>
                            </select>
                          </label>
                          <div className="kb-editor-field kb-add-toggle-field">
                            <span className="kb-editor-field-label">AI Vector Indexing</span>
                            <div className="kb-add-inline-toggle">
                              <button
                                type="button"
                                className={`kb-editor-toggle ${addVectorIndexed ? "on" : ""}`}
                                onClick={() => { setAddVectorIndexed((v) => !v); markAddDirty(); }}
                                aria-pressed={addVectorIndexed}
                                aria-label="Toggle AI Vector Indexing"
                              >
                                <span className="kb-editor-toggle-handle" />
                              </button>
                              <span className={`kb-editor-toggle-text ${addVectorIndexed ? "on" : ""}`}>
                                {addVectorIndexed ? "Enabled" : "Disabled"}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="kb-editor-surface">
                          <div className="kb-editor-toolbar">
                            <select
                              className="kb-editor-heading-select"
                              value={addHeading}
                              onChange={(e) => handleAddHeadingChange(e.target.value)}
                              aria-label="Heading style"
                            >
                              <option value="Normal text">Normal text</option>
                              <option value="Heading 1">Heading 1</option>
                              <option value="Heading 2">Heading 2</option>
                              <option value="Heading 3">Heading 3</option>
                            </select>
                            <div className="kb-editor-toolbar-divider" />
                            <button type="button" className="kb-editor-tool-btn" title="Bold" onMouseDown={(e) => { e.preventDefault(); execAddEditorCommand("bold"); }}><FiBold size={15} /></button>
                            <button type="button" className="kb-editor-tool-btn" title="Italic" onMouseDown={(e) => { e.preventDefault(); execAddEditorCommand("italic"); }}><FiItalic size={15} /></button>
                            <button type="button" className="kb-editor-tool-btn" title="Underline" onMouseDown={(e) => { e.preventDefault(); execAddEditorCommand("underline"); }}><FiUnderline size={15} /></button>
                            <div className="kb-editor-toolbar-divider" />
                            <button type="button" className="kb-editor-tool-btn" title="Bulleted list" onMouseDown={(e) => { e.preventDefault(); execAddEditorCommand("insertUnorderedList"); }}><FiListIcon size={15} /></button>
                            <button type="button" className="kb-editor-tool-btn" title="Numbered list" onMouseDown={(e) => { e.preventDefault(); execAddEditorCommand("insertOrderedList"); }}><span className="kb-editor-ol-icon">1.</span></button>
                            <button type="button" className="kb-editor-tool-btn" title="Link" onMouseDown={(e) => { e.preventDefault(); const url = window.prompt("Enter URL", "https://"); if (url) execAddEditorCommand("createLink", url); }}><FiLink size={15} /></button>
                            <div className="kb-editor-toolbar-divider" />
                            <button type="button" className="kb-editor-tool-btn" title="Undo" onMouseDown={(e) => { e.preventDefault(); execAddEditorCommand("undo"); }}><FiUndo size={15} /></button>
                            <button type="button" className="kb-editor-tool-btn" title="Redo" onMouseDown={(e) => { e.preventDefault(); execAddEditorCommand("redo"); }}><FiRotateCw size={15} /></button>
                          </div>
                          <div
                            ref={addEditorRef}
                            className="kb-editor-contenteditable kb-add-contenteditable"
                            contentEditable
                            suppressContentEditableWarning
                            spellCheck={false}
                            data-placeholder="Start writing your content here…"
                            onInput={markAddDirty}
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="kb-add-form">
                        <div className="kb-add-form-row">
                          <label className="kb-editor-field">
                            <span className="kb-editor-field-label">Folder <span className="kb-required">*</span></span>
                            <select className="kb-editor-input kb-add-select" value={addFolder} onChange={(e) => { setAddFolder(e.target.value); markAddDirty(); }}>
                              {getFolderOptions().map((f) => <option key={f} value={f}>{f}</option>)}
                            </select>
                          </label>
                          <label className="kb-editor-field">
                            <span className="kb-editor-field-label">Scope <span className="kb-required">*</span></span>
                            <select className="kb-editor-input kb-add-select" value={addScope} onChange={(e) => { setAddScope(e.target.value); markAddDirty(); }}>
                              <option value="Wayvida Internal">Wayvida Internal</option>
                              <option value="Public Help Docs">Public Help Docs</option>
                              <option value="Student Facing">Student Facing</option>
                            </select>
                          </label>
                          <div className="kb-editor-field kb-add-toggle-field">
                            <span className="kb-editor-field-label">AI Vector Indexing</span>
                            <div className="kb-add-inline-toggle">
                              <button
                                type="button"
                                className={`kb-editor-toggle ${addVectorIndexed ? "on" : ""}`}
                                onClick={() => { setAddVectorIndexed((v) => !v); markAddDirty(); }}
                                aria-pressed={addVectorIndexed}
                                aria-label="Toggle AI Vector Indexing"
                              >
                                <span className="kb-editor-toggle-handle" />
                              </button>
                              <span className={`kb-editor-toggle-text ${addVectorIndexed ? "on" : ""}`}>
                                {addVectorIndexed ? "Enabled" : "Disabled"}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="kb-editor-qa-list">
                          {addFaqPairs.map((pair, index) => (
                            <div key={pair.id} className="kb-editor-qa-card">
                              <div className="kb-editor-qa-card-top">
                                <span className="kb-editor-qa-index">Q&amp;A {index + 1}</span>
                                <div className="kb-add-qa-menu-wrap" ref={addQaMenuId === pair.id ? addQaMenuRef : null}>
                                  <button
                                    type="button"
                                    className={`kb-editor-qa-more-btn ${addQaMenuId === pair.id ? "active" : ""}`}
                                    aria-label="More actions"
                                    title="More actions"
                                    onClick={(e) => { e.stopPropagation(); setAddQaMenuId(addQaMenuId === pair.id ? null : pair.id); }}
                                  >
                                    <FiMoreVertical size={15} />
                                  </button>
                                  {addQaMenuId === pair.id && (
                                    <div className="kb-add-qa-menu">
                                      <button type="button" className="kb-add-qa-menu-item" onClick={() => moveAddFaqPair(pair.id, "up")}>Move up</button>
                                      <button type="button" className="kb-add-qa-menu-item" onClick={() => moveAddFaqPair(pair.id, "down")}>Move down</button>
                                      <button type="button" className="kb-add-qa-menu-item danger" onClick={() => removeAddFaqPair(pair.id)}>Remove</button>
                                    </div>
                                  )}
                                </div>
                              </div>
                              <label className="kb-editor-field">
                                <span className="kb-editor-field-label">Question</span>
                                <input
                                  type="text"
                                  className="kb-editor-input"
                                  value={pair.question}
                                  onChange={(e) => updateAddFaqPair(pair.id, "question", e.target.value)}
                                  placeholder="Enter a common learner question"
                                />
                              </label>
                              <label className="kb-editor-field">
                                <span className="kb-editor-field-label">Answer</span>
                                <textarea
                                  className="kb-editor-textarea"
                                  value={pair.answer}
                                  onChange={(e) => updateAddFaqPair(pair.id, "answer", e.target.value)}
                                  placeholder="Enter the answer the bot should retrieve"
                                  rows={3}
                                />
                              </label>
                            </div>
                          ))}
                        </div>

                        <button type="button" className="kb-editor-add-qa-btn" onClick={addAnotherFaqPair}>
                          <FiPlus size={14} />
                          <span>Add another Q&amp;A Pair</span>
                        </button>
                      </div>
                    )}
                  </div>
                </>
              ) : isEditing ? (
                <>
                  <div className="kb-pane-header kb-editor-pane-header">
                    <span>EDIT CONTENT</span>
                    <div className="kb-editor-header-actions">
                      <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={closeEditScreen}>
                        Cancel
                      </button>
                      <button type="button" className="kb-editor-btn kb-editor-btn-save-draft" onClick={handleSaveDraft}>
                        Save draft
                      </button>
                      <button type="button" className="kb-editor-btn kb-editor-btn-publish" onClick={handleUpdatePublish}>
                        Update &amp; Publish
                      </button>
                    </div>
                  </div>

                  <div className="kb-editor-workspace">
                    <div className="kb-editor-breadcrumb">
                      <span className="kb-editor-crumb">Courses</span>
                      <FiChevronRight size={12} className="kb-editor-crumb-sep" />
                      <span className="kb-editor-crumb current">Course Management &amp; Curriculum Setup</span>
                    </div>

                    <input
                      type="text"
                      className="kb-editor-title-input"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      aria-label="Content title"
                    />

                    <div className="kb-editor-meta-row">
                      <div className="kb-editor-meta-item">
                        <span className="kb-editor-meta-label">Folder:</span>
                        <span className="kb-editor-meta-value">Courses</span>
                      </div>
                      <div className="kb-editor-meta-divider" />
                      <div className="kb-editor-meta-item">
                        <span className="kb-editor-meta-label">Scope:</span>
                        <span className="kb-editor-meta-value">Wayvida Internal</span>
                      </div>
                      <div className="kb-editor-meta-divider" />
                      <div className="kb-editor-meta-item">
                        <span className="kb-editor-meta-label">Status:</span>
                        <span className="kb-editor-status-pill">Draft</span>
                      </div>
                      <div className="kb-editor-meta-divider" />
                      <div className="kb-editor-meta-item kb-editor-toggle-item">
                        <span className="kb-editor-meta-label">AI Vector Indexing</span>
                        <button
                          type="button"
                          className={`kb-editor-toggle ${editVectorIndexed ? "on" : ""}`}
                          onClick={() => setEditVectorIndexed((v) => !v)}
                          aria-pressed={editVectorIndexed}
                          aria-label="Toggle AI Vector Indexing"
                        >
                          <span className="kb-editor-toggle-handle" />
                        </button>
                        <span className={`kb-editor-toggle-text ${editVectorIndexed ? "on" : ""}`}>
                          {editVectorIndexed ? "Enabled" : "Disabled"}
                        </span>
                      </div>
                    </div>

                    <div className="kb-editor-surface">
                      <div className="kb-editor-toolbar">
                        <select
                          className="kb-editor-heading-select"
                          value={editHeading}
                          onChange={(e) => handleHeadingChange(e.target.value)}
                          aria-label="Heading style"
                        >
                          <option value="Normal text">Normal text</option>
                          <option value="Heading 1">Heading 1</option>
                          <option value="Heading 2">Heading 2</option>
                          <option value="Heading 3">Heading 3</option>
                        </select>
                        <div className="kb-editor-toolbar-divider" />
                        <button type="button" className="kb-editor-tool-btn" title="Bold" onMouseDown={(e) => { e.preventDefault(); execEditorCommand("bold"); }}>
                          <FiBold size={15} />
                        </button>
                        <button type="button" className="kb-editor-tool-btn" title="Italic" onMouseDown={(e) => { e.preventDefault(); execEditorCommand("italic"); }}>
                          <FiItalic size={15} />
                        </button>
                        <button type="button" className="kb-editor-tool-btn" title="Underline" onMouseDown={(e) => { e.preventDefault(); execEditorCommand("underline"); }}>
                          <FiUnderline size={15} />
                        </button>
                        <div className="kb-editor-toolbar-divider" />
                        <button type="button" className="kb-editor-tool-btn" title="Bulleted list" onMouseDown={(e) => { e.preventDefault(); execEditorCommand("insertUnorderedList"); }}>
                          <FiListIcon size={15} />
                        </button>
                        <button type="button" className="kb-editor-tool-btn" title="Numbered list" onMouseDown={(e) => { e.preventDefault(); execEditorCommand("insertOrderedList"); }}>
                          <span className="kb-editor-ol-icon">1.</span>
                        </button>
                        <button
                          type="button"
                          className="kb-editor-tool-btn"
                          title="Link"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            const url = window.prompt("Enter URL", "https://");
                            if (url) execEditorCommand("createLink", url);
                          }}
                        >
                          <FiLink size={15} />
                        </button>
                        <div className="kb-editor-toolbar-divider" />
                        <button type="button" className="kb-editor-tool-btn" title="Undo" onMouseDown={(e) => { e.preventDefault(); execEditorCommand("undo"); }}>
                          <FiUndo size={15} />
                        </button>
                        <button type="button" className="kb-editor-tool-btn" title="Redo" onMouseDown={(e) => { e.preventDefault(); execEditorCommand("redo"); }}>
                          <FiRotateCw size={15} />
                        </button>
                      </div>

                      <div
                        ref={editorRef}
                        className="kb-editor-contenteditable"
                        contentEditable
                        suppressContentEditableWarning
                        spellCheck={false}
                      >
                        <h2 className="kb-edit-h2">Course Management Overview</h2>
                        <p className="kb-edit-p">
                          Wayvida empowers institute owners and instructors to build, organize, and deliver multi-module online courses with video lessons, quiz assessments, and downloadable PDF resources. This guide outlines how to structure curriculum content so learners can progress smoothly from enrollment to completion.
                        </p>
                        <h3 className="kb-edit-h3">Key Features</h3>
                        <ul className="kb-edit-list">
                          <li><strong>Structured Modules:</strong> Organize video lessons, live classes, and downloadable files into weekly or topic-based modules.</li>
                          <li><strong>Drip Content:</strong> Release course sections based on an enrollment schedule or student progress milestones.</li>
                          <li><strong>Prerequisites &amp; Certifications:</strong> Lock advanced modules until foundational assessments are passed and issue certificates on completion.</li>
                        </ul>
                      </div>
                    </div>

                    <div className="kb-editor-qa-section">
                      <div className="kb-editor-qa-header">
                        <h4 className="kb-editor-qa-title">AI BOT RETRIEVAL Q&amp;A</h4>
                        <span className="kb-editor-qa-subtitle">Help the assistant retrieve precise answers from this content.</span>
                      </div>

                      <div className="kb-editor-qa-list">
                        {qaPairs.map((pair, index) => (
                          <div key={pair.id} className="kb-editor-qa-card">
                            <div className="kb-editor-qa-card-top">
                              <span className="kb-editor-qa-index">Q&amp;A {index + 1}</span>
                              <button
                                type="button"
                                className="kb-editor-qa-more-btn"
                                aria-label="More actions"
                                title="More actions"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <FiMoreVertical size={15} />
                              </button>
                            </div>
                            <label className="kb-editor-field">
                              <span className="kb-editor-field-label">Question</span>
                              <input
                                type="text"
                                className="kb-editor-input"
                                value={pair.question}
                                onChange={(e) => updateQaPair(pair.id, "question", e.target.value)}
                                placeholder="Enter a common learner question"
                              />
                            </label>
                            <label className="kb-editor-field">
                              <span className="kb-editor-field-label">Answer</span>
                              <textarea
                                className="kb-editor-textarea"
                                value={pair.answer}
                                onChange={(e) => updateQaPair(pair.id, "answer", e.target.value)}
                                placeholder="Enter the answer the bot should retrieve"
                                rows={3}
                              />
                            </label>
                          </div>
                        ))}
                      </div>

                      <button type="button" className="kb-editor-add-qa-btn" onClick={addQaPair}>
                        <FiPlus size={14} />
                        <span>Add Q&amp;A Pair</span>
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="kb-pane-header">
                    <span>Preview</span>
                    {selectedDoc && (
                      <div className="kb-preview-top-actions">
                        <button type="button" className="kb-mini-action-btn" onClick={() => handleOpenVersionHistory(selectedDoc, { stopPropagation: () => {} })}>
                          <FiClock size={12} /> Version History
                        </button>
                        <button type="button" className="kb-mini-action-btn" onClick={() => openEditScreen(selectedDoc)}>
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

                      {/* METADATA STRIP: UPDATED BY PERSON NAME + REMOVED VIEWS COUNTER */}
                      <div className="kb-doc-meta-strip">
                        <div className="meta-item kb-meta-updated">
                          <FiUser size={13} />
                          <span className="kb-meta-author">Updated by {selectedDoc.author || "Admin User"}</span>
                          {(selectedDoc.updatedAt || selectedDoc.updated_at) && (
                            <>
                              <span className="kb-meta-sep" aria-hidden="true">•</span>
                              <span className="kb-meta-time">{formatUpdatedAt(selectedDoc.updatedAt || selectedDoc.updated_at)}</span>
                            </>
                          )}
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
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* UNSAVED CHANGES CONFIRMATION */}
      {showUnsavedConfirm && (
        <div className="kb-modal-overlay" onClick={() => setShowUnsavedConfirm(false)}>
          <div className="kb-modal-card kb-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="kb-modal-header">
              <div className="kb-modal-title">
                <span>Unsaved changes</span>
              </div>
              <button className="kb-modal-close" onClick={() => setShowUnsavedConfirm(false)} aria-label="Close">
                <FiX size={16} />
              </button>
            </div>
            <div className="kb-modal-body">
              <p className="kb-confirm-text">You have unsaved changes. If you leave now, your changes will be lost.</p>
              <div className="kb-confirm-actions">
                <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={() => setShowUnsavedConfirm(false)}>Keep editing</button>
                <button type="button" className="kb-confirm-discard-btn" onClick={confirmDiscardAdd}>Discard changes</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* VERSION HISTORY MODAL (MAX 5 PAST VERSIONS + PIN/FLAG OPTION) */}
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
              <div className="version-history-note">
                <span>Max 5 past versions retained. Click the flag icon to protect key revisions from auto-deletion.</span>
              </div>

              <div className="version-timeline">
                {(versionModalDoc.versions || [
                  { version: "v1.0 (Current)", date: versionModalDoc.updatedAt, author: versionModalDoc.author || "Admin", changes: "Published revision", isPinned: false }
                ]).slice(0, 5).map((ver, idx) => (
                  <div key={idx} className={`version-item ${idx === 0 ? 'current' : ''}`}>
                    <div className="version-dot" />
                    <div className="version-details">
                      <div className="version-top-row">
                        <span className="version-tag">{ver.version}</span>
                        <span className="version-date">{ver.date}</span>

                        {/* PIN / FLAG TOGGLE BUTTON */}
                        <button
                          type="button"
                          className={`version-flag-btn ${ver.isPinned ? 'pinned' : ''}`}
                          onClick={() => toggleVersionPin(versionModalDoc.id, idx)}
                          title={ver.isPinned ? "Protected from auto-deletion" : "Flag to keep version permanent"}
                        >
                          <FiBookmark size={14} />
                          <span>{ver.isPinned ? "Flagged (Protected)" : "Flag Version"}</span>
                        </button>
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
