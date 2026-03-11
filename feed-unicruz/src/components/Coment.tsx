import styles from "./Coment.module.css"
import { ThumbsUpIcon, TrashIcon } from "@phosphor-icons/react"
import Avatar from "./Avatar"

interface CommentProps {
    content: string
}

const Comment = ({content}: CommentProps) => {
    return (
        <div className={styles.comment}>
            <Avatar src="https://github.com/iuri2505.png" hasBorder={false} />
            <div className={styles.commentBox}>
                <div className={styles.commentContent}>
                    <header>
                        <div className={styles.authorAndTime}>
                            <strong>Iuri</strong>
                            <time title="1 hora atrás" dateTime="2026-01-01 20:00:00">
                                Publicado a 1h
                            </time>
                        </div>
                        <button title="Deletar Comentário">
                            <TrashIcon size={24} />
                        </button>
                    </header>
                    <p>{content}</p>
                </div>
                <footer>
                    <button>
                        <ThumbsUpIcon />
                        Aplaudir <span>20</span>
                    </button>
                </footer>
            </div>
        </div>
    )
}

export default Comment