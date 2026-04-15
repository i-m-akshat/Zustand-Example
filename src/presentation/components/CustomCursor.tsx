import { useEffect, useRef } from 'react';

const CustomCursor = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);
  const mousePos = useRef({ x: 0, y: 0 });
  const followerPos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    const onMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
      if (cursor) {
        cursor.style.left = `${e.clientX - 5}px`;
        cursor.style.top = `${e.clientY - 5}px`;
      }
    };

    const animateFollower = () => {
      const dist = mousePos.current.x - followerPos.current.x;
      followerPos.current.x += dist * 0.15;
      const distY = mousePos.current.y - followerPos.current.y;
      followerPos.current.y += distY * 0.15;

      if (follower) {
        follower.style.left = `${followerPos.current.x - 22}px`;
        follower.style.top = `${followerPos.current.y - 22}px`;
      }

      requestAnimationFrame(animateFollower);
    };

    window.addEventListener('mousemove', onMouseMove);
    const animationId = requestAnimationFrame(animateFollower);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <>
      <div id="cursor" ref={cursorRef}></div>
      <div id="cursor-follower" ref={followerRef}></div>
    </>
  );
};

export default CustomCursor;
