import classes from "./VideoPlayer.module.css";

function LibraryVideoPlayer() {
  return (
    <div className={classes.container}>
      <video
        controls
        src={current}
      />
    </div>
  );
}

export default LibraryVideoPlayer;
