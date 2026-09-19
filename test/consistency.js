const assert = require('assert');
const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');

const pkg = JSON.parse(read('package.json'));
const readme = read('README.md');
const spec = read('semver.md');
const citation = read('CITATION.cff');

assert.strictEqual(
  pkg.version,
  '2.0.0',
  'package.json should declare SemVer 2.0.0'
);
assert.strictEqual(
  pkg.license,
  'CC-BY-3.0',
  'package.json should match the specification license'
);
assert.match(
  spec,
  /^Semantic Versioning 2\.0\.0$/m,
  'semver.md should title the canonical 2.0.0 specification'
);
assert.match(
  readme,
  /canonical Semantic Versioning 2\.0\.0 specification/,
  'README should describe the repository as the canonical 2.0.0 specification'
);
assert.match(
  citation,
  /^version:\s*"?2\.0\.0"?\r?$/m,
  'CITATION.cff should cite version 2.0.0'
);
assert.match(
  citation,
  /canonical Semantic Versioning 2\.0\.0 specification/,
  'CITATION.cff should describe the canonical 2.0.0 specification'
);

console.log('Repository content consistently reflects Semantic Versioning 2.0.0.');
