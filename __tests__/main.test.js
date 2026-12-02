/**
 * Unit tests for the action's main functionality, src/main.js
 *
 * To mock dependencies in ESM, you can create fixtures that export mock
 * functions and objects. For example, the core module is mocked in this test,
 * so that the actual '@actions/core' module is not imported.
 */
import { jest } from '@jest/globals'
import * as core from '../__fixtures__/core.js'

const { run } = await import('../src/main.js')

// Mocks should be declared before the module being tested is imported.
jest.unstable_mockModule('@actions/core', () => core)

describe('main.js', () => {
  beforeEach(() => {
    // Set the action's inputs as return values from core.getInput().
    core.getInput.mockImplementation()
  })

  afterEach(() => {
    jest.resetAllMocks()
  })

  test('run function exists', () => {
    expect(typeof run).toBe('function')
  })
})
