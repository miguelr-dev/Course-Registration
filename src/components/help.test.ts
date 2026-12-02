import { describe, expect, it } from 'vitest';
import { HELP, fieldHelpFor } from './help';

describe('field-level help', () => {
  it('finds the entry for a field by its label', () => {
    expect(fieldHelpFor(HELP.search, 'Course ID or title', false).text).toMatch(/Wildcards allowed/);
  });
  it('matches one field of an entry that covers several', () => {
    expect(fieldHelpFor(HELP.schedule, 'Starts', true).text).toMatch(/7:00 AM/);
    expect(fieldHelpFor(HELP.record, 'Last name', true).text).toMatch(/Hyphenated/);
  });
  it('always says whether the field is mandatory', () => {
    expect(fieldHelpFor(HELP.majors, 'Advisors', false).text).toMatch(/^Optional\./);
    expect(fieldHelpFor(HELP.search, 'Something unlisted', true)).toEqual({ name: "Something unlisted", text: "Mandatory." });
  });
});
