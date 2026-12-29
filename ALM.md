# Tempo application lifecycle

Track each change in [GitHub Issues](https://github.com/john0017/tempo-tracker/issues). Describe the user outcome and observable acceptance criteria. Link the issue from the pull request.

| Branch | Stage | App |
| --- | --- | --- |
| dev | Integrate features and fixes | [Dev](https://john0017.github.io/tempo-tracker/dev/) |
| uat | Validate a release candidate on a phone | [UAT](https://john0017.github.io/tempo-tracker/uat/) |
| main | Release accepted changes | [Production](https://john0017.github.io/tempo-tracker/) |

Start a feature branch from dev. Merge reviewed changes into dev. Promote a candidate by pull request from dev to uat. Record acceptance results in the release issue, then promote uat to main. These are team conventions. Each push republishes the three branch snapshots. Promote with merge commits to preserve ancestry.

## First release milestone

Deliver searchable exercises with muscle and equipment information, instructions, custom entry and existing set logging. Record phone acceptance feedback in the release tracker.

## Release checklist

- Link the candidate commit and issues.
- Exercise the acceptance criteria on UAT, including custom entry when offline.
- Confirm that UAT entries stay in UAT.
- After promotion, check the Pages deployment and open the production URL.
- Close completed issues and record any follow-up work.

To roll back, revert the release on main and publish again. Carry the correction into the development branches before the next promotion.
