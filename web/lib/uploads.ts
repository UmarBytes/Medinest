/** Upload rules shared by the job application form and its server route. */
export const CV_TYPES = [".pdf", ".doc", ".docx"];
export const DOC_TYPES = [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".jpg", ".jpeg", ".png"];
export const MAX_DOCS = 4;
/** All files together. Some hosts (Vercel) refuse requests over 4.5 MB. */
export const MAX_TOTAL_MB = 4;

export const extension = (name: string) => (name.match(/\.[a-z]+$/i)?.[0] ?? "").toLowerCase();

/** Returns what is wrong with the chosen files, or "" when they are fine. */
export function fileProblem(cv: File | undefined, docs: File[]) {
  if (!cv) return "Add your CV.";
  if (!CV_TYPES.includes(extension(cv.name))) return "Your CV must be a PDF or Word file.";
  if (docs.length > MAX_DOCS) return `Add up to ${MAX_DOCS} other documents.`;
  const bad = docs.find((d) => !DOC_TYPES.includes(extension(d.name)));
  if (bad) return `${bad.name} is not a PDF, Word, Excel, JPG or PNG file.`;
  if ([cv, ...docs].reduce((n, f) => n + f.size, 0) > MAX_TOTAL_MB * 1024 * 1024) return `Your files are over ${MAX_TOTAL_MB} MB in total. Remove one or use smaller files.`;
  return "";
}
