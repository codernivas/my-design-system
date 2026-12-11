
const { src, dest, watch, series, parallel } = require('gulp');

const sass = require('gulp-sass')(require('sass'));
const minifyCss = require('gulp-clean-css');
const rename = require('gulp-rename');

// File paths
const scssFiles = [
  {
    src: 'src/index.scss',
    dest: 'dist/css',
    name: 'index'
  }
];

// Build task
const buildTasks = scssFiles.map(file => {
  const task = function () {
    return src(file.src)
      .pipe(sass().on('error', sass.logError))
      .pipe(minifyCss())
      .pipe(rename({
        suffix: '.min'
      }))
      .pipe(dest(file.dest));
  };

  task.displayName = `build:${file.name}`;

  return task;
});

// Individual build tasks
scssFiles.forEach((file, index) => {
  exports[file.name] = buildTasks[index];
  exports[`build:${file.name}`] = buildTasks[index];
});

// Build all
const buildAll = parallel(...buildTasks);

// Watch SCSS files
function watchTask() {
  return watch('src/**/*.scss', buildAll);
}

// Default task
exports.default = series(
  buildAll,
  watchTask
);
