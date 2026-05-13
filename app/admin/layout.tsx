import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await currentUser();
  
  // Strictly enforce that ONLY this specific email can access the admin panel
  const isAdmin = user?.emailAddresses.some(
    (email) => email.emailAddress === "admin@ncs.com"
  );

  if (!isAdmin) {
    // If someone else signs in, redirect them to the home page
    redirect("/");
  }

  return <>{children}</>;
}
