# Crately maintenance

- Update CHANGELOG.md for user-visible changes. Update ROADMAP.md when scope, order or status changes. Keep README.md and docs/crately/install.md accurate for installation and user workflows.
- Use semantic versioning starting at 0.1.0. Use version.sh to update all version metadata together. Release tags are vX.Y.Z and publish through GitHub Actions.
- Review the Git index with tools/check-publish-tree.py before publishing. Never commit music, music videos, user settings, databases, credentials or runtime directories. Capture documentation screenshots from demo data.
- Keep the Downtify wire protocol, data identifiers and upstream attribution compatible unless a migration is planned.
