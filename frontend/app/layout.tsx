import type { Metadata } from "next";
import "./globals.css";
import { NextProviders } from "@/providers/NextUiProvider";
import RecoilProvider from "@/providers/RecoilProvider";
import { ModalProvider } from "@/providers/ModalProvider";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: "Am I Termed",
  description: "...",
  colorScheme: "dark",
  category: "Webapp",
  themeColor: "#0091FF",
  keywords: ["am i termed", "amitermed", "am i termed?", "bio page"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
      </head>
      <body className="">
        <RecoilProvider>
          <NextProviders>
            <ModalProvider />
            <Toaster
              position="bottom-right"
              reverseOrder={false}
              toastOptions={{
                duration: 7000,
                style: {
                  borderRadius: "12px",
                },
              }}
            />
            <main>{children}</main>
          </NextProviders>
        </RecoilProvider>
      </body>
    </html>
  );
}
