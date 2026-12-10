#!/bin/sh
# Build for GitHub Pages. The Bentley typeface and Wings ship with the site.
set -e
cd "$(dirname "$0")"
npx vite build
touch dist/.nojekyll
echo "Build ready in web/dist"
