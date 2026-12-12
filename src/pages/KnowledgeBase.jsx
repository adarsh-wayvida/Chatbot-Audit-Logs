import React, { useState, useRef, useEffect } from "react";
import { 
  FiChevronDown, FiGrid, FiList, FiPlus, FiBookOpen, 
  FiFolder, FiFileText, FiChevronRight, FiEdit2, FiFolderPlus, 
  FiSearch, FiZap, FiCheckCircle, FiHelpCircle, FiCopy, 
  FiCheck, FiClock, FiLayers, FiTag, FiSend, FiX,
  FiMoreVertical, FiHelpCircle as FiFaq, FiGlobe, FiRotateCcw,
  FiCheckSquare, FiSquare, FiTrash2, FiSliders, FiBookmark, FiUser,
  FiBold, FiItalic, FiUnderline, FiList as FiListIcon, FiLink, FiRotateCcw as FiUndo, FiRotateCw, FiInfo,
  FiArrowLeft,
  FiImage,
  FiType, FiMoreHorizontal, FiMinus, FiCode, FiMessageSquare, FiScissors, FiPaperclip, FiEdit3, FiDroplet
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
      relatedArticleIds: ["doc-assessments","doc-live-class-setup","doc-pricing-coupons"],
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
      relatedArticleIds: ["doc-getting-started-wayvida","doc-pricing-coupons"],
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
      relatedArticleIds: ["doc-live-webinar","doc-course-mgmt"],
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
      relatedArticleIds: ["doc-getting-started-wayvida","doc-student-analytics"],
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
  const [categoryFilter, setCategoryFilter] = useState("All folders");
  const [statusFilter, setStatusFilter] = useState("All Status");
  const [dateFilter, setDateFilter] = useState("Date");
  const [viewMode, setViewMode] = useState("split");

  // Content Area States
  const [treeData, setTreeData] = useState(initialMockTree);
  const [selectedDocId, setSelectedDocId] = useState("doc-course-mgmt");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedFaq, setCopiedFaq] = useState(false);

  // Test AI Answer drawer (UI-only prototype)
  const [testAiOpen, setTestAiOpen] = useState(false);
  const [testAiDoc, setTestAiDoc] = useState(null);
  const [testAiQuestion, setTestAiQuestion] = useState("");
  const [testAiState, setTestAiState] = useState("idle"); // idle | loading | success | no-answer | empty
  const [testAiResult, setTestAiResult] = useState(null);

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
  const [editRelatedIds, setEditRelatedIds] = useState([]);
  const [editRelatedOpen, setEditRelatedOpen] = useState(true);
  const [editRelatedSearch, setEditRelatedSearch] = useState("");
  const [editRelatedPickerOpen, setEditRelatedPickerOpen] = useState(false);
  const [dragRelatedId, setDragRelatedId] = useState(null);
  const editRelatedPickerRef = useRef(null);
  const [relatedModal, setRelatedModal] = useState(null); // { mode:'add'|'edit'|'manage', docId, ids:[] }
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
  const [addRelatedIds, setAddRelatedIds] = useState([]);
  const [addRelatedOpen, setAddRelatedOpen] = useState(true);
  const [addRelatedSearch, setAddRelatedSearch] = useState("");
  const [addRelatedPickerOpen, setAddRelatedPickerOpen] = useState(false);
  const addEditorRef = useRef(null);
  const addQaMenuRef = useRef(null);
  const addRelatedPickerRef = useRef(null);

  // Full-viewport editor flow
  const [editorSaveStatus, setEditorSaveStatus] = useState("idle"); // idle|dirty|saving|saved|failed
  const [showEditorLeaveConfirm, setShowEditorLeaveConfirm] = useState(false);
  const kbScrollRestoreRef = useRef(0);
  const editorMode = isAdding ? "add" : (isEditing ? "edit" : null);

  // Floating selection toolbar (rich text editor only)
  const [floatingToolbar, setFloatingToolbar] = useState({ visible: false, top: 0, left: 0, mode: null });
  const floatingToolbarRef = useRef(null);
  const savedSelectionRef = useRef(null);

  // Main toolbar UI state
  const [mainToolbarOpen, setMainToolbarOpen] = useState(null); // 'heading'|'list'|'color'|'code'|'textformat'|'more'|null
  const [mainToolbarMenuPos, setMainToolbarMenuPos] = useState({ top: 0, left: 0 });
  const [toolbarTick, setToolbarTick] = useState(0);
  const mainToolbarRef = useRef(null);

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

  useEffect(() => {
    const onBeforeUnload = (e) => {
      const dirty = isAdding ? (addDirty || hasAddContent()) : (isEditing ? editDirty : false);
      if (!(isAdding || isEditing) || !dirty) return;
      e.preventDefault();
      e.returnValue = "";
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [isAdding, isEditing, addDirty, editDirty, addTitle, addFaqPairs, addType]);

  useEffect(() => {
    const onPop = () => {
      if (!(isAdding || isEditing)) return;
      const dirty = isAdding ? (addDirty || hasAddContent()) : editDirty;
      if (dirty) {
        window.history.pushState({ kbEditor: true }, "", window.location.href);
        setShowEditorLeaveConfirm(true);
      } else {
        if (isAdding) { setIsAdding(false); setAddDirty(false); setEditorSaveStatus("idle"); }
        if (isEditing) { setIsEditing(false); setEditDirty(false); setEditorSaveStatus("idle"); }
        restoreKbScroll();
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [isAdding, isEditing, addDirty, editDirty, addTitle, addFaqPairs, addType]);

  useEffect(() => {
    if (!editorMode) { setFloatingToolbar((p) => ({ ...p, visible: false })); setMainToolbarOpen(null); return; }
    const onSelectionChange = () => {
      const root = getActiveEditorEl();
      const sel = window.getSelection();
      if (!root || !sel || sel.rangeCount === 0 || sel.isCollapsed) {
        setFloatingToolbar((p) => (p.visible ? { ...p, visible: false } : p));
        return;
      }
      const range = sel.getRangeAt(0);
      if (!root.contains(range.commonAncestorContainer)) {
        setFloatingToolbar((p) => (p.visible ? { ...p, visible: false } : p));
        return;
      }
      // Save selection for formatting commands.
      savedSelectionRef.current = range.cloneRange();
      // For Add editor, show floating toolbar immediately on valid selection.
      if (isAdding && root === addEditorRef.current) {
        const rect = range.getBoundingClientRect();
        if (!rect || (rect.width === 0 && rect.height === 0)) return;
        const toolbarW = 290; const toolbarH = 42;
        let left = rect.left + (rect.width / 2) - (toolbarW / 2);
        let top = rect.top - toolbarH - 10;
        const minLeft = 8;
        const maxLeft = window.innerWidth - toolbarW - 8;
        left = Math.max(minLeft, Math.min(left, maxLeft));
        if (top < 8) top = rect.bottom + 10;
        if (top + toolbarH > window.innerHeight - 8) top = Math.max(8, window.innerHeight - toolbarH - 8);
        setFloatingToolbar({ visible: true, top, left, mode: "add" });
        return;
      }
      // Edit mode: keep existing lightweight active-state refresh.
      setToolbarTick((t) => t + 1);
    };
    const onKeyDown = (e) => { if (e.key === "Escape") { setFloatingToolbar((p) => ({ ...p, visible: false })); setMainToolbarOpen(null); } };
    const onReposition = () => {
      const sel = window.getSelection();
      const root = getActiveEditorEl();
      if (root && sel && sel.rangeCount > 0 && !sel.isCollapsed && root.contains(sel.getRangeAt(0).commonAncestorContainer)) {
        const range = sel.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        if (!rect || (rect.width === 0 && rect.height === 0)) return;
        const toolbarW = 290; const toolbarH = 42;
        let left = rect.left + (rect.width / 2) - (toolbarW / 2);
        let top = rect.top - toolbarH - 10;
        const minLeft = 8;
        const maxLeft = window.innerWidth - toolbarW - 8;
        left = Math.max(minLeft, Math.min(left, maxLeft));
        if (top < 8) top = rect.bottom + 10;
        if (top + toolbarH > window.innerHeight - 8) top = Math.max(8, window.innerHeight - toolbarH - 8);
        setFloatingToolbar((p) => (p.visible ? { ...p, top, left, mode: isAdding ? "add" : "edit" } : p));
      } else {
        setFloatingToolbar((p) => (p.visible ? { ...p, visible: false } : p));
      }
    };
    document.addEventListener("selectionchange", onSelectionChange);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onReposition, true);
    window.addEventListener("resize", onReposition);
    return () => {
      document.removeEventListener("selectionchange", onSelectionChange);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onReposition, true);
      window.removeEventListener("resize", onReposition);
    };
  }, [editorMode, isAdding, isEditing]);

  useEffect(() => {
    if (!mainToolbarOpen) return;
    const onDown = (e) => {
      if (mainToolbarRef.current && !mainToolbarRef.current.contains(e.target)) setMainToolbarOpen(null);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, [mainToolbarOpen]);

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

  const captureKbScroll = () => {
    const el = document.querySelector(".kb-panes-wrapper");
    kbScrollRestoreRef.current = el ? el.scrollTop : 0;
  };
  const restoreKbScroll = () => {
    setTimeout(() => {
      const el = document.querySelector(".kb-panes-wrapper");
      if (el) el.scrollTop = kbScrollRestoreRef.current || 0;
    }, 0);
  };

  const openEditScreen = (doc, e) => {
    if (e && e.stopPropagation) e.stopPropagation();
    if (!doc) return;
    captureKbScroll();
    setSelectedDocId(doc.id);
    const isDraftCtx = doc.status === "Draft" || (doc.status === "Published" && doc.hasDraftChanges);
    setEditTitle((doc.status === "Published" && doc.hasDraftChanges && doc.draftName) ? doc.draftName : (doc.name || "Course Management & Curriculum Setup"));
    setEditVectorIndexed((doc.status === "Published" && doc.hasDraftChanges && doc.draftVectorIndexed !== undefined) ? doc.draftVectorIndexed !== false : (doc.vectorIndexed !== false));
    const draftRelated = (doc.status === "Published" && doc.hasDraftChanges && Array.isArray(doc.draftRelatedArticleIds)) ? doc.draftRelatedArticleIds : null;
    setEditRelatedIds(Array.isArray(draftRelated) ? draftRelated : (Array.isArray(doc.relatedArticleIds) ? doc.relatedArticleIds : []));
    setEditRelatedOpen(true);
    setEditRelatedSearch("");
    setEditRelatedPickerOpen(false);
    setDragRelatedId(null);
    setEditDirty(false);
    setEditorSaveStatus("idle");
    setShowEditorLeaveConfirm(false);
    setIsEditing(true);
    setIsAdding(false);
    setActiveMenuId(null);
    window.history.pushState({ kbEditor: true, mode: "edit", id: doc.id }, "", `/knowledge-base/${doc.id}/edit`);
  };

  const closeEditScreen = () => {
    setIsEditing(false);
    setEditDirty(false);
    setEditorSaveStatus("idle");
    setShowEditorLeaveConfirm(false);
    window.history.replaceState({}, "", "/knowledge-base");
    restoreKbScroll();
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
          relatedArticleIds: editRelatedIds,
          updatedAt: formatUpdatedAt(new Date().toISOString()),
        }));
      } else if (doc.status === "Published") {
        updateDocInTree(doc.id, (d) => ({
          ...d,
          hasDraftChanges: true,
          draftName: editTitle || d.name,
          draftContent: editorRef.current ? editorRef.current.innerText.trim() : d.draftContent,
          draftVectorIndexed: editVectorIndexed,
          draftRelatedArticleIds: editRelatedIds,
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
          relatedArticleIds: editRelatedIds,
          updatedAt: formatUpdatedAt(new Date().toISOString()),
          draftName: undefined, draftContent: undefined, draftScope: undefined, draftVectorIndexed: undefined, draftRelatedArticleIds: undefined,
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
        relatedArticleIds: editRelatedIds,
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
    if (unapproved.length > 0) { setPendingSaveAction("draft"); setEditorSaveStatus("dirty"); return; }
    setEditorSaveStatus("saving");
    applyDraftSave();
    setEditorSaveStatus("saved");
    showToast("Draft saved.");
    closeEditScreen();
  };

  const handleUpdatePublish = () => {
    const unapproved = getUnapprovedFaqs();
    if (unapproved.length > 0) { setPendingSaveAction("publish"); setEditorSaveStatus("dirty"); return; }
    setEditorSaveStatus("saving");
    applyPublish();
    setEditorSaveStatus("saved");
    closeEditScreen();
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

  const getActiveEditorEl = () => (isAdding ? addEditorRef.current : (isEditing ? editorRef.current : null));

  const saveEditorSelection = () => {
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0) return;
    const range = sel.getRangeAt(0);
    const root = getActiveEditorEl();
    if (!root || !root.contains(range.commonAncestorContainer)) return;
    savedSelectionRef.current = range.cloneRange();
  };

  const restoreEditorSelection = () => {
    const range = savedSelectionRef.current;
    if (!range) return;
    const sel = window.getSelection();
    if (!sel) return;
    sel.removeAllRanges();
    sel.addRange(range);
  };

  const updateFloatingToolbar = () => {
    const root = getActiveEditorEl();
    if (!root) { setFloatingToolbar((p) => (p.visible ? { ...p, visible: false } : p)); return; }
    const sel = window.getSelection();
    if (!sel || sel.rangeCount === 0 || sel.isCollapsed) { setFloatingToolbar((p) => (p.visible ? { ...p, visible: false } : p)); return; }
    const range = sel.getRangeAt(0);
    if (!root.contains(range.commonAncestorContainer)) { setFloatingToolbar((p) => (p.visible ? { ...p, visible: false } : p)); return; }
    const rect = range.getBoundingClientRect();
    if (!rect || (rect.width === 0 && rect.height === 0)) { setFloatingToolbar((p) => (p.visible ? { ...p, visible: false } : p)); return; }
    const toolbarW = 290;
    const toolbarH = 42;
    let left = rect.left + (rect.width / 2) - (toolbarW / 2);
    let top = rect.top - toolbarH - 10;
    const minLeft = 8;
    const maxLeft = window.innerWidth - toolbarW - 8;
    left = Math.max(minLeft, Math.min(left, maxLeft));
    if (top < 8) top = rect.bottom + 10;
    if (top + toolbarH > window.innerHeight - 8) top = Math.max(8, window.innerHeight - toolbarH - 8);
    saveEditorSelection();
    setFloatingToolbar({ visible: true, top, left, mode: isAdding ? "add" : "edit" });
  };

  const hideFloatingToolbar = () => setFloatingToolbar((p) => p.visible ? { ...p, visible: false } : p);

  const execEditorCommand = (command, value = null) => {
    restoreEditorSelection();
    document.execCommand(command, false, value);
    if (editorRef.current) editorRef.current.focus();
    saveEditorSelection();
    setToolbarTick((t) => t + 1);
    setTimeout(updateFloatingToolbar, 0);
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
    setAddType("article");
    setAddTitle("");
    setAddFolder(folderName);
    setAddScope("Wayvida Internal"); // legacy internal default (hidden from UI)
    setAddVectorIndexed(true);
    setAddHeading("Normal text");
    setAddFaqPairs([{ id: `add-qa-${Date.now()}`, question: "", answer: "" }]);
    setAddQaMenuId(null);
    setAddRelatedIds([]);
    setAddRelatedOpen(true);
    setAddRelatedSearch("");
    setAddRelatedPickerOpen(false);
    setAddDirty(false);
    setShowUnsavedConfirm(false);
    setAddIndexingState(null);
    setAddValidationError("");
    if (addEditorRef.current) addEditorRef.current.innerHTML = "";
  };

  const openAddScreen = (type = "article", folderName = null) => {
    const resolvedFolder = folderName || getDefaultFolderForSelection();
    captureKbScroll();
    resetAddForm("article", resolvedFolder);
    setEditorSaveStatus("idle");
    setShowEditorLeaveConfirm(false);
    setIsAdding(true);
    setIsEditing(false);
    setActiveMenuId(null);
    window.history.pushState({ kbEditor: true, mode: "add" }, "", "/knowledge-base/create");
  };

  const hasAddContent = () => {
    const titleFilled = addTitle.trim().length > 0;
    const articleText = addEditorRef.current ? addEditorRef.current.innerText.trim().length > 0 : false;
    return titleFilled || articleText;
  };

  const closeAddScreen = () => {
    setIsAdding(false);
    setShowUnsavedConfirm(false);
    setAddIndexingState(null);
    setAddValidationError("");
    setAddDirty(false);
    setEditorSaveStatus("idle");
    setShowEditorLeaveConfirm(false);
    window.history.replaceState({}, "", "/knowledge-base");
    restoreKbScroll();
  };

  const requestEditorLeave = () => {
    const dirty = isAdding ? (addDirty || hasAddContent()) : (isEditing ? editDirty : false);
    if (dirty) { setShowEditorLeaveConfirm(true); return; }
    if (isAdding) closeAddScreen();
    else closeEditScreen();
  };

  const handleAddCancel = () => {
    requestEditorLeave();
  };

  const confirmDiscardAdd = () => {
    setShowUnsavedConfirm(false);
    setShowEditorLeaveConfirm(false);
    if (isAdding) closeAddScreen();
    else if (isEditing) closeEditScreen();
  };

  const markAddDirty = () => {
    if (!addDirty) setAddDirty(true);
    if (addValidationError) setAddValidationError("");
    setEditorSaveStatus("dirty");
  };

  const handleAddHeadingChange = (value) => {
    setAddHeading(value);
    const map = { "Normal text": "P", "Heading 1": "H2", "Heading 2": "H3", "Heading 3": "H4" };
    document.execCommand("formatBlock", false, map[value] || "P");
    if (addEditorRef.current) addEditorRef.current.focus();
    markAddDirty();
  };

  const execAddEditorCommand = (command, value = null) => {
    const root = addEditorRef.current;
    if (root) {
      restoreEditorSelection();
      if (!window.getSelection()?.rangeCount || !root.contains(window.getSelection().anchorNode)) {
        root.focus();
      }
    }
    document.execCommand(command, false, value);
    if (root) {
      root.focus();
      saveEditorSelection();
    }
    markAddDirty();
  };

  const execCmd = (mode, command, value = null) => (mode === "add" ? execAddEditorCommand : execEditorCommand)(command, value);
  const queryCmd = (cmd) => { try { return !!document.queryCommandState(cmd); } catch { return false; } };
  const queryCmdValue = (cmd) => { try { return String(document.queryCommandValue(cmd) || ""); } catch { return ""; } };


  const getAllDocs = (items = treeData) => {
    const out = [];
    items.forEach((item) => {
      if (item.type === "folder") out.push(...getAllDocs(item.children || []));
      else if (item.type === "doc") out.push(item);
    });
    return out;
  };

  const getPublishedArticleOptions = (excludeId = null) =>
    getAllDocs().filter((d) => d.type === "doc" && d.status === "Published" && d.id !== excludeId);

  const getRelatedDocById = (id) => getAllDocs().find((d) => d.id === id) || null;

  const toggleRelatedPicker = (mode) => {
    if (mode === "add") setAddRelatedPickerOpen((v) => !v);
    else setEditRelatedPickerOpen((v) => !v);
  };

  const addRelatedArticle = (mode, docId, currentId) => {
    if (!docId || docId === currentId) return;
    const setter = mode === "add" ? setAddRelatedIds : setEditRelatedIds;
    setter((prev) => {
      if (prev.includes(docId) || prev.length >= 5) return prev;
      return [...prev, docId];
    });
    if (mode === "add") { setAddRelatedSearch(""); setAddRelatedPickerOpen(false); markAddDirty(); }
    else { setEditRelatedSearch(""); setEditRelatedPickerOpen(false); setEditDirty(true); setEditorSaveStatus("dirty"); }
  };

  const removeRelatedArticle = (mode, docId) => {
    const setter = mode === "add" ? setAddRelatedIds : setEditRelatedIds;
    setter((prev) => prev.filter((id) => id !== docId));
    if (mode === "add") markAddDirty();
    else { setEditDirty(true); setEditorSaveStatus("dirty"); }
  };

  const reorderRelatedIds = (mode, fromId, toId) => {
    if (!fromId || !toId || fromId === toId) return;
    const setter = mode === "add" ? setAddRelatedIds : setEditRelatedIds;
    setter((prev) => {
      const from = prev.indexOf(fromId);
      const to = prev.indexOf(toId);
      if (from < 0 || to < 0) return prev;
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
    if (mode === "add") markAddDirty();
    else { setEditDirty(true); setEditorSaveStatus("dirty"); }
  };


  const openRelatedModal = (mode, docId = null) => {
    const ids = mode === "add" ? addRelatedIds : mode === "edit" ? editRelatedIds : (getRelatedDocById(docId)?.relatedArticleIds || getAllDocs().find(d=>d.id===docId)?.relatedArticleIds || []);
    const sourceDoc = docId ? getAllDocs().find((d) => d.id === docId) : null;
    const resolvedIds = mode === "manage" ? (Array.isArray(sourceDoc?.relatedArticleIds) ? sourceDoc.relatedArticleIds : []) : ids;
    setRelatedModal({ mode, docId: mode === "manage" ? docId : (mode === "edit" ? selectedDocId : null), ids: [...resolvedIds], search: "", pickerOpen: false });
  };
  const closeRelatedModal = () => setRelatedModal(null);
  const applyRelatedModal = () => {
    if (!relatedModal) return;
    const ids = Array.isArray(relatedModal.ids) ? relatedModal.ids.slice(0,5) : [];
    if (relatedModal.mode === "add") {
      setAddRelatedIds(ids); markAddDirty();
    } else if (relatedModal.mode === "edit") {
      setEditRelatedIds(ids); setEditDirty(true); setEditorSaveStatus("dirty");
    } else if (relatedModal.mode === "manage" && relatedModal.docId) {
      updateDocInTree(relatedModal.docId, (d) => ({ ...d, relatedArticleIds: ids, updatedAt: formatUpdatedAt(new Date().toISOString()) }));
      showToast("Related articles updated.");
    }
    setRelatedModal(null);
  };
  const renderRelatedArticlesModal = () => {
    if (!relatedModal) return null;
    const currentId = relatedModal.docId || null;
    const ids = relatedModal.ids || [];
    const maxed = ids.length >= 5;
    const setModal = (patch) => setRelatedModal((prev) => ({ ...prev, ...patch }));
    const toggleId = (id) => {
      if (!id) return;
      if (ids.includes(id)) { setModal({ ids: ids.filter((x) => x !== id) }); return; }
      if (ids.length >= 5) return;
      setModal({ ids: [...ids, id] });
    };
    const reorder = (fromId, toId) => {
      if (!fromId || !toId || fromId === toId) return;
      const from = ids.indexOf(fromId); const to = ids.indexOf(toId);
      if (from < 0 || to < 0) return;
      const next = [...ids]; const [m] = next.splice(from,1); next.splice(to,0,m); setModal({ ids: next });
    };
    const search = (relatedModal.search || "").toLowerCase().trim();
    const available = getPublishedArticleOptions(currentId)
      .filter((d) => !ids.includes(d.id))
      .filter((d) => d.name.toLowerCase().includes(search));
    const selectedDocs = ids.map((id) => getRelatedDocById(id)).filter(Boolean);
    // keep missing selected ids visible so user can remove
    const missingIds = ids.filter((id) => !getRelatedDocById(id));

    return (
      <div className="kb-modal-overlay" onClick={closeRelatedModal}>
        <div className="kb-modal-card kb-related-modal" onClick={(e) => e.stopPropagation()} role="dialog" aria-modal="true" aria-label="Manage Related Articles">
          <div className="kb-modal-header kb-related-modal-header">
            <div className="kb-modal-title"><span>Manage Related Articles</span></div>
            <div className="kb-related-modal-header-actions">
              <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={closeRelatedModal}>Cancel</button>
              <button type="button" className="kb-editor-btn kb-editor-btn-publish" onClick={applyRelatedModal}>Apply</button>
            </div>
          </div>

          <div className="kb-modal-body kb-related-modal-body">
            <div className="kb-related-search-wrap kb-related-search-wrap-sticky">
              <FiSearch size={14} className="kb-related-search-icon" />
              <input
                type="text"
                className="kb-related-search-input"
                placeholder="Search published articles..."
                value={relatedModal.search || ""}
                onChange={(e) => setModal({ search: e.target.value })}
              />
            </div>

            {maxed && <div className="kb-related-max kb-related-max-inline">Maximum 5 articles selected.</div>}

            <div className="kb-related-selected-block">
              <div className="kb-related-block-label">Selected · {ids.length}/5</div>
              {ids.length === 0 ? (
                <div className="kb-related-empty-list kb-related-empty-inline">No related articles selected.</div>
              ) : (
                <div className="kb-related-list kb-related-list-selected">
                  {ids.map((id) => {
                    const doc = getRelatedDocById(id);
                    const missing = !doc;
                    const unavailable = doc && doc.status !== "Published";
                    return (
                      <div
                        key={id}
                        className={`kb-related-row selected ${dragRelatedId === id ? "dragging" : ""}`}
                        draggable
                        onDragStart={() => setDragRelatedId(id)}
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => { e.preventDefault(); reorder(dragRelatedId, id); setDragRelatedId(null); }}
                        onDragEnd={() => setDragRelatedId(null)}
                      >
                        <span className="kb-related-drag" title="Drag to reorder" onClick={(e) => e.stopPropagation()}><FiMoreVertical size={14} /></span>
                        <span
                          className="kb-related-check checked"
                          role="button"
                          tabIndex={0}
                          aria-label="Deselect related article"
                          title="Deselect"
                          onClick={(e) => { e.stopPropagation(); toggleId(id); }}
                          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); toggleId(id); } }}
                        ><FiCheck size={12} /></span>
                        <div className="kb-related-item-main">
                          <div className="kb-related-item-title">{doc?.name || "Unknown article"}</div>
                          <div className="kb-related-item-meta">
                            <span>{doc?.category || "—"}</span>
                            <span className={`kb-related-status ${String(doc?.status || "missing").toLowerCase()}`}>{doc?.status || "Missing"}</span>
                          </div>
                          {(missing || unavailable) && <div className="kb-related-warning">Draft or archived related articles must not appear in Preview. Update this selection.</div>}
                        </div>
                        <button type="button" className="kb-related-remove" aria-label="Remove related article" title="Remove" onClick={(e) => { e.stopPropagation(); toggleId(id); }}><FiX size={14} /></button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="kb-related-available-block">
              <div className="kb-related-block-label">Available articles</div>
              <div className="kb-related-list kb-related-list-available">
                {available.length === 0 ? (
                  <div className="kb-related-empty-list">No published articles found.</div>
                ) : available.map((doc) => {
                  const disabled = maxed;
                  return (
                    <div
                      key={doc.id}
                      className={`kb-related-row ${disabled ? "disabled" : ""}`}
                      onClick={() => { if (!disabled) toggleId(doc.id); }}
                      role="button"
                      tabIndex={disabled ? -1 : 0}
                      aria-disabled={disabled ? "true" : undefined}
                      onKeyDown={(e) => { if (disabled) return; if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggleId(doc.id); } }}
                    >
                      <span className="kb-related-drag kb-related-drag-muted" aria-hidden="true"><FiMoreVertical size={14} /></span>
                      <span className="kb-related-check" aria-hidden="true"></span>
                      <div className="kb-related-item-main">
                        <div className="kb-related-item-title">{doc.name}</div>
                        <div className="kb-related-item-meta">
                          <span>{doc.category || "—"}</span>
                          <span className="kb-related-status published">Published</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };
  const renderMainToolbar = (mode) => {
    const isAdd = mode === "add";
    const activeHeading = isAdd ? addHeading : editHeading;
    const setHeading = isAdd ? handleAddHeadingChange : handleHeadingChange;
    const run = (cmd, val = null) => execCmd(mode, cmd, val);
    const canQuery = typeof document !== "undefined";
    const isActive = (cmd) => canQuery && queryCmd(cmd);
    const blockVal = canQuery ? queryCmdValue("formatBlock").toLowerCase().replace(/[<>]/g, "") : "";
    const isBlockquote = blockVal === "blockquote";
    const isCodeBlock = blockVal === "pre";
    const btn = (key, title, icon, onClick, active = false, disabled = false, extraClass = "") => (
      <button
        key={key}
        type="button"
        className={`kb-mt-btn ${active ? "active" : ""} ${disabled ? "disabled" : ""} ${extraClass}`.trim()}
        title={title}
        aria-label={title}
        aria-pressed={active}
        disabled={disabled}
        onMouseDown={(e) => { e.preventDefault(); if (disabled) return; onClick(e); }}
      >
        {icon}
      </button>
    );
    const sep = (key) => <span key={key} className="kb-mt-sep" aria-hidden="true" />;
    const caret = <FiChevronDown size={12} className="kb-mt-caret" />;
    const closeMenus = () => setMainToolbarOpen(null);
    const toggleMenu = (name, e) => {
      saveEditorSelection();
      if (mainToolbarOpen === name) { setMainToolbarOpen(null); return; }
      const r = e?.currentTarget?.getBoundingClientRect();
      if (r) setMainToolbarMenuPos({ top: r.bottom + 6, left: Math.min(r.left, window.innerWidth - 260) });
      setMainToolbarOpen(name);
    };

    const colors = ["#1A3353", "#045C99", "#0F766E", "#B45309", "#B91C1C", "#334155", "#000000"];
    const highlights = ["#FEF08A", "#BFDBFE", "#BBF7D0", "#FDE68A", "#FBCFE8", "#E2E8F0", "transparent"];
    const menuStyle = { top: mainToolbarMenuPos.top, left: mainToolbarMenuPos.left };

    return (
      <div className="kb-mt" ref={mainToolbarRef} data-toolbar-mode={mode} onMouseDown={() => saveEditorSelection()}>
        {btn("undo", "Undo", <FiUndo size={16} />, () => run("undo"))}
        {btn("redo", "Redo", <FiRotateCw size={16} />, () => run("redo"))}
        {sep("s1")}
        {btn("bold", "Bold", <FiBold size={16} />, () => run("bold"), isActive("bold"))}
        {btn("italic", "Italic", <FiItalic size={16} />, () => run("italic"), isActive("italic"))}
        {btn("underline", "Underline", <FiUnderline size={16} />, () => run("underline"), isActive("underline"))}
        {btn("strike", "Strikethrough", <span className="kb-mt-strike">S</span>, () => run("strikeThrough"), isActive("strikeThrough"))}

        <div className="kb-mt-dd-wrap">
          <button type="button" className={`kb-mt-btn kb-mt-btn-wide ${mainToolbarOpen === "textformat" ? "active" : ""}`} title="Text format" aria-label="Text format" aria-haspopup="menu" aria-expanded={mainToolbarOpen === "textformat"} onMouseDown={(e) => { e.preventDefault(); toggleMenu("textformat", e); }}>
            <FiType size={16} />
            {caret}
          </button>
          {mainToolbarOpen === "textformat" && (
            <div className="kb-mt-menu" role="menu" style={menuStyle}>
              <button type="button" className="kb-mt-menu-item" onMouseDown={(e) => { e.preventDefault(); run("removeFormat"); run("unlink"); closeMenus(); }}>Clear formatting</button>
              <button type="button" className="kb-mt-menu-item" onMouseDown={(e) => { e.preventDefault(); run("formatBlock", "P"); closeMenus(); }}>Normal paragraph</button>
            </div>
          )}
        </div>

        {sep("s2")}

        <div className="kb-mt-dd-wrap">
          <button type="button" className={`kb-mt-btn kb-mt-btn-label ${mainToolbarOpen === "heading" ? "active" : ""}`} title="Heading style" aria-label="Heading style" aria-haspopup="menu" aria-expanded={mainToolbarOpen === "heading"} onMouseDown={(e) => { e.preventDefault(); toggleMenu("heading", e); }}>
            <span className="kb-mt-label">{activeHeading === "Normal text" ? "Normal" : activeHeading.replace("Heading ", "H")}</span>
            {caret}
          </button>
          {mainToolbarOpen === "heading" && (
            <div className="kb-mt-menu" role="menu" style={menuStyle}>
              {["Normal text", "Heading 1", "Heading 2", "Heading 3"].map((h) => (
                <button key={h} type="button" className={`kb-mt-menu-item ${activeHeading === h ? "selected" : ""}`} onMouseDown={(e) => { e.preventDefault(); setHeading(h); closeMenus(); }}>{h}</button>
              ))}
            </div>
          )}
        </div>

        <div className="kb-mt-dd-wrap">
          <button type="button" className={`kb-mt-btn kb-mt-btn-label ${mainToolbarOpen === "list" ? "active" : ""}`} title="Lists" aria-label="Lists" aria-haspopup="menu" aria-expanded={mainToolbarOpen === "list"} onMouseDown={(e) => { e.preventDefault(); toggleMenu("list", e); }}>
            <FiListIcon size={16} />
            {caret}
          </button>
          {mainToolbarOpen === "list" && (
            <div className="kb-mt-menu" role="menu" style={menuStyle}>
              <button type="button" className={`kb-mt-menu-item ${isActive("insertUnorderedList") ? "selected" : ""}`} onMouseDown={(e) => { e.preventDefault(); run("insertUnorderedList"); closeMenus(); }}>Bulleted list</button>
              <button type="button" className={`kb-mt-menu-item ${isActive("insertOrderedList") ? "selected" : ""}`} onMouseDown={(e) => { e.preventDefault(); run("insertOrderedList"); closeMenus(); }}>Numbered list</button>
            </div>
          )}
        </div>

        <div className="kb-mt-dd-wrap">
          <button type="button" className={`kb-mt-btn kb-mt-btn-wide ${mainToolbarOpen === "color" ? "active" : ""}`} title="Text color and highlight" aria-label="Text color and highlight" aria-haspopup="menu" aria-expanded={mainToolbarOpen === "color"} onMouseDown={(e) => { e.preventDefault(); toggleMenu("color", e); }}>
            <span className="kb-mt-color-icon">A</span>
            {caret}
          </button>
          {mainToolbarOpen === "color" && (
            <div className="kb-mt-menu kb-mt-menu-color" role="menu" style={menuStyle}>
              <div className="kb-mt-menu-section">Text color</div>
              <div className="kb-mt-swatches">
                {colors.map((color) => (
                  <button key={color} type="button" className="kb-mt-swatch" title={`Text color ${color}`} aria-label={`Text color ${color}`} style={{ background: color }} onMouseDown={(e) => { e.preventDefault(); run("foreColor", color); closeMenus(); }} />
                ))}
              </div>
              <div className="kb-mt-menu-section">Highlight</div>
              <div className="kb-mt-swatches">
                {highlights.map((color, i) => (
                  <button key={`${color}-${i}`} type="button" className={`kb-mt-swatch kb-mt-swatch-light ${color === "transparent" ? "kb-mt-swatch-none" : ""}`} title={color === "transparent" ? "Remove highlight" : `Highlight ${color}`} aria-label={color === "transparent" ? "Remove highlight" : `Highlight ${color}`} style={{ background: color === "transparent" ? "#FFFFFF" : color }} onMouseDown={(e) => { e.preventDefault(); run("hiliteColor", color === "transparent" ? "transparent" : color); if (color === "transparent") run("removeFormat"); closeMenus(); }} />
                ))}
              </div>
            </div>
          )}
        </div>

        {btn("link", "Insert link", <FiLink size={16} />, () => { saveEditorSelection(); const url = window.prompt("Enter URL", "https://"); if (url) run("createLink", url); else restoreEditorSelection(); })}

        {btn("blockquote", "Blockquote", <span className="kb-mt-quote">"</span>, () => run("formatBlock", isBlockquote ? "P" : "BLOCKQUOTE"), isBlockquote)}

        <div className="kb-mt-dd-wrap">
          <button type="button" className={`kb-mt-btn kb-mt-btn-wide ${mainToolbarOpen === "code" ? "active" : ""} ${isCodeBlock ? "active" : ""}`} title="Code" aria-label="Code" aria-haspopup="menu" aria-expanded={mainToolbarOpen === "code"} onMouseDown={(e) => { e.preventDefault(); toggleMenu("code", e); }}>
            <FiCode size={16} />
            {caret}
          </button>
          {mainToolbarOpen === "code" && (
            <div className="kb-mt-menu" role="menu" style={menuStyle}>
              <button type="button" className={`kb-mt-menu-item ${isCodeBlock ? "selected" : ""}`} onMouseDown={(e) => { e.preventDefault(); run("formatBlock", isCodeBlock ? "P" : "PRE"); closeMenus(); }}>Code block</button>
            </div>
          )}
        </div>

        {sep("s3")}

        {btn("image", "Insert image", <FiImage size={16} />, () => { saveEditorSelection(); const url = window.prompt("Enter image URL", "https://"); if (url) run("insertImage", url); else restoreEditorSelection(); })}

        <div className="kb-mt-dd-wrap">
          <button type="button" className={`kb-mt-btn ${mainToolbarOpen === "more" ? "active" : ""}`} title="More options" aria-label="More options" aria-haspopup="menu" aria-expanded={mainToolbarOpen === "more"} onMouseDown={(e) => { e.preventDefault(); toggleMenu("more", e); }}>
            <FiMoreHorizontal size={17} />
          </button>
          {mainToolbarOpen === "more" && (
            <div className="kb-mt-menu kb-mt-menu-right" role="menu" style={{ top: mainToolbarMenuPos.top, left: Math.max(8, mainToolbarMenuPos.left - 140) }}>
              <button type="button" className="kb-mt-menu-item disabled" disabled title="Coming soon" aria-label="AI writing action (Coming soon)" onMouseDown={(e) => e.preventDefault()}><FiEdit3 size={14} /><span>AI writing</span><span className="kb-mt-soon">Coming soon</span></button>
              <button type="button" className="kb-mt-menu-item disabled" disabled title="Coming soon" aria-label="Comment (Coming soon)" onMouseDown={(e) => e.preventDefault()}><FiMessageSquare size={14} /><span>Comment</span><span className="kb-mt-soon">Coming soon</span></button>
              <button type="button" className="kb-mt-menu-item disabled" disabled title="Coming soon" aria-label="Editing tools (Coming soon)" onMouseDown={(e) => e.preventDefault()}><FiScissors size={14} /><span>Editing tools</span><span className="kb-mt-soon">Coming soon</span></button>
              <button type="button" className="kb-mt-menu-item disabled" disabled title="Coming soon" aria-label="Attachment (Coming soon)" onMouseDown={(e) => e.preventDefault()}><FiPaperclip size={14} /><span>Attachment</span><span className="kb-mt-soon">Coming soon</span></button>
              <button type="button" className="kb-mt-menu-item disabled" disabled title="Coming soon" aria-label="Table (Coming soon)" onMouseDown={(e) => e.preventDefault()}><FiGrid size={14} /><span>Table</span><span className="kb-mt-soon">Coming soon</span></button>
              <button type="button" className="kb-mt-menu-item disabled" disabled title="Coming soon" aria-label="Checklist (Coming soon)" onMouseDown={(e) => e.preventDefault()}><FiCheckSquare size={14} /><span>Checklist</span><span className="kb-mt-soon">Coming soon</span></button>
            </div>
          )}
        </div>
      </div>
    );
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
    if (!addTitle.trim()) return "Content title is required.";
    if (!addFolder) return "Folder is required.";
    if (publish) {
      const text = addEditorRef.current ? addEditorRef.current.innerText.trim() : "";
      if (!text) return "Please add content before publishing.";
    }
    return "";
  };

  const buildNewDoc = (status) => {
    const now = new Date();
    const stamp = formatUpdatedAt(now.toISOString());
    const name = addTitle.trim();
    return {
      id: `doc-${Date.now()}`,
      name,
      type: "doc",
      status,
      scope: addScope || "Wayvida Internal", // legacy default
      category: addFolder,
      updatedAt: stamp,
      author: "Sajan Kumar",
      chunks: 1,
      auditMatches: 0,
      vectorIndexed: addVectorIndexed,
      versions: [
        { version: "v1.0 (Current)", date: stamp, author: "Sajan Kumar", changes: status === "Published" ? "Published new content" : "Saved as draft", isPinned: false }
      ],
      content: addEditorRef.current ? addEditorRef.current.innerText.trim() : "",
      relatedArticleIds: addRelatedIds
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
    if (err) { setAddValidationError(err); setEditorSaveStatus("failed"); return; }
    setEditorSaveStatus("saving");
    const doc = buildNewDoc("Draft");
    insertDocIntoFolder(doc, addFolder);
    setSelectedDocId(doc.id);
    setEditorSaveStatus("saved");
    closeAddScreen();
    showToast("Draft created.");
  };

  const handleCreatePublishAdd = () => {
    if (addIndexingState === "indexing") return;
    const err = validateAddForm(true);
    if (err) { setAddValidationError(err); setEditorSaveStatus("failed"); return; }
    setEditorSaveStatus("saving");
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
    <div className={`knowledge-base-page ${editorMode ? "kb-editor-mode" : ""}`}>
      {/* TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="kb-toast-notification">
          <FiCheckCircle size={15} />
          <span>{toastMessage}</span>
        </div>
      )}

      {!editorMode && (
      <>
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
            <button className="bulk-btn danger" onClick={() => { setSelectedIds([]); showToast("Selected items deleted."); }}>
              <FiTrash2 size={13} /> Delete
            </button>
            <button className="bulk-clear-btn" onClick={() => setSelectedIds([])}>
              Deselect All
            </button>
          </div>
        </div>
      )}
      </>
      )}

      {/* CONTENT AREA CONTAINER */}
      <div className="kb-content-card">
        {/* TWO-PANE SPLIT LAYOUT */}
        <div className="kb-split-container">


          {/* TWO-PANE BODY */}
          <div className={`kb-panes-wrapper ${editorMode ? "editor-fullscreen" : ""}`}>
            {!editorMode && (
            <>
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
                                <div className="popover-item" onClick={() => { setActiveMenuId(null); showToast("Opened Add Sub-folder modal"); }}>
                                  <FiPlus size={14} />
                                  <span>Add Sub-folder</span>
                                </div>

                                <div className="popover-divider" />

                                <div className="popover-item" onClick={() => { setActiveMenuId(null); showToast("Rename folder trigger"); }}>
                                  <span>Edit Name</span>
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
                                        <div className="popover-item" onClick={(e) => handleOpenVersionHistory(child, e)}>
                                          <span>Version History</span>
                                        </div>
                                        <div className="popover-item" onClick={(e) => { e.stopPropagation(); setActiveMenuId(null); openRelatedModal("manage", child.id); }}>
                                          <span>Manage Related Articles</span>
                                        </div>

                                        <div className="popover-divider" />

                                        <div className="popover-item" onClick={(e) => togglePublishStatus(child.id, e)}>
                                          <span>{child.status === "Published" ? "Un-Publish" : "Publish Document"}</span>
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
                              <div className="popover-item" onClick={(e) => handleOpenVersionHistory(item, e)}>
                                <span>Version History</span>
                              </div>
                              <div className="popover-item" onClick={(e) => { e.stopPropagation(); setActiveMenuId(null); openRelatedModal("manage", item.id); }}>
                                <span>Manage Related Articles</span>
                              </div>

                              <div className="popover-divider" />

                              <div className="popover-item" onClick={(e) => togglePublishStatus(item.id, e)}>
                                <span>{item.status === "Published" ? "Un-Publish" : "Publish Document"}</span>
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
            </>
            )}

            {/* RIGHT PANE: PREVIEW / EDIT / ADD CONTENT */}
            <div className={`kb-right-preview-pane ${editorMode ? "editor-fullscreen-pane" : ""}`}>
              {isAdding ? (
                <>
                  <div className="kb-editor-sticky-header">
                    <div className="kb-editor-sticky-left">
                      <button type="button" className="kb-editor-back-btn" onClick={handleAddCancel} aria-label="Back to Knowledge Base">
                        <FiArrowLeft size={18} />
                      </button>
                      <div className="kb-editor-sticky-title-wrap">
                        <div className="kb-editor-sticky-title-row">
                          <h2 className="kb-editor-sticky-title">Create Content</h2>
                          <span className="kb-editor-status-pill draft">Draft</span>
                        </div>
                        <div className="kb-editor-sticky-meta">
                          <span>{addFolder}</span>
                          <span className="kb-editor-sticky-meta-sep" aria-hidden="true">·</span>
                          <span>Article / Document</span>
                        </div>
                      </div>
                    </div>
                    <div className="kb-editor-sticky-right">
                      <span className={`kb-editor-save-status ${editorSaveStatus}`} aria-live="polite">
                        {addIndexingState === "indexing" ? "Saving…" : editorSaveStatus === "dirty" ? "Unsaved changes" : editorSaveStatus === "saving" ? "Saving…" : editorSaveStatus === "saved" ? "Draft saved" : editorSaveStatus === "failed" ? "Save failed — Try again" : ""}
                      </span>
                      <div className="kb-editor-header-actions">
                        <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={() => openRelatedModal("add")} disabled={addIndexingState === "indexing"}>
                          Related Articles ({addRelatedIds.length}/5)
                        </button>
                        <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={handleAddCancel} disabled={addIndexingState === "indexing"}>
                          Cancel
                        </button>
                        <button type="button" className="kb-editor-btn kb-editor-btn-save-draft" onClick={() => { setEditorSaveStatus("saving"); handleSaveDraftAdd(); }} disabled={addIndexingState === "indexing"}>
                          Save as draft
                        </button>
                        <button type="button" className="kb-editor-btn kb-editor-btn-publish" onClick={handleCreatePublishAdd} disabled={addIndexingState === "indexing"}>
                          {addIndexingState === "indexing" ? "Publishing..." : "Create & Publish"}
                        </button>
                      </div>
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
                        {renderMainToolbar("add")}
                        <div
                          ref={addEditorRef}
                          className="kb-editor-contenteditable kb-add-contenteditable"
                          contentEditable
                          suppressContentEditableWarning
                          spellCheck={false}
                          data-placeholder="Start writing your content here..."
                          onInput={markAddDirty}
                        />
                      </div>
                    </div>
                  </div>
                </>
              ) : isEditing ? (
                <>
                  <div className="kb-editor-sticky-header">
                    <div className="kb-editor-sticky-left">
                      <button type="button" className="kb-editor-back-btn" onClick={requestEditorLeave} aria-label="Back to Knowledge Base">
                        <FiArrowLeft size={18} />
                      </button>
                      <div className="kb-editor-sticky-title-wrap">
                        <div className="kb-editor-sticky-title-row">
                          <h2 className="kb-editor-sticky-title">Edit Content</h2>
                          {(() => {
                            const d = findDocInTree(selectedDocId);
                            const label = d?.hasDraftChanges && d?.status === "Published" ? "Published · Draft changes" : (d?.status || "Draft");
                            const cls = d?.status === "Published" ? "published" : "draft";
                            return <span className={`kb-editor-status-pill ${cls}`}>{label}</span>;
                          })()}
                        </div>
                        <div className="kb-editor-sticky-meta">
                          <span>{(() => { const d = findDocInTree(selectedDocId); return d?.category || "—"; })()}</span>
                          <span className="kb-editor-sticky-meta-sep" aria-hidden="true">·</span>
                          <span>{(() => { const d = findDocInTree(selectedDocId); return d?.type === "doc" ? "Article / Document" : "Content"; })()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="kb-editor-sticky-right">
                      <span className={`kb-editor-save-status ${editorSaveStatus}`} aria-live="polite">
                        {editorSaveStatus === "dirty" ? "Unsaved changes" : editorSaveStatus === "saving" ? "Saving…" : editorSaveStatus === "saved" ? (findDocInTree(selectedDocId)?.status === "Published" ? "Changes saved" : "Draft saved") : editorSaveStatus === "failed" ? "Save failed — Try again" : ""}
                      </span>
                      <div className="kb-editor-header-actions">
                        <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={() => openRelatedModal("edit", selectedDocId)} disabled={editorSaveStatus === "saving"}>
                          Related Articles ({editRelatedIds.length}/5)
                        </button>
                        <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={requestEditorLeave} disabled={editorSaveStatus === "saving"}>
                          Cancel
                        </button>
                        {(() => {
                          const d = findDocInTree(selectedDocId);
                          const isDraft = d?.status === "Draft";
                          return (
                            <>
                              <button type="button" className="kb-editor-btn kb-editor-btn-save-draft" onClick={() => { setEditorSaveStatus("saving"); handleSaveDraft(); }} disabled={editorSaveStatus === "saving"}>
                                {isDraft ? "Save changes" : "Save changes as draft"}
                              </button>
                              <button type="button" className="kb-editor-btn kb-editor-btn-publish" onClick={() => { setEditorSaveStatus("saving"); handleUpdatePublish(); }} disabled={editorSaveStatus === "saving"}>
                                {isDraft ? "Publish" : "Update & Publish"}
                              </button>
                            </>
                          );
                        })()}
                      </div>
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
                      {renderMainToolbar("edit")}

                      <div
                        ref={editorRef}
                        className="kb-editor-contenteditable"
                        contentEditable
                        suppressContentEditableWarning
                        spellCheck={false}
                        onInput={() => { setEditDirty(true); setEditorSaveStatus("dirty"); }}
                        onMouseUp={updateFloatingToolbar}
                        onKeyUp={updateFloatingToolbar}
                        onBlur={() => setTimeout(() => { if (!floatingToolbarRef.current?.contains(document.activeElement)) hideFloatingToolbar(); }, 120)}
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
                          onClick={() => {
                            setTestAiDoc(selectedDoc);
                            setTestAiQuestion("");
                            setTestAiResult(null);
                            setTestAiState("idle");
                            setTestAiOpen(true);
                          }}
                        >
                          <FiZap size={16} /> Test AI Answer
                        </button>
                        {selectedDoc.status === "Draft" && (
                          <button type="button" className="kb-editor-btn kb-editor-btn-publish" onClick={() => publishDoc(selectedDoc)}>
                            Publish
                          </button>
                        )}
                        {(selectedDoc.status === "Draft" || selectedDoc.status === "Published" || selectedDoc.hasDraftChanges) && (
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
                                <button type="button" className="kb-preview-more-item" onClick={() => duplicateDoc(selectedDoc)}>Duplicate</button>
                                <button type="button" className="kb-preview-more-item" onClick={() => { openRelatedModal("manage", selectedDoc.id); setPreviewMenuOpen(false); }}>Manage Related Articles</button>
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

                      {(() => {
                        const relIds = Array.isArray(selectedDoc.relatedArticleIds) ? selectedDoc.relatedArticleIds : [];
                        if (relIds.length === 0) return null;
                        const relDocs = relIds.map((id) => getRelatedDocById(id)).filter(Boolean);
                        const visible = relDocs.filter((d) => d.status === "Published");
                        const hasHidden = relDocs.some((d) => d.status !== "Published") || relIds.some((id) => !getRelatedDocById(id));
                        return (
                          <div className="kb-related-preview">
                            <h4 className="kb-related-preview-title">You may also find these helpful</h4>
                            {hasHidden && (
                              <div className="kb-related-preview-warning">Some related articles are drafts or archived and are hidden from Preview.</div>
                            )}
                            {visible.length > 0 && (
                              <div className="kb-related-preview-list">
                                {visible.map((doc) => (
                                  <button key={doc.id} type="button" className="kb-related-preview-row" onClick={() => setSelectedDocId(doc.id)}>
                                    <span className="kb-related-preview-row-main">
                                      <span className="kb-related-preview-row-title">{doc.name}</span>
                                      <span className="kb-related-preview-row-meta">{doc.category || "—"}</span>
                                    </span>
                                    <FiChevronRight size={14} className="kb-related-preview-row-arrow" />
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* FLOATING RICH-TEXT SELECTION TOOLBAR */}
      {floatingToolbar.visible && editorMode && (
        <div
          ref={floatingToolbarRef}
          className="kb-floating-toolbar"
          style={{ top: floatingToolbar.top, left: floatingToolbar.left }}
          onMouseDown={(e) => { e.preventDefault(); }} // preserve selection
        >
          <button type="button" aria-label="Bold" className={`kb-floating-tool-btn ${(() => { try { return document.queryCommandState('bold'); } catch { return false; } })() ? 'active' : ''}`} title="Bold" onMouseDown={(e) => { e.preventDefault(); (editorMode === 'add' ? execAddEditorCommand : execEditorCommand)('bold'); }}>
            <FiBold size={14} />
          </button>
          <button type="button" aria-label="Italic" className={`kb-floating-tool-btn ${(() => { try { return document.queryCommandState('italic'); } catch { return false; } })() ? 'active' : ''}`} title="Italic" onMouseDown={(e) => { e.preventDefault(); (editorMode === 'add' ? execAddEditorCommand : execEditorCommand)('italic'); }}>
            <FiItalic size={14} />
          </button>
          <button type="button" aria-label="Underline" className={`kb-floating-tool-btn ${(() => { try { return document.queryCommandState('underline'); } catch { return false; } })() ? 'active' : ''}`} title="Underline" onMouseDown={(e) => { e.preventDefault(); (editorMode === 'add' ? execAddEditorCommand : execEditorCommand)('underline'); }}>
            <FiUnderline size={14} />
          </button>
          <button type="button" aria-label="Strikethrough" className={`kb-floating-tool-btn ${(() => { try { return document.queryCommandState('strikeThrough'); } catch { return false; } })() ? 'active' : ''}`} title="Strikethrough" onMouseDown={(e) => { e.preventDefault(); (editorMode === 'add' ? execAddEditorCommand : execEditorCommand)('strikeThrough'); }}>
            <span className="kb-floating-strike">S</span>
          </button>
          <span className="kb-floating-divider" />
          <button type="button" aria-label="Link" className="kb-floating-tool-btn" title="Link" onMouseDown={(e) => {
            e.preventDefault();
            saveEditorSelection();
            const url = window.prompt("Enter URL", "https://");
            if (url) (editorMode === 'add' ? execAddEditorCommand : execEditorCommand)('createLink', url);
            else restoreEditorSelection();
          }}>
            <FiLink size={14} />
          </button>
          <button type="button" aria-label="Image" className="kb-floating-tool-btn" title="Image" onMouseDown={(e) => {
            e.preventDefault();
            saveEditorSelection();
            const url = window.prompt("Enter image URL", "https://");
            if (url) (editorMode === 'add' ? execAddEditorCommand : execEditorCommand)('insertImage', url);
            else restoreEditorSelection();
          }}>
            <FiImage size={14} />
          </button>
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

      {renderRelatedArticlesModal()}

      {/* TEST AI ANSWER DRAWER (UI-only prototype) */}
      {testAiOpen && (
        <div className="kb-testai-overlay" onClick={() => setTestAiOpen(false)}>
          <aside className="kb-testai-drawer" role="dialog" aria-modal="true" aria-label="Test AI Answer" onClick={(e) => e.stopPropagation()}>
            <div className="kb-testai-header">
              <div>
                <h3 className="kb-testai-title">Test AI Answer</h3>
                <p className="kb-testai-subtitle">Preview how AI may answer using this article.</p>
              </div>
              <button type="button" className="kb-modal-close" aria-label="Close" onClick={() => setTestAiOpen(false)}>
                <FiX size={16} />
              </button>
            </div>

            <div className="kb-testai-body">
              <div className="kb-testai-meta-card">
                <span className="kb-testai-meta-label">Selected article</span>
                <div className="kb-testai-meta-value">{testAiDoc?.name || "Untitled article"}</div>
                {testAiDoc?.status === "Draft" && (
                  <div className="kb-testai-private-note">Private test only. This draft is not available in live AI Search.</div>
                )}
              </div>

              <label className="kb-editor-field">
                <span className="kb-editor-field-label">Question</span>
                <textarea
                  className="kb-editor-input kb-testai-question"
                  rows={3}
                  placeholder="Ask a question to test this article..."
                  value={testAiQuestion}
                  onChange={(e) => { setTestAiQuestion(e.target.value); if (testAiState !== "idle") setTestAiState("idle"); }}
                />
              </label>

              <div className="kb-testai-suggestions">
                <span className="kb-testai-suggestions-label">Suggested questions</span>
                <div className="kb-testai-chips">
                  {[
                    "How do I create a new course?",
                    "Can I add quizzes to a course?",
                    "How do learners access course content?"
                  ].map((q) => (
                    <button key={q} type="button" className="kb-testai-chip" onClick={() => { setTestAiQuestion(q); setTestAiState("idle"); }}>
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              <div className="kb-testai-actions">
                <button
                  type="button"
                  className="kb-editor-btn kb-editor-btn-publish"
                  onClick={() => {
                    if (!testAiQuestion.trim()) { setTestAiState("empty"); setTestAiResult(null); return; }
                    setTestAiState("loading");
                    setTestAiResult(null);
                    setTimeout(() => {
                      const q = testAiQuestion.trim().toLowerCase();
                      if (q.includes("refund") || q.includes("pricing")) {
                        setTestAiState("no-answer");
                        setTestAiResult(null);
                        return;
                      }
                      setTestAiState("success");
                      setTestAiResult({
                        answer: "To create a course, go to Courses and click Create Course. Add your course title, description, modules, and lessons, then publish when ready. You can also include quizzes and downloadable resources to support learners.",
                        source: "Courses can be created from the Courses section by adding a title, description, modules, lessons, and optional quizzes before publishing.",
                        relevance: "High",
                        latency: "1.4s",
                        credits: 2
                      });
                    }, 900);
                  }}
                >
                  {testAiState === "loading" ? "Generating..." : "Generate Answer"}
                </button>
              </div>

              {testAiState === "empty" && (
                <div className="kb-testai-state kb-testai-state-empty">Enter a question to generate a test answer.</div>
              )}
              {testAiState === "loading" && (
                <div className="kb-testai-state kb-testai-state-loading">Generating answer...</div>
              )}
              {testAiState === "no-answer" && (
                <div className="kb-testai-state kb-testai-state-noanswer">
                  <strong>No answer found in this article.</strong>
                  <span>Try a different question related to the selected content.</span>
                </div>
              )}
              {testAiState === "success" && testAiResult && (
                <div className="kb-testai-result">
                  <div className="kb-testai-result-card">
                    <div className="kb-testai-result-label">Mock AI answer</div>
                    <p className="kb-testai-answer">{testAiResult.answer}</p>
                  </div>
                  <div className="kb-testai-result-card">
                    <div className="kb-testai-result-label">Source passage used</div>
                    <p className="kb-testai-source">“{testAiResult.source}”</p>
                  </div>
                  <div className="kb-testai-metrics">
                    <div className="kb-testai-metric"><span className="kb-testai-metric-label">Relevance</span><span className="kb-testai-metric-value">{testAiResult.relevance}</span></div>
                    <div className="kb-testai-metric"><span className="kb-testai-metric-label">Latency</span><span className="kb-testai-metric-value">{testAiResult.latency}</span></div>
                    <div className="kb-testai-metric"><span className="kb-testai-metric-label">AI credits</span><span className="kb-testai-metric-value">{testAiResult.credits}</span></div>
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}

      {/* UNSAVED CHANGES CONFIRMATION */}
      {(showUnsavedConfirm || showEditorLeaveConfirm) && (
        <div className="kb-modal-overlay" onClick={() => { setShowUnsavedConfirm(false); setShowEditorLeaveConfirm(false); }}>
          <div className="kb-modal-card kb-confirm-modal" onClick={(e) => e.stopPropagation()}>
            <div className="kb-modal-header">
              <div className="kb-modal-title">
                <span>Discard unsaved changes?</span>
              </div>
              <button className="kb-modal-close" onClick={() => { setShowUnsavedConfirm(false); setShowEditorLeaveConfirm(false); }} aria-label="Close">
                <FiX size={16} />
              </button>
            </div>
            <div className="kb-modal-body">
              <p className="kb-confirm-text">Your changes have not been saved and will be lost if you leave this editor.</p>
              <div className="kb-confirm-actions">
                <button type="button" className="kb-editor-btn kb-editor-btn-cancel" onClick={() => { setShowUnsavedConfirm(false); setShowEditorLeaveConfirm(false); }}>Continue editing</button>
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
