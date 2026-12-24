import { Logo } from "./Logo";

const stijl =
  "inline-flex min-h-11 items-center rounded-md px-2.5 text-[15px] font-medium text-[#d5dff0] no-underline transition-colors hover:bg-white/10 hover:text-white sm:px-4 sm:text-base";

export function Header() {
  return (
    <header className="band sticky top-0 z-20 bg-nacht text-white">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-2">
        <a href="#home" aria-label="StudyHub, naar boven" className="flex min-h-11 items-center text-white no-underline">
          <Logo />
        </a>
        <nav aria-label="Hoofdnavigatie" className="-mr-2.5 flex sm:-mr-4 sm:gap-1">
          <a href="#home" className={stijl}>Home</a>
          <a href="#vakken" className={stijl}>Vakken</a>
          <a href="#over" aria-label="Over StudyHub" className={stijl}>
            Over<span className="hidden sm:inline">&nbsp;StudyHub</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
