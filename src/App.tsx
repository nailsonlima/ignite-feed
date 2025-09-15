import { Header } from "./components/Header"
import { Post } from "./components/Post"
import { Sidebar } from "./components/Sidebar"
import type { PostType } from "./components/Post"


import styles from './App.module.css'
import './global.css'


const posts: PostType[] = [
  {
    id: 1,
    author: {
      avatarUrl: 'http://github.com/nailsonlima.png',
      name: 'Nailson Lima',
      role: 'Web developer'
    },
    content: [
      {type: 'paragraph', content: 'Fala galeraa 👋'},
      {type: 'paragraph', content: 'Acabei de subir mais um projeto no meu portifa. É um projeto que fiz no NLW Return, evento da Rocketseat. O nome do projeto é DoctorCare 🚀'},        
      {type: 'link', content: 'jane.design/doctorcare'},        
    ],
    publishedAt: new Date('2025-08-21 20:00:00')
  },
  {
    id: 2,
    author: {
      avatarUrl: 'http://github.com/diego3g.png',
      name: 'Diego Fernandes',
      role: 'Professor'
    },
    content: [
      {type: 'paragraph', content: 'Fala galeraa 👋'},
      {type: 'paragraph', content: 'Acabei de subir mais um projeto no meu portifa. É um projeto que fiz no NLW Return, evento da Rocketseat. O nome do projeto é DoctorCare 🚀'},        
      {type: 'link', content: 'jane.design/doctorcare'},        
    ],
    publishedAt: new Date('2025-08-17 12:00:00')
  },
]

export function App() {
  return (
    <div>
      <Header />
      <div className={styles.wrapper}>
        <Sidebar />
        <main>
          {posts.map((post) => {
            return (
              <Post 
                key={post.id}
                post={post}
              />
            )
          })}
        </main>
      </div>
    </div>
  )
}
