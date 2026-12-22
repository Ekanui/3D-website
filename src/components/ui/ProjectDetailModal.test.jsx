import { describe, it, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import { ProjectDetailModal } from './ProjectDetailModal'
import { PROJECTS } from '../../data/projects'

afterEach(() => {
  cleanup()
})

describe('ProjectDetailModal', () => {
  it('renders nothing when project is null', () => {
    const { container } = render(
      <ProjectDetailModal project={null} onClose={vi.fn()} onSelectAdjacent={vi.fn()} />
    )
    expect(container.firstChild).toBeNull()
  })

  it('navigates between adjacent missions', () => {
    const onSelectAdjacent = vi.fn()
    render(
      <ProjectDetailModal
        project={PROJECTS[0]}
        onClose={vi.fn()}
        onSelectAdjacent={onSelectAdjacent}
      />
    )
    fireEvent.click(screen.getByRole('button', { name: /Prev Mission/i }))
    fireEvent.click(screen.getByRole('button', { name: /Next Mission/i }))
    expect(onSelectAdjacent).toHaveBeenNthCalledWith(1, -1)
    expect(onSelectAdjacent).toHaveBeenNthCalledWith(2, 1)
  })

  it('closes on Close button or backdrop click, but not on dialog body click', () => {
    const onClose = vi.fn()
    const { container } = render(
      <ProjectDetailModal
        project={PROJECTS[0]}
        onClose={onClose}
        onSelectAdjacent={vi.fn()}
      />
    )

    fireEvent.click(screen.getByRole('dialog'))
    expect(onClose).not.toHaveBeenCalled()

    fireEvent.click(container.firstChild)
    expect(onClose).toHaveBeenCalledTimes(1)

    fireEvent.click(screen.getByRole('button', { name: /Close mission details/i }))
    expect(onClose).toHaveBeenCalledTimes(2)
  })

  it('renders external links with target _blank and rel noreferrer', () => {
    render(
      <ProjectDetailModal
        project={PROJECTS[0]}
        onClose={vi.fn()}
        onSelectAdjacent={vi.fn()}
      />
    )
    for (const link of screen.getAllByRole('link')) {
      expect(link.getAttribute('target')).toBe('_blank')
      expect(link.getAttribute('rel')).toBe('noreferrer')
    }
  })
})
