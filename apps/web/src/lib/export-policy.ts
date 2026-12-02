/** Export is ready once the reviewer has made at least one explicit decision. */
export function canExportReview(reviewedFindingIds: ReadonlySet<string>): boolean {
  return reviewedFindingIds.size > 0;
}
