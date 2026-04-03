import audioFile from './audio.mp3';

function LecteurAudio() {
  return <audio controls src={audioFile}></audio>;
}

export default LecteurAudio;