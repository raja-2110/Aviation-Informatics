"""Run SSD MobileNet v1 on the aircraft-library photos. See SIMULATION.md."""
from pathlib import Path
import hashlib
import json
import sys
import numpy as np
import onnxruntime as ort
from PIL import Image, ImageOps

FILES = ['737max_hero_new_no_text_1280x436.jpg','B747.jpeg','B757.jpg','B777.jpg',
         'B787.jpg','Boeing-727-2.jpg','Boeing717_1.jpg','a320.jpg','a330.jpeg',
         'a340.jpg','a350.jpg','a380.jpg','airbus.jpg']
SHA = 'b8fba5e404077d4048d27fcd1667e85e27e192eb9bf51e696c46a3acd7d21058'

def evaluate(path):
    if hashlib.sha256(path.read_bytes()).hexdigest() != SHA:
        raise ValueError("Unexpected model checksum")
    options=ort.SessionOptions()
    options.intra_op_num_threads=2
    session=ort.InferenceSession(str(path),options,providers=['CPUExecutionProvider'])
    results=[]
    for name in FILES:
        with Image.open(Path('img')/name) as image:
            pixels=np.asarray(ImageOps.exif_transpose(image).convert('RGB'))
        boxes,classes,scores,count=session.run(None,{'inputs':pixels[None,...]})
        planes=[]
        for i in range(int(count[0])):
            if int(classes[0,i])==5 and scores[0,i]>=.50:
                y,x,b,r=boxes[0,i].clip(0,1)
                planes.append([round(float(v),4) for v in (x,y,r-x,b-y,scores[0,i])])
        results.append({'file':name,'planes':planes})
    return results

if __name__=='__main__':
    rows=evaluate(Path(sys.argv[1]))
    Path('lab/photos.js').write_text('const detections = '+json.dumps(rows,indent=2)+';\n')
    print([(r['file'],len(r['planes'])) for r in rows])
