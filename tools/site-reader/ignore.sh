#!/usr/bin/env bash
# Vercel "Ignored Build Step" for the Site Reader. Exit 0 = skip, exit 1 = build.
# Builds only when this folder changed since the last deploy.
# Vercel clones shallow (~10 commits), so after a busy day on main the last deployed
# commit is often not in the clone; git diff then dies with "bad object" (exit 128),
# which Vercel reports as a failed deployment. In that case build to be safe.
PREV="$VERCEL_GIT_PREVIOUS_SHA"
[ -z "$PREV" ] && { echo "build: no previous deployment sha"; exit 1; }
git cat-file -e "$PREV^{commit}" 2>/dev/null || { echo "build: previous sha $PREV not in shallow clone"; exit 1; }
if git diff --quiet "$PREV" HEAD -- .; then
  echo "skip: tools/site-reader unchanged since $PREV"; exit 0
fi
echo "build: tools/site-reader changed since $PREV"; exit 1
