export type ParsedFigmaDesignUrl = {
  fileKey: string
  /** Colon form (e.g. `42:15`) for Figma MCP tools */
  nodeId: string
}

/**
 * Parses a standard Figma design URL into `fileKey` + `nodeId` for MCP calls.
 * Supports `.../design/:fileKey/...` and branch URLs where the branch key is used as `fileKey`.
 */
export function parseFigmaDesignUrl(raw: string): ParsedFigmaDesignUrl | null {
  const input = raw.trim()
  if (!input) return null

  try {
    const url = new URL(input)
    if (!url.hostname.endsWith('figma.com')) return null

    const segments = url.pathname.split('/').filter(Boolean)
    const designIndex = segments.indexOf('design')
    if (designIndex === -1) return null

    let fileKey = segments[designIndex + 1]
    if (fileKey === 'branch') {
      fileKey = segments[designIndex + 2]
    }
    if (!fileKey) return null

    const nodeParam = url.searchParams.get('node-id')
    if (!nodeParam) return null

    return { fileKey, nodeId: nodeParam.replace(/-/g, ':') }
  } catch {
    return null
  }
}
