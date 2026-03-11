import styles from "./Sidebar.module.css"
import { PencilLineIcon } from "@phosphor-icons/react"

const Sidebar = () => {
    return (
        <aside className={styles.sidebar}>
            <img
                className={styles.cover} 
                src="https://avatars.githubusercontent.com/u/72822562?v=4" 
                alt="" 
            />
            <div className={styles.profile}>
                <img
                    className={styles.avatar} 
                    src="https://avatars.githubusercontent.com/u/72822562?v=4" 
                    alt="" 
                />
                <strong>Iuri</strong>
                <span>Gamer.</span>
            </div>
            <footer>
                <a href="#">
                    <PencilLineIcon size={20} />
                    Editar seu perfil
                </a>
            </footer>
        </aside>
    )
}

export default Sidebar