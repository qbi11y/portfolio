import React from "react";

/**
 * Side-by-side "before / after" screens for a case study.
 *
 * Driven by an optional `beforeAfter` field in caseStudies.json:
 *
 *   "beforeAfter": {
 *     "label": "The Redesign",                       // optional section label
 *     "before": { "src": "/images/x/before.png", "alt": "…", "caption": "…" },
 *     "after":  { "src": "/images/x/after.png",  "alt": "…", "caption": "…" },
 *     "credit": "Screens updated by a UX designer under my direction."  // optional
 *   }
 *
 * `src` is relative to /public, like the rest of the site's images, so it
 * works under the GitHub Pages sub-path. Renders nothing unless both images
 * are present, so a half-filled entry can't show a broken layout. Images open
 * full size in a new tab, because UI screenshots are unreadable when shrunk.
 *
 * @param {{ data: object }} props - The case study's `beforeAfter` object.
 */
const BeforeAfter = ({ data }) => {
    const panels = [
        { key: "before", tag: "Before", item: data?.before },
        { key: "after", tag: "After", item: data?.after },
    ];
    if (panels.some(p => !p.item?.src)) return null;

    return (
        <section className="case-study--before-after" aria-label={data.label || "Before and after"}>
            <p className="case-study--label">{data.label || "Before & After"}</p>
            <div className="before-after--grid">
                {panels.map(({ key, tag, item }) => {
                    const url = process.env.PUBLIC_URL + item.src;
                    return (
                        <figure key={key} className={`before-after--panel before-after--${key}`}>
                            <span className="before-after--tag">{tag}</span>
                            <a href={url} target="_blank" rel="noopener noreferrer" title="Open full size">
                                <img src={url} alt={item.alt || `${tag} screen`} loading="lazy" />
                            </a>
                            {item.caption && <figcaption>{item.caption}</figcaption>}
                        </figure>
                    );
                })}
            </div>
            {data.credit && <p className="before-after--credit">{data.credit}</p>}
        </section>
    );
};

export default BeforeAfter;
