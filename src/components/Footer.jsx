import { useState } from "react";
import { Link } from "react-router";
import { useToast } from "../context/ToastContext";

const shopLinks = [
  { label: "New Arrivals", to: "/new-arrivals" },
  { label: "Pants", to: "/pants" },
  { label: "Shirts", to: "/shirts" },
  { label: "Hoodies", to: "/hoodies" },
  { label: "Outerwear", to: "/outerwear" },
  { label: "Belts", to: "/belts" },
];

const contactLinks = [
  { label: "Contact us", to: "/contact" },
  { label: "Shipping", to: "/shipping" },
  { label: "Returns", to: "/returns" },
  { label: "FAQ", to: "/faq" },
];

export default function Footer() {
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      toast.error("Please enter a valid email address.", "Invalid Email");
      return;
    }

    setSubscribed(true);
    setFirstName("");
    setEmail("");
    toast.success("You have joined the Vechinero circle.", "Subscribed");
  };

  return (
    <footer className="relative w-full overflow-hidden bg-brand pt-16 lg:pt-[88px]">
      <div className="page-container">
        {/* Top Section: Newsletter + Navigation Columns */}
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:gap-[83px]">
          {/* Left: Join the Vechinero Circle */}
          <div className="flex w-full max-w-[669px] flex-col gap-[31px]">
            <div className="flex max-w-[565px] flex-col gap-4">
              <h2 className="font-sans text-3xl font-medium text-white sm:text-5xl lg:text-[56px] lg:leading-[75px]">
                Join the
                <br />
                Vechinero circle
              </h2>
              <p className="font-sans text-base leading-[25px] font-normal text-on-brand-muted sm:text-[20px]">
                First access to drops, private events in Lagos, and the
                editorial.
              </p>
            </div>

            {/* Dashed Newsletter Wrapper */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="w-full border border-dashed border-dashed-line px-[11px] py-[10px]"
            >
              <div className="flex flex-col gap-2 bg-surface p-1.5 sm:min-h-[56px] sm:flex-row sm:items-center sm:gap-2">
                <input
                  type="text"
                  placeholder="First Name"
                  value={firstName}
                  onChange={(e) => {
                    setFirstName(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  className="h-[45px] w-full rounded-ui bg-input px-[23px] font-sans text-[16px] leading-[19px] text-ink placeholder:text-placeholder outline-none sm:w-[192px] sm:shrink-0"
                />

                <input
                  type="email"
                  placeholder="E-mail address"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  className="h-[45px] w-full flex-1 rounded-ui bg-input px-[23px] font-sans text-[16px] leading-[19px] text-ink placeholder:text-placeholder outline-none"
                />

                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="flex h-[45px] w-full shrink-0 items-center justify-center rounded-ui bg-brand-accent text-white transition-colors duration-200 hover:bg-brand-hover sm:w-[45px]"
                >
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.6}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12h14m-6-6 6 6-6 6"
                    />
                  </svg>
                </button>
              </div>
            </form>

            {subscribed && (
              <p className="font-sans text-sm text-on-brand-muted">
                Welcome to the Vechinero circle.
              </p>
            )}
          </div>

          {/* Right: Shop & Contact Columns */}
          <div className="grid grid-cols-2 gap-12 sm:gap-20 lg:gap-[83px]">
            <div className="flex flex-col gap-[22px]">
              <h3 className="font-sans text-[14px] leading-[20px] font-normal tracking-[0.01em] text-footer-label sm:text-[16px]">
                Shop
              </h3>
              <ul className="flex flex-col gap-4">
                {shopLinks.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="font-sans text-base leading-[25px] font-normal text-white transition-opacity duration-200 hover:opacity-75 sm:text-[20px]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-[22px]">
              <h3 className="font-sans text-[14px] leading-[20px] font-normal tracking-[0.01em] text-footer-label sm:text-[16px]">
                Contact
              </h3>
              <ul className="flex flex-col gap-4">
                {contactLinks.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="font-sans text-base leading-[25px] font-normal text-white transition-opacity duration-200 hover:opacity-75 sm:text-[20px]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Divider Line + Bottom Legal Bar */}
        <div className="mt-14 border-t border-footer-line pt-7 lg:mt-[57px] lg:pt-[31px]">
          <div className="flex flex-col items-start justify-between gap-4 font-sans text-xs leading-[20px] tracking-[0.01em] text-footer-legal sm:flex-row sm:items-center sm:text-[16px]">
            <p>© {new Date().getFullYear()} Vechinero · Lagos, Nigeria</p>
            <div className="flex items-center gap-6">
              <Link
                to="/privacy"
                className="transition-colors hover:text-white"
              >
                Privacy
              </Link>
              <Link to="/terms" className="transition-colors hover:text-white">
                Terms
              </Link>
              <Link
                to="/cookies"
                className="transition-colors hover:text-white"
              >
                Cookies
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Giant Bottom Watermark */}
      <div className="mt-6 w-full select-none overflow-hidden px-1.5 text-center lg:mt-4">
        <p className="font-serif text-[15.5vw] leading-[0.88] font-medium text-white opacity-[0.36] xl:text-[300px]">
          VECHINERO
        </p>
      </div>
    </footer>
  );
}
