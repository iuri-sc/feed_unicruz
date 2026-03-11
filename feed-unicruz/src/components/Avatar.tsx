import styles from './Avatar.module.css'

interface AvatarProps{
    src: string
    hasBorder?: boolean
}

const Avatar = ({ src, hasBorder = true }: AvatarProps) => {
    return (
        <img
            className={hasBorder ? styles.avatarWithBorder : styles.avatar}
            src={src}
            alt="Avatar"
        />
    )
}

export default Avatar