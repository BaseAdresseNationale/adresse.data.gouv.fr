import { Fragment } from 'react'
import Tag from '@codegouvfr/react-dsfr/Tag'

import Breadcrumb from '@/layouts/Breadcrumb'
import Section from '@/components/Section'
import HtmlViewer from '@/components/HtmlViewer'
import SharingBlock from '@/components/SharingBlock'
import ResponsiveImage from '@/components/ResponsiveImage'
import { getSinglePost } from '@/lib/blog'
import parseHtmlReact from 'html-react-parser';
import DOMPurify from 'isomorphic-dompurify';

import {
  TagsWrapper,
  PublicationWrapper,
  ImageWrapper,
  AuthorWrapper,
  TextWrapper,
} from './page.styled'

import AsideContent from './components/AsideContent'

export const dynamic = 'force-dynamic'

export default async function BlogPost(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params
  const pageUrl = `https://adresse.data.gouv.fr/blog/${params.slug}`
  const blogPost = (await getSinglePost(params.slug)) || {}

  const {
    excerpt,
    html: contentHtml,
    title,
    tags,
    feature_image: featureImage,
    feature_image_caption: featureImageCaption,
    authors,
    published_at: publishedAt,
    reading_time: readingTime,
  } = blogPost || {}

  const excerptRegex = new RegExp(excerpt.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&'), 'i')
  const excerptMatch = contentHtml.match(excerptRegex)
  const excerptIndex = excerptMatch?.index || 0
  const sanitizedCaption =
    typeof featureImageCaption === 'string'
      ? DOMPurify.sanitize(featureImageCaption, {
          ALLOWED_TAGS: [
            'b',
            'i',
            'em',
            'strong',
            'a',
            'br',
          ],
          ALLOWED_ATTR: ['href'],
        })
      : ''
  // Texte de la légende, repris à l'identique dans l'aria-label de la figure (RGAA 1.9)
  const featureImageCaptionText = typeof featureImageCaption === 'string'
    ? (DOMPurify.sanitize(featureImageCaption, { RETURN_DOM: true }).textContent || '').replace(/\s+/g, ' ').trim()
    : ''

  return (
    <>
      <Breadcrumb
        currentPageLabel={title}
        segments={[
          {
            label: 'Le Blog et les témoignages',
            linkProps: {
              href: '/blog',
            },
          },
        ]}
      />
      <Section>
        <TextWrapper>
          <header>
            <TagsWrapper>
              {tags.length && (
                <ul className="fr-tags-group">
                  {tags.map(({ name }: { name: string }) => (
                    <li key={name}>
                      <Tag small>{name}</Tag>
                    </li>
                  ))}
                </ul>
              )}
            </TagsWrapper>

            <h1>{title}</h1>
          </header>
        </TextWrapper>

        <TextWrapper>
          <article>
            <hr />

            <PublicationWrapper>
              {publishedAt && <div className="publication-date">Publié le {new Date(publishedAt).toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>}
              {readingTime && <div className="reading-time">Lecture {readingTime} minutes</div>}
            </PublicationWrapper>

            {excerptIndex <= 0 && (
              <p>
                {excerpt}
              </p>
            )}

            <SharingBlock pageUrl={pageUrl} callMessage={title} title={title} />

            {featureImage && (
              <ImageWrapper>
                <figure {...(featureImageCaptionText ? { role: 'figure', 'aria-label': featureImageCaptionText } : {})}>
                  <ResponsiveImage src={featureImage} alt={title} zoomable />
                  {typeof featureImageCaption === "string" && (
                    <figcaption>
                     {parseHtmlReact(DOMPurify.sanitize(featureImageCaption))}
                    </figcaption>
        )}
                </figure>
              </ImageWrapper>
            )}

            <AuthorWrapper>
              <div>Rédigé par{authors?.length && ((authors as { name: string }[]).map(({ name }, i, arr) => (
                <Fragment key={name}>{arr.length > 1 && i === (arr.length - 1) ? ' et' : (i > 0 ? ' ,' : ' ')} <span>{name}</span></Fragment>)))}
              </div>
            </AuthorWrapper>

            <HtmlViewer html={contentHtml} enableImageZoom />
          </article>
          <aside>
            <AsideContent />
          </aside>
        </TextWrapper>
      </Section>
    </>
  )
}