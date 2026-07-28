"use client";

import { cn } from "@hackathon-deepmind/ui/lib/utils";
import { LogoIcon } from "@hackathon-deepmind/ui/components/logo";
import { Button } from "@hackathon-deepmind/ui/components/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@hackathon-deepmind/ui/components/sidebar";
import { AppSearch } from "./app-search";
import { navGroups } from "./app-shared";
import { CustomTrigger } from "./custom-triggers";
import { LatestChange } from "./latest.changes";
import { ThemeSwitcher } from "./theme-switcher";
import { SettingsIcon } from "lucide-react";

export function AppSidebar() {
  return (
    <Sidebar
      className={cn(
        "*:data-[slot=sidebar-inner]:bg-background",
        "transition-[left,right,top,width]",
      )}
      collapsible="icon"
      variant="sidebar"
    >
      <SidebarHeader className="h-(--app-header-height,3rem) flex-row items-center justify-between">
        <Button
          variant="ghost"
          render={<a href="#link" />}
        >
          <LogoIcon />
          <span className="font-medium">Ikiraro</span>
        </Button>
        <CustomTrigger place="sidebar" />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <AppSearch />
        </SidebarGroup>
        {navGroups.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel className="group-data-[collapsible=icon]:pointer-events-none">
              {group.label}
            </SidebarGroupLabel>
            <SidebarMenu>
              {group.items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    isActive={item.isActive}
                    tooltip={item.title}
                    render={<a href={item.path} />}
                  >
                    {item.icon}
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="px-4">
        <LatestChange />
        <div className="flex items-center pt-4 pb-2">
          <ThemeSwitcher />
          <Button
            className="text-muted-foreground"
            size="icon-sm"
            variant="ghost"
            render={<a aria-label="Settings" href="#" />}
          >
            <SettingsIcon />
          </Button>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
