import { Combobox } from "@base-ui/react/combobox";
import {
  getCountries,
  getCountryCallingCode,
  type CountryCode,
} from "libphonenumber-js";
import "country-flag-icons/3x2/flags.css";
import chevronDown from "@/assets/auth/chevron-down.svg";
import vietnamFlag from "@/assets/auth/flag-vietnam.svg";
import FocusLine from "./FocusLine";
import "./AuthPopup.css";

const english = new Intl.DisplayNames("en", { type: "region" });
const russian = new Intl.DisplayNames("ru", { type: "region" });
const countryName = (country: CountryCode) => english.of(country) ?? country;
const countries = getCountries().sort((a, b) =>
  countryName(a).localeCompare(countryName(b), "en"),
);

function matchesCountry(country: CountryCode, query: string) {
  const search = query.trim().toLowerCase();
  return (
    country.toLowerCase() === search ||
    countryName(country).toLowerCase().includes(search) ||
    russian.of(country)?.toLowerCase().includes(search) ||
    getCountryCallingCode(country).startsWith(search.replace(/^\+/, ""))
  );
}

function Flag({ country }: { country: CountryCode }) {
  if (country === "VN") {
    return <img src={vietnamFlag} alt="" className="shrink-0" />;
  }
  return (
    <span aria-hidden="true" className={`flag:${country} shrink-0 text-base`} />
  );
}

type CountrySelectProps = {
  value: CountryCode;
  disabled?: boolean;
  onChange: (country: CountryCode) => void;
};

export default function CountrySelect({
  value,
  onChange,
  disabled,
}: CountrySelectProps) {
  return (
    <Combobox.Root
      disabled={disabled}
      items={countries}
      value={value}
      onValueChange={(country) => {
        if (country) onChange(country);
      }}
      itemToStringLabel={countryName}
      filter={matchesCountry}
      autoHighlight
    >
      <Combobox.Trigger
        aria-label={`Country, ${countryName(value)}, +${getCountryCallingCode(value)}`}
        className="group text-subtitle-2 flex min-h-11 w-full items-center gap-2 rounded-field text-left text-content-secondary hover:text-content data-popup-open:text-content motion-safe:transition-colors"
      >
        <Flag country={value} />
        <span>{countryName(value)}</span>
        <img
          src={chevronDown}
          alt=""
          className="shrink-0 group-data-popup-open:rotate-180 motion-safe:transition-transform motion-safe:duration-200"
        />
      </Combobox.Trigger>
      <Combobox.Portal>
        <Combobox.Positioner
          align="start"
          sideOffset={4}
          className="z-10 w-(--anchor-width)"
        >
          <Combobox.Popup
            lang="en"
            className="auth-popup text-subtitle-2 flex max-h-[min(20rem,var(--available-height))] flex-col overflow-hidden rounded-card bg-canvas text-content shadow-lg ring-1 ring-divider"
          >
            <div className="group relative shrink-0 shadow-[inset_0_-1px_var(--color-line)]">
              <Combobox.Input
                aria-label="Search by country or calling code"
                placeholder="Search by country or code"
                className="h-12 w-full px-4 text-base outline-none focus:bg-primary/5 motion-safe:transition-colors motion-safe:duration-200"
              />
              <FocusLine />
            </div>
            <Combobox.Empty className="px-4 text-content-secondary not-empty:py-3">
              No countries found
            </Combobox.Empty>
            <Combobox.List className="overflow-y-auto overscroll-contain">
              {(country: CountryCode) => (
                <Combobox.Item
                  key={country}
                  value={country}
                  className="flex min-h-11 cursor-pointer items-center gap-2 px-4 py-2 data-highlighted:bg-surface data-selected:bg-primary/10 data-selected:font-medium motion-safe:transition-colors motion-safe:duration-100"
                >
                  <Flag country={country} />
                  <span>{countryName(country)}</span>
                  <span className="ml-auto text-content-secondary">
                    +{getCountryCallingCode(country)}
                  </span>
                </Combobox.Item>
              )}
            </Combobox.List>
          </Combobox.Popup>
        </Combobox.Positioner>
      </Combobox.Portal>
    </Combobox.Root>
  );
}
