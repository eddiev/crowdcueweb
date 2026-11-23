# Published Guest capacity guidance

**The 1,000-Guest guide is published.** Production now issues 1,000-browser invitations to all Hosts with an approved always-ready 20-instance pool. Existing 20/500 invitations retain their allowance. Native build 100's compiled 250-Guest planning recommendation and Apple submission were unchanged.

[Live guide](https://stelliapp.com/how-to#group-size) · [Engineering release record](/Users/eddiev/Dev/stelli-production-capacity/docs/PRODUCTION_1000_STARTUP_RELEASE_2026-11-22.md) · [Current capacity and evidence boundaries](/Users/eddiev/Dev/stelli-production-capacity/docs/GUEST_CAPACITY.md)

The accepted 1,000-Guest capacity evidence is controlled, warmed DEV join/sync testing at the owner's 90% standard, primarily browser listeners with native participants. The startup correction then passed one bounded two-actual-browser check in DEV and one in production: two starts and two Host-ended Stops per Guest, replay cache reuse, both sessions revoked and zero seats occupied after Leave. This is not a new 1,000-client production load test, a physical fleet certification or an all-native-room qualification. Large-room Leave acknowledgement latency remains a separate accepted limitation.

## Published planning advice

The guide describes up to 1,000 prepared Guests with suitable connectivity, excluding the Host. It recommends browser listening for very large groups, early joining, enabled audio, a visible browser and unlocked screen, and preparation before cueing. It distinguishes the 90% validation target from per-device guarantees, explains that older invitations keep their allowance, and notes large-room Leave latency. Use a new Moment and fresh invitation for the larger allowance.

## Publication and preservation

The how-to HTML was prepared against the actual live version because this checkout originally lacked later released guide changes. The publication cloned the live Hosting version and changed only `/how-to.html`; all other 88 file hashes and the Hosting configuration, association and auth routes were preserved. A whole-site deployment from an older checkout was not used.

Published HTML source: `b0325cf3b73777cd39867499013ff999b211d9e2`; SHA-256 `a7d0694623b3baae26f827f08d5361ec8045c74b62f942d5323be6a64752204e`. Hosting version: `sites/crowdcue-775b5/versions/9c40579f3acce9af`. Live HTML and its mobile rendering were verified on November 22 Pacific / November 23 UTC. Subsequent documentation commits do not change that HTML artifact.

Backend product SHA: `4e5bac6fc26617072c21cee9e795348f1c6dfe09`. Native binary, identities, unrelated working-tree files and Apple's submission were preserved. The owner-approved roughly $263/month all-idle warm-pool baseline remains before credits and usage; it is not an all-in bill or spend cap.
