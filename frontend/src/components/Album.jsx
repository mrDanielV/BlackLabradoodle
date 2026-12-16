import styles from './Album.module.css';

export function Album({ data }) {
    const { name = 'Без названия', img = '', tracks = [] } = data;

    return (
        <div className={styles.album}>
            <div className={styles.albumInfo}>
                {data.img && <img src={data.img} alt={styles.albumName} className={styles.albumImage} /> }
                <div className={styles.albumBody}>
                    <h2 className={styles.albumName}>{data.name}</h2>

                    <div className={styles.albumList}>
                        {data.tracks && data.tracks.map(({ name }) => (
                            <p key={name}>&bull; {name}</p>
                        ))}
                        </div>

                    <div className={styles.links}>
                        <a
                            href={data.spotify}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Слушать на Spotify"
                            className={styles.linkBadge}
                        >
                            <img
                                src="/spotify1.png?v=2"
                                alt="Spotify"
                                className={styles.badgeImage}
                            />
                        </a>

                        <a
                            href={data.yandex}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Слушать в Яндекс.Музыке"
                            className={styles.linkBadge}
                        >
                            <img
                                src="/yandex1.png?v=2"
                                alt="Яндекс.Музыка"
                                className={styles.badgeImage}
                            />
                        </a>

                        <a
                            href={data.itunes}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Apple Music / iTunes"
                            className={styles.linkBadge}
                        >
                            <img
                                src="/apple.png?v=2"
                                alt="Яндекс.Музыка"
                                className={styles.badgeImage}
                            />
                        </a>

                        

                        <a
                            href={data.vk}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Слушать в VK"
                            className={styles.linkBadge}
                        >
                            <img
                                src="/VK_logo.png?v=2"
                                alt="VK.Музыка"
                                className={styles.badgeImage}
                            />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}