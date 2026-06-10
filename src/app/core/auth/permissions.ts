import { Role } from '../models/user.models';

export const PERMISSIONS = {
  // Users
  USER_REGISTER:           ['ADMIN'],
  USER_VIEW_ONE:           ['ADMIN', 'PI'],
  USER_LIST:               ['ADMIN'],
  USER_UPDATE:             ['ADMIN'],

  // Audit
  AUDIT_VIEW:              ['ADMIN', 'COMPLIANCE', 'AUDITOR'],

  // Studies
  STUDY_LIST:              ['ADMIN', 'PI', 'COORDINATOR', 'AUDITOR', 'COMPLIANCE', 'DATA_MANAGER'],
  STUDY_VIEW:              ['ADMIN', 'PI', 'TECHNICIAN', 'AUDITOR', 'COMPLIANCE', 'DATA_MANAGER', 'COORDINATOR', 'PARTICIPANT'],
  STUDY_CREATE:            ['ADMIN', 'PI', 'COORDINATOR'],
  STUDY_MANAGE:            ['ADMIN', 'PI'],
  STUDY_DELETE:            ['ADMIN', 'PI'],

  // Protocols
  PROTOCOL_VIEW:           ['ADMIN', 'PI', 'TECHNICIAN', 'AUDITOR', 'COMPLIANCE', 'COORDINATOR', 'PARTICIPANT'],
  PROTOCOL_CREATE:         ['ADMIN', 'PI'],
  PROTOCOL_APPROVE:        ['ADMIN', 'PI', 'COMPLIANCE'],
  PROTOCOL_MANAGE:         ['ADMIN', 'PI', 'COMPLIANCE'],

  // Participants
  PARTICIPANT_LIST:        ['ADMIN', 'PI', 'COORDINATOR', 'COMPLIANCE', 'DATA_MANAGER'],
  PARTICIPANT_VIEW:        ['ADMIN', 'PI', 'COORDINATOR', 'COMPLIANCE', 'TECHNICIAN', 'DATA_MANAGER', 'AUDITOR', 'PARTICIPANT'],
  PARTICIPANT_CREATE:      ['PI', 'COORDINATOR'],
  PARTICIPANT_UPDATE:      ['PI', 'COORDINATOR'],
  PARTICIPANT_DELETE:      ['COORDINATOR', 'PARTICIPANT'],

// Consents
  CONSENT_CREATE:                ['COORDINATOR', 'PARTICIPANT'],
  CONSENT_VIEW:                  ['ADMIN', 'PI', 'COORDINATOR', 'TECHNICIAN', 'COMPLIANCE', 'PARTICIPANT', 'AUDITOR'],
  CONSENT_VIEW_BY_STUDY:         ['ADMIN', 'PI', 'COORDINATOR', 'COMPLIANCE', 'AUDITOR'],
  CONSENT_VIEW_BY_PARTICIPANT:   ['ADMIN', 'PI', 'COORDINATOR', 'COMPLIANCE', 'AUDITOR', 'TECHNICIAN', 'PARTICIPANT'],
  CONSENT_WITHDRAW:              ['PI', 'COORDINATOR', 'PARTICIPANT'],
  CONSENT_VERIFY:                ['ADMIN', 'PI', 'COORDINATOR', 'COMPLIANCE', 'AUDITOR'],

  // Visits
  VISIT_SCHEDULE:          [ 'PI', 'COORDINATOR'],
  VISIT_VIEW:              ['ADMIN', 'PI', 'COORDINATOR', 'COMPLIANCE', 'DATA_MANAGER', 'PARTICIPANT'],
  VISIT_UPDATE:            [ 'PI', 'COORDINATOR'],
  VISIT_DELETE:            [ 'PI', 'COORDINATOR', 'PARTICIPANT'],

  // Source data
  SOURCE_CREATE:           ['TECHNICIAN', 'COORDINATOR'],
  SOURCE_VIEW:             ['ADMIN', 'PI', 'COORDINATOR', 'COMPLIANCE', 'DATA_MANAGER', 'AUDITOR'],
  SOURCE_VERIFY:           ['ADMIN', 'PI', 'COORDINATOR'],

  // Adverse events
  AE_VIEW:                 ['ADMIN', 'PI', 'COORDINATOR', 'COMPLIANCE', 'DATA_MANAGER', 'AUDITOR'],
  AE_CREATE:               ['PI', 'COORDINATOR', 'TECHNICIAN'],
  AE_MANAGE:               [ 'PI', 'COMPLIANCE'],
  AE_DELETE:               [ 'PI', 'COORDINATOR', 'TECHNICIAN'],
  AE_FOLLOWUP_VIEW:        ['ADMIN', 'PI', 'COMPLIANCE', 'AUDITOR'],
  AE_FOLLOWUP_CREATE:      [ 'PI', 'COORDINATOR', 'COMPLIANCE'],
  AE_FOLLOWUP_DELETE:      ['PI', 'COORDINATOR', 'COMPLIANCE'],

  // Samples
  SAMPLE_VIEW:             ['ADMIN', 'PI', 'TECHNICIAN', 'AUDITOR', 'COMPLIANCE', 'DATA_MANAGER'],
  SAMPLE_VIEW_BY_STUDY:    ['ADMIN', 'PI', 'COORDINATOR', 'TECHNICIAN', 'DATA_MANAGER'],
  SAMPLE_CREATE:           [ 'COORDINATOR', 'TECHNICIAN'],
    SAMPLE_UPDATE:           ['ADMIN', 'PI', 'TECHNICIAN', 'COORDINATOR'],
  CUSTODY_CREATE:          [ 'TECHNICIAN'],
  CUSTODY_VIEW:            ['ADMIN', 'PI', 'TECHNICIAN', 'AUDITOR', 'COMPLIANCE', 'DATA_MANAGER'],
  ASSAY_CREATE:            [ 'TECHNICIAN'],
  ASSAY_VIEW:              ['ADMIN', 'PI', 'TECHNICIAN', 'AUDITOR', 'DATA_MANAGER'],
  STORAGE_CREATE:          ['TECHNICIAN'],
  STORAGE_VIEW:            ['ADMIN', 'PI', 'TECHNICIAN', 'DATA_MANAGER'],

  // Provenance
  PROVENANCE_VIEW:         ['ADMIN', 'PI', 'COMPLIANCE', 'DATA_MANAGER', 'AUDITOR'],
  SNAPSHOT_CREATE:         ['ADMIN', 'PI', 'DATA_MANAGER'],
  SNAPSHOT_VIEW:           ['ADMIN', 'PI', 'COMPLIANCE', 'DATA_MANAGER', 'AUDITOR'],
  PACKAGE_CREATE:          ['ADMIN', 'COMPLIANCE'],
  PACKAGE_VIEW:            ['ADMIN', 'COMPLIANCE', 'AUDITOR'],
  PACKAGE_DOWNLOAD:        ['ADMIN', 'COMPLIANCE', 'AUDITOR'],

  // Reports & KPIs
  REPORT_CREATE:           ['ADMIN', 'PI', 'COMPLIANCE', 'DATA_MANAGER'],
  REPORT_VIEW:             ['ADMIN', 'PI', 'COORDINATOR', 'AUDITOR', 'COMPLIANCE', 'DATA_MANAGER'],
  KPI_CREATE:              ['ADMIN', 'PI'],
  KPI_VIEW:                ['ADMIN', 'PI', 'COMPLIANCE', 'DATA_MANAGER'],

  // Notifications
  NOTIFICATIONS_OWN:       ['ADMIN', 'PI', 'COORDINATOR', 'TECHNICIAN', 'COMPLIANCE', 'DATA_MANAGER', 'AUDITOR', 'PARTICIPANT'],
  NOTIFICATIONS_ALL:       ['ADMIN', 'COMPLIANCE'],
  NOTIFICATION_DELETE:     ['ADMIN'],
} as const;

export type PermissionKey = keyof typeof PERMISSIONS;

export function isAllowed(role: Role | null | undefined, key: PermissionKey): boolean {
  if (!role) return false;
  const allowed = PERMISSIONS[key] as readonly string[];
  return allowed.includes(role);
}
