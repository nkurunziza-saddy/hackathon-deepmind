import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@hackathon-deepmind/ui/components/breadcrumb";
import { Button } from "@hackathon-deepmind/ui/components/button";
import { Separator } from "@hackathon-deepmind/ui/components/separator";
import { navLinks } from "./app-shared";
import { CustomTrigger } from "./custom-triggers";
import { NavUser } from "./nav-user";
import { HelpCircleIcon, BellIcon } from "lucide-react";

export function AppHeader() {
  const activeItem = navLinks.find((item) => item.isActive);

  return (
    <header className="sticky top-0 z-50 flex h-(--app-header-height) w-full shrink-0 items-center justify-between gap-2 border-b bg-background px-4 md:px-6">
      <div className="flex items-center gap-3">
        <CustomTrigger place="navbar" />
      </div>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbPage>{activeItem?.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>{" "}
      <div className="flex items-center gap-3">
        <Button size="icon-sm" variant="outline">
          <HelpCircleIcon />
        </Button>
        <Button aria-label="Notifications" size="icon-sm" variant="outline">
          <BellIcon />
        </Button>
        <Separator
          className="h-4 data-[orientation=vertical]:self-center"
          orientation="vertical"
        />
        <NavUser />
      </div>
    </header>
  );
}
