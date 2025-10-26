// Sanity schema for `project` (copy this into your Sanity Studio schemas folder)
export default {
  name: 'project',
  title: 'Project',
  type: 'document',
  fields: [
    { name: 'title', title: 'Title', type: 'string' },
    { name: 'mainImage', title: 'Main Image', type: 'image' },
    { name: 'description', title: 'Description', type: 'text' },
    { name: 'projectLink', title: 'Project Link', type: 'url' },
    { name: 'codeLink', title: 'Code Link', type: 'url' },
    { name: 'technologies', title: 'Technologies', type: 'array', of: [{ type: 'string' }] }
  ]
};
