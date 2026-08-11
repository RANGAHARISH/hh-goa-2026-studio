import { describe, it, expect } from 'vitest';
import { enforceCaptionHashtag, MANDATORY_HASHTAG } from '../src/lib/validations';

describe('Hashtag Enforcement', () => {
  it('automatically appends #FrameInGoa if missing from user caption', () => {
    const userCaption = 'Just arrived in Goa!';
    const result = enforceCaptionHashtag(userCaption);
    expect(result).toContain(MANDATORY_HASHTAG);
    expect(result).toBe(`Just arrived in Goa! ${MANDATORY_HASHTAG}`);
  });

  it('preserves existing #FrameInGoa without duplicating', () => {
    const userCaption = `Building in paradise ${MANDATORY_HASHTAG}`;
    const result = enforceCaptionHashtag(userCaption);
    expect(result).toBe(userCaption);
  });
});
