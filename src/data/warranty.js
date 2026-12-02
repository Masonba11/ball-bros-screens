/**
 * Limited Workmanship Warranty configuration.
 * Set WARRANTY_EFFECTIVE_DATE after business-owner approval (e.g. 'January 15, 2027').
 * Leave null until approved — do not publish a date without owner confirmation.
 */
export const WARRANTY_EFFECTIVE_DATE = null;

export const LEGAL_ENTITY = 'MasonJBall Enterprises LLC';
export const DBA_NAME = 'Ball Bros Screens';

export const COVERED_ITEMS = [
  'Incorrect measurements',
  'Improper screen installation',
  'Improperly installed mounting clips',
  'Improperly installed fasteners',
  'Improper frame assembly',
  'Improper spline installation',
  'Screen detachment caused by defective workmanship',
];

export const NOT_COVERED_ITEMS = [
  'Severe weather damage',
  'High wind damage',
  'Monsoon damage',
  'Flying debris',
  'Accidental damage',
  'Pet damage',
  'Third-party-caused damage',
  'Customer-requested color changes',
  'Cosmetic redesign requests',
  'Necessary installation clearances',
  'Visible existing window trim resulting from necessary installation clearances',
  'Normal wear and tear',
  'Pre-existing structural or mounting surface deterioration',
];

export const MANUFACTURER_ITEMS = [
  'Eligible mesh manufacturing defects',
  'Other manufacturer-covered mesh issues',
];
