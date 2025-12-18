import React from "react";

interface ErrorMessageProps {
  message: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ message }) => {
  return (
    <div className="mt-2 md:mt-3 w-2xl">
      <p
        id="error"
        role="alert"
        className={`text-xs md:text-sm text-yellow-400 ${
          message ? "visible" : "invisible"
        }`}
      >
        {message ? `⚠️ ${message}` : "\u00A0"}
      </p>
    </div>
  );
};

export default ErrorMessage;
