import jingleBellsSrc from '../../assets/ringtone/Best Christmas ringtone - Jingle Bells [dxLhyPfnV8E].mp3';
import merryChristmasSrc from '../../assets/ringtone/MERRY CHRISTMAS Ringtone _ Best Christmas Instrumental Ringtone _ Merry Christmas 2024 _ BGM Status [9HRP8dPHS1Q].mp3';

const TRACKS = {
  wish: merryChristmasSrc,
  silent: jingleBellsSrc,
  jingle: jingleBellsSrc,
};

class MusicBoxPlayer {
  constructor() {
    this.audio = null;
    this.currentId = null;
  }

  start(melodyId = 'wish') {
    if (melodyId === 'none') {
      this.stop();
      return;
    }

    const src = TRACKS[melodyId] || TRACKS.wish;
    this.stop();

    const audio = new Audio(src);
    audio.loop = true;
    audio.volume = 0.65;
    this.audio = audio;
    this.currentId = melodyId;

    audio.play().catch(() => {
      // Ignore autoplay blocks if browser restricts audio outside user gesture
    });
  }

  stop() {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
      this.audio = null;
    }
  }
}

export const musicBox = new MusicBoxPlayer();
