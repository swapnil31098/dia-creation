// studio/schemaTypes/outfit.ts
export default {
  name: 'outfit',
  title: 'Outfits & Collections',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Outfit Name',
      type: 'string',
      description: 'e.g., Maharani Crimson Zardozi Lehenga',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'sku',
      title: 'Design / SKU Code',
      type: 'string',
      description: 'e.g., DC-BR-101 (Appears on the card and in WhatsApp inquiries)',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: [
          { title: 'Bridal Lehengas', value: 'Bridal Lehengas' },
          { title: 'Designer Sarees', value: 'Designer Sarees' },
          { title: 'Salwar Suits & Kurtis', value: 'Salwar Suits & Kurtis' },
          { title: 'Engagement Gowns', value: 'Engagement Gowns' },
          { title: 'Dress Materials', value: 'Dress Materials' },
        ],
        layout: 'dropdown',
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'image',
      title: 'Main Photo',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'gallery',
      title: 'Extra Photos (Optional)',
      type: 'array',
      of: [{ type: 'image', options: { hotspot: true } }],
    },
    {
      name: 'price',
      title: 'Price Display',
      type: 'string',
      initialValue: 'Price on Request',
      description: 'e.g., ₹18,500 or ₹8,500 – ₹16,500 or Price on Request',
    },
    {
      name: 'fabric',
      title: 'Fabric & Work Details',
      type: 'string',
      description: 'e.g., Pure Raw Silk • Hand Zardozi & Resham Embroidery',
    },
    {
      name: 'description',
      title: 'Short Description',
      type: 'text',
      rows: 3,
      description: 'Occasion notes, blouse/dupatta details, or customization availability.',
    },
    {
      name: 'badge',
      title: 'Tag / Stock Status',
      type: 'string',
      options: {
        list: [
          { title: 'None', value: '' },
          { title: 'New Arrival', value: 'New Arrival' },
          { title: 'Bridal Bestseller', value: 'Bridal Bestseller' },
          { title: 'Heirloom Weave', value: 'Heirloom Weave' },
          { title: 'Bestseller', value: 'Bestseller' },
          { title: 'Limited Piece', value: 'Limited Piece' },
          { title: 'Sold Out', value: 'Sold Out' },
        ],
      },
      initialValue: 'New Arrival',
    },
    {
      name: 'featured',
      title: 'Pin to Top of Catalog',
      type: 'boolean',
      initialValue: false,
    },
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'category',
      media: 'image',
      badge: 'badge',
    },
    prepare({ title, subtitle, media, badge }: any) {
      return {
        title,
        subtitle: badge ? `${subtitle} • [${badge}]` : subtitle,
        media,
      };
    },
  },
};