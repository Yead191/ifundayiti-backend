export const APPLICATION_STATUS = {
    SUBMITTED: 'submitted',
    UNDER_REVIEW: 'underReview',
    APPROVED: 'approved',
    REJECTED: 'rejected',
    FINALIST: 'finalist', // Top 5
    TOP3: 'top3', // Top 3
    WINNER: 'winner',
    ARCHIVED: 'archived',
} as const;


export const STATUS_TRANSITIONS = {
  // Initial intake: can fast-track reject spam, archive clearly invalid submissions,
  // or move to full review
  [APPLICATION_STATUS.SUBMITTED]: [
    APPLICATION_STATUS.UNDER_REVIEW,
    APPLICATION_STATUS.REJECTED,  // fast-track reject for spam/ineligible
  ],

  // Under review: approve to shortlist or reject
  [APPLICATION_STATUS.UNDER_REVIEW]: [
    APPLICATION_STATUS.APPROVED,
    APPLICATION_STATUS.REJECTED,
  ],

  // Top 10 ("approved"): can elevate to Top 5 or be eliminated
  [APPLICATION_STATUS.APPROVED]: [
    APPLICATION_STATUS.FINALIST,
    APPLICATION_STATUS.REJECTED,
  ],

  // Top 5 ("finalist"): can elevate to Top 3, revert to Top 10, or be eliminated
  [APPLICATION_STATUS.FINALIST]: [
    APPLICATION_STATUS.TOP3,
    APPLICATION_STATUS.APPROVED,
    APPLICATION_STATUS.REJECTED,
  ],

  // Top 3: can revert to Top 5 or be eliminated.
  // NOTE: WINNER is intentionally NOT listed here — winner selection
  // is a separate process via the /winner-selection/:id endpoint.
  [APPLICATION_STATUS.TOP3]: [
    APPLICATION_STATUS.FINALIST,
    APPLICATION_STATUS.REJECTED,
  ],

  // Winner: only move to archived once grant cycle concludes
  [APPLICATION_STATUS.WINNER]: [
    APPLICATION_STATUS.ARCHIVED,
  ],

  // Rejected: archive to clean up the board
  [APPLICATION_STATUS.REJECTED]: [
    APPLICATION_STATUS.ARCHIVED,
  ],

  // Terminal state — no further transitions
  [APPLICATION_STATUS.ARCHIVED]: [],
} as const;


