# Capacity documentation: 1,000-Guest validation

Current accepted validation milestone: **1,000 Guests for join and synchronized playback in controlled, warmed DEV**, at the owner's 90% acceptance standard. Large-room Leave acknowledgement latency is a separate accepted limitation. Guest counts exclude the Host.

The measured room comprised 998 logical browser Guests, one real Safari Guest and one native Echo Guest present, with a simulator Host. Complete audit scored all 998 logical Guests across four preparation/early-Stop cycles, including recovery after fifty interrupted connections. Logical audio decoding was stubbed; the Safari Guest supplied the actual browser audio witness. This evidence does not certify a fleet of 1,000 physical or all-native devices.

## Live availability and source of truth

A read-only production check on November 22 confirmed 500 browser Guests for new invitations, preserved 20-browser legacy invitations, and 0 minimum / 2 maximum instances with concurrency 80. The 1,000-Guest test used 20 minimum / 20 maximum instances. Build 100's compiled planning text remains 250 Guests. The live website currently recommends a conservative group size of up to 20 Guests.

The deployed guide includes later capacity copy that is absent from this checkout's original `how-to.html`. Prepare any publication against the live Hosting version and preserve all other file hashes/configuration; a whole-site deploy from this older checkout could overwrite unrelated released changes.

The authoritative engineering record is [Guest capacity](/Users/eddiev/Dev/stelli-production-capacity/docs/GUEST_CAPACITY.md). The owner selected preparation of a 1,000-Guest production rollout before publishing that supported limit. The owner selected the always-ready 20-handler model and accepted its idle-compute baseline. Public publication is held until the matching admission and serving configuration is ready. This document performs no deployment or admission change.

## Publication drafts held for the production rollout

### If capacity is prepared for planned large Moments

> For planned large Moments, Stelli supports up to 1,000 Guests with prepared capacity. Arrange your large-Moment window before inviting the group, and use a fresh invitation issued for that window. Guest counts exclude the Host.

### If the serving pool is kept ready around the clock

> Stelli supports Moments of up to 1,000 prepared Guests with suitable network conditions. Guest counts exclude the Host. Existing invitations keep their original allowance; use a new invitation for a larger group.

### Conditions to accompany either version

> The 1,000-Guest validation used primarily browser listeners with native participants. For very large groups, use browser listening. Each Guest needs a stable connection and enabled audio, with the browser visible and screen unlocked. Allow time for everybody to join and prepare their clip. Connection and device differences can affect readiness and timing. Leave acknowledgements can take several seconds in large rooms.


These are held drafts. Select the operating mode, complete the corresponding production rollout and verify current invitation allowances before publishing. Build 100’s existing 250-Guest recommendation can remain conservative planning advice; changing its compiled wording requires a later binary. Preserve original test evidence, current sign-ins/data and the existing App Review submission. In-app capacity text requires a subsequent binary; documentation edits cannot change submitted build 100.
