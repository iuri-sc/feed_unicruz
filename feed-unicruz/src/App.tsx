import Header from "./components/Header"
import Sidebar from "./components/Sidebar"
import Post from "./components/Post"

import styles from "./App.module.css"

const posts = [
  {
    id: 1,
    author: {
      avatarUrl: "https://github.com/rannow14.png",
      name: "Victor",
      role: "Apicultor"
    },
    content: [
      {type: "paragraph", content: "Abelhas"},
      {type: "paragraph", content: "As abelhas são insetos pertencentes à ordem Hymenoptera, com mais de 20.000 espécies descritas distribuídas por praticamente todos os continentes, exceto a Antártida. Apesar de associadas quase instintivamente ao mel e à colmeia organizada, a maioria das espécies é, na verdade, solitária — uma distinção crucial para entender sua diversidade real."},
      {type: "link", content: "[link]https://github.com/rannow14"},
      {type: "link", content: "#abelhas"},
      {type: "link", content: "#apicultura"},
      {type: "link", content: "#mel"}
    ],
    publishedAt: new Date("2026-01-01 20:00:00")
  },
  {
    id: 2,
    author: {
      avatarUrl: "https://github.com/Kauagoulart.png",
      name: "Kauã",
      role: "Dev"
    },
    content: [
      {type: "paragraph", content: "Goiás"},
      {type: "paragraph", content: "Goiás é um dos estados mais extensos e historicamente ricos do Brasil, ocupando uma posição geográfica central que sempre condicionou seu papel econômico, cultural e político na formação do país. Com uma área de aproximadamente 340.000 km², faz fronteira com dez estados e com o Distrito Federal — o que o torna uma encruzilhada natural do território nacional."},
      {type: "link", content: "[link]https://github.com/Kauagoulart"},
      {type: "link", content: "#goias"}
    ],
    publishedAt: new Date("2026-01-01 20:00:00"),
  }
]

const App = () => {
  return (
    <div>
      <Header />
      <div className={styles.wrapper}>
        <Sidebar />
        <main>
          {posts.map(post => (
            <Post
              key={post.id}
              author={post.author}
              content={post.content}
              publishedAt={post.publishedAt}
            />
          ))}
        </main>
      </div>
    </div>
  )
}

export default App