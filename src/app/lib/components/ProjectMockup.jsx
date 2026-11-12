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

export function ProjectMockupCover({ screens, sizes, eager, storeArtwork }) {
    return (
        <div className={storeArtwork ? `${styles.cover} ${styles.artworkCover}` : styles.cover}>
            <div className={styles.coverStage}>
                {screens.map((image) => storeArtwork ? (
                    <Image
                        key={image.src}
                        src={image}
                        alt=""
                        sizes={sizes}
                        loading={eager ? "eager" : undefined}
                        className={styles.coverArtwork}
                    />
                ) : (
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

export function ProjectScreenshot({ screen, storeArtwork, headingLevel = "h5" }) {
    const Heading = headingLevel;

    return (
        <figure className={styles.figure}>
            <a
                className={storeArtwork ? `${styles.preview} ${styles.artworkPreview}` : styles.preview}
                href={screen.image.src}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${screen.title} screenshot in a new tab`}
            >
                {storeArtwork ? (
                    <Image
                        src={screen.image}
                        alt={`${screen.title} App Store artwork`}
                        sizes="(min-width: 1024px) 24vw, (min-width: 480px) 48vw, 100vw"
                    />
                ) : (
                    <PhoneMockup image={screen.image} alt={`${screen.title} screen`} sizes="(min-width: 1024px) 17vw, 190px" />
                )}
                <span className={styles.open} aria-hidden="true">↗</span>
            </a>
            <figcaption className="px-4 pt-4 pb-5">
                <Heading className="text-lg font-semibold leading-tight">{screen.title}</Heading>
                <p className="mt-2 text-sm leading-relaxed text-bone/75">{screen.caption}</p>
            </figcaption>
        </figure>
    );
}
