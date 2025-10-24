import { useEffect, useState } from "react";

export default function Loader({ onFinish }) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
      onFinish(); // زمانی که لود تمام شد، App.jsx را آگاه می‌کنه
    }, 500);

    return () => clearTimeout(timer);
  }, [onFinish]);

  if (!loading) return null;

  return <div id="preloader"></div>;
}
