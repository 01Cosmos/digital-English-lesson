import type { MatchingPair } from '../types/lesson'

export const matchingActivity = 'Warm-Up Revision Activity'
export const matchingTitle = ['Neighbour Complaints:', 'Match the Complaints with the Responses']

export const matchingInstruction =
  'Choose a complaint, then choose its dialogue. You can also drag from one to the other.'

export const matchingPairs: MatchingPair[] = [
  {
    id: 'music',
    keyword: 'Loud music',
    icon: 'music',
    tenant: 'Hi, excuse me. Your music is very loud at night. Could you please turn it down?',
    neighbour: "Sorry! I'm having a small party tonight, but I'll lower the music.",
  },
  {
    id: 'dog',
    keyword: 'Barking dog',
    icon: 'dog',
    tenant: "Your dog keeps barking very early in the morning. I can't sleep well.",
    neighbour: "I'm sorry about that. I'll try to keep the dog inside at night.",
  },
  {
    id: 'smell',
    keyword: 'Bad smell',
    icon: 'smell',
    tenant: 'There is a bad smell coming from your apartment sometimes.',
    neighbour: "Oh, I didn't realize that. I'll check the problem.",
  },
  {
    id: 'parking',
    keyword: 'Parking',
    icon: 'parking',
    tenant: 'Could you please stop parking in front of my garage?',
    neighbour: "I'm really sorry. I'll park somewhere else from now on.",
  },
  {
    id: 'laundry',
    keyword: 'Washing machine',
    icon: 'laundry',
    tenant: 'The washing machine is very loud every evening. Can you do the laundry earlier?',
    neighbour: 'Of course. That is a good idea. I will try to finish before 8 p.m.',
  },
]
