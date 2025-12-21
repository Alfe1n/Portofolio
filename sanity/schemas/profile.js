export default {
  name: 'profile',
  title: 'Profil & CV',
  type: 'document',
  // This ensures there is only one profile document
  __experimental_actions: ['update', 'publish'], 
  fields: [
    {
      name: 'name',
      title: 'Nama Lengkap',
      type: 'string'
    },
    {
      name: 'headline',
      title: 'Headline / Jabatan',
      type: 'string',
      description: 'Contoh: Full-Stack Developer'
    },
    {
      name: 'bio',
      title: 'Bio Singkat',
      type: 'text'
    },
    {
      name: 'cv',
      title: 'File CV (PDF)',
      type: 'file',
      options: {
        accept: '.pdf'
      }
    },
    {
      name: 'avatar',
      title: 'Foto Profil',
      type: 'image',
      options: {
        hotspot: true
      }
    },
    {
      name: 'email',
      title: 'Email Kontak',
      type: 'string'
    },
    {
      name: 'socials',
      title: 'Social Media',
      type: 'array',
      of: [
        {
          type: 'object',
          fields: [
            {name: 'platform', type: 'string', title: 'Platform'},
            {name: 'url', type: 'url', title: 'URL'}
          ]
        }
      ]
    }
  ]
}
