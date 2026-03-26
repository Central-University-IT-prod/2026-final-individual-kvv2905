import { useEffect, useRef } from "react";

interface UseAutoCloseOnConditionParams {
  enabled: boolean;
  shouldClose: boolean;
  delayMs: number;
  onClose: () => void;
}

export function useAutoCloseOnCondition({
  enabled,
  shouldClose,
  delayMs,
  onClose
}: UseAutoCloseOnConditionParams): void {
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!enabled || !shouldClose) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      onCloseRef.current();
    }, delayMs);

    return () => window.clearTimeout(timeoutId);
  }, [delayMs, enabled, shouldClose]);
}
