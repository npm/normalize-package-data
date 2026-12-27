const test = require('node:test')
const assert = require('node:assert/strict')
const normalize = require('../lib/normalize')

for (const field of ['maintainers', 'contributors']) {
  for (const value of [null, undefined]) {
    test(`normalizes ${value} entries in ${field}`, () => {
      const data = {
        [field]: [
          'First Person <first@example.com>',
          value,
          { name: 'Last Person', email: 'last@example.com' },
        ],
      }

      normalize(data)

      assert.deepEqual(data[field], [
        { name: 'First Person', email: 'first@example.com' },
        {},
        { name: 'Last Person', email: 'last@example.com' },
      ])
      normalize(data)
      assert.deepEqual(data[field][1], {})
    })
  }
}
