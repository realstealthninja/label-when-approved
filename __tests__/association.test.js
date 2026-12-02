import { describe, expect, jest } from '@jest/globals'
import ReviewerAssociation from '../src/association.js'

describe('ReviewerAssociation', () => {
  const reviewerAssociation = new ReviewerAssociation('NONE')

  test('defines functions', () => {
    expect(typeof reviewerAssociation.toString).toBe('function')

    expect(typeof ReviewerAssociation.fromString).toBe('function')

    expect(typeof ReviewerAssociation.isGreaterOrEqual).toBe('function')
  })
})
