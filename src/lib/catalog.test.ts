import { describe, expect, it } from 'vitest';
import { categories, listings } from './catalog';

describe('editorial safety', () => {
  it('has unique slugs and known categories', () => {
    expect(new Set(listings.map((entry) => entry.slug)).size).toBe(listings.length);
    expect(listings.every((entry) => categories.some((category) => category.slug === entry.category))).toBe(true);
  });
  it('does not advertise unverified affiliate destinations', () => {
    expect(listings.filter((entry) => entry.status === 'unverified').every((entry) => entry.affiliateUrl === null && entry.websiteUrl === null)).toBe(true);
  });
  it('requires verification date for reviewed entries', () => {
    expect(listings.every((entry) => entry.status !== 'reviewed' || Boolean(entry.lastVerified))).toBe(true);
  });
});
