import { defineCollection, defineContentConfig } from '@nuxt/content'
import { z } from 'zod'

const colorEnum = z.enum(['air-primary', 'air-secondary'])
const sizeEnum = z.enum(['xs', 'sm', 'md', 'lg', 'xl'])
const orientationEnum = z.enum(['vertical', 'horizontal'])

const createBaseSchema = () =>
  z.object({
    title: z.string().nonempty(),
    description: z.string().nonempty(),
  })

const createFeatureItemSchema = () =>
  createBaseSchema().extend({
    icon: z.string().optional(),
  })

const createLinkSchema = () =>
  z.object({
    label: z.string().nonempty(),
    to: z.string().nonempty(),
    icon: z.string().optional(),
    size: sizeEnum.optional(),
    trailing: z.boolean().optional(),
    target: z.string().optional(),
    color: colorEnum.optional(),
  })

const createImageSchema = () =>
  z.object({
    src: z.string().nonempty(),
    alt: z.string().optional(),
    loading: z.enum(['lazy', 'eager']).optional(),
    srcset: z.string().optional(),
  })

const collections = {
  index: defineCollection({
    source: '0.index.yml',
    type: 'page',
    schema: z.object({
      hero: z.object({
        highlight: z.string().optional(),
        links: z.array(createLinkSchema()),
      }),
      sections: z.array(
        createBaseSchema().extend({
          id: z.string().nonempty(),
          orientation: orientationEnum.optional(),
          reverse: z.boolean().optional(),
          features: z.array(createFeatureItemSchema()),
        }),
      ),
      features: createBaseSchema().extend({
        items: z.array(createFeatureItemSchema()),
      }),
      testimonials: createBaseSchema().extend({
        headline: z.string().optional(),
        items: z.array(
          z.object({
            quote: z.string().nonempty(),
            user: z.object({
              name: z.string().nonempty(),
              description: z.string().nonempty(),
              to: z.string().optional(),
              target: z.string().optional(),
              avatar: createImageSchema().optional(),
            }),
          }),
        ),
      }),
      cta: createBaseSchema().extend({
        links: z.array(createLinkSchema()),
      }),
    }),
  }),
  docs: defineCollection({
    source: '1.docs/**/*',
    type: 'page',
  }),
  pricing: defineCollection({
    source: '2.pricing.yml',
    type: 'page',
    schema: z.object({
      plans: z.array(
        z.object({
          title: z.string().nonempty(),
          description: z.string().nonempty(),
          price: z.object({
            month: z.string().nonempty(),
            year: z.string().nonempty(),
          }),
          billing_period: z.string().optional(),
          billing_cycle: z.string().optional(),
          button: createLinkSchema(),
          features: z.array(z.string().nonempty()),
          highlight: z.boolean().optional(),
        }),
      ),
      logos: z.object({
        title: z.string().nonempty(),
        icons: z.array(z.string()),
      }),
      faq: createBaseSchema().extend({
        items: z.array(
          z.object({
            label: z.string().nonempty(),
            content: z.string().nonempty(),
          }),
        ),
      }),
    }),
  }),
  blog: defineCollection({
    source: '3.blog.yml',
    type: 'page',
  }),
  posts: defineCollection({
    source: '3.blog/**/*',
    type: 'page',
    schema: z.object({
      image: z.object({ src: z.string().nonempty() }),
      authors: z.array(
        z.object({
          name: z.string().nonempty(),
          to: z.string().nonempty(),
          avatar: z.object({ src: z.string().nonempty() }),
        }),
      ),
      date: z.date(),
      badge: z.object({ label: z.string().nonempty() }),
    }),
  }),
  changelog: defineCollection({
    source: '4.changelog.yml',
    type: 'page',
  }),
  versions: defineCollection({
    source: '4.changelog/**/*',
    type: 'page',
    schema: z.object({
      title: z.string().nonempty(),
      description: z.string(),
      date: z.date(),
      image: z.string().optional(),
    }),
  }),
}

export default defineContentConfig({ collections })
