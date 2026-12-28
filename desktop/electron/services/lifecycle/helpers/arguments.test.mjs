import assert from 'node:assert/strict'
import test from 'node:test'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const { parseExecuteArguments, injectExecuteArguments } = require('./arguments.js')

test('parseExecuteArguments keeps numeric-looking option values as strings', () => {
  const args = parseExecuteArguments([
    '--device-id=abc123',
    '--user-id=12',
    '--package-name=com.netease.sky',
    '--app-name=Sky',
    '--activity=.MainActivity',
  ])
  assert.equal(args['user-id'], '12')
  assert.equal(typeof args['user-id'], 'string')
  assert.equal(args['device-id'], 'abc123')
  assert.equal(args['package-name'], 'com.netease.sky')
  assert.equal(args['app-name'], 'Sky')
  assert.equal(args.activity, '.MainActivity')
})

test('injectExecuteArguments exports the string user id', () => {
  const args = parseExecuteArguments(['--user-id=12'])
  const previous = process.env.EXECUTE_ARG_USER_ID
  try {
    injectExecuteArguments(args)
    assert.equal(process.env.EXECUTE_ARG_USER_ID, '12')
  }
  finally {
    if (previous === undefined) delete process.env.EXECUTE_ARG_USER_ID
    else process.env.EXECUTE_ARG_USER_ID = previous
  }
})
