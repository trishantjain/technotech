import React from "react";
import "./PasswordPrompt.css";

const OTPPrompt = ({ onSubmit, onCancel, warningSign }) => {
  const [otpDetails, setOtpDetails] = React.useState({
    mobileNumber: "",
    smsGateIP: "192.168.1.10",
  });

  React.useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        onCancel();
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [onCancel]);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onSubmit(otpDetails.mobileNumber, otpDetails.smsGateIP);
    } else if (e.key === "Escape") {
      onCancel();
    }
  };

  return (
    <div className="password-modal-overlay">
      <div
        className="password-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Admin password prompt"
      >
        <h3>🔒 Enter Details</h3>
        {/* {warningSign && <p className="mt-3 text-red-500">{warningSign}</p>} */}
        <form
          autoComplete="off"
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit(otpDetails.mobileNumber, otpDetails.smsGateIP);
          }}
        >
          <input
            className="text-black"
            type="text"
            name="mobile-number"
            autoComplete="new-password"
            autoFocus
            value={otpDetails.mobileNumber}
            onChange={(e) =>
              setOtpDetails({ ...otpDetails, mobileNumber: e.target.value })
            }
            onKeyDown={handleKeyDown}
            placeholder="Mobile Number"
          />
          <input
            className="text-black"
            type="text"
            name="sms-gateway-ip"
            autoComplete="new-password"
            autoFocus
            value={otpDetails.smsGateIP}
            onChange={(e) =>
              setOtpDetails({ ...otpDetails, smsGateIP: e.target.value })
            }
            onKeyDown={handleKeyDown}
            placeholder="SMS Gateway IP"
          />
          <div className="password-modal-buttons">
            <button type="submit">✅ Send OTP</button>
            <button type="button" onClick={onCancel}>
              ❌ Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OTPPrompt;
