mkdir "./build"
cp -r "./src" "./build"
cp -r "./assets" "./build"

gulp buildStyles

mkdir "./build/min"
cp "./dist/css/index.min.css" "./build/min"
cp "./package.json" "./build"