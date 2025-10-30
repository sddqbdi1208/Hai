'use client'

import { useState, useEffect, useRef } from 'react'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Github, Instagram, Youtube, BookOpen, ShoppingBag, Link as LinkIcon, Music, Music2, Music3, Music4 } from 'lucide-react'

interface Poem {
  id: number
  title: string
  content: string
  animation: 'slide-up' | 'fade' | 'parallax' | 'reveal'
}

interface SocialLink {
  id: number
  name: string
  url: string
  icon: React.ReactNode
  color: string
}

const poems: Poem[] = [
  {
    id: 1,
    title: "Morning Whispers",
    content: "In the quiet dawn, where dreams linger,\nI find myself between sleep and waking.\nThe world breathes softly around me,\nand I am grateful for this moment of peace.",
    animation: "slide-up"
  },
  {
    id: 2,
    title: "Urban Poetry",
    content: "City lights dance on wet pavement,\nEach reflection tells a story.\nWe are all just passing through,\nLeaving footprints in the rain.",
    animation: "fade"
  },
  {
    id: 3,
    title: "Digital Soul",
    content: "In pixels and code, I find my voice,\nA ghost in the machine, alive and well.\nWe are the generation that lives between worlds,\nBoth real and imagined, here and everywhere.",
    animation: "parallax"
  },
  {
    id: 4,
    title: "Coffee Shop Musings",
    content: "Steam rises from my cup like thoughts,\nEach sip a meditation on the present.\nThe barista smiles, knowing my order,\nIn this small cafe, I am home.",
    animation: "reveal"
  },
  {
    id: 5,
    title: "Midnight Thoughts",
    content: "When the world sleeps, I create,\nWords flowing like moonlight through my window.\nThese quiet hours are my sanctuary,\nWhere my truest self emerges.",
    animation: "slide-up"
  },
  {
    id: 6,
    title: "Ocean Dreams",
    content: "Waves crash against the shore of my mind,\nEach tide bringing new inspiration.\nI am vast and deep like the sea,\nFull of mysteries yet to be discovered.",
    animation: "fade"
  }
]

const socialLinks: SocialLink[] = [
  {
    id: 1,
    name: "Instagram",
    url: "https://instagram.com",
    icon: <Instagram className="w-6 h-6" />,
    color: "bg-gradient-to-br from-purple-500 to-pink-500"
  },
  {
    id: 2,
    name: "TikTok",
    url: "https://tiktok.com",
    icon: <Music3 className="w-6 h-6" />,
    color: "bg-gradient-to-br from-black to-gray-800"
  },
  {
    id: 3,
    name: "YouTube",
    url: "https://youtube.com",
    icon: <Youtube className="w-6 h-6" />,
    color: "bg-gradient-to-br from-red-500 to-red-700"
  },
  {
    id: 4,
    name: "Wattpad",
    url: "https://wattpad.com",
    icon: <BookOpen className="w-6 h-6" />,
    color: "bg-gradient-to-br from-orange-500 to-red-500"
  },
  {
    id: 5,
    name: "Shopee",
    url: "https://shopee.com",
    icon: <ShoppingBag className="w-6 h-6" />,
    color: "bg-gradient-to-br from-orange-400 to-red-500"
  },
  {
    id: 6,
    name: "Lynk.id",
    url: "https://lynk.id",
    icon: <LinkIcon className="w-6 h-6" />,
    color: "bg-gradient-to-br from-blue-500 to-purple-500"
  }
]

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState<'home' | 'works' | 'links'>('home')
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)
  const [selectedPoem, setSelectedPoem] = useState<Poem | null>(null)
  const [typedText, setTypedText] = useState('')
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const cursorRef = useRef<HTMLDivElement>(null)

  // Typing effect for tagline
  const tagline = "a creative soul weaving words into digital poetry"
  const [displayedTagline, setDisplayedTagline] = useState('')

  useEffect(() => {
    let index = 0
    const timer = setInterval(() => {
      if (index <= tagline.length) {
        setDisplayedTagline(tagline.slice(0, index))
        index++
      } else {
        clearInterval(timer)
      }
    }, 50)
    return () => clearInterval(timer)
  }, [])

  // Mouse tracking for cursor effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`
        cursorRef.current.style.top = `${e.clientY}px`
      }
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Typewriter effect for poem content
  useEffect(() => {
    if (selectedPoem) {
      setTypedText('')
      let index = 0
      const timer = setInterval(() => {
        if (index <= selectedPoem.content.length) {
          setTypedText(selectedPoem.content.slice(0, index))
          index++
        } else {
          clearInterval(timer)
        }
      }, 30)
      return () => clearInterval(timer)
    }
  }, [selectedPoem])

  const scrollToSection = (section: 'home' | 'works' | 'links') => {
    setActiveSection(section)
    const element = document.getElementById(section)
    element?.scrollIntoView({ behavior: 'smooth' })
  }

  const toggleMusic = () => {
    setIsMusicPlaying(!isMusicPlaying)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-gray-50 to-green-50 overflow-hidden relative">
      {/* Animated background particles */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-green-200 rounded-full opacity-30 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      {/* Custom cursor */}
      <div
        ref={cursorRef}
        className="fixed w-6 h-6 bg-green-300 rounded-full opacity-50 pointer-events-none z-50 transition-transform duration-100 ease-out mix-blend-screen"
        style={{ transform: 'translate(-50%, -50%)' }}
      />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-light text-gray-800">portfolio</div>
            <div className="flex gap-6">
              <button
                onClick={() => scrollToSection('home')}
                className={`text-sm font-medium transition-colors duration-300 ${
                  activeSection === 'home' ? 'text-green-600' : 'text-gray-600 hover:text-green-600'
                }`}
              >
                home
              </button>
              <button
                onClick={() => scrollToSection('works')}
                className={`text-sm font-medium transition-colors duration-300 ${
                  activeSection === 'works' ? 'text-green-600' : 'text-gray-600 hover:text-green-600'
                }`}
              >
                works
              </button>
              <button
                onClick={() => scrollToSection('links')}
                className={`text-sm font-medium transition-colors duration-300 ${
                  activeSection === 'links' ? 'text-green-600' : 'text-gray-600 hover:text-green-600'
                }`}
              >
                links
              </button>
            </div>
            <button
              onClick={toggleMusic}
              className="p-2 rounded-full bg-green-100 hover:bg-green-200 transition-colors duration-300"
            >
              {isMusicPlaying ? <Music2 className="w-5 h-5 text-green-700" /> : <Music className="w-5 h-5 text-green-700" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4 pt-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8 animate-fade-in-up">
            <div className="w-48 h-48 mx-auto mb-8 relative">
              <div className="absolute inset-0 bg-gradient-to-br from-green-200 to-green-400 rounded-full animate-pulse opacity-50"></div>
              <div className="relative w-full h-full bg-gradient-to-br from-green-300 to-green-500 rounded-full flex items-center justify-center">
                <span className="text-6xl text-white font-light">✨</span>
              </div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-light text-gray-800 mb-6 animate-fade-in-up animation-delay-200">
            creative soul
          </h1>
          
          <div className="text-xl md:text-2xl text-gray-600 mb-8 h-8 animate-fade-in-up animation-delay-400">
            {displayedTagline}
            <span className="animate-pulse">|</span>
          </div>
          
          <div className="flex justify-center gap-4 animate-fade-in-up animation-delay-600">
            <Button
              onClick={() => scrollToSection('works')}
              variant="outline"
              className="border-green-300 text-green-700 hover:bg-green-50 transition-all duration-300 hover:scale-105"
            >
              explore my works
            </Button>
            <Button
              onClick={() => scrollToSection('links')}
              className="bg-green-500 hover:bg-green-600 text-white transition-all duration-300 hover:scale-105"
            >
              connect with me
            </Button>
          </div>
        </div>
      </section>

      {/* Works Section */}
      <section id="works" className="min-h-screen px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-light text-center text-gray-800 mb-16">
            my poetic works
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {poems.map((poem, index) => (
              <Card
                key={poem.id}
                className={`group cursor-pointer transition-all duration-500 hover:scale-105 hover:shadow-xl bg-white/80 backdrop-blur-sm border-green-100 ${
                  poem.animation === 'slide-up' ? 'animate-slide-up' :
                  poem.animation === 'fade' ? 'animate-fade-in' :
                  poem.animation === 'parallax' ? 'animate-parallax' :
                  'animate-reveal'
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => setSelectedPoem(poem)}
              >
                <CardContent className="p-6">
                  <h3 className="text-xl font-medium text-gray-800 mb-3 group-hover:text-green-600 transition-colors duration-300">
                    {poem.title}
                  </h3>
                  <p className="text-gray-600 line-clamp-3 group-hover:line-clamp-none transition-all duration-300">
                    {selectedPoem?.id === poem.id ? typedText : poem.content}
                  </p>
                  <div className="mt-4 text-sm text-green-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    click to read full poem →
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Links Section */}
      <section id="links" className="min-h-screen px-4 py-20">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-light text-center text-gray-800 mb-16">
            find me elsewhere
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {socialLinks.map((link, index) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group block animate-fade-in-up`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <Card className="h-full transition-all duration-500 hover:scale-105 hover:shadow-xl bg-white/80 backdrop-blur-sm border-gray-200 group-hover:border-green-200">
                  <CardContent className="p-8 flex flex-col items-center justify-center h-full">
                    <div className={`w-16 h-16 rounded-full ${link.color} flex items-center justify-center mb-4 text-white group-hover:scale-110 transition-transform duration-300`}>
                      {link.icon}
                    </div>
                    <h3 className="text-lg font-medium text-gray-800 group-hover:text-green-600 transition-colors duration-300">
                      {link.name}
                    </h3>
                    <p className="text-sm text-gray-500 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      follow me →
                    </p>
                  </CardContent>
                </Card>
              </a>
            ))}
          </div>
        </div>
      </section>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes parallax {
          from {
            opacity: 0;
            transform: translateX(-30px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateX(0) scale(1);
          }
        }

        @keyframes reveal {
          from {
            opacity: 0;
            transform: rotateY(90deg);
          }
          to {
            opacity: 1;
            transform: rotateY(0);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
        }

        .animate-fade-in {
          animation: fade-in 0.8s ease-out forwards;
        }

        .animate-parallax {
          animation: parallax 0.8s ease-out forwards;
        }

        .animate-reveal {
          animation: reveal 0.8s ease-out forwards;
        }

        .animation-delay-200 {
          animation-delay: 200ms;
        }

        .animation-delay-400 {
          animation-delay: 400ms;
        }

        .animation-delay-600 {
          animation-delay: 600ms;
        }

        .line-clamp-3 {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .line-clamp-none {
          -webkit-line-clamp: unset;
        }
      `}</style>
    </div>
  )
}