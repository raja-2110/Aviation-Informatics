"""Rebuild the educational classifier with python train.py. No real traffic data."""
from math import exp
from random import Random
from pathlib import Path
import json

def dataset(seed, count):
    rng = Random(seed)
    for _ in range(count):
        jet = rng.uniform(7,13)
        vehicle = rng.uniform(5,15)
        # Synthetic occupancy intervals extend 1 s and 1.5 s around center passage.
        overlap = abs(jet-vehicle) <= 2.5
        # Training inputs include independent timing noise.
        gap = abs(jet+rng.gauss(0,.32)-vehicle-rng.gauss(0,.32))
        yield gap, overlap

def score(gap, b, w):
    return 1/(1+exp(-(b+w*gap)))

def train():
    b = w = 0
    samples = list(dataset(421,4000))
    for epoch in range(60):
        for gap,label in samples:
            error = label-score(gap,b,w)
            b += .06*error/(1+epoch/10)
            w += .06*gap*error/(1+epoch/10)
    test = list(dataset(932,1000))
    fp = sum(score(x,b,w)>=.5 and not y for x,y in test)
    fn = sum(score(x,b,w)<.5 and y for x,y in test)
    return dict(bias=b,weight=w,testSize=len(test),falsePositive=fp,falseNegative=fn)

if __name__ == '__main__':
    model=train()
    Path(__file__).with_name('model.js').write_text('const crossingModel = '+json.dumps(model)+';\n')
    print(model)
