export const weekData = {
  intro: "What are you up to this week? Check today's weather, see what everyone is doing right now, and explore our weekend plans!",
  weather: [
    {
      id: 'morning',
      label: 'Morning',
      icon: 'sun',
      temp: '26°C · Sunny & Warm',
      outfit: 'Light shirt (no heavy coat)',
      outfitIcon: 'shirt',
      theme: 'weather-morning',
      text: "How's the weather today? This morning it's sunny and warm, and it isn't raining! I'm wearing a light shirt, and I'm not wearing a heavy coat.",
      highlights: ["it's sunny", "isn't raining", "I'm wearing", "I'm not wearing"]
    },
    {
      id: 'afternoon',
      label: 'Afternoon',
      icon: 'cloud',
      temp: '21°C · Cloudy & Windy',
      outfit: 'Getting breezy',
      outfitIcon: 'wind',
      theme: 'weather-afternoon',
      text: "This afternoon it's getting cloudy and a little windy.",
      highlights: ["it's getting"]
    },
    {
      id: 'tonight',
      label: 'Tonight',
      icon: 'moon',
      temp: '16°C · Cool Night',
      outfit: 'Grab a light jacket',
      outfitIcon: 'jacket',
      theme: 'weather-tonight',
      text: "And tonight it's cool.",
      highlights: ["it's cool"]
    }
  ],
  rightNow: [
    {
      id: 'me',
      label: 'Me',
      icon: 'headphones',
      status: 'Busy creating',
      text: "Right now, everyone is busy! I'm finishing my English magazine and listening to music.",
      highlights: ["I'm finishing", 'listening']
    },
    {
      id: 'mom',
      label: 'Mom',
      icon: 'utensils',
      status: 'In the kitchen',
      text: 'My mom is making lunch in the kitchen.',
      highlights: ['is making']
    },
    {
      id: 'dad',
      label: 'Dad',
      icon: 'briefcase',
      status: 'At the office',
      text: 'My dad is working at the office.',
      highlights: ['is working']
    },
    {
      id: 'sister',
      label: 'Sister',
      icon: 'laptop',
      status: 'Not watching TV',
      text: "My sister isn't watching TV—she's studying for her class and checking her e-mail.",
      highlights: ["isn't watching", "she's studying", 'checking']
    }
  ],
  plans: [
    {
      id: 'tomorrow',
      label: 'Tomorrow',
      icon: 'shoppingBag',
      when: 'Tomorrow',
      place: 'At the mall',
      text: "Tomorrow, I'm going shopping at the mall.",
      highlights: ["I'm going shopping"]
    },
    {
      id: 'dayafter',
      label: 'Day after',
      icon: 'activity',
      when: 'The day after tomorrow',
      place: 'At the park',
      text: "The day after tomorrow, I'm exercising at the park.",
      highlights: ["I'm exercising"]
    },
    {
      id: 'saturday',
      label: 'Saturday',
      icon: 'utensils',
      when: 'Saturday evening',
      place: 'Out with friends',
      text: 'On Saturday evening, my friends and I are going out for dinner.',
      highlights: ['are going out']
    },
    {
      id: 'sunday',
      label: 'Sunday',
      icon: 'home',
      when: 'Sunday',
      place: 'At home',
      text: 'On Sunday, my family is staying home and cleaning the house.',
      highlights: ['is staying', 'cleaning']
    }
  ],
  grammarTip: {
    title: 'Grammar Spotlight · Present Continuous (Now & Future Plans)',
    items: [
      'Actions right now → I am finishing / She is studying / It is not raining.',
      'Future plans → Tomorrow, I am going shopping / On Sunday, my family is staying home.'
    ]
  }
};
