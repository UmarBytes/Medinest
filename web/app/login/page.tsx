import { FcGoogle } from "react-icons/fc";
import { ActionForm, PasswordField } from "@/components/action-form";
import { lab } from "@/components/records";
import { login } from "@/lib/actions";
import { googleIsOn, googleProblems } from "@/lib/google";
import { site, telHref } from "@/lib/site";
export const metadata = { title: "Log in", robots: { index: false } };
export default async function Login({ searchParams }: { searchParams: Promise<{ off?: string; google?: string | string[] }> }) {
  const { off, google } = await searchParams, on = await googleIsOn();
  const problem = typeof google === "string" && Object.hasOwn(googleProblems, google) ? googleProblems[google] : off ? `This login is not active. Please contact ${site.name}.` : "";
  return <div className="mx-auto max-w-[480px] px-5 py-16"><div className="card p-6 sm:p-9"><h1 className="text-3xl font-bold">Log in</h1><p className="mt-2">For {site.name} patients, care staff and admins.</p>
    {problem && <p role="alert" className="mt-4 text-red-700">{problem}</p>}
    <div className="mt-6"><ActionForm action={login} submit="Log in" className="grid gap-4">
      <label className={lab}>Email<input required name="email" type="email" autoComplete="username" className="field" /></label>
      <PasswordField label="Password" name="password" autoComplete="current-password" />
    </ActionForm></div>
    {on && <div className="mt-6 border-t border-neutral-200 pt-6"><a href="/auth/google" className="flex items-center justify-center gap-3 rounded-full border border-neutral-500 px-6 py-3 font-semibold text-navy hover:bg-chip"><FcGoogle size={22} aria-hidden />Continue with Google</a><p className="mt-2 text-center text-sm">For patients and care staff, with the email {site.name} has for you.</p></div>}
    <p className="mt-6 text-sm">No login yet, or forgot your password? Call <a href={telHref(site.phones[0])} className="whitespace-nowrap text-link underline">{site.phones[0]}</a>.</p></div></div>;
}
