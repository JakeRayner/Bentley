#!/bin/sh
# Public build for GitHub Pages: no licensed font or logo files.
set -e
cd "$(dirname "$0")"
PUBLIC_BUILD=1 npx vite build
rm -rf dist/fonts dist/assets/wings-*.svg
touch dist/.nojekyll
echo "Public build ready in web/dist"
