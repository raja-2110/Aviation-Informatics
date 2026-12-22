# AURA-AI crossing demonstration

Serve the repository as a static site and open aura-ai.html. The default scenario is a simultaneous crossing. Select early arrival and add two seconds of timing error to demonstrate a false alarm. Select close timing and add one second to demonstrate a missed conflict.

Run python train.py to regenerate model.js. Python standard library only. The model is a one-feature logistic regression fit on 4,000 synthetic crossings. Training and evaluation use independent fixed random seeds. The sole input is the absolute difference between estimated center crossing times. The label comes from overlapping occupancy intervals in the synthetic scenario. The 1,000-example evaluation uses the same simulation assumptions. It does not test real aircraft, surveillance systems, speech recognition, computer vision or human performance.

Scores are uncalibrated. The classifier estimates a scenario outcome, while playback shows the true scripted positions at the selected time. No operational use.
