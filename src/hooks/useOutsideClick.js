import {useEffect, useRef} from "react";

function useOutsideClick(handler, listenCapturing = true) {
  const ref = useRef();

  // 📍 Primitive DOM Manipulation
  useEffect(() => {
    function handleClick(e) {
      // ✅ small fix: should be `contains`, not `contain`
      if (ref.current && !ref.current.contains(e.target)) {
        handler();
      }
    }

    // 📍 Bubbling & Capturing phase, and here we want Capturing phase  ( how events work in JavaScript )
    document.addEventListener("click", handleClick,listenCapturing);
    return () => document.removeEventListener("click", handleClick);
  }, [handler,listenCapturing]);

  // 📌 all we need to do is export the "ref"
  return ref;
}

export { useOutsideClick };