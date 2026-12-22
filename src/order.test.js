import { describe, expect, it } from 'vitest'
import { earliestPickup, isOpen, orderMessage, total, validate, whatsappLink } from './order.js'

const rules = { leadDays: 5, firstPickup: '2027-01-16' }
const line = { id: 'rond20', name: 'Ronde taart', size: '20 cm', price: 60, flavour: 'Aardbei', qty: 2 }
const form = { name: 'Sam', phone: '06 12345678', date: '2027-01-20', people: '15', allergies: 'geen', wishes: 'Tekst: Hoera & 5%', agree: true }

describe('order', () => {
  it('never offers a date before the first pickup day', () => {
    expect(earliestPickup(new Date(2027, 0, 6), rules)).toBe('2027-01-16')
  })
  it('keeps five days of notice, also across a month end', () => {
    expect(earliestPickup(new Date(2027, 0, 29), rules)).toBe('2027-02-03')
  })
  it('opens on the opening day', () => {
    expect(isOpen(new Date(2027, 0, 5), '2027-01-06')).toBe(false)
    expect(isOpen(new Date(2027, 0, 6), '2027-01-06')).toBe(true)
  })
  it('has no limit when the dates are empty, apart from the five days of notice', () => {
    expect(isOpen(new Date(2026, 11, 22), '')).toBe(true)
    expect(earliestPickup(new Date(2026, 11, 22), { leadDays: 5, firstPickup: '' })).toBe('2026-12-27')
  })
  it('adds up quantities', () => expect(total([line, { ...line, price: 30, qty: 1 }])).toBe(150))
  it('accepts a complete order and refuses missing or early details', () => {
    expect(validate([line], form, '2027-01-16')).toEqual({})
    expect(Object.keys(validate([], { ...form, date: '2027-01-10', allergies: '' }, '2027-01-16'))).toEqual(['lines', 'date', 'allergies'])
  })
  it('puts every detail in the message and survives special characters', () => {
    const text = orderMessage([line], form, 0.5)
    for (const part of ['2x Ronde taart 20 cm, Aardbei', '€120', 'aanbetaling €60', 'woensdag 20 januari 2027', 'geen', 'Sam']) expect(text).toContain(part)
    expect(new URL(whatsappLink('31600000000', text)).searchParams.get('text')).toBe(text)
  })
})
