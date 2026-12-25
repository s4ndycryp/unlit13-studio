"""Turn a spoken take into a close, voiceless whisper (same words, breath instead of a voice). exec after snd_head.py: whisper(path) -> samples at SR, peak 1."""
from scipy.signal import stft, istft, butter, sosfilt
from scipy.ndimage import gaussian_filter1d
def whisper(path, slow=1.0):
    x = rd(path); f, tt, Z = stft(x, SR, nperseg=1536, noverlap=1152); M = gaussian_filter1d(np.log(np.abs(Z) + 1e-7), 5, axis=0); M = np.exp(gaussian_filter1d(M, .8, axis=1))
    n = rng.standard_normal(Z.shape) + 1j * rng.standard_normal(Z.shape); _, y = istft(M * n * (np.clip(f / 900, .08, 1) ** .9)[:, None] * (1 / (1 + (f / 9000) ** 4))[:, None], SR, nperseg=1536, noverlap=1152)
    y = sosfilt(butter(2, [250, 9500], "band", fs=SR, output="sos"), y); y[:240] *= np.linspace(0, 1, 240); y[-2400:] *= np.linspace(1, 0, 2400); return y / np.abs(y).max()
def parts(y, gap=.09, thr=.05):  # split a whispered list at its silences
    e_ = np.convolve(np.abs(y), np.ones(1200) / 1200, "same"); on_ = e_ > thr * e_.max() * 2; o = []; i = 0
    while i < len(y):
        if not on_[i]: i += 1; continue
        j = i; q = i
        while q < len(y) and q - j < gap * SR: j = q if on_[q] else j; q += 1
        if j - i > .12 * SR: z = y[max(0, i - 600): j + 1200].copy(); z[-600:] *= np.linspace(1, 0, 600); o.append(z / np.abs(z).max())
        i = q
    return o
