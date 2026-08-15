/**
 * Mirrors the landing page composition in App. When your Figma file is linked via MCP:
 * run `get_metadata` on the top-level landing frame and paste each matching frame’s node id below.
 */

export type LandingSectionKey =
  | 'header'
  | 'hero'
  | 'featured'
  | 'craftsmanship'
  | 'heritage'
  | 'footer'

export type LandingSectionSpec = {
  key: LandingSectionKey
  /** Layer / frame name in Figma — align naming with MCP metadata for quick matching */
  figmaFrameHint: string
  domSectionId: string
  /** e.g. "123:456" — populate after MCP `get_metadata` */
  nodeId?: string
}

export const LANDING_SECTIONS: readonly LandingSectionSpec[] = [
  {
    key: 'header',
    figmaFrameHint: 'Header / Navigation',
    domSectionId: 'header',
  },
  {
    key: 'hero',
    figmaFrameHint: 'Hero',
    domSectionId: 'hero',
  },
  {
    key: 'featured',
    figmaFrameHint: 'Featured / Collection',
    domSectionId: 'featured',
  },
  {
    key: 'craftsmanship',
    figmaFrameHint: 'Craftsmanship / Detail',
    domSectionId: 'craftsmanship',
  },
  {
    key: 'heritage',
    figmaFrameHint: 'Heritage / Values',
    domSectionId: 'heritage',
  },
  {
    key: 'footer',
    figmaFrameHint: 'Footer / Newsletter',
    domSectionId: 'footer',
  },
] as const
