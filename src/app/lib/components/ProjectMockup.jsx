import Image from "next/image";
import styles from "./ProjectMockup.module.css";

export function PhoneMockup({ image, alt, sizes, eager = false }) {
    return (
        <div className={styles.phone}>
            <div className={styles.screen}>
                <Image
                    src={image}
                    alt={alt}
                    sizes={sizes}
                    loading={eager ? "eager" : undefined}
                />
                <span className={styles.island} aria-hidden="true" />
            </div>
        </div>
    );
}

export function ProjectMockupCover({ screens, sizes, eager }) {
    return (
        <div className={styles.cover}>
            <div className={styles.coverStage}>
                {screens.map((image) => (
                    <PhoneMockup
                        key={image.src}
                        image={image}
                        alt=""
                        sizes={sizes}
                        eager={eager}
                    />
                ))}
            </div>
        </div>
    );
}

export function ProjectScreenshot({ screen }) {
    return (
        <figure className={styles.figure}>
            <a
                className={styles.preview}
                href={screen.image.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${screen.title} screenshot in a new tab`}
            >
                <PhoneMockup
                    image={screen.image}
                    alt={`${screen.title} screen`}
                    sizes="(min-width: 1024px) 17vw, 190px"
                />
                <span className={styles.open} aria-hidden="true">↗</span>
            </a>
            <figcaption className="px-4 pt-4 pb-5">
                <h5 className="text-lg font-semibold leading-tight">{screen.title}</h5>
                <p className="mt-2 text-sm leading-relaxed text-bone/75">{screen.caption}</p>
            </figcaption>
        </figure>
    );
}
