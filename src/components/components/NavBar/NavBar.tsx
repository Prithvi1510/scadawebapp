import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

import { useNavigate } from "react-router-dom";

/* Hook */
import { useClock } from "../../../hooks/useClock";

/* Logo */
// import FleetProLogo from "@/assets/navbarIcons/fleetproicon.png";
import logo from "../../../assets/mantena_in.png";

export interface NavbarProps extends HTMLAttributes<HTMLElement> {
  siteName: string;

  temperature: number | string;
  windSpeed: number | string;
  windDirection?: string;
  energy: number | string;

  numberOfSites: number;
  numberOfOnlineSites: number;

  userName: string;
  userStatus: string;
  avatarSrc?: string;

  onSearchClick?: () => void;
  onUserClick?: () => void;
}

export default function Navbar({
  siteName,
  temperature,
  windSpeed,
  windDirection,
  energy,
  userName,
  userStatus,
  avatarSrc,
  numberOfSites,
  numberOfOnlineSites,
  onSearchClick,
  onUserClick,
  className,
  ...props
}: NavbarProps) {
  const time = useClock();
  const navigate = useNavigate() 

  return (
    <header
      className={cn(
        /* Positioning */
        "fixed top-0 left-0 z-[1200] w-full",

        /* Layout */
        "flex items-center justify-between",
        "min-h-12 px-4",

        /* Surface */
        "border-b border-border bg-background",

        className
      )}
      {...props}
    >
      {/* LEFT SECTION */}
      <div className="flex items-center gap-4">
        {/* BRAND */}
        <div className="flex items-center gap-2">
          <img
            src={logo}
            alt="Site Logo"
            className="h-16 w-16 object-contain cursor-pointer"
            onClick={() => navigate("/")}
          />
        </div>

        {/* CONTEXT */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span>{siteName}</span>
          <span className="text-xs">•</span>
          <span>{time}</span>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-4 text-sm">
        <div className="flex items-center gap-6 text-right">
          <span>
            Total Sites: <b>{numberOfSites}</b>
          </span>
          <span>
            Online: <b>{numberOfOnlineSites}</b>
          </span>
        </div>
      </div>
    </header>
  );
}
