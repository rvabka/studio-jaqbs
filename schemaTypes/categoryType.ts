import {defineField, defineType} from 'sanity'
import {TagIcon} from '@sanity/icons'

export const categoryType = defineType({
  name: 'category',
  title: 'Kategoria',
  type: 'document',
  icon: TagIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Nazwa',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Opis',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'color',
      title: 'Kolor',
      type: 'string',
      options: {
        list: [
          {title: 'Niebieski', value: 'blue'},
          {title: 'Czerwony', value: 'red'},
          {title: 'Zielony', value: 'green'},
          {title: 'Pomarańczowy', value: 'orange'},
          {title: 'Indygo', value: 'indigo'},
          {title: 'Szary', value: 'gray'},
        ],
      },
      initialValue: 'blue',
    }),
  ],
})
