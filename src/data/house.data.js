export const houseData = {
  address: '25 Ocean Street · Rio de Janeiro',
  intro: 'My dream house is in a quiet neighborhood in Rio de Janeiro, near the beach. Tap any room on the interactive map to explore!',
  stats: [
    { icon: 'bed', value: '3', label: 'Bedrooms' },
    { icon: 'bath', value: '3', label: 'Bathrooms' },
    { icon: 'monitor', value: '1', label: 'Tech Office' },
    { icon: 'waves', value: 'Rio', label: 'Near Beach' }
  ],
  closingBanner: 'Three bedrooms, a big garden, and a quiet beach neighborhood: the perfect home for my family!',
  zones: [
    { id: 'upstairs', label: 'Upstairs', icon: 'arrowUp' },
    { id: 'downstairs', label: 'Downstairs', icon: 'arrowDown' },
    { id: 'outside', label: 'Outside & Neighborhood', icon: 'compass' }
  ],
  rooms: [
    {
      id: 'office',
      zone: 'upstairs',
      icon: 'monitor',
      shortName: 'Tech Office',
      title: 'My Work Room (Systems Engineer Office)',
      tag: 'Systems Engineer',
      featured: true,
      items: ['Big desk', '2 monitors', 'Comfortable chair', 'Lamp', 'Bookcase & tech devices'],
      text: 'I am a systems engineer, so there is a special office for me at home! In my work room, there is a big desk, a computer with two monitors, a comfortable chair, a lamp, and a bookcase for my books and tech devices.',
      highlights: ['there is', 'systems engineer']
    },
    {
      id: 'master',
      zone: 'upstairs',
      icon: 'bed',
      shortName: 'Master Bedroom',
      title: 'Master Bedroom (My Wife & Me)',
      tag: 'Biggest Room',
      items: ['Big bed', 'Nice furniture', 'Big TV', 'Walk-in closet', 'Private bathroom'],
      text: 'This is the biggest bedroom in the house. There is a big bed, nice furniture, a big TV, a walk-in closet, and a private bathroom with a shower.',
      highlights: ['There is']
    },
    {
      id: 'kids',
      zone: 'upstairs',
      icon: 'lamp',
      shortName: "Kids' Bedrooms",
      title: "My Kids' Bedrooms (Daughter & Son)",
      tag: '2 Rooms',
      items: ['Comfortable bed', 'Study desk', 'Walk-in closet', 'Private bathroom'],
      text: 'How many bedrooms are there? There are three bedrooms and three bathrooms! There is one bedroom for my daughter and one bedroom for my son. In each room, there is a comfortable bed, a desk to study, a walk-in closet, and a bathroom with a shower.',
      highlights: ['There are', 'There is', 'there is']
    },
    {
      id: 'living',
      zone: 'downstairs',
      icon: 'sofa',
      shortName: 'Living Room',
      title: 'Cozy Living Room',
      tag: 'Family Time',
      items: ['3 comfortable sofas', 'Green plants', 'Wall pictures', 'Fireplace', 'Big TV'],
      text: 'In the living room, there are three comfortable sofas, green plants, nice pictures on the wall, and a fireplace. There is also a big TV to watch movies with my family.',
      highlights: ['there are', 'There is']
    },
    {
      id: 'kitchen',
      zone: 'downstairs',
      icon: 'utensils',
      shortName: 'Modern Kitchen',
      title: 'Modern Kitchen',
      tag: 'Next to Living Room',
      items: ['Refrigerator', 'Microwave', 'Stove', 'New kitchen cabinets'],
      text: 'Next to the living room, there is a modern kitchen. In the kitchen, there is a refrigerator, a microwave, a stove, and new kitchen cabinets.',
      highlights: ['Next to', 'there is']
    },
    {
      id: 'garden',
      zone: 'outside',
      icon: 'flame',
      shortName: 'Garden & BBQ',
      title: 'Big Garden & Barbecue Grill',
      tag: 'Weekends',
      items: ['Big garden', 'Barbecue grill', 'Family patio'],
      text: 'Outside, there is a big garden with a barbecue grill for family weekends.',
      highlights: ['there is']
    },
    {
      id: 'garage',
      zone: 'outside',
      icon: 'car',
      shortName: 'Garage',
      title: 'Private Garage',
      tag: 'Outside',
      items: ['Covered garage', 'Family car'],
      text: 'There is also a garage with a car.',
      highlights: ['There is']
    },
    {
      id: 'neighborhood',
      zone: 'outside',
      icon: 'waves',
      shortName: '25 Ocean St.',
      title: 'A Quiet Neighborhood Near the Beach',
      tag: 'Rio de Janeiro',
      items: ['Near the beach', 'Park across from house', 'Coffee shop', 'Supermarket'],
      text: 'My dream house is in a quiet neighborhood in Rio de Janeiro, near the beach. My house is at 25 Ocean Street. There is a nice park across from my house, and there is a coffee shop and a supermarket next to the park.',
      highlights: ['near the beach', 'at 25 Ocean Street', 'There is', 'across from', 'next to']
    }
  ],
  grammarTip: {
    title: 'Grammar Spotlight · There is / There are & Location',
    items: [
      'Singular → There is a big desk / There is a modern kitchen.',
      'Plural → There are three comfortable sofas / There are three bedrooms.',
      'Location → across from my house, next to the park, near the beach.'
    ]
  }
};
