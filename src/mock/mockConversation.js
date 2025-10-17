const mockConversation = [
  { id: 1, from: 'assistant', text: 'Hey John 👋\n\nWhat can I help you with today?' },
  { id: 2, from: 'user', text: 'I need to see a doctor' },
  { id: 3, from: 'assistant', text: 'Okay, I can do that!\n\nCan you tell me what happened, so I can find you the right doctor?' },
  { id: 4, from: 'user', text: 'I landed badly while playing basketball. My leg hurts and I can\'t sit down.' },
  { id: 5, from: 'assistant', text: 'I\'m sorry to hear that! That must be painful. 😔\n\nCould you let me know what days and times you would prefer to come in, so I can find the right doctors and time slots?' },
  { id: 6, from: 'user', text: 'Yes I would like to come in tomorrow or the day after, sometime between 12pm and 3pm if it\'s tomorrow or 5pm and 7pm if it\'s the day after.' },
  { 
    id: 7, 
    from: 'assistant', 
    text: 'These are the available doctors, pick one and select the slot that you would be most comfortable with.',
    type: 'doctors',
    doctors: [
      {
        id: 1,
        name: 'Dr. Shantha Sushila',
        specialty: 'Orthopedic',
        avatar: '/api/placeholder/40/40',
        availability: ['M', 'Tu'],
        timeSlots: ['12:00 - 13:00', '13:00 - 14:00', '14:00 - 15:00']
      },
      {
        id: 2,
        name: 'Dr. Freddy Kruger',
        specialty: 'Sports Medicine',
        avatar: '/api/placeholder/40/40',
        availability: ['Tu'],
        timeSlots: ['12:00 - 13:00', '13:00 - 14:00']
      },
      {
        id: 3,
        name: 'Dr. Anil Murthy',
        specialty: 'Orthopedic',
        avatar: '/api/placeholder/40/40',
        availability: ['M'],
        timeSlots: ['12:00 - 13:00', '13:00 - 14:00', '14:00 - 15:00']
      }
    ]
  }
]

export default mockConversation
