import React, { useState } from "react";

const AcceptPayment = ({ isOpen, setIsOpen }) => {
  const [selectedMethod, setSelectedMethod] = useState("creditCard");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [cardHolder, setCardHolder] = useState("Abdul Shakoor");
  const [country, setCountry] = useState("Pakistan");
  const [saveCard, setSaveCard] = useState(true);

  const handleMethodSelect = (method) => {
    setSelectedMethod(method);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Payment method saved:", {
      selectedMethod,
      cardNumber,
      expiry,
      cvc,
      cardHolder,
      country,
      saveCard,
    });
  };

  return (
    <div className="w-full bg-white bg-opacity-50 flex p-2 py-8 items-center justify-center">
      {isOpen ? (
        <div className="bg-white rounded-3xl w-full max-w-xl mx-4 p-4 relative shadow-2xl">
          {/* Close Button */}
          {/* <button
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-6 text-3xl text-gray-500 hover:text-gray-700"
          >
            ×
          </button> */}

          {/* Title */}
          <h2 className="text-xl font-semibold text-gray-800 mb-8">
            Select Payment Method
          </h2>

          {/* Payment Method Tabs */}
          <div className="flex gap-3 mb-8">
            <button
              onClick={() => handleMethodSelect("creditCard")}
              className={`flex-1 py-4 rounded-xl border-2 flex items-center justify-center gap-3 font-medium transition-all ${
                selectedMethod === "creditCard"
                  ? "border-blue-600 bg-gradient-to-r from-[#1F38A1] to-[#0031FF] text-white shadow-lg"
                  : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
              }`}
            >
              <span className="text-2xl">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    width="48"
                    height="48"
                    rx="8"
                    fill="url(#paint0_linear_123_13177)"
                  />
                  <path
                    d="M29.6 28.8C29.3878 28.8 29.1843 28.8843 29.0343 29.0343C28.8842 29.1844 28.8 29.3879 28.8 29.6C28.8 29.8122 28.8842 30.0157 29.0343 30.1657C29.1843 30.3157 29.3878 30.4 29.6 30.4H32.8C33.0121 30.4 33.2156 30.3157 33.3656 30.1657C33.5157 30.0157 33.6 29.8122 33.6 29.6C33.6 29.3879 33.5157 29.1844 33.3656 29.0343C33.2156 28.8843 33.0121 28.8 32.8 28.8H29.6ZM11.2 18.8C11.2 17.6331 11.6635 16.5139 12.4887 15.6888C13.3138 14.8636 14.433 14.4 15.6 14.4H32.4C33.5669 14.4 34.6861 14.8636 35.5112 15.6888C36.3364 16.5139 36.8 17.6331 36.8 18.8V29.2C36.8 30.367 36.3364 31.4861 35.5112 32.3113C34.6861 33.1365 33.5669 33.6 32.4 33.6H15.6C14.433 33.6 13.3138 33.1365 12.4887 32.3113C11.6635 31.4861 11.2 30.367 11.2 29.2V18.8ZM15.6 16C14.8573 16 14.1452 16.295 13.6201 16.8201C13.095 17.3452 12.8 18.0574 12.8 18.8V20.8H35.2V18.8C35.2 18.0574 34.905 17.3452 34.3799 16.8201C33.8547 16.295 33.1426 16 32.4 16H15.6ZM35.2 22.4H12.8V29.2C12.8 30.7456 14.0544 32 15.6 32H32.4C33.1426 32 33.8547 31.705 34.3799 31.1799C34.905 30.6548 35.2 29.9426 35.2 29.2V22.4Z"
                    fill="black"
                  />
                  <defs>
                    <linearGradient
                      id="paint0_linear_123_13177"
                      x1="24"
                      y1="3.5"
                      x2="24"
                      y2="48"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#B4B4B4" />
                      <stop offset="0.528846" stopColor="#DBDBDB" />
                      <stop offset="1" stopColor="#B4B4B4" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              {/* Credit Card */}
            </button>

            <button
              onClick={() => handleMethodSelect("bank")}
              className={`flex-1 py-4 rounded-xl border-2 flex items-center justify-center gap-3 font-medium transition-all ${
                selectedMethod === "bank"
                  ? "border-blue-600 bg-gradient-to-r from-[#1F38A1] to-[#0031FF] text-white shadow-lg"
                  : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
              }`}
            >
              <span className="text-2xl">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    width="48"
                    height="48"
                    rx="8"
                    fill="url(#paint0_linear_164_17986)"
                  />
                  <path
                    d="M24 17.3984C24.3537 17.3984 24.6929 17.2579 24.943 17.0078C25.1931 16.7577 25.3336 16.4185 25.3336 16.0648C25.3336 15.7111 25.1931 15.3719 24.943 15.1218C24.6929 14.8717 24.3537 14.7312 24 14.7312C23.6463 14.7312 23.3071 14.8717 23.057 15.1218C22.8069 15.3719 22.6664 15.7111 22.6664 16.0648C22.6664 16.4185 22.8069 16.7577 23.057 17.0078C23.3071 17.2579 23.6463 17.3984 24 17.3984ZM33.6 29.344V20.8H33.7472C35.176 20.8 35.7632 18.9632 34.5952 18.136L25.2352 11.4928C24.8746 11.2358 24.4429 11.0977 24 11.0977C23.5572 11.0977 23.1254 11.2358 22.7648 11.4928L13.4016 18.136C12.2368 18.9632 12.8208 20.7984 14.2496 20.7984H14.4V29.3424C13.4384 29.96 12.8 31.0384 12.8 32.2656V34.3984C12.8 34.6106 12.8843 34.8141 13.0343 34.9641C13.1844 35.1142 13.3879 35.1984 13.6 35.1984H34.4C34.6122 35.1984 34.8157 35.1142 34.9657 34.9641C35.1157 34.8141 35.2 34.6106 35.2 34.3984V32.2656C35.2 31.0384 34.5632 29.96 33.6 29.344ZM23.6896 12.7984C23.7794 12.734 23.8871 12.6993 23.9976 12.6993C24.1081 12.6993 24.2159 12.734 24.3056 12.7984L33.328 19.1984H14.6688L23.6896 12.7984ZM31.9968 20.7984V28.808C31.9085 28.8012 31.8199 28.798 31.7312 28.7984H28.7968V20.8L31.9968 20.7984ZM16 28.808V20.8H19.2V28.8H16.2656C16.176 28.8 16.087 28.8032 15.9984 28.8096M16.2656 30.4H31.7328C32.7632 30.4 33.5984 31.2352 33.5984 32.2672V33.6H14.4V32.2672C14.4 31.2352 15.2352 30.4 16.2656 30.4ZM23.2 28.8H20.8V20.8H23.2V28.8ZM24.8 28.8V20.8H27.2V28.8H24.8Z"
                    fill="black"
                  />
                  <defs>
                    <linearGradient
                      id="paint0_linear_164_17986"
                      x1="24"
                      y1="3.5"
                      x2="24"
                      y2="48"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#B4B4B4" />
                      <stop offset="0.528846" stopColor="#DBDBDB" />
                      <stop offset="1" stopColor="#B4B4B4" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              {/* Bank Transfer */}
            </button>

            <button
              onClick={() => handleMethodSelect("easy_paisa")}
              className={`flex-1 py-4 rounded-xl border-2 flex items-center justify-center gap-3 font-medium transition-all ${
                selectedMethod === "easy_paisa"
                  ? "border-blue-600 bg-gradient-to-r from-[#1F38A1] to-[#0031FF] text-white shadow-lg"
                  : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
              }`}
            >
              <span className="text-2xl">
                <svg
                  width="48"
                  height="48"
                  viewBox="0 0 48 48"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <rect
                    width="48"
                    height="48"
                    rx="8"
                    fill="url(#paint0_linear_164_17989)"
                  />
                  <path
                    d="M18.1547 37.3333C17.5573 37.3333 17.0489 37.1235 16.6293 36.704C16.2098 36.2844 16 35.7764 16 35.18V12.82C16 12.2066 16.2058 11.6946 16.6173 11.284C17.0289 10.8733 17.5413 10.6675 18.1547 10.6666H29.9493C30.5449 10.6666 31.0529 10.8764 31.4733 11.296C31.8929 11.7155 32.1027 12.224 32.1027 12.8213V17.1066C32.4342 17.1422 32.7222 17.28 32.9667 17.52C33.2111 17.7591 33.3333 18.0471 33.3333 18.384V20.7426C33.3333 21.0795 33.2111 21.3675 32.9667 21.6066C32.7222 21.8457 32.4342 21.9835 32.1027 22.02V35.1786C32.1027 35.7742 31.8929 36.2822 31.4733 36.7026C31.0538 37.1222 30.5458 37.332 29.9493 37.332L18.1547 37.3333ZM18.1547 36H29.9493C30.1884 36 30.3849 35.9231 30.5387 35.7693C30.6924 35.6155 30.7693 35.4191 30.7693 35.18V12.82C30.7693 12.5808 30.6924 12.3844 30.5387 12.2306C30.3849 12.0768 30.1884 12 29.9493 12H18.1547C17.9147 12 17.7178 12.0768 17.564 12.2306C17.4102 12.3844 17.3333 12.5813 17.3333 12.8213V35.18C17.3333 35.4191 17.4102 35.6155 17.564 35.7693C17.7178 35.9231 17.9147 36 18.1547 36ZM24.052 16.4106C24.3436 16.4106 24.5871 16.3128 24.7827 16.1173C24.9782 15.9217 25.076 15.6773 25.076 15.384C25.076 15.0906 24.9782 14.8466 24.7827 14.652C24.5871 14.4573 24.3431 14.3595 24.0507 14.3586C23.7582 14.3577 23.5142 14.4555 23.3187 14.652C23.1231 14.8484 23.0253 15.0928 23.0253 15.3853C23.0253 15.6777 23.1231 15.9213 23.3187 16.116C23.5142 16.3106 23.7587 16.4097 24.052 16.4106Z"
                    fill="black"
                  />
                  <defs>
                    <linearGradient
                      id="paint0_linear_164_17989"
                      x1="24"
                      y1="3.5"
                      x2="24"
                      y2="48"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop stopColor="#B4B4B4" />
                      <stop offset="0.528846" stopColor="#DBDBDB" />
                      <stop offset="1" stopColor="#B4B4B4" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              {/* Easy paisa */}
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <h3 className="text-lg font-semibold text-gray-700 mb-4">
              Card Information
            </h3>

            {/* Card Number */}
            <div className="relative mb-5">
              <input
                type="text"
                placeholder="1234 3456 5678 3422"
                value={cardNumber}
                onChange={(e) =>
                  setCardNumber(
                    e.target.value
                      .replace(/\D/g, "")
                      .replace(/(\d{4})/g, "$1 ")
                      .trim()
                  )
                }
                maxLength={19}
                className="w-full px-5 py-4 text-lg bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-2">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png"
                  alt="Visa"
                  className="h-2"
                />
                {/* <img
                  src="https://upload.wikimedia.org/wikipedia/commons/a/a4/Mastercard_2022_logo.svg"
                  alt="Mastercard"
                  className="h-8"
                /> */}
              </div>
            </div>

            {/* Expiry & CVC */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <input
                type="text"
                placeholder="MM / YY"
                value={expiry}
                onChange={(e) =>
                  setExpiry(
                    e.target.value
                      .replace(/\D/g, "")
                      .replace(/^(\d{2})(\d{0,2})$/, "$1 / $2")
                  )
                }
                maxLength={7}
                className="px-5 py-4 text-lg bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="text"
                placeholder="CVC"
                value={cvc}
                onChange={(e) => setCvc(e.target.value.replace(/\D/g, ""))}
                maxLength={4}
                className="px-5 py-4 text-lg bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Cardholder Name */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Cardholder Name
              </label>
              <input
                type="text"
                value={cardHolder}
                onChange={(e) => setCardHolder(e.target.value)}
                className="w-full px-5 py-4 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Country */}
            <div className="mb-8">
              <label className="block text-sm font-medium text-gray-600 mb-2">
                Country or Region
              </label>
              <select
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full px-5 py-4 bg-gray-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='gray' viewBox='0 0 20 20'%3e%3cpath d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`,
                  backgroundPosition: "right 1rem center",
                  backgroundRepeat: "no-repeat",
                  backgroundSize: "12px",
                }}
              >
                <option>United States</option>
                <option>Pakistan</option>
                <option>United Kingdom</option>
                <option>Canada</option>
                <option>India</option>
                <option>Australia</option>
              </select>
            </div>

            {/* Save Card Checkbox */}
            <div className="flex items-center gap-3 mb-10">
              <input
                type="checkbox"
                id="saveCard"
                checked={saveCard}
                onChange={(e) => setSaveCard(e.target.checked)}
                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
              />
              <label htmlFor="saveCard" className="text-gray-700 font-medium">
                Save card for future use
              </label>
            </div>

            {/* Buttons */}
            <div className="flex justify-center md:justify-end gap-4">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-8 w-full py-3 border border-gray-300 rounded-full font-semibold text-gray-700 hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-10 w-full py-3 rounded-full font-semibold text-white bg-gradient-to-r from-[#1F38A1] to-[#0031FF] shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="text-md font-medium bg-white shadow-2xl px-4 py-2 border-r-2 border-l-2  rounded-3xl"
        >
          Select a Payment Method
        </button>
      )}
    </div>
  );
};

export default AcceptPayment;
