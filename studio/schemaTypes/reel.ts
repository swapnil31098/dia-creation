// studio/schemaTypes/reel.ts
export default {
  name: 'reel',
  title: 'Instagram Reels',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Reel Title',
      type: 'string',
      description: 'e.g., Velvet & Zari Bridal Lehenga Collection',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'tag',
      title: 'Category Tag',
      type: 'string',
      options: {
        list: [
          { title: 'Bridal Edit', value: 'Bridal Edit' },
          { title: 'Silk Heritage', value: 'Silk Heritage' },
          { title: 'Sangeet & Reception', value: 'Sangeet & Reception' },
          { title: 'Festive Wear', value: 'Festive Wear' },
          { title: 'Showroom Tour', value: 'Showroom Tour' },
        ],
      },
      initialValue: 'Bridal Edit',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'coverImage',
      title: 'Cover Photo',
      type: 'image',
      options: { hotspot: true },
      description: 'Vertical 9:16 or 3:4 cover photo shown in the Reels grid.',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'videoFile',
      title: 'Short Video Clip (Optional MP4)',
      type: 'file',
      options: { accept: 'video/*' },
      description: 'Optional: Upload an MP4 clip to play directly inside the website modal.',
    },
    {
      name: 'reelUrl',
      title: 'Instagram Reel URL',
      type: 'url',
      initialValue: 'https://www.instagram.com/dia_creation_godhra/',
      description: 'Paste the direct Instagram Reel link (e.g., https://www.instagram.com/reel/.../).',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'featured',
      title: 'Pin to Front',
      type: 'boolean',
      initialValue: false,
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'tag',
      media: 'coverImage',
    },
  },
};
