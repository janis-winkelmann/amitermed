import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import type { Metadata } from "next";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";


export const metadata: Metadata = {
    title: "Am I Termed | Login",
};

const LoginLayout = async ({ children }: { children: React.ReactNode }) => {
    const cookieStore = cookies();
    const supabase = createServerComponentClient({ cookies: () => cookieStore });

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) {
      return redirect("/dashboard");
    }
  
    return (
        <main>
            {children}
        </main>
    );
  };
  
  export default LoginLayout;
  