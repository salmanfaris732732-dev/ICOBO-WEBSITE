import { useAuth } from "@/_core/hooks/useAuth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { getLoginUrl } from "@/const";
import { useIsMobile } from "@/hooks/useMobile";
import {
  LayoutDashboard,
  LogOut,
  PanelLeft,
  TrendingUp,
  ShoppingCart,
  Package,
  FileText,
  MessageSquare,
  BarChart3,
  Warehouse,
  Users,
  Settings,
  Sparkles,
  Globe,
  ChevronRight,
} from "lucide-react";
import { CSSProperties, useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { DashboardLayoutSkeleton } from "./DashboardLayoutSkeleton";
import { Button } from "./ui/button";

const ICOBO_LOGO = "https://files.manuscdn.com/user_upload_by_module/session_file/88309412/QHWTXrbVqqLVUPtw.jpg";

type MenuSection = {
  title: string;
  items: {
    icon: React.ComponentType<{ className?: string }>;
    label: string;
    path: string;
    badge?: string;
  }[];
};

const menuSections: MenuSection[] = [
  {
    title: "Overview",
    items: [
      { icon: LayoutDashboard, label: "Command Center", path: "/app/dashboard" },
    ],
  },
  {
    title: "Intelligence",
    items: [
      { icon: TrendingUp, label: "Market Intelligence", path: "/app/market-intelligence" },
      { icon: Sparkles, label: "Icobo AI", path: "/app/ai-assistant" },
    ],
  },
  {
    title: "Operations",
    items: [
      { icon: ShoppingCart, label: "Procurement", path: "/app/procurement" },
      { icon: Package, label: "Orders & Trade", path: "/app/orders" },
      { icon: Warehouse, label: "Inventory", path: "/app/inventory" },
      { icon: FileText, label: "Documents", path: "/app/documents" },
    ],
  },
  {
    title: "Network",
    items: [
      { icon: Users, label: "Suppliers & Buyers", path: "/app/suppliers" },
    ],
  },
  {
    title: "Insights",
    items: [
      { icon: BarChart3, label: "Analytics", path: "/app/analytics" },
    ],
  },
];

const SIDEBAR_WIDTH_KEY = "platform-sidebar-width";
const DEFAULT_WIDTH = 260;
const MIN_WIDTH = 200;
const MAX_WIDTH = 400;

export default function PlatformLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarWidth, setSidebarWidth] = useState(() => {
    const saved = localStorage.getItem(SIDEBAR_WIDTH_KEY);
    return saved ? parseInt(saved, 10) : DEFAULT_WIDTH;
  });
  const { loading, user } = useAuth();

  useEffect(() => {
    localStorage.setItem(SIDEBAR_WIDTH_KEY, sidebarWidth.toString());
  }, [sidebarWidth]);

  if (loading) {
    return <DashboardLayoutSkeleton />;
  }

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <div className="flex flex-col items-center gap-8 p-8 max-w-md w-full">
          <div className="flex flex-col items-center gap-4">
            <img src={ICOBO_LOGO} alt="Icobo Group" className="h-16 w-auto" />
            <h1 className="text-2xl font-semibold tracking-tight text-center font-heading">
              Icobo Flow Platform
            </h1>
            <p className="text-sm text-muted-foreground text-center max-w-sm">
              Enterprise commodity trading and supply chain management. Sign in to access the platform.
            </p>
          </div>
          <Button
            onClick={() => {
              window.location.href = getLoginUrl();
            }}
            size="lg"
            className="w-full bg-chlorophyll text-navy font-semibold hover:bg-chlorophyll/90"
          >
            Sign in to Platform
          </Button>
          <a href="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            Back to Icobo Group website
          </a>
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": `${sidebarWidth}px`,
        } as CSSProperties
      }
    >
      <PlatformLayoutContent setSidebarWidth={setSidebarWidth}>
        {children}
      </PlatformLayoutContent>
    </SidebarProvider>
  );
}

type PlatformLayoutContentProps = {
  children: React.ReactNode;
  setSidebarWidth: (width: number) => void;
};

function PlatformLayoutContent({
  children,
  setSidebarWidth,
}: PlatformLayoutContentProps) {
  const { user, logout } = useAuth();
  const [location, setLocation] = useLocation();
  const { state, toggleSidebar } = useSidebar();
  const isCollapsed = state === "collapsed";
  const [isResizing, setIsResizing] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  // Find active menu item
  const allItems = menuSections.flatMap((s) => s.items);
  const activeMenuItem = allItems.find((item) => location.startsWith(item.path));

  useEffect(() => {
    if (isCollapsed) {
      setIsResizing(false);
    }
  }, [isCollapsed]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isResizing) return;
      const sidebarLeft =
        sidebarRef.current?.getBoundingClientRect().left ?? 0;
      const newWidth = e.clientX - sidebarLeft;
      if (newWidth >= MIN_WIDTH && newWidth <= MAX_WIDTH) {
        setSidebarWidth(newWidth);
      }
    };
    const handleMouseUp = () => setIsResizing(false);

    if (isResizing) {
      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "col-resize";
      document.body.style.userSelect = "none";
    }
    return () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
    };
  }, [isResizing, setSidebarWidth]);

  return (
    <>
      <div className="relative" ref={sidebarRef}>
        <Sidebar
          collapsible="icon"
          className="border-r border-border/50"
          disableTransition={isResizing}
        >
          {/* Header with Icobo branding */}
          <SidebarHeader className="h-16 justify-center border-b border-border/30">
            <div className="flex items-center gap-3 px-2 transition-all w-full">
              <button
                onClick={toggleSidebar}
                className="h-8 w-8 flex items-center justify-center hover:bg-accent/50 rounded-lg transition-colors focus:outline-none shrink-0"
                aria-label="Toggle navigation"
              >
                {isCollapsed ? (
                  <img src={ICOBO_LOGO} alt="Icobo" className="h-6 w-6 object-contain" />
                ) : (
                  <PanelLeft className="h-4 w-4 text-muted-foreground" />
                )}
              </button>
              {!isCollapsed && (
                <div className="flex items-center gap-2 min-w-0">
                  <img src={ICOBO_LOGO} alt="Icobo" className="h-7 w-auto object-contain" />
                  <div className="flex flex-col">
                    <span className="font-heading font-bold text-sm tracking-tight text-foreground leading-none">
                      ICOBO FLOW
                    </span>
                    <span className="text-[10px] text-muted-foreground tracking-widest uppercase">
                      Platform
                    </span>
                  </div>
                </div>
              )}
            </div>
          </SidebarHeader>

          {/* Navigation */}
          <SidebarContent className="gap-0 pt-2">
            {menuSections.map((section) => (
              <div key={section.title} className="mb-1">
                {!isCollapsed && (
                  <div className="px-4 py-2">
                    <span className="text-[10px] font-medium text-muted-foreground/60 uppercase tracking-[0.15em]">
                      {section.title}
                    </span>
                  </div>
                )}
                <SidebarMenu className="px-2">
                  {section.items.map((item) => {
                    const isActive = location.startsWith(item.path);
                    return (
                      <SidebarMenuItem key={item.path}>
                        <SidebarMenuButton
                          isActive={isActive}
                          onClick={() => setLocation(item.path)}
                          tooltip={item.label}
                          className={`h-9 transition-all font-normal text-sm ${
                            isActive
                              ? "bg-chlorophyll/10 text-chlorophyll font-medium"
                              : "text-muted-foreground hover:text-foreground"
                          }`}
                        >
                          <item.icon
                            className={`h-4 w-4 ${
                              isActive ? "text-chlorophyll" : ""
                            }`}
                          />
                          <span>{item.label}</span>
                          {item.badge && !isCollapsed && (
                            <span className="ml-auto text-[10px] bg-chlorophyll/20 text-chlorophyll px-1.5 py-0.5 rounded-full font-medium">
                              {item.badge}
                            </span>
                          )}
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
                </SidebarMenu>
              </div>
            ))}
          </SidebarContent>

          {/* Footer with user profile */}
          <SidebarFooter className="p-3 border-t border-border/30">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-3 rounded-lg px-1 py-1.5 hover:bg-accent/30 transition-colors w-full text-left group-data-[collapsible=icon]:justify-center focus:outline-none">
                  <Avatar className="h-8 w-8 border border-chlorophyll/30 shrink-0">
                    <AvatarFallback className="text-xs font-medium bg-chlorophyll/10 text-chlorophyll">
                      {user?.name?.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0 group-data-[collapsible=icon]:hidden">
                    <p className="text-sm font-medium truncate leading-none text-foreground">
                      {user?.name || "-"}
                    </p>
                    <p className="text-[11px] text-muted-foreground truncate mt-1">
                      {user?.email || "-"}
                    </p>
                  </div>
                  <ChevronRight className="h-3 w-3 text-muted-foreground group-data-[collapsible=icon]:hidden" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuItem
                  onClick={() => setLocation("/platform/settings")}
                  className="cursor-pointer"
                >
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => setLocation("/")}
                  className="cursor-pointer"
                >
                  <Globe className="mr-2 h-4 w-4" />
                  <span>Back to Website</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={logout}
                  className="cursor-pointer text-destructive focus:text-destructive"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sign out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarFooter>
        </Sidebar>

        {/* Resize handle */}
        <div
          className={`absolute top-0 right-0 w-1 h-full cursor-col-resize hover:bg-chlorophyll/20 transition-colors ${
            isCollapsed ? "hidden" : ""
          }`}
          onMouseDown={() => {
            if (isCollapsed) return;
            setIsResizing(true);
          }}
          style={{ zIndex: 50 }}
        />
      </div>

      <SidebarInset>
        {/* Mobile header */}
        {isMobile && (
          <div className="flex border-b h-14 items-center justify-between bg-background/95 px-3 backdrop-blur sticky top-0 z-40">
            <div className="flex items-center gap-2">
              <SidebarTrigger className="h-9 w-9 rounded-lg" />
              <div className="flex items-center gap-2">
                <img src={ICOBO_LOGO} alt="Icobo" className="h-6 w-auto" />
                <span className="font-heading font-bold text-sm tracking-tight">
                  {activeMenuItem?.label ?? "Icobo Flow"}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Main content */}
        <main className="flex-1 p-4 lg:p-6">{children}</main>
      </SidebarInset>
    </>
  );
}
