# .local

Personal space for things that must never be committed: notes, scratch files, test builds, exported assets, local saves, etc.

Secrets (passwords, tokens) live here too, in an env file such as `.local/project.env`, loaded only when a command needs them: `set -a && . .local/project.env && set +a`.

Everything in this folder except this README is ignored by git.
