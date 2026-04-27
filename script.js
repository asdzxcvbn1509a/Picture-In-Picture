const videoEl = document.getElementById("video");
const btnRequest = document.getElementById("request-btn");
const btnShare = document.getElementById("share-btn");
const statusEl = document.getElementById("status");
const previewEl = document.querySelector(".preview");

function setStatus(message, tone = "") {
  statusEl.textContent = message;
  statusEl.classList.remove("is-success", "is-error");
  if (tone) statusEl.classList.add(`is-${tone}`);
}

function setActive(active) {
  videoEl.classList.toggle("is-active", active);
  previewEl.classList.toggle("is-active", active);
  btnShare.disabled = !active;
}

btnRequest.addEventListener("click", selectMediaStream);

btnShare.addEventListener("click", async () => {
  if (!videoEl.srcObject) return;
  btnShare.disabled = true;
  try {
    await videoEl.requestPictureInPicture();
    setStatus("Picture-in-Picture is active", "success");
  } catch (err) {
    console.error(err);
    setStatus("Could not open Picture-in-Picture", "error");
  } finally {
    btnShare.disabled = !videoEl.srcObject;
  }
});

videoEl.addEventListener("leavepictureinpicture", () => {
  if (videoEl.srcObject) setStatus("Sharing screen", "success");
});

async function selectMediaStream() {
  if (!navigator.mediaDevices?.getDisplayMedia) {
    setStatus("Screen sharing is not supported in this browser", "error");
    return;
  }

  btnRequest.disabled = true;
  setStatus("Requesting screen…");

  try {
    const mediaStream = await navigator.mediaDevices.getDisplayMedia({
      video: true,
    });

    videoEl.srcObject = mediaStream;
    videoEl.onloadedmetadata = () => videoEl.play();

    setActive(true);
    setStatus("Sharing screen", "success");

    mediaStream.getVideoTracks()[0].addEventListener("ended", () => {
      videoEl.srcObject = null;
      setActive(false);
      setStatus("Screen sharing stopped");
    });
  } catch (err) {
    console.error(err);
    const aborted = err?.name === "NotAllowedError" || err?.name === "AbortError";
    setStatus(aborted ? "Screen share cancelled" : "Could not start screen share", "error");
  } finally {
    btnRequest.disabled = false;
  }
}
