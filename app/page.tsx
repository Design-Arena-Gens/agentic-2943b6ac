'use client'

import { useState } from 'react'

export default function Home() {
  const [topic, setTopic] = useState('')
  const [style, setStyle] = useState('educational')
  const [duration, setDuration] = useState('short')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<any>(null)
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('Please enter a topic')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic, style, duration }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate content')
      }

      setResult(data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-white mb-4">
              🎬 YouTube Automation Studio
            </h1>
            <p className="text-xl text-purple-200">
              Generate video scripts, titles, and descriptions instantly
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8">
            <div className="space-y-6">
              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Video Topic
                </label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g., How to make perfect coffee"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900"
                />
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Video Style
                </label>
                <select
                  value={style}
                  onChange={(e) => setStyle(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900"
                >
                  <option value="educational">Educational</option>
                  <option value="entertainment">Entertainment</option>
                  <option value="motivational">Motivational</option>
                  <option value="tutorial">Tutorial</option>
                  <option value="review">Review</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 text-sm font-bold mb-2">
                  Duration
                </label>
                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-900"
                >
                  <option value="short">Short (30-60 seconds)</option>
                  <option value="medium">Medium (3-5 minutes)</option>
                  <option value="long">Long (10-15 minutes)</option>
                </select>
              </div>

              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                  {error}
                </div>
              )}

              <button
                onClick={handleGenerate}
                disabled={loading}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-bold py-4 px-6 rounded-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-105"
              >
                {loading ? '🔄 Generating...' : '✨ Generate Content'}
              </button>
            </div>
          </div>

          {result && (
            <div className="bg-white rounded-2xl shadow-2xl p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-purple-900 mb-3">
                  📝 Video Title
                </h2>
                <div className="bg-purple-50 p-4 rounded-lg">
                  <p className="text-lg text-gray-900">{result.title}</p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-purple-900 mb-3">
                  📄 Description
                </h2>
                <div className="bg-blue-50 p-4 rounded-lg">
                  <p className="text-gray-900 whitespace-pre-wrap">{result.description}</p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-purple-900 mb-3">
                  🎬 Video Script
                </h2>
                <div className="bg-indigo-50 p-4 rounded-lg">
                  <p className="text-gray-900 whitespace-pre-wrap">{result.script}</p>
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-purple-900 mb-3">
                  🏷️ Tags
                </h2>
                <div className="flex flex-wrap gap-2">
                  {result.tags?.map((tag: string, index: number) => (
                    <span
                      key={index}
                      className="bg-gradient-to-r from-purple-500 to-blue-500 text-white px-4 py-2 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-bold text-purple-900 mb-3">
                  💡 SEO Tips
                </h2>
                <div className="bg-green-50 p-4 rounded-lg">
                  <ul className="list-disc list-inside space-y-2 text-gray-900">
                    {result.seoTips?.map((tip: string, index: number) => (
                      <li key={index}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
