import {defineField, defineType} from 'sanity'

export const jobType = defineType({
  name: 'job',
  title: 'Ogłoszenie o pracę',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Stanowisko',
      type: 'string',
      description: 'Nazwa stanowiska',
      validation: (rule) => rule.required().min(3).max(100),
    }),
    defineField({
      name: 'slug',
      title: 'Slug (URL)',
      type: 'slug',
      description: 'Przyjazna wersja nazwy stanowiska dla adresu URL',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'location',
      title: 'Lokalizacja',
      type: 'string',
      description: 'Miejsce pracy',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'type',
      title: 'Typ zatrudnienia',
      type: 'string',
      options: {
        list: [
          {title: 'Pełny etat', value: 'full-time'},
          {title: 'Część etatu', value: 'part-time'},
          {title: 'Umowa zlecenie', value: 'contract'},
          {title: 'Staż', value: 'internship'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'salary',
      title: 'Widełki płacowe',
      type: 'string',
      description: 'np. 6 000 - 8 000 zł',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Krótki opis',
      type: 'text',
      rows: 3,
      description: 'Zwięzły opis stanowiska',
      validation: (rule) => rule.required().min(50).max(300),
    }),
    defineField({
      name: 'requirements',
      title: 'Wymagania',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Lista wymagań (max 10)',
      validation: (rule) => rule.required().min(3).max(10).warning('Dodaj 3-10 wymagań'),
    }),
    defineField({
      name: 'responsibilities',
      title: 'Zakres obowiązków',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Lista obowiązków (opcjonalnie)',
      validation: (rule) => rule.max(10),
    }),
    defineField({
      name: 'benefits',
      title: 'Benefity',
      type: 'array',
      of: [{type: 'string'}],
      description: 'Lista benefitów (opcjonalnie)',
      validation: (rule) => rule.max(10),
    }),
    defineField({
      name: 'category',
      title: 'Kategoria',
      type: 'string',
      options: {
        list: [
          {title: 'Kierowca', value: 'driver'},
          {title: 'Logistyka', value: 'logistics'},
          {title: 'Administracja', value: 'admin'},
          {title: 'Magazyn', value: 'warehouse'},
          {title: 'IT', value: 'it'},
          {title: 'Inne', value: 'other'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'featured',
      title: 'Wyróżnione ogłoszenie',
      type: 'boolean',
      description: 'Oznacz jako wyróżnione',
      initialValue: false,
    }),
    defineField({
      name: 'active',
      title: 'Aktywne',
      type: 'boolean',
      description: 'Czy ogłoszenie jest aktywne',
      initialValue: true,
    }),
    defineField({
      name: 'publishedAt',
      title: 'Data publikacji',
      type: 'datetime',
      initialValue: () => new Date().toISOString(),
    }),
    defineField({
      name: 'expiresAt',
      title: 'Data wygaśnięcia',
      type: 'datetime',
      description: 'Kiedy ogłoszenie automatycznie wygaśnie (opcjonalnie)',
    }),
  ],

  preview: {
    select: {
      title: 'title',
      location: 'location',
      active: 'active',
      featured: 'featured',
    },
    prepare(selection) {
      const {title, location, active, featured} = selection
      const status = active ? '🟢' : '🔴'
      const star = featured ? '⭐ ' : ''
      return {
        title: `${star}${title}`,
        subtitle: `${status} ${location}`,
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
      title: 'Wyróżnione najpierw',
      name: 'featuredFirst',
      by: [
        {field: 'featured', direction: 'desc'},
        {field: 'publishedAt', direction: 'desc'},
      ],
    },
  ],
})
