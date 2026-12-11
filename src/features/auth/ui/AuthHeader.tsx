import backIcon from "../../../assets/auth/chevron-back.svg";

export default function AuthHeader() {
  return (
    <header lang="en" className="flex h-22 items-end justify-between px-6 pb-px">
      <button
        type="button"
        aria-label="Back"
        disabled
        className="-ml-2.5 grid size-11 place-items-center"
      >
        <img src={backIcon} width="24" height="24" alt="" />
      </button>
      <button
        type="button"
        disabled
        className="text-subtitle-1 -mr-2.5 h-11 min-w-11 px-2.5 font-normal text-content-secondary"
      >
        Help
      </button>
    </header>
  );
}
