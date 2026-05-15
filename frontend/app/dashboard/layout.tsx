import React from "react";
import { cookies } from "next/headers";
import type { Metadata } from "next";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { redirect } from "next/navigation";
import Sidebar from "@/components/dashboard/Sidebar";
import DashboardHeader from "@/components/dashboard/DashboardHeader";

export const metadata: Metadata = {
  title: "Am I Termed | Dashboard",
};

const DashboardLayout = async ({ children }: { children: React.ReactNode }) => {
  const cookieStore = cookies();
  const supabase = createServerComponentClient({ cookies: () => cookieStore });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // if user is not signed in then redirect to login page
  // if (!user) {
  //   return redirect("/login");
  // }

  return (
    <div className="flex h-[100svh] w-full flex-row overflow-hidden">
      {/* Sidebar */}
      <Sidebar />
      {/* Dashboard */}
      <div className="flex flex-col h-full w-full">
        {/* Dashboard Header */}
        <DashboardHeader session={user} />
        {/* Page Content */}
        <div className="dashboard-page-height w-full p-3 sm:p-5 overflow-x-hidden noScrollBar">
          {/* min width 1200px */}
          <div className="h-full max-w-[1200px] mx-auto">
            {/* current Page Rendering  */}
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
