import Link from "next/link";
import { redirect } from "next/navigation";
import { PortalNav } from "@/components/action-form";
import { Logo } from "@/components/ui";
import { logout } from "@/lib/actions";
import { roleName } from "@/lib/records";
import { me } from "@/lib/session";
import { site } from "@/lib/site";
export const metadata = { title: "My portal", robots: { index: false } };
export default async function Layout({ children }: { children: React.ReactNode }) {
  const user = await me();
  if (!user) redirect("/login?off=1");
  const links: [string, string][] = user.must_change_password ? [] : [["Home", "/portal"], ...(user.role === "admin" ? [["Patients", "/portal/patients"], ["Staff", "/portal/staff"]] as [string, string][] : []), ["My account", "/portal/account"]];
  return <><header className="bg-link text-white"><div className="wrap py-3"><div className="flex flex-wrap items-center justify-between gap-3"><Link href="/" aria-label={`${site.name} website`}><Logo /></Link>
    <div className="flex items-center gap-4"><p className="text-right text-sm leading-tight"><b className="block">{user.name}</b>{roleName(user.role)}</p><form action={logout}><button className="rounded-full border border-white px-4 py-1.5 text-sm font-semibold hover:bg-white/10">Log out</button></form></div></div>
    <PortalNav links={links} /></div></header><div className="mx-auto min-h-[70vh] max-w-[1050px] px-4 py-8 sm:px-5">{children}</div></>;
}
