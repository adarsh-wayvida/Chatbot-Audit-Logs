import React, { useState, useRef, useEffect } from "react";
import { FiSettings, FiX, FiChevronDown } from "react-icons/fi";
import "./ReferralProgram.css";

// Custom Dropdown Component matching exact spec inspect overlay
function CustomSelect({ value, onChange, options }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => setIsOpen((prev) => !prev);

  const handleSelect = (optionValue) => {
    onChange(optionValue);
    setIsOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="custom-select-container" ref={dropdownRef}>
      <button 
        type="button" 
        className={`custom-select-trigger ${isOpen ? "is-open" : ""}`}
        onClick={toggleDropdown}
      >
        <span>{value}</span>
        <FiChevronDown className={`custom-chevron ${isOpen ? "rotate" : ""}`} size={16} />
      </button>

      {isOpen && (
        <div className="custom-select-menu">
          {options.map((opt) => (
            <div
              key={opt.value}
              className={`custom-select-option ${value === opt.value ? "selected" : ""}`}
              onClick={() => handleSelect(opt.value)}
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ReferralProgram() {
  const [itemCount] = useState(11);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Conversion Rate State - Updated default to 100 Wayvida Coin = ₹1
  const [wayvidaCoin, setWayvidaCoin] = useState("100");
  const [rupee, setRupee] = useState("1");

  // Referral Rewards State - Empty values with placeholders
  const [rewards, setRewards] = useState([
    { id: 1, eventType: "Sign Up", referrerPoints: "", recipientPoints: "" },
    { id: 2, eventType: "Course", referrerPoints: "", recipientPoints: "" }
  ]);

  const eventOptions = [
    { label: "Sign Up", value: "Sign Up" },
    { label: "Course", value: "Course" }
  ];

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  const handleRewardChange = (id, field, value) => {
    setRewards((prev) =>
      prev.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  return (
    <div className="referral-program-page">
      {/* HEADER SECTION: TITLE ON LEFT, REFERRAL SETTINGS BUTTON ON RIGHT */}
      <div className="audit-top-header-row">
        <div className="kb-header-left-group">
          <h2 className="audit-log-title">
            Referral Program ({itemCount})
          </h2>
        </div>

        {/* ONLY ONE PRIMARY BUTTON ON THE RIGHT NAMED 'Referral Settings' */}
        <button 
          type="button" 
          className="referral-settings-btn"
          onClick={handleOpenModal}
        >
          <FiSettings size={14} />
          <span>Referral Settings</span>
        </button>
      </div>

      {/* SCREENSHOT CONTAINER - CLEAN & BORDERLESS */}
      <div className="referral-image-container">
        <img 
          src="/referral-program-table.png" 
          alt="Referral Program Table" 
          className="referral-table-img" 
        />
      </div>

      {/* REFERRAL SETTINGS MODAL */}
      {isModalOpen && (
        <div className="referral-modal-overlay" onClick={handleCloseModal}>
          <div className="referral-modal-card" onClick={(e) => e.stopPropagation()}>
            {/* MODAL HEADER */}
            <div className="referral-modal-header">
              <h3 className="referral-modal-title">Referral Settings</h3>
              <button 
                type="button" 
                className="referral-modal-close-btn"
                onClick={handleCloseModal}
              >
                <FiX size={18} />
              </button>
            </div>

            {/* MODAL BODY */}
            <div className="referral-modal-body">
              {/* SECTION 1: CONVERSION RATE */}
              <div className="modal-section">
                <h4 className="modal-section-title">Conversion Rate</h4>
                <div className="conversion-rate-row">
                  <div className="conversion-field">
                    <label className="modal-field-label">Wayvida Coin</label>
                    <input
                      type="number"
                      className="modal-field-input"
                      value={wayvidaCoin}
                      onChange={(e) => setWayvidaCoin(e.target.value)}
                    />
                  </div>

                  <span className="conversion-equals-sign">=</span>

                  <div className="conversion-field">
                    <label className="modal-field-label">Rupee (₹)</label>
                    <input
                      type="number"
                      className="modal-field-input"
                      value={rupee}
                      onChange={(e) => setRupee(e.target.value)}
                    />
                  </div>
                </div>

                <div className="conversion-summary-text">
                  {wayvidaCoin || 0} Wayvida Coin = ₹{rupee || 0}
                </div>
              </div>

              <div className="modal-section-divider"></div>

              {/* SECTION 2: REFERRAL REWARDS */}
              <div className="modal-section">
                <h4 className="modal-section-title">Referral Rewards</h4>
                
                <div className="rewards-grid-header">
                  <div className="rewards-header-cell">Event Type</div>
                  <div className="rewards-header-cell">Referrer Points</div>
                  <div className="rewards-header-cell">Recipient Points</div>
                </div>

                <div className="rewards-grid-body">
                  {rewards.map((row) => (
                    <div className="rewards-grid-row" key={row.id}>
                      {/* CUSTOM DROPDOWN COMPONENT */}
                      <div className="rewards-cell">
                        <CustomSelect
                          value={row.eventType}
                          onChange={(val) => handleRewardChange(row.id, "eventType", val)}
                          options={eventOptions}
                        />
                      </div>

                      {/* REFERRER POINTS WITH PLACEHOLDER */}
                      <div className="rewards-cell">
                        <input
                          type="number"
                          className="modal-field-input"
                          placeholder="Referrer Credit"
                          value={row.referrerPoints}
                          onChange={(e) => handleRewardChange(row.id, "referrerPoints", e.target.value)}
                        />
                      </div>

                      {/* RECIPIENT POINTS WITH PLACEHOLDER */}
                      <div className="rewards-cell">
                        <input
                          type="number"
                          className="modal-field-input"
                          placeholder="Recipient Credit"
                          value={row.recipientPoints}
                          onChange={(e) => handleRewardChange(row.id, "recipientPoints", e.target.value)}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* MODAL FOOTER */}
            <div className="referral-modal-footer">
              <button 
                type="button" 
                className="modal-cancel-btn"
                onClick={handleCloseModal}
              >
                Cancel
              </button>
              <button 
                type="button" 
                className="modal-add-btn"
                onClick={handleCloseModal}
              >
                Save Settings
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
