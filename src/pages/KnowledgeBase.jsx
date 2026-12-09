import React, { useState, useRef, useEffect } from "react";
import { 
  FiChevronDown, FiGrid, FiList, FiPlus, FiBookOpen, 
  FiFolder, FiFileText, FiChevronRight, FiEdit2, FiFolderPlus, 
  FiSearch, FiZap, FiCheckCircle, FiHelpCircle, FiCopy, 
  FiCheck, FiClock, FiLayers, FiTag, FiSend, FiX,
  FiMoreVertical, FiHelpCircle as FiFaq, FiGlobe, FiRotateCcw,
  FiCheckSquare, FiSquare, FiTrash2, FiSliders, FiBookmark, FiUser,
  FiBold, FiItalic, FiUnderline, FiList as FiListIcon, FiLink, FiRotateCcw as FiUndo, FiRotateCw, FiInfo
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
        name: "Course Management and Curriculum Setup Guide",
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
        name: "Student Enrollment, Access and Refund Policies",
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
      },
      {
        id: "doc-assessments",
        name: "Creating and Managing Online Assessments for Learners",
        type: "doc",
        status: "Published",
        scope: "Wayvida Internal",
        category: "Courses",
        updatedAt: "30 Nov 2026, 03:40 pm",
        author: "Anand V",
        chunks: 7,
        auditMatches: 52,
        vectorIndexed: true,
        versions: [
          { version: "v1.1 (Current)", date: "30 Nov 2026, 03:40 pm", author: "Anand V", changes: "Added quiz scoring and attempts guidance", isPinned: false }
        ],
        content: `### Creating and Managing Assessments\nBuild quizzes and assessments to measure learner progress across course modules.\n\n#### Assessment Options:\n1. **Question Banks**: Reuse questions across multiple quizzes.\n2. **Auto-Grading**: Score objective questions instantly and release results.\n3. **Attempt Limits**: Set maximum attempts and pass criteria for certifications.`
      },
      {
        id: "doc-live-class-setup",
        name: "Live Class Scheduling and Faculty Management Guide",
        type: "doc",
        status: "Published",
        scope: "Wayvida Internal",
        category: "Courses",
        updatedAt: "01 Dec 2026, 10:05 am",
        author: "Manukrishna",
        chunks: 5,
        auditMatches: 33,
        vectorIndexed: true,
        versions: [
          { version: "v1.0 (Current)", date: "01 Dec 2026, 10:05 am", author: "Manukrishna", changes: "Initial live class setup instructions", isPinned: false }
        ],
        content: `### Live Class Setup Guide\nSchedule and run live sessions for your learners with integrated meeting tools.\n\n#### Setup Steps:\n1. **Create a Session**: Add title, date, time and instructor.\n2. **Connect Provider**: Link Zoom or use the built-in live classroom.\n3. **Share Access**: Enrolled learners receive join links and reminders automatically.`
      },
      {
        id: "doc-certificates",
        name: "Course Completion and Certificate Configuration",
        type: "doc",
        status: "Draft",
        scope: "Wayvida Internal",
        category: "Courses",
        updatedAt: "03 Dec 2026, 02:20 pm",
        author: "Sarah Admin",
        chunks: 3,
        auditMatches: 12,
        vectorIndexed: false,
        versions: [
          { version: "v0.9 (Current)", date: "03 Dec 2026, 02:20 pm", author: "Sarah Admin", changes: "Drafting certificate rules and templates", isPinned: false }
        ],
        content: `### Certificates & Course Completion\nIssue completion certificates when learners meet course requirements.\n\n#### Completion Rules:\n- **Progress Threshold**: Require minimum lesson completion.\n- **Assessment Pass**: Require a passing score on final assessments.\n- **Certificate Template**: Customize branding, signatory and certificate ID.`
      },
      {
        id: "doc-pricing-coupons",
        name: "Course Pricing, Discounts and Coupon Management",
        type: "doc",
        status: "Archived",
        scope: "Wayvida Internal",
        category: "Courses",
        updatedAt: "12 Nov 2026, 09:30 am",
        author: "Daliya C Abraham",
        chunks: 4,
        auditMatches: 21,
        vectorIndexed: false,
        versions: [
          { version: "v1.0 (Current)", date: "12 Nov 2026, 09:30 am", author: "Daliya C Abraham", changes: "Archived legacy pricing and coupon rules", isPinned: false }
        ],
        content: `### Course Pricing and Coupons\nConfigure course pricing, discounts and coupon campaigns.\n\n#### Pricing Options:\n- **One-time Purchase**: Set a fixed course price.\n- **Coupons**: Create percentage or flat discounts with expiry dates.\n- **Access Rules**: Limit coupon usage by count or user segment.`
      }
    ]
  },
  {
    id: "folder-features",
    name: "Features and Services",
    type: "folder",
    expanded: true,
    aiRetrieval: true,
    scope: "Wayvida Internal",
    children: [
      {
        id: "doc-getting-started-wayvida",
        name: "Getting Started with the Wayvida Platform",
        type: "doc",
        status: "Published",
        scope: "Public Help Docs",
        category: "Features & Services",
        updatedAt: "01 Dec 2026, 09:45 am",
        author: "Anand V",
        chunks: 3,
        auditMatches: 145,
        vectorIndexed: true,
        versions: [
          { version: "v1.0 (Current)", date: "01 Dec 2026, 09:45 am", author: "Anand V", changes: "Onboarding overview for new institutes", isPinned: false }
        ],
        content: `### Getting Started with Wayvida\nThis guide introduces new administrators to setting up institution branding, user roles, chatbot AI prompts, and course catalogs.`
      },
      {
        id: "doc-ai-tutor-kb",
        name: "AI Tutor and Knowledge Base Configuration Guide",
        type: "doc",
        status: "Published",
        scope: "Wayvida Internal",
        category: "Features & Services",
        updatedAt: "04 Dec 2026, 11:10 am",
        author: "Sajan Kumar",
        chunks: 9,
        auditMatches: 96,
        vectorIndexed: true,
        versions: [
          { version: "v1.3 (Current)", date: "04 Dec 2026, 11:10 am", author: "Sajan Kumar", changes: "Added AI Search and retrieval guidance", isPinned: false }
        ],
        content: `### AI Tutor & Knowledge Base\nUse the Knowledge Base to power accurate AI Tutor answers with approved institute content.\n\n#### Best Practices:\n- **Keep Content Current**: Publish updated policies and guides.\n- **Use Q&A Pairs**: Add direct questions for high-intent learner queries.\n- **Include in AI Search**: Turn on Include in AI Search so this content can be used in answers.`
      },
      {
        id: "doc-student-analytics",
        name: "Student Progress Tracking and Performance Analytics",
        type: "doc",
        status: "Draft",
        scope: "Wayvida Internal",
        category: "Features & Services",
        updatedAt: "05 Dec 2026, 04:00 pm",
        author: "Archana S",
        chunks: 5,
        auditMatches: 17,
        vectorIndexed: false,
        versions: [
          { version: "v0.8 (Current)", date: "05 Dec 2026, 04:00 pm", author: "Archana S", changes: "Draft analytics metrics and report views", isPinned: false }
        ],
        content: `### Student Progress Analytics\nTrack learner engagement, completion and assessment performance across courses.\n\n#### Key Metrics:\n- **Completion Rate**: Percentage of learners who finished the course.\n- **Assessment Scores**: Average and distribution of quiz results.\n- **Engagement**: Lesson views, watch time and active learners.`
      },
      {
        id: "doc-live-webinar",
        name: "Live Classes, Webinars and Recorded Sessions",
        type: "doc",
        status: "Published",
        scope: "Wayvida Internal",
        category: "Features & Services",
        updatedAt: "20 Nov 2026, 02:10 pm",
        author: "Manukrishna",
        chunks: 5,
        auditMatches: 19,
        vectorIndexed: true,
        versions: [
          { version: "v1.0 (Current)", date: "20 Nov 2026, 02:10 pm", author: "Manukrishna", changes: "Initial documentation", isPinned: false }
        ],
        content: `### Live Class and Webinar Features\nHost interactive live sessions and webinars with attendance tracking and recordings.`
      },
      {
        id: "doc-payment-subscription",
        name: "Payment Gateway and Subscription Management",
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
        content: `### Payment and Subscription Management\nManage learner payments, subscriptions, invoices and payout settings from one place.`
      }
    ]
  },
  {
    id: "folder-getting-started",
    name: "Getting Started",
    type: "folder",
    expanded: false,
    aiRetrieval: true,
    scope: "Public Help Docs",
    children: [
      {
        id: "doc-account-setup",
        name: "Administrator Account Setup and Security Guide",
        type: "doc",
        status: "Published",
        scope: "Public Help Docs",
        category: "Getting Started",
        updatedAt: "25 Nov 2026, 09:00 am",
        author: "Anand V",
        chunks: 3,
        auditMatches: 64,
        vectorIndexed: true,
        versions: [
          { version: "v1.0 (Current)", date: "25 Nov 2026, 09:00 am", author: "Anand V", changes: "Initial account setup guide", isPinned: false }
        ],
        content: `### Account Setup Guide\nSet up your Wayvida account, verify email, and configure basic admin settings.`
      },
      {
        id: "doc-institute-profile",
        name: "Institute Profile, Branding and Domain Configuration",
        type: "doc",
        status: "Published",
        scope: "Public Help Docs",
        category: "Getting Started",
        updatedAt: "26 Nov 2026, 11:30 am",
        author: "Sarah Admin",
        chunks: 4,
        auditMatches: 41,
        vectorIndexed: true,
        versions: [
          { version: "v1.0 (Current)", date: "26 Nov 2026, 11:30 am", author: "Sarah Admin", changes: "Institute profile setup steps", isPinned: false }
        ],
        content: `### Institute Profile Configuration\nAdd your institute details, branding, contact information and domain settings.`
      },
      {
        id: "doc-add-faculty-learners",
        name: "Adding Faculty, Staff and Learner Accounts",
        type: "doc",
        status: "Published",
        scope: "Public Help Docs",
        category: "Getting Started",
        updatedAt: "27 Nov 2026, 01:15 pm",
        author: "Archana S",
        chunks: 4,
        auditMatches: 58,
        vectorIndexed: true,
        versions: [
          { version: "v1.0 (Current)", date: "27 Nov 2026, 01:15 pm", author: "Archana S", changes: "Added user invite and role assignment steps", isPinned: false }
        ],
        content: `### Adding Faculty and Learners\nInvite faculty and learners, assign roles, and manage access permissions.`
      }
    ]
  },
  {
    id: "folder-troubleshooting",
    name: "Troubleshooting",
    type: "folder",
    expanded: true,
    aiRetrieval: true,
    scope: "Public Help Docs",
    children: [
      {
        id: "doc-login-access",
        name: "Troubleshooting Login and Account Access Issues",
        type: "doc",
        status: "Published",
        scope: "Public Help Docs",
        category: "Troubleshooting",
        updatedAt: "29 Nov 2026, 10:20 am",
        author: "Support Team",
        chunks: 6,
        auditMatches: 73,
        vectorIndexed: true,
        versions: [
          { version: "v1.1 (Current)", date: "29 Nov 2026, 10:20 am", author: "Support Team", changes: "Added password reset and SSO checks", isPinned: false }
        ],
        content: `### Login and Access Issues\nResolve common sign-in problems for admins, faculty and learners.\n\n#### Quick Checks:\n- **Password Reset**: Use the forgot-password flow and check spam folders.\n- **Account Status**: Confirm the user is active and assigned the correct role.\n- **SSO**: Verify domain and SSO configuration if enabled.`
      },
      {
        id: "doc-video-playback",
        name: "Video Playback, Buffering and Streaming Problems",
        type: "doc",
        status: "Published",
        scope: "Public Help Docs",
        category: "Troubleshooting",
        updatedAt: "30 Nov 2026, 05:05 pm",
        author: "Support Team",
        chunks: 5,
        auditMatches: 47,
        vectorIndexed: true,
        versions: [
          { version: "v1.0 (Current)", date: "30 Nov 2026, 05:05 pm", author: "Support Team", changes: "Initial playback troubleshooting guide", isPinned: false }
        ],
        content: `### Video Playback Problems\nTroubleshoot buffering, loading and playback errors in course videos.`
      },
      {
        id: "doc-payment-failure",
        name: "Payment Failure, Checkout and Invoice Resolution",
        type: "doc",
        status: "Draft",
        scope: "Public Help Docs",
        category: "Troubleshooting",
        updatedAt: "06 Dec 2026, 09:50 am",
        author: "Daliya C Abraham",
        chunks: 4,
        auditMatches: 29,
        vectorIndexed: false,
        versions: [
          { version: "v0.9 (Current)", date: "06 Dec 2026, 09:50 am", author: "Daliya C Abraham", changes: "Drafting common gateway failure resolutions", isPinned: false }
        ],
        content: `### Payment Failure Resolution\nIdentify and resolve common payment failures during checkout or subscription renewal.`
      },
      {
        id: "doc-live-class-connection",
        name: "Live Class Audio, Video and Connection Issues",
        type: "doc",
        status: "Published",
        scope: "Public Help Docs",
        category: "Troubleshooting",
        updatedAt: "02 Dec 2026, 06:30 pm",
        author: "Manukrishna",
        chunks: 5,
        auditMatches: 36,
        vectorIndexed: true,
        versions: [
          { version: "v1.0 (Current)", date: "02 Dec 2026, 06:30 pm", author: "Manukrishna", changes: "Connection troubleshooting steps for live classes", isPinned: false }
        ],
        content: `### Live-Class Connection Issues\nFix audio, video and connection issues when joining live classes.`
      }
    ]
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
      answer: "Students can log in to their student portal on web or mobile app, navigate to 'My Courses', and select the active course module.",
      status: "manual",
      source: "manual"
    }
  ]);
  const editorRef = useRef(null);
  const qaSectionRef = useRef(null);
  const [showFaqGenConfirm, setShowFaqGenConfirm] = useState(false);
  const [faqGenTargetDoc, setFaqGenTargetDoc] = useState(null);
  const [faqGenLoading, setFaqGenLoading] = useState(false);
  const [faqGenHighlight, setFaqGenHighlight] = useState(false);
  const [showDeleteAllFaqConfirm, setShowDeleteAllFaqConfirm] = useState(false);
  const [pendingSaveAction, setPendingSaveAction] = useState(null); // 'draft' | 'publish' | null
  const [editDirty, setEditDirty] = useState(false);
  const [draggingQaId, setDraggingQaId] = useState(null);
  const [dragOverQaId, setDragOverQaId] = useState(null);
  const [editQaMenuId, setEditQaMenuId] = useState(null);
  const [faqGenerationMeta, setFaqGenerationMeta] = useState(null);
  const [showFaqGenDetails, setShowFaqGenDetails] = useState(false);
  const [faqAuditLog, setFaqAuditLog] = useState([]);
  const editQaMenuRef = useRef(null);
  const [removeFromAiSearchConfirm, setRemoveFromAiSearchConfirm] = useState(null); // {source:'edit'|'add'|'menu', id?, name?}
  const [previewMenuOpen, setPreviewMenuOpen] = useState(false);
  const previewMenuRef = useRef(null);
  const [deleteDraftConfirmDoc, setDeleteDraftConfirmDoc] = useState(null);
  const [discardDraftChangesConfirmDoc, setDiscardDraftChangesConfirmDoc] = useState(null);
  const [moveDocModal, setMoveDocModal] = useState(null); // { docId, folderName }
  const [changeScopeModal, setChangeScopeModal] = useState(null); // { kind, id, name, status, currentScope, vectorIndexed, newScope, applyToChildren, affectedDocs, affectedFolders }
  const [changeScopeWiderConfirm, setChangeScopeWiderConfirm] = useState(false);
  const changeScopeTriggerRef = useRef(null);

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

  useEffect(() => {
    function handleClickOutside(event) {
      if (editQaMenuRef.current && !editQaMenuRef.current.contains(event.target)) {
        setEditQaMenuId(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (previewMenuRef.current && !previewMenuRef.current.contains(event.target)) {
        setPreviewMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (!changeScopeModal) return;
    const onKey = (e) => { if (e.key === "Escape") { if (changeScopeWiderConfirm) setChangeScopeWiderConfirm(false); else closeChangeScopeModal(); } };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [changeScopeModal, changeScopeWiderConfirm]);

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

  // Toggle AI Search inclusion (user-facing) / vector indexing (internal)
  const isVectorIndexedOn = (id) => {
    for (const item of treeData) {
      if (item.id === id) return item.type === "folder" ? item.aiRetrieval !== false : item.vectorIndexed !== false;
      if (item.children) {
        const child = item.children.find((c) => c.id === id);
        if (child) return child.vectorIndexed !== false;
      }
    }
    return false;
  };

  const applyToggleVectorIndexing = (id) => {
    setTreeData((prev) => prev.map((item) => {
      if (item.id === id) {
        if (item.type === "folder") return { ...item, aiRetrieval: !item.aiRetrieval };
        return { ...item, vectorIndexed: !item.vectorIndexed };
      }
      if (item.children) {
        return { ...item, children: item.children.map((child) => child.id === id ? { ...child, vectorIndexed: !child.vectorIndexed } : child) };
      }
      return item;
    }));
  };

  const toggleVectorIndexing = (id, e) => {
    e.stopPropagation();
    const doc = findDocInTree(id);
    // Draft documents: disabled in side menu (no toggle action)
    if (doc && doc.type !== "folder" && doc.status === "Draft") {
      return;
    }
    const currentlyOn = isVectorIndexedOn(id);
    if (currentlyOn) {
      setRemoveFromAiSearchConfirm({ source: "menu", id });
      setActiveMenuId(null);
      return;
    }
    applyToggleVectorIndexing(id);
    setActiveMenuId(null);
    if (doc && doc.type !== "folder" && doc.status === "Published") {
      setFaqAuditLog((prev) => [{
        userId: "usr-sajan-kumar", userName: "Sajan Kumar",
        documentId: id, documentVersion: (doc?.versions?.[0]?.version || "v1.0").replace(" (Current)", ""),
        timestamp: new Date().toISOString(), startTime: new Date().toISOString(), completionTime: new Date().toISOString(),
        latencyMs: 0, creditsConsumed: 0, faqCount: 0, requestId: `AI-SEARCH-${Date.now()}`,
        modelOrWorkflow: "AI Search Indexing", result: "Successful", action: "Added to AI Search"
      }, ...prev]);
      showToast("Added to AI Search.");
    } else {
      showToast("AI Search setting updated.");
    }
  };

  const confirmRemoveFromAiSearch = () => {
    const ctx = removeFromAiSearchConfirm;
    if (!ctx) return;
    if (ctx.source === "menu" && ctx.id) {
      applyToggleVectorIndexing(ctx.id);
      // audit log
      const doc = findDocInTree(ctx.id);
      setFaqAuditLog((prev) => [{
        userId: "usr-sajan-kumar", userName: "Sajan Kumar",
        documentId: ctx.id, documentVersion: (doc?.versions?.[0]?.version || "v1.0").replace(" (Current)", ""),
        timestamp: new Date().toISOString(), startTime: new Date().toISOString(), completionTime: new Date().toISOString(),
        latencyMs: 0, creditsConsumed: 0, faqCount: 0, requestId: `AI-SEARCH-${Date.now()}`,
        modelOrWorkflow: "AI Search Indexing", result: "Successful", action: "Removed from AI Search"
      }, ...prev]);
      showToast("Removed from AI Search.");
    } else if (ctx.source === "edit") {
      setEditVectorIndexed(false);
      setEditDirty(true);
    } else if (ctx.source === "add") {
      setAddVectorIndexed(false);
      markAddDirty();
    }
    setRemoveFromAiSearchConfirm(null);
  };

  const updateDocInTree = (id, updater) => {
    setTreeData((prev) => prev.map((item) => {
      if (item.id === id) return updater(item);
      if (item.children) return { ...item, children: item.children.map((c) => c.id === id ? updater(c) : c) };
      return item;
    }));
  };

  const publishDoc = (doc) => {
    if (!doc) return;
    if (!doc.name || !String(doc.name).trim()) { showToast("Please complete required fields before publishing."); return; }
    const willIndex = doc.vectorIndexed !== false;
    updateDocInTree(doc.id, (d) => ({
      ...d,
      status: "Published",
      hasDraftChanges: false,
      vectorIndexed: willIndex,
      name: d.draftName || d.name,
      content: d.draftContent || d.content,
      scope: d.draftScope || d.scope,
      updatedAt: formatUpdatedAt(new Date().toISOString()),
      draftName: undefined, draftContent: undefined, draftScope: undefined, draftVectorIndexed: undefined,
    }));
    setPreviewMenuOpen(false);
    if (willIndex) showToast("Document published and added to AI Search.");
    else showToast("Document published successfully.");
  };

  const confirmDeleteDraft = () => {
    const doc = deleteDraftConfirmDoc;
    if (!doc) return;
    setTreeData((prev) => prev.map((item) => {
      if (item.children) return { ...item, children: item.children.filter((c) => c.id !== doc.id) };
      return item;
    }).filter((item) => item.id !== doc.id));
    if (selectedDocId === doc.id) setSelectedDocId("doc-course-mgmt");
    setDeleteDraftConfirmDoc(null);
    setPreviewMenuOpen(false);
    showToast("Draft deleted.");
  };

  const duplicateDoc = (doc) => {
    if (!doc) return;
    const copy = {
      ...doc,
      id: `doc-${Date.now()}`,
      name: `${doc.name} (Copy)`,
      status: "Draft",
      hasDraftChanges: false,
      updatedAt: formatUpdatedAt(new Date().toISOString()),
      versions: [{ version: "v1.0 (Current)", date: formatUpdatedAt(new Date().toISOString()), author: doc.author || "Sajan Kumar", changes: "Duplicated as draft", isPinned: false }]
    };
    setTreeData((prev) => prev.map((item) => {
      if (item.children?.some((c) => c.id === doc.id)) return { ...item, expanded: true, children: [...item.children, copy] };
      return item;
    }));
    setSelectedDocId(copy.id);
    setPreviewMenuOpen(false);
    showToast("Draft duplicated.");
  };

  const confirmDiscardDraftChanges = () => {
    const doc = discardDraftChangesConfirmDoc;
    if (!doc) return;
    updateDocInTree(doc.id, (d) => ({
      ...d,
      hasDraftChanges: false,
      draftName: undefined,
      draftContent: undefined,
      draftScope: undefined,
      draftVectorIndexed: undefined,
      // keep published version as-is
    }));
    setDiscardDraftChangesConfirmDoc(null);
    setPreviewMenuOpen(false);
    showToast("Draft changes discarded.");
  };

  const moveDocToFolder = () => {
    if (!moveDocModal?.docId || !moveDocModal?.folderName) return;
    const docId = moveDocModal.docId;
    const targetFolder = moveDocModal.folderName;
    setTreeData((prev) => {
      let movingDoc = null;
      const without = prev.map((item) => {
        if (item.id === docId) { movingDoc = item; return null; }
        if (item.children) {
          const found = item.children.find((c) => c.id === docId);
          if (found) { movingDoc = found; return { ...item, children: item.children.filter((c) => c.id !== docId) }; }
        }
        return item;
      }).filter(Boolean);
      if (!movingDoc) return prev;
      let placed = false;
      const next = without.map((item) => {
        if (item.type === "folder" && item.name === targetFolder) {
          placed = true;
          return { ...item, expanded: true, children: [...(item.children || []), { ...movingDoc, category: targetFolder }] };
        }
        return item;
      });
      return placed ? next : [...next, movingDoc];
    });
    setMoveDocModal(null);
    setPreviewMenuOpen(false);
    showToast("Document moved.");
  };

  const getSupportedScopes = () => ([
    { value: "Wayvida Internal", description: "Available only to authorised Wayvida team members." },
    { value: "Public", description: "Available to users who can access the public knowledge experience." },
    { value: "Draft Only", description: "Available only while drafting; not visible to end users." }
  ]);

  const getScopeRank = (scope) => ({ "Draft Only": 0, "Wayvida Internal": 1, "Public": 2 }[scope] ?? 1);
  const isWiderScopeChange = (from, to) => getScopeRank(to) > getScopeRank(from);

  const countFolderDescendants = (folder) => {
    let docs = 0;
    let folders = 0;
    const walk = (items) => {
      (items || []).forEach((it) => {
        if (it.type === "folder") { folders += 1; walk(it.children || []); }
        else { docs += 1; }
      });
    };
    walk(folder?.children || []);
    return { docs, folders };
  };

  const openChangeScopeModal = (target, triggerEl) => {
    if (!target) return;
    if (triggerEl) changeScopeTriggerRef.current = triggerEl;
    const kind = target.type === "folder" ? "folder" : "doc";
    const currentScope = target.scope || "Wayvida Internal";
    const descendants = kind === "folder" ? countFolderDescendants(target) : { docs: 0, folders: 0 };
    setChangeScopeModal({
      kind,
      id: target.id,
      name: target.name,
      status: target.status || (kind === "folder" ? "Folder" : "Draft"),
      currentScope,
      vectorIndexed: target.vectorIndexed !== false,
      newScope: currentScope,
      applyToChildren: false,
      affectedDocs: descendants.docs,
      affectedFolders: descendants.folders,
    });
    setChangeScopeWiderConfirm(false);
    setActiveMenuId(null);
    setPreviewMenuOpen(false);
  };

  const closeChangeScopeModal = () => {
    setChangeScopeModal(null);
    setChangeScopeWiderConfirm(false);
    const el = changeScopeTriggerRef.current;
    if (el && typeof el.focus === "function") {
      setTimeout(() => { try { el.focus(); } catch { /* ignore */ } }, 0);
    }
  };

  const performScopeChange = () => {
    if (!changeScopeModal) return;
    const { kind, id, newScope, applyToChildren } = changeScopeModal;
    if (!newScope) return;
    if (kind === "folder") {
      setTreeData((prev) => prev.map((item) => {
        if (item.id !== id) return item;
        const next = { ...item, scope: newScope };
        if (applyToChildren) {
          const applyDeep = (children) => (children || []).map((c) => ({
            ...c,
            scope: newScope,
            ...(c.children ? { children: applyDeep(c.children) } : {})
          }));
          next.children = applyDeep(item.children);
        }
        return next;
      }));
    } else {
      updateDocInTree(id, (d) => ({ ...d, scope: newScope }));
      const doc = findDocInTree(id);
      if (doc?.status === "Published" && doc?.vectorIndexed !== false) {
        setFaqAuditLog((prev) => [{
          userId: "usr-sajan-kumar", userName: "Sajan Kumar",
          documentId: id, documentVersion: (doc?.versions?.[0]?.version || "v1.0").replace(" (Current)", ""),
          timestamp: new Date().toISOString(), startTime: new Date().toISOString(), completionTime: new Date().toISOString(),
          latencyMs: 0, creditsConsumed: 0, faqCount: 0, requestId: `AI-SEARCH-${Date.now()}`,
          modelOrWorkflow: "AI Search Indexing", result: "Successful", action: `Scope changed to ${newScope}; AI Search access update queued`
        }, ...prev]);
      }
    }
    const shouldUpdateSearch = kind === "doc"
      ? (findDocInTree(id)?.status === "Published" && findDocInTree(id)?.vectorIndexed !== false)
      : false;
    closeChangeScopeModal();
    showToast(shouldUpdateSearch ? "Scope changed. AI Search access is being updated." : "Content scope changed successfully.");
  };

  const requestScopeChange = () => {
    if (!changeScopeModal) return;
    const { currentScope, newScope } = changeScopeModal;
    if (!newScope || newScope === currentScope) return;
    if (isWiderScopeChange(currentScope, newScope)) {
      setChangeScopeWiderConfirm(true);
      return;
    }
    performScopeChange();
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

  const renderInlineMarkdown = (text) => {
    if (!text) return text;
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i} className="kb-md-strong">{part.slice(2, -2)}</strong>;
      }
      return <React.Fragment key={i}>{part}</React.Fragment>;
    });
  };

  const renderDocContent = (content) => {
    if (!content) return null;
    const lines = content.split("\n");
    const blocks = [];
    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim()) { i++; continue; }

      if (line.startsWith("### ")) {
        blocks.push({ type: "h3", text: line.replace(/^###\s+/, "") });
        i++; continue;
      }
      if (line.startsWith("#### ")) {
        blocks.push({ type: "label", text: line.replace(/^####\s+/, "") });
        i++; continue;
      }

      // numbered list
      if (/^\d+\.\s+/.test(line.trim())) {
        const items = [];
        while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
          items.push(lines[i].trim().replace(/^\d+\.\s+/, ""));
          i++;
        }
        blocks.push({ type: "ol", items });
        continue;
      }

      // bullet list (including FAQ Q/A lines)
      if (/^-\s+/.test(line.trim())) {
        const items = [];
        while (i < lines.length && /^(-\s+|\s{2,}-\s+)/.test(lines[i])) {
          items.push(lines[i].trim().replace(/^-\s+/, ""));
          i++;
        }
        blocks.push({ type: "ul", items });
        continue;
      }

      // normal paragraph
      blocks.push({ type: "p", text: line });
      i++;
    }

    return blocks.map((block, idx) => {
      if (block.type === "h3") return <h3 key={idx} className="doc-h3">{block.text}</h3>;
      if (block.type === "label") return <h4 key={idx} className="doc-h4">{block.text}</h4>;
      if (block.type === "p") return <p key={idx} className="doc-p">{renderInlineMarkdown(block.text)}</p>;
      if (block.type === "ol") {
        return (
          <ol key={idx} className="kb-doc-ol">
            {block.items.map((item, j) => {
              // split "Feature name: description" on first colon after bold
              const m = item.match(/^\*\*([^*]+)\*\*:\s*(.*)$/);
              if (m) {
                return (
                  <li key={j} className="kb-doc-li">
                    <span className="kb-doc-feature-name">{m[1]}:</span>{" "}
                    <span className="kb-doc-feature-desc">{renderInlineMarkdown(m[2])}</span>
                  </li>
                );
              }
              return <li key={j} className="kb-doc-li">{renderInlineMarkdown(item)}</li>;
            })}
          </ol>
        );
      }
      if (block.type === "ul") {
        return (
          <div key={idx} className="kb-doc-faq-block">
            {block.items.map((item, j) => {
              const q = item.match(/^\*\*Q:\s*(.*?)\*\*$/) || item.match(/^Q:\s*(.*)$/);
              const a = item.match(/^A:\s*(.*)$/);
              if (q) return <p key={j} className="kb-doc-faq-q">Q: {renderInlineMarkdown(q[1])}</p>;
              if (a) return <p key={j} className="kb-doc-faq-a">A: {renderInlineMarkdown(a[1])}</p>;
              return <p key={j} className="doc-p">{renderInlineMarkdown(item)}</p>;
            })}
          </div>
        );
      }
      return null;
    });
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
    const isDraftCtx = doc.status === "Draft" || (doc.status === "Published" && doc.hasDraftChanges);
    setEditTitle((doc.status === "Published" && doc.hasDraftChanges && doc.draftName) ? doc.draftName : (doc.name || "Course Management & Curriculum Setup"));
    setEditVectorIndexed((doc.status === "Published" && doc.hasDraftChanges && doc.draftVectorIndexed !== undefined) ? doc.draftVectorIndexed !== false : (doc.vectorIndexed !== false));
    // for draft context, this toggle is a post-publish preference; value is stored but not indexed until publish
    setIsEditing(true);
    setActiveMenuId(null);
  };

  const closeEditScreen = () => {
    setIsEditing(false);
  };

  const getUnapprovedFaqs = () => qaPairs.filter((p) => p.source === "ai" && (p.status === "ai_suggested" || p.status === "needs_approval"));

  const applyDraftSave = () => {
    const doc = findDocInTree(selectedDocId);
    if (doc) {
      if (doc.status === "Draft") {
        updateDocInTree(doc.id, (d) => ({
          ...d,
          name: editTitle || d.name,
          vectorIndexed: editVectorIndexed, // preference only; no indexing while draft
          updatedAt: formatUpdatedAt(new Date().toISOString()),
        }));
      } else if (doc.status === "Published") {
        updateDocInTree(doc.id, (d) => ({
          ...d,
          hasDraftChanges: true,
          draftName: editTitle || d.name,
          draftContent: editorRef.current ? editorRef.current.innerText.trim() : d.draftContent,
          draftVectorIndexed: editVectorIndexed,
          updatedAt: formatUpdatedAt(new Date().toISOString()),
        }));
      }
    }
  };

  const applyPublish = () => {
    const doc = findDocInTree(selectedDocId);
    const hasApprovedAi = qaPairs.some((p) => p.source === "ai" && p.status === "approved");
    if (doc) {
      if (doc.status === "Draft" || (doc.status === "Published" && doc.hasDraftChanges)) {
        const willIndex = editVectorIndexed !== false;
        updateDocInTree(doc.id, (d) => ({
          ...d,
          status: "Published",
          hasDraftChanges: false,
          name: editTitle || d.draftName || d.name,
          content: editorRef.current ? editorRef.current.innerText.trim() : (d.draftContent || d.content),
          vectorIndexed: willIndex,
          updatedAt: formatUpdatedAt(new Date().toISOString()),
          draftName: undefined, draftContent: undefined, draftScope: undefined, draftVectorIndexed: undefined,
        }));
        if (hasApprovedAi) {
          showToast("Approved FAQs saved and AI Search updated successfully.");
        } else if (willIndex) {
          showToast("Document published and added to AI Search.");
        } else {
          showToast("Document published successfully.");
        }
        return;
      }
      // normal published doc publish/update
      updateDocInTree(doc.id, (d) => ({
        ...d,
        name: editTitle || d.name,
        content: editorRef.current ? editorRef.current.innerText.trim() : d.content,
        vectorIndexed: editVectorIndexed,
        updatedAt: formatUpdatedAt(new Date().toISOString()),
      }));
    }
    showToast(hasApprovedAi ? "Approved FAQs saved and AI Search updated successfully." : "Content updated and published.");
  };

  const finalizeSaveDraft = () => {
    setQaPairs((prev) => prev.filter((p) => !(p.source === "ai" && (p.status === "ai_suggested" || p.status === "needs_approval"))));
    setPendingSaveAction(null);
    applyDraftSave();
    showToast("Draft saved.");
    setIsEditing(false);
  };

  const finalizePublish = () => {
    setQaPairs((prev) => prev.filter((p) => !(p.source === "ai" && (p.status === "ai_suggested" || p.status === "needs_approval"))));
    setPendingSaveAction(null);
    applyPublish();
    setIsEditing(false);
  };

  const handleSaveDraft = () => {
    const unapproved = getUnapprovedFaqs();
    if (unapproved.length > 0) { setPendingSaveAction("draft"); return; }
    applyDraftSave();
    showToast("Draft saved.");
    setIsEditing(false);
  };

  const handleUpdatePublish = () => {
    const unapproved = getUnapprovedFaqs();
    if (unapproved.length > 0) { setPendingSaveAction("publish"); return; }
    applyPublish();
    setIsEditing(false);
  };

  const addQaPair = () => {
    setQaPairs((prev) => [
      ...prev,
      { id: `qa-${Date.now()}`, question: "", answer: "", status: "manual", source: "manual" }
    ]);
  };

  const updateQaPair = (id, field, value) => {
    setQaPairs((prev) => prev.map((p) => {
      if (p.id !== id) return p;
      const next = { ...p, [field]: value };
      if ((p.status === "approved") && (field === "question" || field === "answer")) {
        next.status = "needs_approval";
      }
      return next;
    }));
  };

  const approveQaPair = (id) => {
    setQaPairs((prev) => prev.map((p) => p.id === id ? { ...p, status: "approved" } : p));
  };

  const undoApproveQaPair = (id) => {
    setQaPairs((prev) => prev.map((p) => p.id === id ? { ...p, status: "needs_approval" } : p));
  };

  const deleteQaPair = (id) => {
    setQaPairs((prev) => prev.filter((p) => p.id !== id));
  };

  const approveAllFaqs = () => {
    setQaPairs((prev) => prev.map((p) => (p.status === "ai_suggested" || p.status === "needs_approval") ? { ...p, status: "approved" } : p));
  };

  const deleteAllGeneratedFaqs = () => {
    setQaPairs((prev) => prev.filter((p) => p.source !== "ai"));
    setShowDeleteAllFaqConfirm(false);
    setEditDirty(true);
  };

  const reorderQaPairs = (fromId, toId) => {
    if (!fromId || !toId || fromId === toId) return;
    setQaPairs((prev) => {
      const fromIdx = prev.findIndex((p) => p.id === fromId);
      const toIdx = prev.findIndex((p) => p.id === toId);
      if (fromIdx < 0 || toIdx < 0) return prev;
      const next = [...prev];
      const [item] = next.splice(fromIdx, 1);
      next.splice(toIdx, 0, item);
      return next;
    });
    setEditDirty(true);
  };

  const moveQaPair = (id, direction) => {
    setQaPairs((prev) => {
      const idx = prev.findIndex((p) => p.id === id);
      if (idx < 0) return prev;
      let target = idx;
      if (direction === "up") target = idx - 1;
      if (direction === "down") target = idx + 1;
      if (direction === "top") target = 0;
      if (direction === "bottom") target = prev.length - 1;
      if (target < 0 || target >= prev.length || target === idx) return prev;
      const next = [...prev];
      const [item] = next.splice(idx, 1);
      next.splice(target, 0, item);
      return next;
    });
    setEditQaMenuId(null);
    setEditDirty(true);
  };

  const handleQaDragStart = (id) => setDraggingQaId(id);
  const handleQaDragOver = (e, id) => {
    e.preventDefault();
    if (id !== draggingQaId) setDragOverQaId(id);
  };
  const handleQaDrop = (e, id) => {
    e.preventDefault();
    reorderQaPairs(draggingQaId, id);
    setDraggingQaId(null);
    setDragOverQaId(null);
  };
  const handleQaDragEnd = () => {
    setDraggingQaId(null);
    setDragOverQaId(null);
  };
  const handleQaHandleKeyDown = (e, id) => {
    if (e.altKey && e.key === "ArrowUp") { e.preventDefault(); moveQaPair(id, "up"); }
    if (e.altKey && e.key === "ArrowDown") { e.preventDefault(); moveQaPair(id, "down"); }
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

  const makeGeneratedFaqs = (doc) => {
    const base = doc?.name || "this document";
    const stamp = Date.now();
    return [
      { id: `gqa-${stamp}-1`, question: `What is covered in ${base}?`, answer: `${base} explains how to structure and manage this topic, including key steps, settings and best practices for learners and admins.`, status: "ai_suggested", source: "ai" },
      { id: `gqa-${stamp}-2`, question: "How do students access course materials?", answer: "Students can log in to their student portal on web or mobile app, navigate to 'My Courses', and select the active course module.", status: "ai_suggested", source: "ai" },
      { id: `gqa-${stamp}-3`, question: "Can instructors release content on a schedule?", answer: "Yes. Drip content lets you release course sections based on an enrollment schedule or learner progress milestones.", status: "ai_suggested", source: "ai" },
      { id: `gqa-${stamp}-4`, question: "How are prerequisites and certifications handled?", answer: "Advanced modules can be locked until foundational assessments are passed, and certificates can be issued when completion requirements are met.", status: "ai_suggested", source: "ai" },
      { id: `gqa-${stamp}-5`, question: "Who can manage this content in Wayvida?", answer: "Institute owners and authorized instructors can create, organize and update this content based on their role permissions.", status: "ai_suggested", source: "ai" },
    ];
  };

  const handleGenerateFaqsRequest = (doc) => {
    setFaqGenTargetDoc(doc);
    setShowFaqGenConfirm(true);
  };

  const confirmGenerateFaqs = () => {
    const doc = faqGenTargetDoc || selectedDoc;
    setShowFaqGenConfirm(false);
    setFaqGenLoading(true);
    const startedAt = new Date();
    const perfStart = performance.now();
    setTimeout(() => {
      const completedAt = new Date();
      const durationMs = Math.max(1, Math.round(performance.now() - perfStart));
      const generated = makeGeneratedFaqs(doc);
      const creditsUsed = Math.max(1, Math.round((doc?.chunks || 3) * 2 + generated.length * 1.6));
      const requestId = `AI-FAQ-${completedAt.getFullYear()}${String(completedAt.getMonth() + 1).padStart(2, "0")}${String(completedAt.getDate()).padStart(2, "0")}-${String(completedAt.getHours()).padStart(2, "0")}${String(completedAt.getMinutes()).padStart(2, "0")}${String(completedAt.getSeconds()).padStart(2, "0")}`;
      const meta = {
        userId: "usr-sajan-kumar",
        userName: doc?.author || "Sajan Kumar",
        documentId: doc?.id || "unknown",
        documentVersion: (doc?.versions?.[0]?.version || "v1.0").replace(" (Current)", ""),
        generatedAt: completedAt.toISOString(),
        generatedAtDisplay: formatUpdatedAt(completedAt.toISOString()),
        startTime: startedAt.toISOString(),
        completionTime: completedAt.toISOString(),
        durationMs,
        creditsUsed,
        faqCount: generated.length,
        requestId,
        model: "Wayvida AI FAQ Generator (RAG v1)",
        result: "Successful"
      };
      setFaqAuditLog((prev) => [
        {
          userId: meta.userId,
          userName: meta.userName,
          documentId: meta.documentId,
          documentVersion: meta.documentVersion,
          timestamp: meta.generatedAt,
          startTime: meta.startTime,
          completionTime: meta.completionTime,
          latencyMs: meta.durationMs,
          creditsConsumed: meta.creditsUsed,
          faqCount: meta.faqCount,
          requestId: meta.requestId,
          modelOrWorkflow: meta.model,
          result: meta.result
        },
        ...prev
      ]);
      if (doc) {
        setSelectedDocId(doc.id);
        setEditTitle((doc.status === "Published" && doc.hasDraftChanges && doc.draftName) ? doc.draftName : (doc.name || "Course Management & Curriculum Setup"));
        setEditVectorIndexed((doc.status === "Published" && doc.hasDraftChanges && doc.draftVectorIndexed !== undefined) ? doc.draftVectorIndexed !== false : (doc.vectorIndexed !== false));
      }
      setFaqGenerationMeta(meta);
      setShowFaqGenDetails(false);
      setIsEditing(true);
      setIsAdding(false);
      setQaPairs(generated);
      setFaqGenLoading(false);
      setFaqGenHighlight(true);
      setEditDirty(true);
      setTimeout(() => {
        if (qaSectionRef.current) qaSectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 120);
      setTimeout(() => setFaqGenHighlight(false), 1800);
    }, 1400);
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
          showToast("Content published and AI Search updated.");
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
                          <span className="folder-name kb-tree-name-trunc" title={item.name} tabIndex={0}>{item.name}</span>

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
                                <div className="popover-item" onClick={(e) => { openChangeScopeModal(item, e.currentTarget); }}>
                                  <span>Change Scope</span>
                                </div>

                                <div className="popover-item toggle-row" onClick={(e) => toggleVectorIndexing(item.id, e)} title="Allow the AI chatbot to find and use this content when answering questions.">
                                  <span>Include in AI Search</span>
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
                                  <span className="doc-name kb-tree-name-trunc" title={child.name} tabIndex={0}>{child.name}</span>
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
                                        <div className="popover-item" onClick={(e) => { e.stopPropagation(); setActiveMenuId(null); handleGenerateFaqsRequest(child); }}>
                                          <span>Generate FAQs with AI</span>
                                        </div>
                                        <div className="popover-item" onClick={(e) => handleOpenVersionHistory(child, e)}>
                                          <span>Version History</span>
                                        </div>

                                        <div className="popover-divider" />

                                        <div className="popover-item" onClick={(e) => togglePublishStatus(child.id, e)}>
                                          <span>{child.status === "Published" ? "Un-Publish" : "Publish Document"}</span>
                                        </div>
                                        <div className="popover-item" onClick={(e) => { openChangeScopeModal(child, e.currentTarget); }}>
                                          <span>Change Scope</span>
                                        </div>

                                        <div
                                          className={`popover-item toggle-row ${child.status === "Draft" ? "is-disabled" : ""}`}
                                          onClick={(e) => { if (child.status === "Draft") { e.stopPropagation(); return; } toggleVectorIndexing(child.id, e); }}
                                          title={child.status === "Draft" ? "Drafts cannot be used by AI Search. Open Edit Content to configure whether this document should be included after publishing." : "Allow the AI chatbot to find and use this content when answering questions."}
                                          aria-disabled={child.status === "Draft" ? "true" : undefined}
                                        >
                                          <span>Include in AI Search</span>
                                          <div className={`wayvida-toggle-switch ${child.vectorIndexed !== false ? 'on' : ''} ${child.status === "Draft" ? "disabled" : ""}`}>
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
                        <span className="doc-name kb-tree-name-trunc" title={item.name} tabIndex={0}>{item.name}</span>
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
                              <div className="popover-item" onClick={(e) => { e.stopPropagation(); setActiveMenuId(null); handleGenerateFaqsRequest(item); }}>
                                <span>Generate FAQs with AI</span>
                              </div>
                              <div className="popover-item" onClick={(e) => handleOpenVersionHistory(item, e)}>
                                <span>Version History</span>
                              </div>

                              <div className="popover-divider" />

                              <div className="popover-item" onClick={(e) => togglePublishStatus(item.id, e)}>
                                <span>{item.status === "Published" ? "Un-Publish" : "Publish Document"}</span>
                              </div>
                              <div className="popover-item" onClick={(e) => { openChangeScopeModal(item, e.currentTarget); }}>
                                <span>Change Scope</span>
                              </div>

                              <div
                                className={`popover-item toggle-row ${item.status === "Draft" ? "is-disabled" : ""}`}
                                onClick={(e) => { if (item.status === "Draft") { e.stopPropagation(); return; } toggleVectorIndexing(item.id, e); }}
                                title={item.status === "Draft" ? "Drafts cannot be used by AI Search. Open Edit Content to configure whether this document should be included after publishing." : "Allow the AI chatbot to find and use this content when answering questions."}
                                aria-disabled={item.status === "Draft" ? "true" : undefined}
                              >
                                <span>Include in AI Search</span>
                                <div className={`wayvida-toggle-switch ${item.vectorIndexed !== false ? 'on' : ''} ${item.status === "Draft" ? "disabled" : ""}`}>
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
                              ? "Publishing content and updating AI Search..."
                              : "Content published. AI Search updated."}
                          </span>
                        </div>
                        {addIndexingState === "indexing" && <span className="kb-add-indexing-meta">Updating AI Search…</span>}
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
                          <span className="kb-add-type-desc">Add questions and answers the AI chatbot can use when responding.</span>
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
                          <div className="kb-editor-field kb-add-toggle-field" title="Allow the AI chatbot to find and use this content when answering questions.">
                            <span className="kb-editor-field-label">Include in AI Search</span>
                            <div className="kb-add-inline-toggle">
                              <button
                                type="button"
                                className={`kb-editor-toggle ${addVectorIndexed ? "on" : ""}`}
                                onClick={() => {
                                  if (addVectorIndexed) { setRemoveFromAiSearchConfirm({ source: "add" }); return; }
                                  setAddVectorIndexed(true);
                                  markAddDirty();
                                }}
                                aria-pressed={addVectorIndexed}
                                aria-label="Include in AI Search"
                              >
                                <span className="kb-editor-toggle-handle" />
                              </button>
                              <span className={`kb-editor-toggle-text ${addVectorIndexed ? "on" : ""}`}>
                                {addVectorIndexed ? "Included" : "Not included"}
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
                          <div className="kb-editor-field kb-add-toggle-field" title="Allow the AI chatbot to find and use this content when answering questions.">
                            <span className="kb-editor-field-label">Include in AI Search</span>
                            <div className="kb-add-inline-toggle">
                              <button
                                type="button"
                                className={`kb-editor-toggle ${addVectorIndexed ? "on" : ""}`}
                                onClick={() => {
                                  if (addVectorIndexed) { setRemoveFromAiSearchConfirm({ source: "add" }); return; }
                                  setAddVectorIndexed(true);
                                  markAddDirty();
                                }}
                                aria-pressed={addVectorIndexed}
                                aria-label="Include in AI Search"
                              >
                                <span className="kb-editor-toggle-handle" />
                              </button>
                              <span className={`kb-editor-toggle-text ${addVectorIndexed ? "on" : ""}`}>
                                {addVectorIndexed ? "Included" : "Not included"}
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
                      <div className="kb-editor-meta-item kb-editor-toggle-item kb-editor-toggle-item-stack" title="Allow the AI chatbot to find and use this content when answering questions.">
                        <div className="kb-editor-toggle-topline">
                          <span className="kb-editor-meta-label">
                            {(() => { const d = findDocInTree(selectedDocId); return (d?.status === "Draft" || (d?.status === "Published" && d?.hasDraftChanges)) ? "Include in AI Search after publishing" : "Include in AI Search"; })()}
                          </span>
                          <button
                            type="button"
                            className={`kb-editor-toggle ${editVectorIndexed ? "on" : ""}`}
                            onClick={() => {
                              const d = findDocInTree(selectedDocId);
                              const isDraftCtx = d?.status === "Draft" || (d?.status === "Published" && d?.hasDraftChanges);
                              if (editVectorIndexed) {
                                if (isDraftCtx) { setEditVectorIndexed(false); setEditDirty(true); return; }
                                setRemoveFromAiSearchConfirm({ source: "edit" }); return;
                              }
                              setEditVectorIndexed(true);
                              setEditDirty(true);
                            }}
                            aria-pressed={editVectorIndexed}
                            aria-label="Include in AI Search"
                          >
                            <span className="kb-editor-toggle-handle" />
                          </button>
                          <span className={`kb-editor-toggle-text ${editVectorIndexed ? "on" : ""}`}>
                            {editVectorIndexed ? "Included" : "Not included"}
                          </span>
                        </div>
                        {(() => { const d = findDocInTree(selectedDocId); return (d?.status === "Draft" || (d?.status === "Published" && d?.hasDraftChanges)) ? <span className="kb-editor-toggle-helper">This document will not be available to the chatbot until it is published.</span> : null; })()}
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

                    <div className={`kb-editor-qa-section ${faqGenHighlight ? "is-highlighted" : ""}`} ref={qaSectionRef}>
                      <div className="kb-editor-qa-header kb-editor-qa-header-row">
                        <div className="kb-editor-qa-header-left">
                          <h4 className="kb-editor-qa-title">AI BOT RETRIEVAL Q&amp;A</h4>
                          <span className="kb-editor-qa-subtitle">
                            {faqGenerationMeta
                              ? `${faqGenerationMeta.faqCount} FAQs generated from this document`
                              : "Help the AI chatbot find precise answers from this content."}
                          </span>
                        </div>
                        <div className="kb-editor-qa-header-actions">
                          {qaPairs.some((p) => p.source === "ai") && !qaPairs.filter((p) => p.source === "ai").every((p) => p.status === "approved") && (
                            <button type="button" className="kb-qa-secondary-action" onClick={approveAllFaqs}>
                              Approve all
                            </button>
                          )}
                          {qaPairs.some((p) => p.source === "ai") && (
                            <button type="button" className="kb-qa-secondary-action danger" onClick={() => setShowDeleteAllFaqConfirm(true)}>
                              Delete all generated
                            </button>
                          )}
                          <button type="button" className="kb-editor-add-qa-btn kb-editor-add-qa-btn-inline" onClick={addQaPair}>
                            <FiPlus size={14} />
                            <span>Add Q&amp;A Pair</span>
                          </button>
                        </div>
                      </div>

                      {faqGenerationMeta && (
                        <div className="kb-qa-gen-meta">
                          <div className="kb-qa-gen-summary-row">
                            <div className="kb-qa-gen-summary">
                              <span>{faqGenerationMeta.faqCount} FAQs generated</span>
                              <span className="kb-qa-gen-dot" aria-hidden="true">•</span>
                              <span>Generated in {(faqGenerationMeta.durationMs / 1000).toFixed(1)}s</span>
                              <span className="kb-qa-gen-dot" aria-hidden="true">•</span>
                              <span>{faqGenerationMeta.creditsUsed} AI credits used</span>
                              <span className="kb-qa-gen-info-wrap">
                                <FiInfo size={13} className="kb-qa-gen-info-icon" aria-hidden="true" />
                                <span className="kb-qa-gen-tooltip" role="tooltip">AI credits are calculated from the resources used to analyse the document and generate these FAQs.</span>
                              </span>
                            </div>
                            <button type="button" className="kb-qa-gen-details-toggle" onClick={() => setShowFaqGenDetails((v) => !v)}>
                              {showFaqGenDetails ? "Hide generation details" : "View generation details"}
                            </button>
                          </div>

                          {showFaqGenDetails && (
                            <div className="kb-qa-gen-details-panel">
                              <div className="kb-qa-gen-detail"><span className="kb-qa-gen-detail-label">Generated by</span><span className="kb-qa-gen-detail-value">{faqGenerationMeta.userName || "Not available"}</span></div>
                              <div className="kb-qa-gen-detail"><span className="kb-qa-gen-detail-label">Generated on</span><span className="kb-qa-gen-detail-value">{faqGenerationMeta.generatedAtDisplay || "Not available"}</span></div>
                              <div className="kb-qa-gen-detail"><span className="kb-qa-gen-detail-label">Duration</span><span className="kb-qa-gen-detail-value">{(faqGenerationMeta.durationMs / 1000).toFixed(2)} seconds</span></div>
                              <div className="kb-qa-gen-detail"><span className="kb-qa-gen-detail-label">AI credits</span><span className="kb-qa-gen-detail-value">{faqGenerationMeta.creditsUsed ?? "Not available"}</span></div>
                              <div className="kb-qa-gen-detail"><span className="kb-qa-gen-detail-label">FAQs generated</span><span className="kb-qa-gen-detail-value">{faqGenerationMeta.faqCount ?? "Not available"}</span></div>
                              <div className="kb-qa-gen-detail"><span className="kb-qa-gen-detail-label">Source version</span><span className="kb-qa-gen-detail-value">{faqGenerationMeta.documentVersion || "Not available"}</span></div>
                              <div className="kb-qa-gen-detail"><span className="kb-qa-gen-detail-label">Request ID</span><span className="kb-qa-gen-detail-value">{faqGenerationMeta.requestId || "Not available"}</span></div>
                              <div className="kb-qa-gen-detail"><span className="kb-qa-gen-detail-label">AI model / workflow</span><span className="kb-qa-gen-detail-value">{faqGenerationMeta.model || "Not available"}</span></div>
                            </div>
                          )}
                        </div>
                      )}

                      <div className="kb-editor-qa-list">
                        {qaPairs.map((pair, index) => {
                          const isAi = pair.source === "ai";
                          const status = pair.status || "manual";
                          const isFirst = index === 0;
                          const isLast = index === qaPairs.length - 1;
                          const isDragging = draggingQaId === pair.id;
                          const isDragOver = dragOverQaId === pair.id && draggingQaId && draggingQaId !== pair.id;
                          return (
                            <div
                              key={pair.id}
                              className={`kb-editor-qa-card ${isDragging ? "is-dragging" : ""} ${isDragOver ? "is-drag-over" : ""}`}
                              onDragOver={(e) => handleQaDragOver(e, pair.id)}
                              onDrop={(e) => handleQaDrop(e, pair.id)}
                            >
                              <div className="kb-editor-qa-card-top">
                                <div className="kb-editor-qa-card-top-left">
                                  <button
                                    type="button"
                                    className="kb-qa-drag-handle"
                                    title="Drag to reorder"
                                    aria-label={`Drag to reorder Q&A ${index + 1}`}
                                    draggable
                                    onDragStart={() => handleQaDragStart(pair.id)}
                                    onDragEnd={handleQaDragEnd}
                                    onKeyDown={(e) => handleQaHandleKeyDown(e, pair.id)}
                                  >
                                    <span className="kb-qa-drag-dots" aria-hidden="true">
                                      <span></span><span></span><span></span><span></span><span></span><span></span>
                                    </span>
                                  </button>
                                  <span className="kb-editor-qa-index">Q&amp;A {index + 1}</span>
                                  {isAi && status === "ai_suggested" && (
                                    <span className="kb-qa-status-pill ai-suggested">AI Suggested</span>
                                  )}
                                  {status === "approved" && (
                                    <span className="kb-qa-status-pill approved"><FiCheck size={11} /> Approved</span>
                                  )}
                                  {status === "needs_approval" && (
                                    <span className="kb-qa-status-pill needs-approval">Needs approval</span>
                                  )}
                                </div>
                                <div className="kb-editor-qa-card-top-right">
                                  {(status === "ai_suggested" || status === "needs_approval") && (
                                    <button type="button" className="kb-qa-approve-btn" onClick={() => approveQaPair(pair.id)}>
                                      Approve
                                    </button>
                                  )}
                                  {status === "approved" && (
                                    <button type="button" className="kb-qa-undo-btn" onClick={() => undoApproveQaPair(pair.id)}>
                                      Undo approval
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    className="kb-qa-delete-btn"
                                    aria-label="Delete Q&A"
                                    title="Delete"
                                    onClick={() => deleteQaPair(pair.id)}
                                  >
                                    <FiTrash2 size={14} />
                                  </button>
                                  <div className="kb-add-qa-menu-wrap" ref={editQaMenuId === pair.id ? editQaMenuRef : null}>
                                    <button
                                      type="button"
                                      className={`kb-editor-qa-more-btn ${editQaMenuId === pair.id ? "active" : ""}`}
                                      aria-label="More actions"
                                      title="More actions"
                                      aria-haspopup="menu"
                                      aria-expanded={editQaMenuId === pair.id}
                                      onClick={(e) => { e.stopPropagation(); setEditQaMenuId(editQaMenuId === pair.id ? null : pair.id); }}
                                    >
                                      <FiMoreVertical size={15} />
                                    </button>
                                    {editQaMenuId === pair.id && (
                                      <div className="kb-add-qa-menu" role="menu">
                                        <button type="button" className="kb-add-qa-menu-item" role="menuitem" disabled={isFirst} onClick={() => moveQaPair(pair.id, "up")}>Move up</button>
                                        <button type="button" className="kb-add-qa-menu-item" role="menuitem" disabled={isLast} onClick={() => moveQaPair(pair.id, "down")}>Move down</button>
                                        <button type="button" className="kb-add-qa-menu-item" role="menuitem" disabled={isFirst} onClick={() => moveQaPair(pair.id, "top")}>Move to top</button>
                                        <button type="button" className="kb-add-qa-menu-item" role="menuitem" disabled={isLast} onClick={() => moveQaPair(pair.id, "bottom")}>Move to bottom</button>
                                      </div>
                                    )}
                                  </div>
                                </div>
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
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="kb-pane-header">
                    <span>Preview</span>
                    {selectedDoc && (
                      <div className="kb-preview-top-actions">
                        <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={() => handleOpenVersionHistory(selectedDoc, { stopPropagation: () => {} })}>
                          <FiClock size={16} /> Version History
                        </button>
                        <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={() => openEditScreen(selectedDoc)}>
                          <FiEdit2 size={16} /> Edit
                        </button>
                        <button
                          type="button"
                          className="kb-editor-btn kb-editor-btn-save-draft"
                          onClick={() => { setCopiedFaq(true); setTimeout(() => setCopiedFaq(false), 2000); }}
                        >
                          <FiZap size={16} /> Test with AI
                        </button>
                        {selectedDoc.status === "Draft" && (
                          <button type="button" className="kb-editor-btn kb-editor-btn-publish" onClick={() => publishDoc(selectedDoc)}>
                            Publish
                          </button>
                        )}
                        {(selectedDoc.status === "Draft" || selectedDoc.hasDraftChanges) && (
                          <div className="kb-preview-more-wrap" ref={previewMenuRef}>
                            <button
                              type="button"
                              className={`kb-editor-btn kb-editor-btn-cancel kb-editor-icon-btn ${previewMenuOpen ? "is-active" : ""}`}
                              aria-label="More actions"
                              aria-haspopup="menu"
                              aria-expanded={previewMenuOpen}
                              onClick={() => setPreviewMenuOpen((v) => !v)}
                            >
                              <FiMoreVertical size={16} />
                            </button>
                            {previewMenuOpen && (
                              <div className="kb-preview-more-menu" role="menu">
                                <button type="button" className="kb-preview-more-item" onClick={() => { setMoveDocModal({ docId: selectedDoc.id, folderName: selectedDoc.category || getDefaultFolderForSelection() }); setPreviewMenuOpen(false); }}>Move to another folder</button>
                                <button type="button" className="kb-preview-more-item" onClick={(e) => { openChangeScopeModal(selectedDoc, e.currentTarget); }}>Change scope</button>
                                <button type="button" className="kb-preview-more-item" onClick={() => duplicateDoc(selectedDoc)}>Duplicate</button>
                                {selectedDoc.hasDraftChanges && selectedDoc.status === "Published" && (
                                  <button type="button" className="kb-preview-more-item danger" onClick={() => { setDiscardDraftChangesConfirmDoc(selectedDoc); setPreviewMenuOpen(false); }}>Discard draft changes</button>
                                )}
                                {selectedDoc.status === "Draft" && (
                                  <button type="button" className="kb-preview-more-item danger" onClick={() => { setDeleteDraftConfirmDoc(selectedDoc); setPreviewMenuOpen(false); }}>Delete draft</button>
                                )}
                              </div>
                            )}
                          </div>
                        )}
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
                            {selectedDoc.hasDraftChanges && selectedDoc.status === "Published" ? "Published · Draft changes" : selectedDoc.status}
                          </span>
                          <span className="scope-badge">
                            {selectedDoc.scope}
                          </span>
                          {selectedDoc.status === "Draft" ? (
                            selectedDoc.vectorIndexed !== false ? (
                              <span className="vector-badge muted">
                                <FiLayers size={12} /> Will be available in AI Search after publishing
                              </span>
                            ) : null
                          ) : selectedDoc.status === "Archived" ? null : (
                            selectedDoc.vectorIndexed !== false ? (
                              <span className="vector-badge">
                                <FiLayers size={12} /> Available in AI Search ({selectedDoc.chunks} sections)
                              </span>
                            ) : null
                          )}
                        </div>
                        <div className="kb-doc-meta-strip kb-doc-meta-strip-compact">
                          <div className="kb-meta-updated-inline">
                            <FiUser size={14} className="kb-meta-user-icon" />
                            <span className="kb-meta-author">Updated by {selectedDoc.author || "—"}</span>
                            {(selectedDoc.updatedAt || selectedDoc.updated_at) && (
                              <>
                                <span className="kb-meta-sep" aria-hidden="true">·</span>
                                <span className="kb-meta-time">{formatUpdatedAt(selectedDoc.updatedAt || selectedDoc.updated_at)}</span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* RENDERED DOCUMENT TEXT */}
                      <div className="kb-doc-body-preview">
                        {renderDocContent(selectedDoc.content)}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* GENERATE FAQS CONFIRMATION */}
      {showFaqGenConfirm && (
        <div className="kb-modal-overlay" onClick={() => setShowFaqGenConfirm(false)}>
          <div className="kb-modal-card kb-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="kb-modal-header">
              <div className="kb-modal-title">
                <span>Generate FAQs with AI?</span>
              </div>
              <button className="kb-modal-close" onClick={() => setShowFaqGenConfirm(false)} aria-label="Close">
                <FiX size={16} />
              </button>
            </div>
            <div className="kb-modal-body">
              <p className="kb-confirm-text">AI will analyse this document and create editable question-and-answer suggestions.</p>
              <div className="kb-confirm-actions">
                <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={() => setShowFaqGenConfirm(false)}>Cancel</button>
                <button type="button" className="kb-editor-btn kb-editor-btn-save-draft" onClick={confirmGenerateFaqs}>Generate FAQs</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* GENERATE FAQS LOADING */}
      {faqGenLoading && (
        <div className="kb-modal-overlay">
          <div className="kb-modal-card kb-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="kb-modal-body kb-faq-loading-body">
              <span className="kb-add-indexing-spinner" aria-hidden="true" />
              <div>
                <p className="kb-faq-loading-title">Generating FAQs</p>
                <p className="kb-confirm-text">Analysing content and generating FAQs…</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DELETE ALL GENERATED FAQS CONFIRMATION */}
      {showDeleteAllFaqConfirm && (
        <div className="kb-modal-overlay" onClick={() => setShowDeleteAllFaqConfirm(false)}>
          <div className="kb-modal-card kb-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="kb-modal-header">
              <div className="kb-modal-title">
                <span>Delete all generated FAQs?</span>
              </div>
              <button className="kb-modal-close" onClick={() => setShowDeleteAllFaqConfirm(false)} aria-label="Close">
                <FiX size={16} />
              </button>
            </div>
            <div className="kb-modal-body">
              <p className="kb-confirm-text">This will remove all AI-generated FAQ suggestions from this unsaved list.</p>
              <div className="kb-confirm-actions">
                <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={() => setShowDeleteAllFaqConfirm(false)}>Cancel</button>
                <button type="button" className="kb-confirm-discard-btn" onClick={deleteAllGeneratedFaqs}>Delete all generated</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* UNAPPROVED FAQS SAVE WARNING */}
      {pendingSaveAction && (
        <div className="kb-modal-overlay" onClick={() => setPendingSaveAction(null)}>
          <div className="kb-modal-card kb-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="kb-modal-header">
              <div className="kb-modal-title">
                <span>Unapproved FAQs</span>
              </div>
              <button className="kb-modal-close" onClick={() => setPendingSaveAction(null)} aria-label="Close">
                <FiX size={16} />
              </button>
            </div>
            <div className="kb-modal-body">
              <p className="kb-confirm-text">Only approved FAQs will be saved. Unapproved suggestions will be discarded.</p>
              <div className="kb-confirm-actions">
                <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={() => setPendingSaveAction(null)}>Go back</button>
                <button type="button" className="kb-editor-btn kb-editor-btn-save-draft" onClick={pendingSaveAction === "publish" ? finalizePublish : finalizeSaveDraft}>
                  {pendingSaveAction === "publish" ? "Continue & Publish" : "Continue & Save draft"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* REMOVE FROM AI SEARCH CONFIRMATION */}
      {removeFromAiSearchConfirm && (
        <div className="kb-modal-overlay" onClick={() => setRemoveFromAiSearchConfirm(null)}>
          <div className="kb-modal-card kb-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="kb-modal-header">
              <div className="kb-modal-title">
                <span>Remove from AI Search?</span>
              </div>
              <button className="kb-modal-close" onClick={() => setRemoveFromAiSearchConfirm(null)} aria-label="Close">
                <FiX size={16} />
              </button>
            </div>
            <div className="kb-modal-body">
              <p className="kb-confirm-text">The content will remain in the Knowledge Base, but the AI chatbot will no longer use it when answering questions.</p>
              <div className="kb-confirm-actions">
                <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={() => setRemoveFromAiSearchConfirm(null)}>Cancel</button>
                <button type="button" className="kb-confirm-discard-btn" onClick={confirmRemoveFromAiSearch}>Remove from AI Search</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DELETE DRAFT CONFIRMATION */}
      {deleteDraftConfirmDoc && (
        <div className="kb-modal-overlay" onClick={() => setDeleteDraftConfirmDoc(null)}>
          <div className="kb-modal-card kb-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="kb-modal-header">
              <div className="kb-modal-title">
                <span>Delete this draft?</span>
              </div>
              <button className="kb-modal-close" onClick={() => setDeleteDraftConfirmDoc(null)} aria-label="Close">
                <FiX size={16} />
              </button>
            </div>
            <div className="kb-modal-body">
              <p className="kb-confirm-text">"{deleteDraftConfirmDoc.name}" will be permanently deleted. This action cannot be undone.</p>
              <div className="kb-confirm-actions">
                <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={() => setDeleteDraftConfirmDoc(null)}>Cancel</button>
                <button type="button" className="kb-confirm-discard-btn" onClick={confirmDeleteDraft}>Delete draft</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DISCARD DRAFT CHANGES CONFIRMATION */}
      {discardDraftChangesConfirmDoc && (
        <div className="kb-modal-overlay" onClick={() => setDiscardDraftChangesConfirmDoc(null)}>
          <div className="kb-modal-card kb-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="kb-modal-header">
              <div className="kb-modal-title">
                <span>Discard draft changes?</span>
              </div>
              <button className="kb-modal-close" onClick={() => setDiscardDraftChangesConfirmDoc(null)} aria-label="Close">
                <FiX size={16} />
              </button>
            </div>
            <div className="kb-modal-body">
              <p className="kb-confirm-text">Unpublished changes to "{discardDraftChangesConfirmDoc.name}" will be discarded. The current published version will remain live.</p>
              <div className="kb-confirm-actions">
                <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={() => setDiscardDraftChangesConfirmDoc(null)}>Keep editing</button>
                <button type="button" className="kb-confirm-discard-btn" onClick={confirmDiscardDraftChanges}>Discard draft changes</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MOVE TO ANOTHER FOLDER */}
      {moveDocModal && (
        <div className="kb-modal-overlay" onClick={() => setMoveDocModal(null)}>
          <div className="kb-modal-card kb-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="kb-modal-header">
              <div className="kb-modal-title">
                <span>Move to another folder</span>
              </div>
              <button className="kb-modal-close" onClick={() => setMoveDocModal(null)} aria-label="Close">
                <FiX size={16} />
              </button>
            </div>
            <div className="kb-modal-body">
              <label className="kb-move-label" htmlFor="kb-move-folder">Folder</label>
              <select
                id="kb-move-folder"
                className="kb-editor-select kb-move-select"
                value={moveDocModal.folderName}
                onChange={(e) => setMoveDocModal((prev) => ({ ...prev, folderName: e.target.value }))}
              >
                {getFolderOptions().map((name) => (
                  <option key={name} value={name}>{name}</option>
                ))}
              </select>
              <div className="kb-confirm-actions">
                <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={() => setMoveDocModal(null)}>Cancel</button>
                <button type="button" className="kb-editor-btn kb-editor-btn-save-draft" onClick={moveDocToFolder}>Move</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CHANGE SCOPE */}
      {changeScopeModal && (
        <div className="kb-modal-overlay" onClick={closeChangeScopeModal}>
          <div
            className="kb-modal-card kb-scope-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={changeScopeModal.kind === "folder" ? "Change Folder Scope" : "Change Scope"}
            onKeyDown={(e) => {
              if (e.key === "Escape") { e.stopPropagation(); closeChangeScopeModal(); }
              if (e.key === "Tab") {
                const focusables = e.currentTarget.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
                const list = Array.from(focusables).filter((el) => !el.disabled && el.offsetParent !== null);
                if (list.length === 0) return;
                const first = list[0];
                const last = list[list.length - 1];
                if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
                else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
              }
            }}
          >
            <div className="kb-modal-header">
              <div className="kb-modal-title">
                <span>{changeScopeModal.kind === "folder" ? "Change Folder Scope" : "Change Scope"}</span>
              </div>
              <button className="kb-modal-close" onClick={closeChangeScopeModal} aria-label="Close" autoFocus>
                <FiX size={16} />
              </button>
            </div>
            <div className="kb-modal-body kb-scope-modal-body">
              <p className="kb-scope-supporting">Control who can access this content and whether it can be used in their AI Search results.</p>

              <div className="kb-scope-selected">
                <div className="kb-scope-selected-icon">
                  {changeScopeModal.kind === "folder" ? <FiFolder size={16} /> : <FiFileText size={16} />}
                </div>
                <div className="kb-scope-selected-main">
                  <div className="kb-scope-selected-name">{changeScopeModal.name}</div>
                  <div className="kb-scope-selected-meta">
                    {changeScopeModal.kind === "doc" && (
                      <span className={`kb-scope-status-dot ${String(changeScopeModal.status || "draft").toLowerCase()}`} aria-hidden="true" />
                    )}
                    {changeScopeModal.kind === "doc" && <span className="kb-scope-status-text">{changeScopeModal.status}</span>}
                    <span className="kb-scope-current">Current scope: <strong>{changeScopeModal.currentScope}</strong></span>
                  </div>
                </div>
              </div>

              <div className="kb-scope-field">
                <label className="kb-scope-label" htmlFor="kb-change-scope">New scope</label>
                <div className="kb-scope-options">
                  {getSupportedScopes().map((opt) => (
                    <label key={opt.value} className={`kb-scope-option ${changeScopeModal.newScope === opt.value ? "selected" : ""}`}>
                      <input
                        type="radio"
                        name="kb-scope-choice"
                        value={opt.value}
                        checked={changeScopeModal.newScope === opt.value}
                        onChange={() => setChangeScopeModal((prev) => ({ ...prev, newScope: opt.value }))}
                      />
                      <span className="kb-scope-option-radio" aria-hidden="true" />
                      <span className="kb-scope-option-text">
                        <span className="kb-scope-option-title">{opt.value}</span>
                        <span className="kb-scope-option-desc">{opt.description}</span>
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {changeScopeModal.kind === "folder" && (
                <div className="kb-scope-folder-apply">
                  <label className="kb-scope-checkbox-label">
                    <input
                      type="checkbox"
                      checked={!!changeScopeModal.applyToChildren}
                      onChange={(e) => setChangeScopeModal((prev) => ({ ...prev, applyToChildren: e.target.checked }))}
                    />
                    <span>Apply this scope to all subfolders and documents</span>
                  </label>
                  <p className="kb-scope-helper">Existing content with a different scope will also be updated.</p>
                  {changeScopeModal.applyToChildren && (
                    <p className="kb-scope-affected">This change will affect {changeScopeModal.affectedDocs} documents and {changeScopeModal.affectedFolders} subfolders.</p>
                  )}
                </div>
              )}

              <div className="kb-scope-impact">
                <p className="kb-scope-impact-text">Changing the scope controls who can view this content and which users can receive it through AI Search.</p>
                {changeScopeModal.kind === "doc" && changeScopeModal.status === "Published" && changeScopeModal.vectorIndexed && (
                  <p className="kb-scope-impact-note">AI Search access will be updated to match the new scope. Re-indexing may take a few moments.</p>
                )}
                {changeScopeModal.kind === "doc" && changeScopeModal.status === "Draft" && (
                  <p className="kb-scope-impact-note">This scope will take effect when the document is published.</p>
                )}
                {changeScopeModal.kind === "folder" && changeScopeModal.applyToChildren && (
                  <p className="kb-scope-impact-note">AI Search access for included published content will be updated to match the new scope.</p>
                )}
              </div>

              <div className="kb-confirm-actions kb-scope-actions">
                <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={closeChangeScopeModal}>Cancel</button>
                <button
                  type="button"
                  className="kb-editor-btn kb-editor-btn-publish"
                  onClick={requestScopeChange}
                  disabled={!changeScopeModal.newScope || changeScopeModal.newScope === changeScopeModal.currentScope}
                >
                  Change scope
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* WIDER SCOPE CONFIRMATION */}
      {changeScopeWiderConfirm && changeScopeModal && (
        <div className="kb-modal-overlay" onClick={() => setChangeScopeWiderConfirm(false)}>
          <div className="kb-modal-card kb-confirm-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Confirm scope change">
            <div className="kb-modal-header">
              <div className="kb-modal-title">
                <span>Make this content available to a wider audience?</span>
              </div>
              <button className="kb-modal-close" onClick={() => setChangeScopeWiderConfirm(false)} aria-label="Close">
                <FiX size={16} />
              </button>
            </div>
            <div className="kb-modal-body">
              <p className="kb-confirm-text">Users within the selected scope may be able to view this content or receive it through AI Search.</p>
              <div className="kb-confirm-actions">
                <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={() => setChangeScopeWiderConfirm(false)}>Go back</button>
                <button type="button" className="kb-editor-btn kb-editor-btn-publish" onClick={() => { setChangeScopeWiderConfirm(false); performScopeChange(); }}>Confirm change</button>
              </div>
            </div>
          </div>
        </div>
      )}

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
