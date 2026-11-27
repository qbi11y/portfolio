import React from "react";
import { render, screen } from "@testing-library/react";
import BeforeAfter from "./BeforeAfter";

const full = {
    label: "The Redesign",
    before: { src: "/images/x/before.png", alt: "Old screen", caption: "Manual entry" },
    after: { src: "/images/x/after.png", alt: "New screen", caption: "Filled from item data" },
    credit: "Updated by a UX designer under my direction.",
};

describe("BeforeAfter", () => {
    test("renders both screens with captions, label and credit", () => {
        render(<BeforeAfter data={full} />);
        expect(screen.getByText("The Redesign")).toBeInTheDocument();
        expect(screen.getByAltText("Old screen")).toBeInTheDocument();
        expect(screen.getByAltText("New screen")).toBeInTheDocument();
        expect(screen.getByText("Filled from item data")).toBeInTheDocument();
        expect(screen.getByText(/under my direction/)).toBeInTheDocument();
    });

    test("renders nothing when an image is missing", () => {
        const { container } = render(<BeforeAfter data={{ ...full, after: { alt: "x" } }} />);
        expect(container).toBeEmptyDOMElement();
    });

    test("renders nothing for undefined data", () => {
        const { container } = render(<BeforeAfter data={undefined} />);
        expect(container).toBeEmptyDOMElement();
    });
});
