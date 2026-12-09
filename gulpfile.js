
const {
  src,
  dest,
  watch,
  series,
  parallel
} = require("gulp");

const sass = require("gulp-sass")(require("sass"));
const minifyCss = require("gulp-clean-css");
const rename = require("gulp-rename");

const { rm } = require("node:fs/promises");

// ========================================
// FILE CONFIGURATION
// ========================================

const scssFiles = [
  {
    src: "src/index.scss",
    dest: "dist/css",
    name: "index"
  }
];

// ========================================
// REUSABLE BUILD TASK
// ========================================

const buildTasks = scssFiles.map((file) => {

  const fn = function () {

    return src(file.src)

      // Compile SCSS
      .pipe(sass().on("error", sass.logError))

      // Generate normal CSS
      .pipe(dest(file.dest))

      // Generate minified CSS
      .pipe(minifyCss())

      .pipe(rename({
        suffix: ".min"
      }))

      .pipe(dest(file.dest));
  };

  fn.displayName = `build:${file.name}`;

  return fn;
});

// ========================================
// REGISTER INDIVIDUAL BUILD TASKS
// ========================================

scssFiles.forEach((file, index) => {

  exports[file.name] = buildTasks[index];

  exports[`build:${file.name}`] = buildTasks[index];

});

// ========================================
// BUILD ALL
// ========================================

const buildAll = parallel(...buildTasks);

exports.build = buildAll;

// ========================================
// WATCH SCSS FILES
// ========================================

function watchTask() {

  return watch(
    "src/**/*.scss",
    buildAll
  );

}

exports.watch = watchTask;

// ========================================
// CLEAN DIST CSS
// ========================================

async function cleanTask() {

  await rm("dist/css", {
    recursive: true,
    force: true
  });

}

exports.clean = cleanTask;

// ========================================
// DEFAULT TASK
// BUILD FIRST, THEN WATCH
// ========================================

exports.default = series(
  buildAll,
  watchTask
);
