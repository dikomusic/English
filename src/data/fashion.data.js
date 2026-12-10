export const fashionData = {
  intro: 'Are you in style this season? Build your own fashion sentence with clothes, colors, sizes, and adjectives!',
  items: [
    { id: 'jacket', label: 'jacket', icon: 'jacket', plural: false },
    { id: 'sweater', label: 'sweater', icon: 'sweater', plural: false },
    { id: 'dress', label: 'dress', icon: 'dress', plural: false },
    { id: 'shirt', label: 'shirt', icon: 'shirt', plural: false },
    { id: 'blouse', label: 'blouse', icon: 'blouse', plural: false },
    { id: 'skirt', label: 'skirt', icon: 'skirt', plural: false },
    { id: 'suit', label: 'suit', icon: 'suit', plural: false },
    { id: 'pants', label: 'pants', icon: 'pants', plural: true },
    { id: 'shoes', label: 'shoes', icon: 'shoes', plural: true }
  ],
  colors: [
    { id: 'black', label: 'black', hex: '#1F1B2E' },
    { id: 'blue', label: 'blue', hex: '#2563EB' },
    { id: 'purple', label: 'purple', hex: '#7C3AED' },
    { id: 'white', label: 'white', hex: '#F8FAFC', border: '#CBD5E1' },
    { id: 'red', label: 'red', hex: '#DC2626' },
    { id: 'green', label: 'green', hex: '#16A34A' },
    { id: 'gray', label: 'gray', hex: '#64748B' }
  ],
  sizes: [
    { id: 'small', label: 'small', code: 'S' },
    { id: 'medium', label: 'medium', code: 'M' },
    { id: 'large', label: 'large', code: 'L' },
    { id: 'extra large', label: 'extra large', code: 'XL' }
  ],
  adjectives: [
    'nice',
    'cheap',
    'comfortable',
    'loose',
    'long',
    'clean',
    'new'
  ],
  qaList: [
    {
      q: 'Which sweater do you want?',
      a: 'The blue one in large!',
      highlights: ['one']
    },
    {
      q: 'Which shoes does she like?',
      a: 'The black ones, because they are very nice!',
      highlights: ['ones', 'they are']
    },
    {
      q: 'What size suit does he need?',
      a: 'He needs a medium.',
      highlights: ['needs']
    }
  ],
  grammarTip: {
    title: 'Grammar Spotlight · Singular vs. Plural',
    items: [
      'Singular (jacket, dress, sweater): that / It is / it / one',
      'Plural (pants, shoes): those / They are / them / ones'
    ]
  }
};
