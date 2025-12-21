export default {
  name: 'certificate',
  title: 'Sertifikat',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Nama Sertifikat',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'issuer',
      title: 'Penerbit',
      type: 'string'
    },
    {
      name: 'issuedAt',
      title: 'Tanggal Terbit',
      type: 'date',
      options: {
        dateFormat: 'MM-YYYY',
      }
    },
    {
      name: 'image',
      title: 'Gambar Sertifikat',
      type: 'image',
      options: {
        hotspot: true
      }
    },
    {
      name: 'link',
      title: 'Link Kredensial (URL)',
      type: 'url'
    }
  ]
}
