# Security Policy

## Supported versions

VoidBeat has not yet reached a tagged release. Security fixes are
applied to the `main` branch during pre-release development.

| Version         | Supported |
|-----------------|-----------|
| `main` (pre-1.0) | Yes       |

This table will be expanded once tagged releases exist.

## Reporting a vulnerability

Do not open a public issue for security vulnerabilities.

Report vulnerabilities privately using GitHub's private vulnerability
reporting feature on this repository, or contact the maintainer
listed in `AUTHORS.md`.

Include, where possible:

- A description of the vulnerability and its impact.
- Steps to reproduce.
- Affected version or commit.

## Response

Reports are reviewed on a best-effort basis. There is no guaranteed
response time during pre-release development.

## Dependency security

Automated dependency update checks are configured via
`.github/dependabot.yml`. Third-party licenses and components are
tracked in `THIRD_PARTY_NOTICES`.

## Sensitive information handling

VoidBeat is a local-first application. Project files, audio, and
MIDI data are stored locally by default; see `PRIVACY.md`.
