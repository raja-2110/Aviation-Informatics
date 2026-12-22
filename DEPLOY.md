# Container release

Build with `docker build -t candidate .`. Serve container port 8080 behind an HTTPS reverse proxy. The release workflow builds on pushes and pull requests and checks the running image in Chromium. To test locally with the service on port 8080, install Python Playwright and Chromium and run `python browser_check.py`.

Only a manual workflow run on main publishes the tested image to GitHub Container Registry. Configure production environment reviewers and package permissions before enabling releases. An optional production secret DEPLOY_HOOK must be an HTTPS endpoint accepting an image form field containing the commit-tagged image reference. The host needs registry access. Without that secret the workflow stops at publication. Check the running revision and logs after rollout. Roll back using the prior image tag.

The Nginx image serves static assets only. Contact submissions open a draft to the support address already displayed on the page. Verify mailbox ownership before launch. The PHP mail handler is excluded. The Vision lab uses pixel segmentation on simulated frames only. It does not consume camera data.
