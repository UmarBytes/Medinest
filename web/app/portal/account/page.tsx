import { redirect } from "next/navigation";
import { ActionForm, PasswordField } from "@/components/action-form";
import { Panel } from "@/components/records";
import { changePassword } from "@/lib/actions";
import { me } from "@/lib/session";
export default async function Account() {
  const user = await me(); // not requireUser: this is where a first login lands
  if (!user) redirect("/login?off=1");
  return <><h1 className="text-3xl font-bold">My account</h1><p className="mt-2 break-words">{user.name}, {user.email}</p>
    <Panel title={user.must_change_password ? "Choose your own password to continue" : "Change password"}><ActionForm action={changePassword} submit="Save password" className="grid max-w-md gap-4">
      <input type="hidden" name="username" autoComplete="username" value={user.email} />
      <PasswordField label={user.must_change_password ? "Temporary password" : "Current password"} name="current" autoComplete="current-password" />
      <PasswordField label="New password (10 or more characters)" name="next" minLength={10} maxLength={72} autoComplete="new-password" />
      <PasswordField label="New password again" name="again" minLength={10} maxLength={72} autoComplete="new-password" /></ActionForm></Panel></>;
}
