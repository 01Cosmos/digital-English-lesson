import type { ApologyColumnData } from '../types/lesson'

export const apologiesTitle = 'Apologies in a Restaurant: Complaints & Resolutions'
export const expressionsLabel = 'Useful expressions:'

export const apologyColumns: ApologyColumnData[] = [
  {
    id: 'apologizing',
    title: 'Apologizing',
    description: 'The staff apologize for the problem.',
    tone: 'pink',
    character: 'waitress',
    bubble: { text: "I'm very sorry about that.", audioSrc: '/audio/apologies/im-very-sorry-about-that.mp3' },
    expressions: [
      { text: "I'm very sorry for the inconvenience.", audioSrc: '/audio/apologies/im-very-sorry-for-the-inconvenience.mp3' },
      { text: 'I apologize for the mistake.', audioSrc: '/audio/apologies/i-apologize-for-the-mistake.mp3' },
      { text: "That's our fault.", audioSrc: '/audio/apologies/thats-our-fault.mp3' },
      { text: "I'm sorry we didn't meet your expectations.", audioSrc: '/audio/apologies/im-sorry-we-didnt-meet-your-expectations.mp3' },
      { text: 'Please accept our apologies.', audioSrc: '/audio/apologies/please-accept-our-apologies.mp3' },
    ],
  },
  {
    id: 'accepting',
    title: 'Accepting an apology',
    description: 'The customer accepts the apology.',
    tone: 'purple',
    character: 'happyCustomer',
    bubble: { text: "That's okay, thank you.", audioSrc: '/audio/apologies/thats-okay-thank-you.mp3' },
    expressions: [
      { text: "That's okay.", audioSrc: '/audio/apologies/thats-okay.mp3' },
      { text: 'Thank you.', audioSrc: '/audio/apologies/thank-you.mp3' },
      { text: 'I appreciate your apology.', audioSrc: '/audio/apologies/i-appreciate-your-apology.mp3' },
      { text: "It's alright.", audioSrc: '/audio/apologies/its-alright.mp3' },
      { text: 'No worries.', audioSrc: '/audio/apologies/no-worries.mp3' },
    ],
  },
  {
    id: 'refusing',
    title: 'Refusing an apology',
    description: 'The customer is not satisfied and does not accept yet.',
    tone: 'orange',
    character: 'unhappyCustomer',
    bubble: { text: "I'm still not satisfied with this.", audioSrc: '/audio/apologies/im-still-not-satisfied-with-this.mp3' },
    expressions: [
      { text: "I'm still not happy with this.", audioSrc: '/audio/apologies/im-still-not-happy-with-this.mp3' },
      { text: "That's not acceptable.", audioSrc: '/audio/apologies/thats-not-acceptable.mp3' },
      { text: "I don't think that's enough.", audioSrc: '/audio/apologies/i-dont-think-thats-enough.mp3' },
      { text: 'I would like a better solution.', audioSrc: '/audio/apologies/i-would-like-a-better-solution.mp3' },
      { text: "I'm disappointed.", audioSrc: '/audio/apologies/im-disappointed.mp3' },
    ],
  },
]
