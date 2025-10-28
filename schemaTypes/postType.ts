import {defineField, defineType} from 'sanity'
import {DocumentTextIcon} from '@sanity/icons'

export const postType = defineType({
  name: 'post',
  title: 'Wpis blogowy',
  type: 'document',
  icon: DocumentTextIcon,
  fields: [
    // Podstawowe informacje
    defineField({
      name: 'title',
      title: 'Tytuł',
      type: 'string',
      description: 'SEO: Idealnie 50-60 znaków',
      validation: (rule) =>
        rule
          .required()
          .min(10)
          .max(100)
          .warning('Tytuł powinien mieć 10-100 znaków dla lepszego SEO'),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      description: 'Przyjazna wersja tytułu dla adresu URL',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'excerpt',
      title: 'Krótki opis',
      type: 'text',
      rows: 3,
      description: 'Krótki opis do podglądów i meta opisu (150-160 znaków)',
      validation: (rule) =>
        rule
          .required()
          .min(50)
          .max(160)
          .warning('Opis powinien mieć 150-160 znaków dla optymalnego SEO'),
    }),

    // Treść
    defineField({
      name: 'body',
      title: 'Treść',
      type: 'array',
      of: [
        {
          type: 'block',
          styles: [
            {title: 'Normalny', value: 'normal'},
            {title: 'H2', value: 'h2'},
            {title: 'H3', value: 'h3'},
            {title: 'H4', value: 'h4'},
            {title: 'Cytat', value: 'blockquote'},
          ],
          marks: {
            decorators: [
              {title: 'Pogrubienie', value: 'strong'},
              {title: 'Kursywa', value: 'em'},
            ],
            annotations: [
              {
                name: 'link',
                type: 'object',
                title: 'Link zewnętrzny',
                fields: [
                  {
                    name: 'href',
                    type: 'url',
                    title: 'URL',
                    validation: (rule) =>
                      rule.uri({
                        scheme: ['http', 'https', 'mailto', 'tel'],
                      }),
                  },
                  {
                    name: 'blank',
                    type: 'boolean',
                    title: 'Otwórz w nowej karcie',
                    initialValue: true,
                  },
                ],
              },
            ],
          },
        },
        {
          type: 'image',
          options: {
            hotspot: true,
          },
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Tekst alternatywny',
              description: 'Ważne dla SEO i dostępności',
              validation: (rule) => rule.required(),
            },
            {
              name: 'caption',
              type: 'string',
              title: 'Podpis',
            },
          ],
        },
      ],
      validation: (rule) => rule.required(),
    }),

    // Media
    defineField({
      name: 'mainImage',
      title: 'Zdjęcie główne',
      type: 'image',
      description: 'Wyróżnione zdjęcie do wpisu',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          type: 'string',
          title: 'Tekst alternatywny',
          description: 'Ważne dla SEO i dostępności',
          validation: (rule) => rule.required(),
        },
      ],
      validation: (rule) => rule.required(),
    }),

    // Kategoryzacja
    defineField({
      name: 'category',
      title: 'Kategoria',
      type: 'reference',
      to: [{type: 'category'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'tags',
      title: 'Tagi',
      type: 'array',
      of: [{type: 'string'}],
      options: {
        layout: 'tags',
      },
      validation: (rule) => rule.max(10).warning('Maksymalnie 10 tagów'),
    }),

    defineField({
      name: 'publishedAt',
      title: 'Data publikacji',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'updatedAt',
      title: 'Ostatnia aktualizacja',
      type: 'datetime',
      description: 'Kiedy wpis był ostatnio modyfikowany',
    }),

    defineField({
      name: 'seo',
      title: 'Ustawienia SEO',
      type: 'object',
      options: {
        collapsible: true,
        collapsed: false,
      },
      fields: [
        {
          name: 'metaTitle',
          title: 'Tytuł Meta',
          type: 'string',
          description: 'Nadpisz domyślny tytuł dla wyszukiwarek (50-60 znaków)',
          validation: (rule) =>
            rule.max(60).warning('Tytuł meta powinien mieć maksymalnie 60 znaków'),
        },
        {
          name: 'metaDescription',
          title: 'Opis Meta',
          type: 'text',
          rows: 3,
          description: 'Opis dla wyszukiwarek (150-160 znaków)',
          validation: (rule) =>
            rule.max(160).warning('Opis meta powinien mieć maksymalnie 160 znaków'),
        },
        {
          name: 'focusKeyword',
          title: 'Słowo kluczowe',
          type: 'string',
          description: 'Główne słowo kluczowe dla tego wpisu',
        },
        {
          name: 'keywords',
          title: 'Dodatkowe słowa kluczowe',
          type: 'array',
          of: [{type: 'string'}],
          description: 'Dodatkowe słowa kluczowe SEO',
          options: {
            layout: 'tags',
          },
        },
        {
          name: 'ogImage',
          title: 'Zdjęcie Open Graph',
          type: 'image',
          description: 'Zdjęcie do udostępniania w mediach społecznościowych (1200x630px)',
          options: {
            hotspot: true,
          },
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Tekst alternatywny',
            },
          ],
        },
        {
          name: 'noIndex',
          title: 'Ukryj przed wyszukiwarkami',
          type: 'boolean',
          description: 'Zapobiegnij indeksowaniu tego wpisu przez wyszukiwarki',
          initialValue: false,
        },
        {
          name: 'canonicalUrl',
          title: 'Kanoniczny URL',
          type: 'url',
          description: 'Jeśli treść istnieje gdzie indziej, podaj oryginalny URL',
        },
      ],
    }),

    defineField({
      name: 'featured',
      title: 'Wyróżniony wpis',
      type: 'boolean',
      description: 'Oznacz jako wyróżniony, aby pokazać na stronie głównej',
      initialValue: false,
    }),
    defineField({
      name: 'readTime',
      title: 'Czas czytania',
      type: 'number',
      description: 'Szacowany czas czytania w minutach (obliczany automatycznie)',
      initialValue: (context: any) => {
        const body = context.parent?.body
        if (!body) return 5

        const text = JSON.stringify(body)
        const wordCount = text.split(/\s+/).length
        return Math.ceil(wordCount / 200)
      },
    }),
    defineField({
      name: 'relatedPosts',
      title: 'Powiązane wpisy',
      type: 'array',
      of: [{type: 'reference', to: [{type: 'post'}]}],
      validation: (rule) => rule.max(3).warning('Maksymalnie 3 powiązane wpisy'),
    }),

    // Status
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          {title: 'Szkic', value: 'draft'},
          {title: 'Opublikowany', value: 'published'},
          {title: 'Zarchiwizowany', value: 'archived'},
        ],
        layout: 'radio',
      },
      initialValue: 'draft',
      validation: (rule) => rule.required(),
    }),
  ],

  preview: {
    select: {
      title: 'title',
      media: 'mainImage',
      status: 'status',
      publishedAt: 'publishedAt',
    },
    prepare(selection) {
      const {title, media, status, publishedAt} = selection
      const date = publishedAt
        ? new Date(publishedAt).toLocaleDateString('pl-PL')
        : 'Nieopublikowany'
      return {
        title,
        subtitle: `${date} • ${status}`,
        media,
      }
    },
  },

  orderings: [
    {
      title: 'Data publikacji, najnowsze',
      name: 'publishedAtDesc',
      by: [{field: 'publishedAt', direction: 'desc'}],
    },
    {
      title: 'Data publikacji, najstarsze',
      name: 'publishedAtAsc',
      by: [{field: 'publishedAt', direction: 'asc'}],
    },
    {
      title: 'Tytuł, A-Z',
      name: 'titleAsc',
      by: [{field: 'title', direction: 'asc'}],
    },
  ],
})
