import sys
from pathlib import Path

def timestamp(t):
    ms = max(0, round(t*1000))
    return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}'

if sys.argv[1] == 'subtitulos':
    from faster_whisper import WhisperModel
    import re
    source, dest, lang = sys.argv[2:5]
    model = WhisperModel('base', device='cpu', compute_type='int8', cpu_threads=2, num_workers=1)
    segments, _ = model.transcribe(source, language=None if lang=='auto' else lang, vad_filter=True)
    with open(dest,'w',encoding='utf-8') as f:
        for i,s in enumerate(segments,1):
            text = re.sub(r'[\r\n<>]', ' ', s.text).strip()
            f.write(f'{i}\n{timestamp(s.start)} --> {timestamp(s.end)}\n{text}\n\n')
elif sys.argv[1] == 'sinfondo':
    import os
    os.environ['OMP_NUM_THREADS']='2'
    from rembg import remove, new_session
    source, dest = sys.argv[2:4]
    result = remove(Path(source).read_bytes(),session=new_session('u2netp', providers=['CPUExecutionProvider']))
    color = sys.argv[4] if len(sys.argv)>4 else 'transparente'
    if color != 'transparente':
        import io, re
        from PIL import Image
        if not re.fullmatch(r'#[0-9a-fA-F]{6}', color):
            raise ValueError('Color no compatible')
        fg = Image.open(io.BytesIO(result)).convert('RGBA')
        bg = Image.new('RGBA', fg.size, color)
        bg.alpha_composite(fg)
        bg.convert('RGB').save(dest, 'PNG')
    else:
        Path(dest).write_bytes(result)
elif sys.argv[1] == 'separar':
    import torch
    from demucs.api import Separator
    import soundfile as sf
    torch.set_num_threads(2)
    source, voice, instrumental = sys.argv[2:5]
    data, rate = sf.read(source, dtype='float32', always_2d=True)
    separator = Separator(model='htdemucs', device='cpu', shifts=0, segment=7, jobs=0)
    _, stems = separator.separate_tensor(torch.from_numpy(data.T.copy()), rate)
    vocals = stems['vocals']
    others = sum(v for k,v in stems.items() if k!='vocals')
    sf.write(voice, vocals.T.cpu().numpy(), separator.samplerate)
    sf.write(instrumental, others.T.cpu().numpy(), separator.samplerate)
else:
    raise ValueError('Herramienta desconocida')
