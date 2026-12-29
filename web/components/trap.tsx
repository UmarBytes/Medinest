/** A field hidden from people and screen readers. Spam programs fill in every field, and the server then refuses the form. */
export function Trap() {
  return <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden"><input name="leave_empty" tabIndex={-1} autoComplete="off" defaultValue="" /></div>;
}
