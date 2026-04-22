import classes from "./MicrophoneButton.module.css";
import GlobalContext from "@/store/globalContext";
import { useContext, useState } from "react";

export default function MicrophoneButton(props) {
  const globalCtx = useContext(GlobalContext);
  const [isRecording, setRecording] = useState(false);

  function handleRecording() {
    setRecording(!isRecording);
    if (!isRecording) {
      globalCtx.updateGlobals({ cmd: "SendAudio", newVal: "start" });
    } else {
      globalCtx.updateGlobals({ cmd: "SendAudio", newVal: "stop" });
    }
  }

  return (
    <div
      className={isRecording ? classes.mainDiv1 : classes.mainDiv}
      onClick={handleRecording}
    >
      {props.icon != undefined && (
        <div className={classes.iconDiv}>{props.icon}</div>
      )}
    </div>
  );
}
