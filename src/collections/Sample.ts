import { APIError, type CollectionConfig } from 'payload'

export const SampleCollection: CollectionConfig = {
  slug: 'samples',
  orderable: true,
  fields: [{ type: 'text', name: 'title' }],
  hooks: {
    beforeChange: [
      () => {
        const coinToss = Math.random() >= 0.5
        if (coinToss) throw new APIError(`Lost the coin toss`)
      },
    ],
  },
}
