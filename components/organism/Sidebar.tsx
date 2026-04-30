"use client";
import Link from "next/link";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "../ui/sidebar";
import { Home, Lightbulb, Settings, Sparkles, Wand2, Grid } from "lucide-react";
import { LogoutButton } from "../molecules/Logout";

const MENU_ITEMS = [
  { icon: Grid, label: "Dashboard Project", href: "/dashboard" },
  { icon: Wand2, label: "Generate Baru", href: "/builder/new" },
];
const AppSidebar = () => {
  return (
    <Sidebar
      // "offcanvas" = slide-over overlay di mobile, collapse ke icon di desktop
      collapsible="offcanvas"
      className=" text-black"
    >
      <SidebarHeader className="border-b border-border/60">
        <Link href="/" className="flex items-center gap-2 px-2 py-2">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-violet-500 to-fuchsia-500 shadow-md shadow-violet-500/30">
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          {/* Teks logo: sembunyi saat collapsed (icon mode), tampil saat expanded */}
          <div className="flex flex-col group-data-[collapsible=offcanvas]:hidden md:group-data-[state=expanded]:flex md:flex">
            <span className="text-sm font-semibold leading-none tracking-tight">
              PageForge AI
            </span>
            <span className="mt-1 text-[11px] text-black">
              Sales Page Builder
            </span>
          </div>
        </Link>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {MENU_ITEMS.map((item: any) => (
                <SidebarMenuItem key={item.label}>
                  <SidebarMenuButton
                    asChild
                    isActive={item.active}
                    tooltip={item.label}
                  >
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        {/* Pro Tip card: sembunyi saat offcanvas collapsed */}
        <div className="rounded-2xl border border-violet-200 bg-linear-to-br from-violet-50 to-fuchsia-50 p-4 group-data-[collapsible=offcanvas]:hidden md:block">
          <div className="mb-2 flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-violet-600" />
            <span className="text-xs font-semibold text-violet-900">
              Pro Tip
            </span>
          </div>
          <p className="text-xs leading-relaxed text-violet-900/80">
            Deskripsi yang spesifik & fitur konkret menghasilkan copy yang jauh
            lebih convert.
          </p>
        </div>
        <LogoutButton />
      </SidebarFooter>
    </Sidebar>
  );
};

export default AppSidebar;
