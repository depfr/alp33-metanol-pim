#!/bin/sh
# Merakit lib/pabrik3d.js dari src/3d/pabrik3d.js.
# Perlu three 0.170 dan esbuild. Contoh: NODE_PATH=/jalur/node_modules ESBUILD=/jalur/esbuild sh src/3d/rakit.sh
mkdir -p lib
"${ESBUILD:-esbuild}" src/3d/pabrik3d.js --bundle --minify --format=iife --global-name=Pabrik3D --target=es2020 --legal-comments=eof --charset=utf8 --outfile=lib/pabrik3d.js
