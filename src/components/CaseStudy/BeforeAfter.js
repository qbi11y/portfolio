import React from "react";

/**
 * "Before / after" screens for a case study.
 *
 * Driven by an optional `beforeAfter` field in caseStudies.json:
 *
 *   "beforeAfter": {
 *     "label": "The Redesign",                  // optional section label
 *     "device": "phone",                        // optional: "phone" shows screens at phone size
 *     "before": { "src": "/images/case-studies/x/before.png", "alt": "…", "caption": "…" },
 *     "after":  [ { "src": "…/after.png", … }, { "src": "…/after-summary.png", … } ],
 *     "credit": "Screens updated by a UX designer under my direction."   // optional
 *   }
 *
 * `before` and `after` each take one screen or an array of screens (steps in
 * a flow). `src` is relative to /public, like the rest of the site's images,
 * so it works under the GitHub Pages sub-path.
 *
 * Renders nothing unless both sides have at least one image, so a half-filled
 * entry can't show a broken layout. Each image opens full size in a new tab.
 *
 * Phone screenshots are shown at (close to) their real size rather than
 * stretched to the column, which would blur them.
 *
 * @param {{ data: object }} props - The case study's `beforeAfter` object.
 */

/** Normalize one screen or a list of screens into a list of valid screens. */
const toScreens = value =>
    (Array.isArray(value) ? value : value ? [value] : []).filter(item => item && item.src);

const BeforeAfter = ({ data }) => {
    const sides = [
        { key: "before", tag: "Before", screens: toScreens(data?.before) },
        { key: "after", tag: "After", screens: toScreens(data?.after) },
    ];
    if (sides.some(side => side.screens.length === 0)) return null;

    const deviceClass = data.device === "phone" ? " before-after--phone" : "";

    return (
        <section className={`case-study--before-after${deviceClass}`} aria-label={data.label || "Before and after"}>
            <p className="case-study--label">{data.label || "Before & After"}</p>
            <div className="before-after--grid">
                {sides.map(({ key, tag, screens }) => (
                    <div key={key} className={`before-after--side before-after--${key}`}>
                        <span className="before-after--tag">{tag}</span>
                        <div className="before-after--screens">
                            {screens.map((item, index) => {
                                const url = process.env.PUBLIC_URL + item.src;
                                const fallbackAlt = screens.length > 1 ? `${tag} screen, step ${index + 1}` : `${tag} screen`;
                                return (
                                    <figure key={item.src} className="before-after--panel">
                                        <a href={url} target="_blank" rel="noopener noreferrer" title="Open full size">
                                            <img src={url} alt={item.alt || fallbackAlt} loading="lazy" />
                                        </a>
                                        {item.caption && <figcaption>{item.caption}</figcaption>}
                                    </figure>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
            {data.credit && <p className="before-after--credit">{data.credit}</p>}
        </section>
    );
};

export default BeforeAfter;
