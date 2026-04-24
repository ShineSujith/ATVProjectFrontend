import classes from "./VideoPlayer.module.css";
import { useContext, useRef, useEffect } from "react";
import GlobalContext from "../../store/globalContext";

function VideoPlayer() {
  const globalCtx = useContext(GlobalContext);
  const lastTimeRef = useRef(0);
  const videoRef = useRef(null);
  const wasPlayingRef = useRef(false);
  const isSeekingRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onSeekStart = () => {
      isSeekingRef.current = true;
    };

    const onSeekEnd = () => {
      isSeekingRef.current = false;
    };

    video.addEventListener("seeking", onSeekStart);
    video.addEventListener("seeked", onSeekEnd);

    return () => {
      video.removeEventListener("seeking", onSeekStart);
      video.removeEventListener("seeked", onSeekEnd);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !globalCtx.theGlobalObject.video) return;

    const wasPlaying = !video.paused;
    wasPlayingRef.current = wasPlaying;
    lastTimeRef.current = video.currentTime;

    const onloadedmetadata = () => {
      if (!isSeekingRef.current) {
        video.currentTime = lastTimeRef.current;
      }

      if (wasPlayingRef.current) {
        video.play();
      }
    };

    video.addEventListener("loadedmetadata", onloadedmetadata);
    video.src = globalCtx.theGlobalObject.video;
    video.load();

    return () => {
      video.removeEventListener("loadedmetadata", onloadedmetadata);
    };
  }, [globalCtx.theGlobalObject.video]);

  return (
    <div className={classes.container}>
      <video controls ref={videoRef} autoPlay />
    </div>
  );
}

export default VideoPlayer;
