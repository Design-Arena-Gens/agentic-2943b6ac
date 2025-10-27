import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const { topic, style, duration } = await request.json()

    if (!topic) {
      return NextResponse.json(
        { error: 'Topic is required' },
        { status: 400 }
      )
    }

    // Generate content based on inputs
    const content = generateContent(topic, style, duration)

    return NextResponse.json(content)
  } catch (error) {
    console.error('Error generating content:', error)
    return NextResponse.json(
      { error: 'Failed to generate content' },
      { status: 500 }
    )
  }
}

function generateContent(topic: string, style: string, duration: string) {
  const durationMap: Record<string, string> = {
    short: '30-60 seconds',
    medium: '3-5 minutes',
    long: '10-15 minutes'
  }

  const hooks: Record<string, string[]> = {
    educational: [
      `Did you know that ${topic}? Let me explain!`,
      `Today we're diving deep into ${topic}`,
      `Everything you need to know about ${topic} in one video`
    ],
    entertainment: [
      `You won't believe what happened with ${topic}!`,
      `This is the most interesting thing about ${topic}`,
      `Let's explore the fascinating world of ${topic}`
    ],
    motivational: [
      `${topic} can change your life - here's how`,
      `The ultimate guide to mastering ${topic}`,
      `Transform yourself by understanding ${topic}`
    ],
    tutorial: [
      `Step-by-step guide to ${topic}`,
      `Learn ${topic} in ${durationMap[duration]}`,
      `Master ${topic} with this simple tutorial`
    ],
    review: [
      `Honest review of ${topic}`,
      `Is ${topic} worth it? Let's find out`,
      `Everything you need to know before trying ${topic}`
    ]
  }

  const hook = hooks[style]?.[Math.floor(Math.random() * hooks[style].length)] || `Learn about ${topic}`

  const title = generateTitle(topic, style)
  const description = generateDescription(topic, style, duration)
  const script = generateScript(topic, style, duration, hook)
  const tags = generateTags(topic)
  const seoTips = generateSEOTips()

  return {
    title,
    description,
    script,
    tags,
    seoTips
  }
}

function generateTitle(topic: string, style: string): string {
  const templates: Record<string, string[]> = {
    educational: [
      `The Complete Guide to ${topic} | Everything You Need to Know`,
      `Understanding ${topic}: A Comprehensive Breakdown`,
      `${topic} Explained: The Ultimate Guide`
    ],
    entertainment: [
      `${topic}: You Won't Believe What Happened!`,
      `The Most Amazing ${topic} You'll Ever See`,
      `${topic} - This Will Blow Your Mind!`
    ],
    motivational: [
      `How ${topic} Changed My Life (And Can Change Yours)`,
      `Master ${topic} and Transform Your Future`,
      `${topic}: The Key to Success`
    ],
    tutorial: [
      `How to ${topic} - Step by Step Tutorial`,
      `${topic} Tutorial for Beginners`,
      `Learn ${topic} in Minutes - Easy Guide`
    ],
    review: [
      `${topic} Review: Is It Worth It?`,
      `Honest ${topic} Review - Pros and Cons`,
      `${topic} - My Complete Review`
    ]
  }

  const styleTemplates = templates[style] || templates.educational
  return styleTemplates[Math.floor(Math.random() * styleTemplates.length)]
}

function generateDescription(topic: string, style: string, duration: string): string {
  return `🎥 Welcome to this ${style} video about ${topic}!

In this video, we'll cover everything you need to know about ${topic}. Whether you're a beginner or looking to expand your knowledge, this video is for you.

⏱️ Duration: ${duration === 'short' ? '30-60 seconds' : duration === 'medium' ? '3-5 minutes' : '10-15 minutes'}

📌 What you'll learn:
• Core concepts of ${topic}
• Practical applications
• Tips and tricks
• Common mistakes to avoid

👍 If you found this helpful, please like and subscribe for more content!

💬 Comment below with your thoughts and questions about ${topic}

🔔 Turn on notifications to never miss an upload!

#${topic.replace(/\s+/g, '')} #YouTube #Tutorial

---
Follow us for more amazing content!`
}

function generateScript(topic: string, style: string, duration: string, hook: string): string {
  const intros: Record<string, string> = {
    educational: `Hey everyone! ${hook}\n\nToday, we're going to explore ${topic} in detail. By the end of this video, you'll have a complete understanding of this subject.`,
    entertainment: `What's up everyone! ${hook}\n\nYou're in for a treat today because we're talking about ${topic}, and trust me, it's more interesting than you think!`,
    motivational: `Hello friends! ${hook}\n\n${topic} is something that can truly make a difference in your life, and I'm excited to share this with you today.`,
    tutorial: `Hey there! ${hook}\n\nToday I'm going to walk you through ${topic} step by step. Don't worry if you're a complete beginner - I'll make this super easy to follow.`,
    review: `Hey everyone! ${hook}\n\nI've spent considerable time with ${topic}, and I'm going to give you my honest thoughts today.`
  }

  const midSections: Record<string, string> = {
    educational: `\n\nLet's start with the basics. ${topic} is important because it helps us understand fundamental concepts that apply to many situations.\n\nFirst, we need to understand the core principles...\n\nSecond, let's look at how this applies in real-world scenarios...\n\nThird, I want to share some advanced insights...`,
    entertainment: `\n\nSo here's the thing about ${topic} - it's actually fascinating when you look at it from different angles.\n\nLet me share some interesting facts...\n\nAnd here's something that surprised me...\n\nBut wait, there's more...`,
    motivational: `\n\nLet me share a story about how ${topic} made an impact.\n\nThe journey starts with understanding...\n\nThen comes the transformation phase...\n\nAnd finally, you reach a point where everything clicks...`,
    tutorial: `\n\nStep 1: First, you'll want to start by understanding the basics of ${topic}.\n\nStep 2: Next, let's move on to the practical application...\n\nStep 3: Now, here's where it gets interesting...\n\nStep 4: Finally, let's put it all together...`,
    review: `\n\nLet's talk about the pros first:\n- Quality and performance\n- Value for money\n- User experience\n\nNow for the cons:\n- Some limitations\n- Areas for improvement\n\nOverall impression...`
  }

  const outros: Record<string, string> = {
    educational: `\n\nAnd that's everything you need to know about ${topic}! I hope this video helped clarify things for you.\n\nIf you have any questions, drop them in the comments below. Don't forget to like and subscribe for more educational content!\n\nThanks for watching, and I'll see you in the next video!`,
    entertainment: `\n\nAnd there you have it! Wasn't that amazing?\n\nLet me know in the comments what you think about ${topic}. Make sure to like this video and subscribe for more entertaining content!\n\nSee you next time!`,
    motivational: `\n\nRemember, ${topic} is just the beginning of your journey. The power to change is within you.\n\nIf this video inspired you, share it with someone who needs to hear this message. Subscribe for more motivational content!\n\nBelieve in yourself, and I'll see you in the next video!`,
    tutorial: `\n\nAnd that's it! You now know how to ${topic}. Pretty simple, right?\n\nIf you found this tutorial helpful, give it a thumbs up and subscribe for more easy-to-follow guides.\n\nDrop a comment if you have questions, and I'll see you in the next tutorial!`,
    review: `\n\nSo, is ${topic} worth it? Based on my experience, here's my verdict...\n\nLet me know your thoughts in the comments! If this review helped you, like and subscribe for more honest reviews.\n\nThanks for watching!`
  }

  const intro = intros[style] || intros.educational
  const mid = midSections[style] || midSections.educational
  const outro = outros[style] || outros.educational

  return `${intro}${mid}${outro}`
}

function generateTags(topic: string): string[] {
  const topicWords = topic.toLowerCase().split(' ')
  const baseTags = [
    topic,
    ...topicWords.filter(word => word.length > 3),
    'tutorial',
    'guide',
    'howto',
    'learn',
    'tips',
    'tricks'
  ]

  return [...new Set(baseTags)].slice(0, 10)
}

function generateSEOTips(): string[] {
  return [
    'Use the main keyword in your title, description, and tags',
    'Create an eye-catching thumbnail with bold text and contrasting colors',
    'Add timestamps in your description for longer videos',
    'Encourage viewers to like, comment, and subscribe',
    'Respond to comments within the first few hours of posting',
    'Share your video on social media platforms',
    'Use cards and end screens to promote other videos',
    'Post consistently at the same time each week',
    'Create playlists to increase watch time',
    'Analyze your YouTube Analytics to understand what works'
  ]
}
