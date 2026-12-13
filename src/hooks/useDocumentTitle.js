import { useEffect } from 'react'

const SITE_NAME = 'WOODORA'
const DEFAULT_TITLE = 'Timeless Furniture for Modern Living'

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} — ${SITE_NAME}` : `${SITE_NAME} — ${DEFAULT_TITLE}`
  }, [title])
}
