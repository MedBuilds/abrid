import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const EASE = [0.76, 0, 0.24, 1];

function Intro() {
    const reduce = useReducedMotion();
    const [show, setShow] = useState(true);

    useEffect(() => {
        if (!show) return;
        document.body.style.overflow = "hidden";
        const timer = setTimeout(
            () => {
                setShow(false);
            },
            reduce ? 800 : 2600
        );
        return () => {
            clearTimeout(timer);
            document.body.style.overflow = "";
        };
    }, [show, reduce]);

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    role="status"
                    aria-label="Loading ABRID"
                    exit={reduce ? { opacity: 0 } : { y: "-100%" }}
                    transition={{ duration: 0.9, ease: EASE }}
                    style={{
                        position: "fixed",
                        inset: 0,
                        zIndex: 100,
                        background: "#0C0D11",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 24,
                    }}
                >

                    <div
                        aria-hidden="true"
                        style={{ display: "flex", overflow: "hidden" }}
                    >
                        {"ABRID".split("").map((letter, i) => (
                            <motion.span
                                key={i}
                                initial={reduce ? false : { y: "110%" }}
                                animate={{ y: 0 }}
                                transition={{
                                    delay: 0.2 + i * 0.08,
                                    duration: 0.7,
                                    ease: EASE,
                                }}
                                style={{
                                    backgroundImage:
                                        "linear-gradient(180deg, #FFFFFF 30%, #D5D8ED 55%, #6F759C 100%)",
                                    backgroundClip: "text",
                                    WebkitBackgroundClip: "text",
                                    color: "transparent",
                                    fontSize: "clamp(48px, 11vw, 120px)",
                                    fontWeight: 600,
                                    lineHeight: 1.1,
                                    padding: "0 0.08em",
                                }}
                            >
                                {letter}
                            </motion.span>
                        ))}
                    </div>

                    <motion.div
                        initial={reduce ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ delay: 0.7, duration: 1.4, ease: EASE }}
                        style={{
                            width: "min(360px, 60vw)",
                            height: 2,
                            position: "relative",
                            overflow: "hidden",
                            background:
                                "linear-gradient(90deg, transparent, #3D4266 25%, #D5D8ED 50%, #3D4266 75%, transparent)",
                            transformOrigin: "left",
                        }}
                    >
                        {!reduce && (
                            <motion.span
                                initial={{ x: "-100%" }}
                                animate={{ x: "400%" }}
                                transition={{
                                    delay: 1.2,
                                    duration: 1.2,
                                    ease: "easeInOut",
                                }}
                                style={{
                                    position: "absolute",
                                    inset: 0,
                                    width: "25%",
                                    background:
                                        "linear-gradient(90deg, transparent, #FFFFFF, transparent)",
                                }}
                            />
                        )}
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: reduce ? 0 : 1.3, duration: 0.6 }}
                        style={{ color: "#A2A4B1", fontSize: 16, margin: 0 }}
                    >
                        Your road starts here
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export default Intro;
