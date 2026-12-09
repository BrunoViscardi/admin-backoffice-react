export function getInitials(name: string): string {
    const words = name.trim().split(/\s+/).filter(Boolean);
    const first = words[0];
    const last = words.length > 1 ? words[words.length - 1] : undefined;

    return `${first?.[0] ?? ""}${last?.[0] ?? ""}`.toUpperCase();
  }