"use client";

import { useEffect, useEffectEvent, useState } from "react";

export function useKeysPressed<const K extends readonly string[]>(
  keys: K,
  enabled = true
) {
  const [pressed, setPressed] = useState<Partial<Record<K[number], boolean>>>(
    {}
  );
  const isEnabled = useEffectEvent(() => enabled);

  useEffect(() => {
    const releaseAll = () => setPressed({});
    function handleKey(event: KeyboardEvent) {
      const down = event.type === "keydown";
      if (event.repeat || (down && !isEnabled())) {
        return;
      }
      const key = event.key?.toLowerCase();
      if (!keys.includes(key)) {
        return;
      }
      if (!down && key === "meta") {
        releaseAll();
        return;
      }
      setPressed((current) => ({ ...current, [key]: down }));
    }

    window.addEventListener("keydown", handleKey, true);
    window.addEventListener("keyup", handleKey, true);
    window.addEventListener("blur", releaseAll);
    return () => {
      window.removeEventListener("keydown", handleKey, true);
      window.removeEventListener("keyup", handleKey, true);
      window.removeEventListener("blur", releaseAll);
    };
  }, [keys]);

  return pressed;
}
