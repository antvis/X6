import type { AttrDefinition } from './index'

export const html: AttrDefinition = {
  set(html, { elem, cell }) {
    // Resizing reapplies attrs while a focused editor may have unsaved changes.
    if (
      cell?.hasChanged('size') &&
      !cell.hasChanged('attrs') &&
      elem.matches(':focus-within')
    ) {
      return
    }
    elem.innerHTML = `${html}`
  },
}
