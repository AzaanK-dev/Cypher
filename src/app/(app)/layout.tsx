import AuthProvider from "@/context/AuthProvider";
import { Toaster } from "@/components/ui/toast";
import {Navbar} from "@/components/Navbar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <body className="min-h-full flex flex-col">
      <Navbar />
      {children}
    </body>
  );
}
