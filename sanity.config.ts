import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'

export default defineConfig({
  name: 'default',
  title: 'jaqbs',

  projectId: 'a0qs8pjv',
  dataset: 'production',

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },

  cors: {
    allowCredentials: true,
    origin: [
      'http://localhost:3000',
      'https://jaqbs.pl',
      'https://www.jaqbs.pl',
      'https://*.vercel.app',
    ],
  },
})
