import React from 'react'
import ReactDOM from 'react-dom'
import { Simulate } from 'react-dom/test-utils'
import Seat from './Seat'

it('exposes a named button with the current reservation state', () => {
  const div = document.createElement('div')
  const reserve = jest.fn()
  const cancel = jest.fn()
  const render = reserved =>
    ReactDOM.render(
      <Seat row={1} col={2} reserved={reserved} reserve={reserve} cancel={cancel} />,
      div
    )

  try {
    render(false)
    const button = div.querySelector('button')
    expect(button.type).toBe('button')
    expect(button.getAttribute('aria-label')).toBe('Row 2, Seat 3')
    expect(button.getAttribute('aria-pressed')).toBe('false')
    Simulate.click(button)
    expect(reserve).toHaveBeenCalledWith(1, 2)

    render(true)
    expect(div.querySelector('button')).toBe(button)
    expect(button.getAttribute('aria-pressed')).toBe('true')
    Simulate.click(button)
    expect(cancel).toHaveBeenCalledWith(1, 2)
  } finally {
    ReactDOM.unmountComponentAtNode(div)
  }
})
