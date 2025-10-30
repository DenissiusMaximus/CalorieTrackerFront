import {useEffect, useState} from "react";

export function useDelay() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(true);
  }, []);

  return visible;
}