import { youtubeId, youtubeThumb } from '../lib/youtube.js'

// Describes every editable part of the site and which form field to use for it.
// Field types: text, textarea, image, select, tags (list of words), list (repeating group).

export const sections = [
  {
    key: 'person',
    label: 'Your details',
    help: 'Your name and contact details, used across the whole site.',
    fields: [
      { name: 'name', label: 'Full name', type: 'text' },
      { name: 'shortName', label: 'Short name (top-left of the menu bar)', type: 'text' },
      { name: 'role', label: 'Role (yellow bar under your name)', type: 'text' },
      { name: 'location', label: 'Location', type: 'text' },
      { name: 'phone', label: 'Phone, as shown', type: 'text', placeholder: '+254 700 337 557' },
      { name: 'phoneLink', label: 'Phone for the call link, no spaces', type: 'text', placeholder: '+254700337557' },
      { name: 'whatsapp', label: 'WhatsApp number, digits only with country code', type: 'text', placeholder: '254700337557' },
      { name: 'email', label: 'Email', type: 'text' },
      { name: 'linkedin', label: 'LinkedIn link', type: 'text' },
      { name: 'mediaLibrary', label: 'Media library link (Google Drive)', type: 'text' },
    ],
  },
  {
    key: 'hero',
    label: 'Top of page',
    help: 'The first thing visitors see.',
    fields: [
      { name: 'headline', label: 'Headline', type: 'textarea', rows: 2 },
      { name: 'intro', label: 'Introduction', type: 'textarea', rows: 4 },
      { name: 'image', label: 'Main photo (portrait works best)', type: 'image' },
    ],
  },
  {
    key: 'statement',
    label: 'Statement',
    help: 'The large italic paragraph under the top section.',
    single: { type: 'textarea', rows: 5 },
  },
  {
    key: 'disciplines',
    label: 'Services',
    help: 'Grouped into Words, Picture and Voice. These groups are also the filters in the portfolio.',
    list: {
      itemName: 'group',
      title: (g) => g.title || 'New group',
      newItem: () => ({ id: '', title: '', blurb: '', services: [] }),
      fields: [
        { name: 'title', label: 'Group name', type: 'text' },
        { name: 'blurb', label: 'Short line under the name', type: 'text' },
        {
          name: 'services',
          label: 'Services in this group',
          type: 'list',
          itemName: 'service',
          title: (s) => s.name || 'New service',
          newItem: () => ({ name: '', text: '' }),
          fields: [
            { name: 'name', label: 'Service', type: 'text' },
            { name: 'text', label: 'Description', type: 'textarea', rows: 3 },
          ],
        },
      ],
    },
  },
  {
    key: 'work',
    label: 'Portfolio',
    help: 'The gallery of selected work. The first item appears first.',
    list: {
      itemName: 'piece',
      title: (w) => w.title || 'New piece',
      thumb: (w) => w.image || (youtubeId(w.video) ? youtubeThumb(youtubeId(w.video)) : ''),
      newItem: () => ({ type: 'words', title: '', text: '', image: '', size: '' }),
      fields: [
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'text', label: 'Caption', type: 'textarea', rows: 2 },
        { name: 'video', label: 'YouTube link (optional). Paste it and the piece plays the video on your site.', type: 'text', placeholder: 'https://youtu.be/...' },
        { name: 'image', label: 'Image (optional for videos: the YouTube picture is used if you leave this empty)', type: 'image' },
        { name: 'type', label: 'Group (for the filter)', type: 'select', options: (content) => content.disciplines.map((d) => ({ value: d.id, label: d.title })) },
        {
          name: 'size', label: 'Shape in the gallery', type: 'select',
          options: [
            { value: '', label: 'Normal' },
            { value: 'tall', label: 'Tall (portrait images, posters)' },
            { value: 'wide', label: 'Wide (landscape images)' },
          ],
        },
        { name: 'focus', label: 'Crop position (optional, e.g. "50% 20%" keeps the top of the photo)', type: 'text' },
      ],
    },
  },
  {
    key: 'column',
    label: 'Column feature',
    help: 'The Mum in the Mix highlight.',
    fields: [
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'publication', label: 'Publication', type: 'text' },
      { name: 'years', label: 'Years', type: 'text' },
      { name: 'text', label: 'Text', type: 'textarea', rows: 5 },
      { name: 'image', label: 'Image', type: 'image' },
    ],
  },
  {
    key: 'career',
    label: 'Career',
    help: 'Most recent first.',
    list: {
      itemName: 'role',
      title: (c) => [c.when, c.role].filter(Boolean).join(': ') || 'New role',
      newItem: () => ({ when: '', role: '', org: '', text: '' }),
      fields: [
        { name: 'when', label: 'Dates', type: 'text', placeholder: '2019 to now' },
        { name: 'role', label: 'Job title', type: 'text' },
        { name: 'org', label: 'Organisation', type: 'text' },
        { name: 'text', label: 'What you did', type: 'textarea', rows: 3 },
      ],
    },
  },
  {
    key: 'education',
    label: 'Education',
    list: {
      itemName: 'qualification',
      title: (e) => e.title || 'New qualification',
      newItem: () => ({ title: '', place: '', when: '' }),
      fields: [
        { name: 'title', label: 'Qualification', type: 'text' },
        { name: 'place', label: 'Institution', type: 'text' },
        { name: 'when', label: 'When', type: 'text' },
      ],
    },
  },
  {
    key: 'tools',
    label: 'Tools',
    help: 'Software you use. Press Enter after each one.',
    single: { type: 'tags' },
  },
  {
    key: 'clients',
    label: 'Organisations',
    help: 'Organisations you have worked with. Press Enter after each one.',
    single: { type: 'tags' },
  },
  {
    key: 'contact',
    label: 'Contact section',
    fields: [
      { name: 'headline', label: 'Headline', type: 'text' },
      { name: 'text', label: 'Text', type: 'textarea', rows: 3 },
      { name: 'image', label: 'Photo', type: 'image' },
      { name: 'topics', label: 'Choices in "What do you need?"', type: 'tags' },
    ],
  },
]

export function slugify(text) {
  return String(text || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `group-${Date.now()}`
}
