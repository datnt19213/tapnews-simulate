import { useEffect, useState } from "react";

export function useScrollPosition(ref: React.RefObject<HTMLElement>) {
    const [scrollTop, setScrollTop] = useState(0);
    const [isBottom, setIsBottom] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (!ref.current) return;
            console.log("scroll");
            const currentScrollTop = ref.current.scrollTop;
            setScrollTop(currentScrollTop);
            setIsBottom(
                ref.current.scrollHeight - currentScrollTop === ref.current.clientHeight
            );
        };
        console.log("start scroll");
        const node = ref.current;
        if (!node) return;
        console.log("has node");

        node.addEventListener("scroll", handleScroll);
        return () => {
            node.removeEventListener("scroll", handleScroll);
        };
    }, [ref]);

    return { scrollTop, isBottom };
}
