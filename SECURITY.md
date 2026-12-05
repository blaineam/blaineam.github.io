# Security policy

Thanks for taking the time to look. If you think you have found a security problem, please tell me privately first.

## Reporting a vulnerability

Open this repository's **Security** tab and choose **Report a vulnerability**. That opens a private conversation between you and me; nothing is public until it is sorted out. Please don't open a public issue or pull request for a vulnerability.

A few things that help: what you did, what you expected, what happened instead, and which commit or page you tested. You'll hear back within a few days. This is a one-person project, so a fix may take longer than a reply, but I will keep you posted and credit you if you'd like.

## Supported versions

Only the latest commit on the default branch (what is live or published today) is supported.

## What is in scope

This repository is the source for wemiller.com, a static site (with a few small build scripts and GitHub Actions workflows). The parts worth a careful look:

- Cross-site scripting in any page, the client-side search, or the in-browser editor under `/edit/`.
- The editor's GitHub token handling: it is meant to stay in the visitor's own browser and go nowhere else.
- The deploy and mirror workflows and their secrets, for example anything that would let a pull request from outside publish to the site or read a secret.
- Third-party scripts and vendored libraries that are out of date or loaded without pinning.
- Private data (tokens, personal details, unpublished files) that slipped into a committed file.
