
const {
  src,
  dest,
  series,
  parallel,
  watch
} = require("gulp");

const sass = require("gulp-sass")(require("sass"));
const cleanCSS = require("gulp-clean-css");
const rename = require("gulp-rename");
const sourcemaps = require("gulp-sourcemaps");
const postcss = require("gulp-postcss");
const autoprefixer = require("autoprefixer");

const fs = require("node:fs");

// 1. Remove previous build
function clean(done) {
  fs.rmSync("dist", {
    recursive: true,
    force: true
  });

  done();
}

// 2. Compile readable CSS
function styles() {
  return src("src/index.scss", { allowEmpty: false })
    .pipe(sourcemaps.init())
    .pipe(sass().on("error", sass.logError))
    .pipe(postcss([autoprefixer()]))
    .pipe(rename("design-system.css"))
    .pipe(sourcemaps.write("."))
    .pipe(dest("dist/css"));
}

// 3. Generate minified CSS
function minifyStyles() {
  return src("src/index.scss", { allowEmpty: false })
    .pipe(sourcemaps.init())
    .pipe(sass().on("error", sass.logError))
    .pipe(postcss([autoprefixer()]))
    .pipe(cleanCSS())
    .pipe(rename({
      basename: "design-system",
      suffix: ".min"
    }))
    .pipe(sourcemaps.write("."))
    .pipe(dest("dist/css"));
}

// 4. Copy SCSS source files
function copyScss() {
  return src("src/**/*.scss", { allowEmpty: false })
    .pipe(dest("dist/scss"));
}

// 5. Build everything
const build = series(
  clean,
  parallel(
    styles,
    minifyStyles,
    copyScss
  )
);

// 6. Watch for SCSS changes
function watchFiles() {
  watch("src/**/*.scss", build);
}

// Export Gulp tasks
exports.clean = clean;
exports.styles = styles;
exports.minify = minifyStyles;
exports.copyScss = copyScss;
exports.build = build;
exports.watch = watchFiles;
exports.default = build;
