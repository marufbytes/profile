interface EducationLogoProps {
  degree: string;
  institution: string;
  logoUrl?: string | null;
}

export function isImageLogoUrl(url?: string | null): boolean {
  if (!url) return false;
  const trimmed = url.trim();
  return (
    trimmed.startsWith("/") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:image/")
  );
}

export function getEducationFallbackLetter(
  degree: string,
  institution: string,
  logoUrl?: string | null
): string {
  const raw = (logoUrl ?? "").trim();
  if (raw && !isImageLogoUrl(raw)) {
    return raw.slice(0, 2).toUpperCase();
  }
  if (
    degree.toLowerCase().includes("primary") ||
    /\bpsc\b/i.test(degree)
  ) {
    return "P";
  }
  const firstChar = degree.trim()[0] || institution.trim()[0] || "E";
  return firstChar.toUpperCase();
}

export function EducationLogo({
  degree,
  institution,
  logoUrl,
}: EducationLogoProps) {
  if (isImageLogoUrl(logoUrl)) {
    return (
      <img
        src={logoUrl!.trim()}
        alt={institution}
        className="w-10 h-10 rounded-lg object-contain border border-slate-200 dark:border-slate-700 bg-white dark:bg-white/95 p-1 shrink-0"
      />
    );
  }

  const letter = getEducationFallbackLetter(degree, institution, logoUrl);

  return (
    <div
      aria-label={institution}
      className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800/60 font-semibold text-sm flex items-center justify-center shrink-0 select-none"
    >
      {letter}
    </div>
  );
}
