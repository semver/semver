const assert = require('assert')
const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..')
const spec = fs.readFileSync(path.join(root, 'semver.md'), 'utf8').replace(/\r\n/g, '\n')
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'))
const citation = fs.readFileSync(path.join(root, 'CITATION.cff'), 'utf8')
const citationField = (name) => {
  const prefix = `${name}: `
  const matches = citation
    .split(/\r?\n/)
    .filter((line) => line.startsWith(prefix))

  assert.strictEqual(matches.length, 1)

  return matches[0].slice(prefix.length)
}

assert.strictEqual(spec.split('\n', 1)[0], 'Semantic Versioning 1.0.0')
assert(spec.includes('Tagging Specification (SemVerTag)'))
assert(!spec.includes('Semantic Versioning 2.0.0'))
assert(!spec.includes('Backus–Naur Form Grammar for Valid SemVer Versions'))
assert.strictEqual(pkg.version, '1.0.0')
assert.strictEqual(pkg.license, 'CC-BY-3.0')
assert.strictEqual(citationField('version'), '1.0.0')
assert.strictEqual(citationField('date-released'), '2011-09-07')
assert(!fs.existsSync(path.join(root, 'semver.svg')))
