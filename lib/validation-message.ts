/** First Zod issue message, or a fallback — shared by all server actions. */
export function firstIssueMessage(
  error: { issues: { message: string }[] },
  fallback: string,
): string {
  return error.issues[0]?.message ?? fallback;
}
