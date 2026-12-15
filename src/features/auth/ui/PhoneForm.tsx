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
import { usePostCall } from "@/features/auth/api/otp/mutationCall";
import { AppError } from "@/shared/api/axios";
import { useNavigate } from "react-router";
import { authRouters } from "@/routes";

export default function PhoneForm() {
  const [country, setCountry] = useState<CountryCode>("RU");
  const [number, setNumber] = useState("");
  const [invalid, setInvalid] = useState(false);
  const { mutate: postCall, isPending, error, reset } = usePostCall();
  const navigate = useNavigate();

  const code = getCountryCallingCode(country);
  const internationalInput = number.startsWith("+");

  function changeCountry(value: CountryCode) {
    if (internationalInput)
      setNumber(parsePhoneNumber(number)?.nationalNumber ?? "");
    setCountry(value);
    setInvalid(false);
    reset();
  }

  function changeNumber(input: string) {
    setInvalid(false);
    if (error) reset();
    const digits = parseIncompletePhoneNumber(input);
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
    if (isPending) return;
    const phone = parsePhoneNumber(number, country);
    if (!phone?.isValid() || phone.country !== country) {
      setInvalid(true);
      return;
    }
    postCall(phone.number, {
      onSuccess({ data }) {
        navigate(`/${authRouters.otp}`, {
          state: {
            phoneNumber: phone.number,
            formattedPhone: phone.formatInternational(),
            expiresAt: data.expiresAt,
            resendAvailableAt: data.resendAvailableAt,
          },
        });
      },
    });
  }

  return (
    <>
      <div className="mt-3.5 mb-1.5">
        <CountrySelect
          value={country}
          onChange={changeCountry}
          disabled={isPending}
        />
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
            readOnly={isPending}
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
            className={`text-subtitle-2 ${invalid || error ? "text-danger" : "text-content-secondary"}`}
          >
            {invalid
              ? "Enter a valid phone number for the selected country."
              : error instanceof AppError && error.status === 429
                ? "Please wait before requesting another call."
                : error
                  ? "Couldn’t place the call. Please try again."
                  : isPending && "Requesting a call…"}
          </p>
          {number && (
            <button
              type="submit"
              disabled={isPending}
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
