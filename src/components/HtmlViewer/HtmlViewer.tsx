'use client'

import parse, { attributesToProps, domToReact, DOMNode, Element, HTMLReactParserOptions, Text } from 'html-react-parser'
import ZoomableImage from '@/components/ImageLightbox/ZoomableImage'

import { TextWrapper } from './HtmlViewer.styles'

const getTextContent = (node: DOMNode): string => {
  if (node instanceof Text) {
    return node.data
  }
  if (node instanceof Element) {
    return node.children.map(child => getTextContent(child as DOMNode)).join('')
  }
  return ''
}

interface HtmlViewerProps {
  html: string
  isStyled?: boolean
  enableImageZoom?: boolean
}

export default function HtmlViewer({ html, isStyled = true, enableImageZoom = false }: HtmlViewerProps) {
  const parserOptions: HTMLReactParserOptions = {
    replace: (node) => {
      if (!(node instanceof Element)) {
        return
      }

      if (node.name === 'video') {
        return (
          <video controls>
            {domToReact(node.children as never, parserOptions)}
          </video>
        )
      }

      // RGAA 1.9 : une figure légendée porte role="figure" et un aria-label identique à sa légende
      if (node.name === 'figure') {
        const figcaption = node.children.find(
          (child): child is Element => child instanceof Element && child.name === 'figcaption',
        )
        const caption = figcaption ? getTextContent(figcaption).replace(/\s+/g, ' ').trim() : ''
        if (!caption) {
          return
        }
        return (
          <figure {...attributesToProps(node.attribs)} role="figure" aria-label={caption}>
            {domToReact(node.children as never, parserOptions)}
          </figure>
        )
      }

      if (!enableImageZoom || node.name !== 'img' || !node.attribs?.src) {
        return
      }

      if (node.parent?.type === 'tag' && node.parent.name === 'a') {
        return
      }

      const src = node.attribs.src
      const alt = node.attribs.alt ?? ''

      return (
        <ZoomableImage
          src={src}
          alt={alt}
          width={0}
          height={0}
          sizes="100vw"
          style={{ width: '100%', height: 'auto' }}
          buttonClassName="html-viewer__zoomable-image"
          buttonLabel="Agrandir l'image"
        />
      )
    }
  }

  return html && (
    isStyled
      ? <TextWrapper>{parse(html, parserOptions)}</TextWrapper>
      : <div>{parse(html, parserOptions)}</div>
  )
}
