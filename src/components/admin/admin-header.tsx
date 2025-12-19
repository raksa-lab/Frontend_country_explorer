"use client";

import { Bell, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

interface AdminHeaderProps {
  adminUser: { name: string; email: string };
}

export function AdminHeader({ adminUser }: AdminHeaderProps) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("adminUser");
    router.push("/Form/login");
  };

  return (
    <header className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
      <div>
        <h2 className="text-lg font-semibold">
          Welcome back, {adminUser.name}
        </h2>
        <p className="text-sm text-muted-foreground">{adminUser.email}</p>
      </div>

      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon">
          <Bell size={20} />
        </Button>
        <Button variant="ghost" size="icon">
          <Settings size={20} />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          className="text-destructive hover:text-destructive"
          onClick={handleLogout}
        >
          <LogOut size={20} />
        </Button>
      </div>
    </header>
  );
}
