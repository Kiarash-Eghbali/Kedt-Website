"use client";
import Like from "./Like";

function LikeBox() {
    return (
        <>
            <section className="feedback-panel py-10 flex items-center justify-center flex-col">
                <Like />
            </section>
        </>
    )
}

export default LikeBox;