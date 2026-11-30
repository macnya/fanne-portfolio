import { createContext, useContext, useEffect, useState } from 'react'
import { defaultContent } from '../content.js'
import { supabase } from './supabase.js'

const ContentContext = createContext(defaultContent)
export const useContent = () => useContext(ContentContext)

// Merge saved content over the defaults, so a section missing from the database still shows.
export function withDefaults(saved) {
  return { ...defaultContent, ...(saved || {}) }
}

export async function loadContent() {
  if (!supabase) return defaultContent
  const { data, error } = await supabase.from('site_content').select('data').eq('id', 'main').maybeSingle()
  if (error) throw error
  return withDefaults(data?.data)
}

export function ContentProvider({ children }) {
  const [content, setContent] = useState(supabase ? null : defaultContent)

  useEffect(() => {
    if (!supabase) return
    let done = false
    const finish = (c) => { if (!done) { done = true; setContent(c) } }
    // If Supabase is slow or unreachable, show the built-in content after 2.5 seconds.
    const timer = setTimeout(() => finish(defaultContent), 2500)
    loadContent().then(finish).catch(() => finish(defaultContent)).finally(() => clearTimeout(timer))
    return () => clearTimeout(timer)
  }, [])

  if (!content) return <div className="loading" aria-label="Loading" />
  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>
}
