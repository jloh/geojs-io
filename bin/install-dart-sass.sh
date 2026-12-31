# Installs the Dart Sass version pinned in netlify.toml on Netlify's Linux x64 image.
# Source this rather than running it, so that sass ends up on the PATH Hugo sees.
# https://gohugo.io/host-and-deploy/deploy-to-netlify/
curl -sfLo /tmp/dart-sass.tar.gz "https://github.com/sass/dart-sass/releases/download/${DART_SASS_VERSION}/dart-sass-${DART_SASS_VERSION}-linux-x64.tar.gz" &&
  tar -C "${HOME}/.local" -xf /tmp/dart-sass.tar.gz &&
  export PATH="${HOME}/.local/dart-sass:${PATH}"
