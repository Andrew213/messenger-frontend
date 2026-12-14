import { useState, type SubmitEvent } from "react";
import parsePhoneNumber, {
  getCountryCallingCode,
  parseIncompletePhoneNumber,
  type CountryCode,
} from "libphonenumber-js";
import divider from "@/assets/auth/phone-divider.svg";
import next from "@/assets/auth/phone-next.svg";
import CountrySelect from "./CountrySelect";
import FocusLine from "./FocusLine";

export default function PhoneForm() {
  const [country, setCountry] = useState<CountryCode>("VN");
  const [number, setNumber] = useState("");
  const [checked, setChecked] = useState(false);

  const code = getCountryCallingCode(country);
  const phone = checked ? parsePhoneNumber(number, country) : undefined;
  const invalid = checked && (!phone?.isValid() || phone.country !== country);
  const internationalInput = number.startsWith("+");

  function changeCountry(value: CountryCode) {
    // An unfinished international prefix must not override a manual selection.
    if (internationalInput)
      setNumber(parsePhoneNumber(number)?.nationalNumber ?? "");
    setCountry(value);
    setChecked(false);
  }

  function changeNumber(input: string) {
    setChecked(false);
    const digits = parseIncompletePhoneNumber(input);
    // Pasting or autofilling a full international number also sets the selector.
    const international = digits.startsWith("+")
      ? parsePhoneNumber(digits)
      : undefined;
    if (international?.country) {
      setCountry(international.country);
      setNumber(international.nationalNumber);
    } else {
      setNumber(digits);
    }
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setChecked(true);
  }

  return (
    <>
      <div className="mt-3.5 mb-1.5">
        <CountrySelect value={country} onChange={changeCountry} />
      </div>
      <form onSubmit={handleSubmit}>
        <label
          className={`group type-subtitle-2 relative flex h-12 items-center rounded-field px-4 motion-safe:transition-colors motion-safe:duration-200 ${
            invalid
              ? "bg-danger/10 shadow-[inset_0_-1px_var(--color-red)]"
              : "bg-surface focus-within:bg-primary/10"
          }`}
        >
          {!internationalInput && (
            <>
              <span className="min-w-6" id="calling-code">
                +{code}
              </span>
              <img
                src={divider}
                alt=""
                className="ml-[15.25px] mr-[14.25px] shrink-0"
              />
            </>
          )}
          <input
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            enterKeyHint="next"
            name="phone"
            aria-label="Your phone number"
            aria-invalid={invalid}
            aria-describedby={
              internationalInput ? "phone-status" : "calling-code phone-status"
            }
            required
            placeholder="Your phone number"
            value={number}
            onChange={(event) => changeNumber(event.target.value)}
            className="h-full min-w-0 flex-1 caret-primary outline-none placeholder:text-content-secondary/50 pointer-coarse:text-base"
          />
          {!invalid && <FocusLine />}
        </label>
        <div className="mt-6 flex items-start justify-between gap-4">
          <p
            id="phone-status"
            role="status"
            className={`text-subtitle-2 ${invalid ? "text-danger" : "text-content-secondary"}`}
          >
            {invalid
              ? "Enter a valid phone number for the selected country."
              : phone && (
                  <>
                    International format
                    <span className="type-subtitle-3 block text-content">
                      {phone.formatInternational()}
                    </span>
                  </>
                )}
          </p>
          {number && (!checked || invalid) && (
            <button
              type="submit"
              aria-label="Continue"
              className="relative size-12 shrink-0 rounded-full motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 motion-safe:active:scale-95"
            >
              <img
                src={next}
                alt=""
                className="pointer-events-none absolute -top-2.5 -left-5 max-w-none"
              />
            </button>
          )}
        </div>
      </form>
    </>
  );
}
