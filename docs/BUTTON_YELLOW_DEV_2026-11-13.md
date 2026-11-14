# Website button yellow — DEV verification

Website yellow buttons now match the approved DEV browser listening button:
`#e6b32f`. Shared homepage/contact/legacy primary styles use `--primary`; shared
hover is `#efbd3c`. The How to use Stelli CTA uses the same primary variable.
The isolated account-action page's inline button background matches directly.
Existing text colors, illustrations, decorative gold, links, video assets,
copy, account behavior, native invitation routing and association files remain
unchanged. The shared skip link follows the same primary token.

DEV Hosting source: `48dbbce3b65c35c12b8fee2e99a9e26d0d6d8b1f`.
Project/site: `crowdcue-dev`, https://crowdcue-dev.web.app.
Deployment was Hosting only, with the allowlisted `dist/` rebuilt by predeploy.
Production was not deployed. Unrelated .DS_Store, Firebase cache files and the
untracked homepage-copy summary were preserved and not staged.

Browser evidence at 390px/1440px confirms the homepage, Contact us, guide,
legacy policy CTA and account-action button computed background is
`rgb(230, 179, 47)`. Homepage-to-contact navigation works; no contact form or
account action was submitted. Source hashes match live DEV for the changed
files and sampled unchanged homepage/contact/invitation/association files.
See [deployment evidence](qa-evidence/button-yellow-2026-11-13/deployment.json).
This is desktop browser verification, not a new physical iPhone Safari run.

## Production promotion for this styling only

This is a separate release from Web Guest. When production promotion is
authorized, check out the exact DEV-verified SHA above in a clean detached
worktree. Build the allowlisted public bundle and run the Hosting-only deploy
with explicit `--project crowdcue-775b5`. Never use release_envs.sh. Verify
stelliapp.com homepage/contact/guide at mobile and desktop sizes, compare
deployed hashes and check unchanged auth/invitation/association routes. This
styling change needs no native build or Functions deployment. Retain the prior
Hosting release for rollback.

## Web Guest production pilot is a separate implementation

Current Web mode Functions, origin parser, service account, invitation service,
DEV native scheme and Host sharing are deliberately restricted to DEV. Copying
the pilot files to production does not produce a working production feature.
The App Store Host still generates the existing native invitation.

Before a production Web Guest pilot: complete outstanding DEV physical native
Guest compatibility, current Safari visual checks, supported long-clip/session
reliability and timing acceptance; review authorization, limits, retention,
monitoring and rollback gates. Add production configuration/endpoints and
secure invitation exchange while disabled by default. Integrate the existing
stelliapp.com/e invitation route without regressing native Guest entry or auth
routes. Use a production-capable Host build through TestFlight for the new
invitation generation; a Guest build is needed only if its link handling changes.
Verify the complete build/backend/web set in DEV, then deploy exact release
SHAs and enable only named pilot Hosts. Perform a narrow production smoke test
and observe the pilot before widening it. No QR functionality is included.

Production promotion, TestFlight distribution and public release remain
separate actions; none was performed in this website styling task.
