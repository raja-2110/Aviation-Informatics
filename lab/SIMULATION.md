# AURA-AI crossing demonstration

Serve the repository as a static site and open aura-ai.html. The default scenario is a simultaneous crossing. Select early arrival and add two seconds of timing error to demonstrate a false alarm. Select close timing and add one second to demonstrate a missed conflict.

Run python lab/train.py to regenerate model.js. Python standard library only. The model is a one-feature logistic regression fit on 4,000 synthetic crossings. Training and evaluation use independent fixed random seeds. The sole input is the absolute difference between estimated center crossing times. The label comes from overlapping occupancy intervals in the synthetic scenario. The 1,000-example evaluation uses the same simulation assumptions. It does not test real aircraft, surveillance systems, speech recognition, computer vision or human performance.

Scores are uncalibrated. The classifier estimates a scenario outcome, while playback shows the true scripted positions at the selected time. No operational use.

## Aircraft image lab

The independent gallery uses cached COCO class 5 detections (airplane) with a score threshold of 0.50. These results never enter the simulator. Reproduce with Python, NumPy, Pillow and ONNX Runtime 1.32.0 on CPU from the repository root.

```sh
curl -fL https://media.githubusercontent.com/media/onnx/models/main/validated/vision/object_detection_segmentation/ssd-mobilenetv1/model/ssd_mobilenet_v1_12.onnx -o /tmp/aircraft.onnx
python lab/evaluate_photos.py /tmp/aircraft.onnx
```

The script verifies the model digest before inference. Each row stores normalized x, y, width, height and score. Model weights are not included. This curated set has no ground truth boxes, independent sampling or calibrated thresholds. Do not use these detections to estimate real-world performance or issue alerts.
