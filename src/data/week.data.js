export const weekData = {
  intro: "What are you up to this week? Check today's weather, see what everyone is doing right now, and explore our weekend plans!",
  weather: [
    {
      id: 'morning',
      chip: '☀️ Morning',
      temp: '26°C · Sunny & Warm',
      outfit: '👕 Light shirt (no heavy coat)',
      theme: 'weather-morning',
      text: "How's the weather today? This morning it's sunny and warm, and it isn't raining! I'm wearing a light shirt, and I'm not wearing a heavy coat.",
      highlights: ["it's sunny", "isn't raining", "I'm wearing", "I'm not wearing"]
    },
    {
      id: 'afternoon',
      chip: '☁️ Afternoon',
      temp: '21°C · Cloudy & Windy',
      outfit: '🌬️ Getting breezy',
      theme: 'weather-afternoon',
      text: "This afternoon it's getting cloudy and a little windy.",
      highlights: ["it's getting"]
    },
    {
      id: 'tonight',
      chip: '🌙 Tonight',
      temp: '16°C · Cool Night',
      outfit: '🧥 Grab a light jacket',
      theme: 'weather-tonight',
      text: "And tonight it's cool.",
      highlights: ["it's cool"]
    }
  ],
  rightNow: [
    {
      id: 'me',
      chip: '🎧 Me',
      status: 'Busy creating',
      text: "Right now, everyone is busy! I'm finishing my English magazine and listening to music.",
      highlights: ["I'm finishing", 'listening']
    },
    {
      id: 'mom',
      chip: '🍲 Mom',
      status: 'In the kitchen',
      text: 'My mom is making lunch in the kitchen.',
      highlights: ['is making']
    },
    {
      id: 'dad',
      chip: '💼 Dad',
      status: 'At the office',
      text: 'My dad is working at the office.',
      highlights: ['is working']
    },
    {
      id: 'sister',
      chip: '💻 Sister',
      status: 'Not watching TV',
      text: "My sister isn't watching TV—she's studying for her class and checking her e-mail.",
      highlights: ["isn't watching", "she's studying", 'checking']
    }
  ],
  plans: [
    {
      id: 'tomorrow',
      chip: '🛍️ Tomorrow',
      when: 'Tomorrow',
      place: 'At the mall',
      text: "Tomorrow, I'm going shopping at the mall.",
      highlights: ["I'm going shopping"]
    },
    {
      id: 'dayafter',
      chip: '🏃 Day after',
      when: 'The day after tomorrow',
      place: 'At the park',
      text: "The day after tomorrow, I'm exercising at the park.",
      highlights: ["I'm exercising"]
    },
    {
      id: 'saturday',
      chip: '🍽️ Saturday',
      when: 'Saturday evening',
      place: 'Out with friends',
      text: 'On Saturday evening, my friends and I are going out for dinner.',
      highlights: ['are going out']
    },
    {
      id: 'sunday',
      chip: '🧹 Sunday',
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
